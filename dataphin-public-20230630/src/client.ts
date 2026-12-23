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
    this._productId = "dataphin-public";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dataphin-public", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds a regular member to a data service application. Only the application owner can perform this operation.
   * Release version: v6.0.0.
   * 
   * @param tmpReq - AddDataServiceAppMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDataServiceAppMemberResponse
   */
  async addDataServiceAppMemberWithOptions(tmpReq: $_model.AddDataServiceAppMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDataServiceAppMemberResponse> {
    tmpReq.validate();
    let request = new $_model.AddDataServiceAppMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addCommand)) {
      request.addCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addCommand, "AddCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addCommandShrink)) {
      body["AddCommand"] = request.addCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDataServiceAppMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDataServiceAppMemberResponse>(await this.callApi(params, req, runtime), new $_model.AddDataServiceAppMemberResponse({}));
  }

  /**
   * Adds a regular member to a data service application. Only the application owner can perform this operation.
   * Release version: v6.0.0.
   * 
   * @param request - AddDataServiceAppMemberRequest
   * @returns AddDataServiceAppMemberResponse
   */
  async addDataServiceAppMember(request: $_model.AddDataServiceAppMemberRequest): Promise<$_model.AddDataServiceAppMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDataServiceAppMemberWithOptions(request, runtime);
  }

  /**
   * Adds a user to a Data Service project and assigns a role.
   * 
   * @param tmpReq - AddDataServiceProjectMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDataServiceProjectMemberResponse
   */
  async addDataServiceProjectMemberWithOptions(tmpReq: $_model.AddDataServiceProjectMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDataServiceProjectMemberResponse> {
    tmpReq.validate();
    let request = new $_model.AddDataServiceProjectMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addCommand)) {
      request.addCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addCommand, "AddCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addCommandShrink)) {
      body["AddCommand"] = request.addCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDataServiceProjectMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDataServiceProjectMemberResponse>(await this.callApi(params, req, runtime), new $_model.AddDataServiceProjectMemberResponse({}));
  }

  /**
   * Adds a user to a Data Service project and assigns a role.
   * 
   * @param request - AddDataServiceProjectMemberRequest
   * @returns AddDataServiceProjectMemberResponse
   */
  async addDataServiceProjectMember(request: $_model.AddDataServiceProjectMemberRequest): Promise<$_model.AddDataServiceProjectMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDataServiceProjectMemberWithOptions(request, runtime);
  }

  /**
   * Adds project members.
   * 
   * @param tmpReq - AddProjectMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddProjectMemberResponse
   */
  async addProjectMemberWithOptions(tmpReq: $_model.AddProjectMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddProjectMemberResponse> {
    tmpReq.validate();
    let request = new $_model.AddProjectMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addCommand)) {
      request.addCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addCommand, "AddCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addCommandShrink)) {
      body["AddCommand"] = request.addCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddProjectMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddProjectMemberResponse>(await this.callApi(params, req, runtime), new $_model.AddProjectMemberResponse({}));
  }

  /**
   * Adds project members.
   * 
   * @param request - AddProjectMemberRequest
   * @returns AddProjectMemberResponse
   */
  async addProjectMember(request: $_model.AddProjectMemberRequest): Promise<$_model.AddProjectMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addProjectMemberWithOptions(request, runtime);
  }

  /**
   * Registers lineage. Available since version 5.4.0.
   * 
   * @param tmpReq - AddRegisterLineageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddRegisterLineageResponse
   */
  async addRegisterLineageWithOptions(tmpReq: $_model.AddRegisterLineageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddRegisterLineageResponse> {
    tmpReq.validate();
    let request = new $_model.AddRegisterLineageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addRegisterLineageCommand)) {
      request.addRegisterLineageCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addRegisterLineageCommand, "AddRegisterLineageCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addRegisterLineageCommandShrink)) {
      body["AddRegisterLineageCommand"] = request.addRegisterLineageCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddRegisterLineage",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddRegisterLineageResponse>(await this.callApi(params, req, runtime), new $_model.AddRegisterLineageResponse({}));
  }

  /**
   * Registers lineage. Available since version 5.4.0.
   * 
   * @param request - AddRegisterLineageRequest
   * @returns AddRegisterLineageResponse
   */
  async addRegisterLineage(request: $_model.AddRegisterLineageRequest): Promise<$_model.AddRegisterLineageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addRegisterLineageWithOptions(request, runtime);
  }

  /**
   * Adds users to a tenant in batches. This API operation can be invoked only by super administrators and system administration.
   * 
   * @param tmpReq - AddTenantMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTenantMembersResponse
   */
  async addTenantMembersWithOptions(tmpReq: $_model.AddTenantMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTenantMembersResponse> {
    tmpReq.validate();
    let request = new $_model.AddTenantMembersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addCommand)) {
      request.addCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addCommand, "AddCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addCommandShrink)) {
      body["AddCommand"] = request.addCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTenantMembers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTenantMembersResponse>(await this.callApi(params, req, runtime), new $_model.AddTenantMembersResponse({}));
  }

  /**
   * Adds users to a tenant in batches. This API operation can be invoked only by super administrators and system administration.
   * 
   * @param request - AddTenantMembersRequest
   * @returns AddTenantMembersResponse
   */
  async addTenantMembers(request: $_model.AddTenantMembersRequest): Promise<$_model.AddTenantMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTenantMembersWithOptions(request, runtime);
  }

  /**
   * Adds members to a tenant by using source users.
   * 
   * @param tmpReq - AddTenantMembersBySourceUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTenantMembersBySourceUserResponse
   */
  async addTenantMembersBySourceUserWithOptions(tmpReq: $_model.AddTenantMembersBySourceUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTenantMembersBySourceUserResponse> {
    tmpReq.validate();
    let request = new $_model.AddTenantMembersBySourceUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addCommand)) {
      request.addCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addCommand, "AddCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addCommandShrink)) {
      body["AddCommand"] = request.addCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTenantMembersBySourceUser",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTenantMembersBySourceUserResponse>(await this.callApi(params, req, runtime), new $_model.AddTenantMembersBySourceUserResponse({}));
  }

  /**
   * Adds members to a tenant by using source users.
   * 
   * @param request - AddTenantMembersBySourceUserRequest
   * @returns AddTenantMembersBySourceUserResponse
   */
  async addTenantMembersBySourceUser(request: $_model.AddTenantMembersBySourceUserRequest): Promise<$_model.AddTenantMembersBySourceUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTenantMembersBySourceUserWithOptions(request, runtime);
  }

  /**
   * Adds members to a user group.
   * 
   * @param tmpReq - AddUserGroupMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddUserGroupMemberResponse
   */
  async addUserGroupMemberWithOptions(tmpReq: $_model.AddUserGroupMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddUserGroupMemberResponse> {
    tmpReq.validate();
    let request = new $_model.AddUserGroupMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addCommand)) {
      request.addCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addCommand, "AddCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addCommandShrink)) {
      body["AddCommand"] = request.addCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddUserGroupMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddUserGroupMemberResponse>(await this.callApi(params, req, runtime), new $_model.AddUserGroupMemberResponse({}));
  }

  /**
   * Adds members to a user group.
   * 
   * @param request - AddUserGroupMemberRequest
   * @returns AddUserGroupMemberResponse
   */
  async addUserGroupMember(request: $_model.AddUserGroupMemberRequest): Promise<$_model.AddUserGroupMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addUserGroupMemberWithOptions(request, runtime);
  }

  /**
   * Applies for API permissions.
   * 
   * @param tmpReq - ApplyDataServiceApiRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyDataServiceApiResponse
   */
  async applyDataServiceApiWithOptions(tmpReq: $_model.ApplyDataServiceApiRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyDataServiceApiResponse> {
    tmpReq.validate();
    let request = new $_model.ApplyDataServiceApiShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.applyCommand)) {
      request.applyCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.applyCommand, "ApplyCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applyCommandShrink)) {
      body["ApplyCommand"] = request.applyCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyDataServiceApi",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyDataServiceApiResponse>(await this.callApi(params, req, runtime), new $_model.ApplyDataServiceApiResponse({}));
  }

  /**
   * Applies for API permissions.
   * 
   * @param request - ApplyDataServiceApiRequest
   * @returns ApplyDataServiceApiResponse
   */
  async applyDataServiceApi(request: $_model.ApplyDataServiceApiRequest): Promise<$_model.ApplyDataServiceApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.applyDataServiceApiWithOptions(request, runtime);
  }

  /**
   * Applies for application permissions.
   * 
   * @param tmpReq - ApplyDataServiceAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyDataServiceAppResponse
   */
  async applyDataServiceAppWithOptions(tmpReq: $_model.ApplyDataServiceAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyDataServiceAppResponse> {
    tmpReq.validate();
    let request = new $_model.ApplyDataServiceAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.applyCommand)) {
      request.applyCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.applyCommand, "ApplyCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applyCommandShrink)) {
      body["ApplyCommand"] = request.applyCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyDataServiceApp",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyDataServiceAppResponse>(await this.callApi(params, req, runtime), new $_model.ApplyDataServiceAppResponse({}));
  }

  /**
   * Applies for application permissions.
   * 
   * @param request - ApplyDataServiceAppRequest
   * @returns ApplyDataServiceAppResponse
   */
  async applyDataServiceApp(request: $_model.ApplyDataServiceAppRequest): Promise<$_model.ApplyDataServiceAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.applyDataServiceAppWithOptions(request, runtime);
  }

  /**
   * Applies for resource permissions at the table or column level. Available since version 6.4.0.
   * 
   * @param tmpReq - ApplyResourcePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyResourcePermissionResponse
   */
  async applyResourcePermissionWithOptions(tmpReq: $_model.ApplyResourcePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyResourcePermissionResponse> {
    tmpReq.validate();
    let request = new $_model.ApplyResourcePermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.applyCommand)) {
      request.applyCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.applyCommand, "ApplyCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applyCommandShrink)) {
      body["ApplyCommand"] = request.applyCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyResourcePermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyResourcePermissionResponse>(await this.callApi(params, req, runtime), new $_model.ApplyResourcePermissionResponse({}));
  }

  /**
   * Applies for resource permissions at the table or column level. Available since version 6.4.0.
   * 
   * @param request - ApplyResourcePermissionRequest
   * @returns ApplyResourcePermissionResponse
   */
  async applyResourcePermission(request: $_model.ApplyResourcePermissionRequest): Promise<$_model.ApplyResourcePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.applyResourcePermissionWithOptions(request, runtime);
  }

  /**
   * Binds quality rules to scheduling settings. Available since v5.4.2.
   * 
   * @param tmpReq - AssignQualityRuleOfAllRuleScopeSchedulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssignQualityRuleOfAllRuleScopeSchedulesResponse
   */
  async assignQualityRuleOfAllRuleScopeSchedulesWithOptions(tmpReq: $_model.AssignQualityRuleOfAllRuleScopeSchedulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssignQualityRuleOfAllRuleScopeSchedulesResponse> {
    tmpReq.validate();
    let request = new $_model.AssignQualityRuleOfAllRuleScopeSchedulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assignCommand)) {
      request.assignCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assignCommand, "AssignCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assignCommandShrink)) {
      body["AssignCommand"] = request.assignCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssignQualityRuleOfAllRuleScopeSchedules",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssignQualityRuleOfAllRuleScopeSchedulesResponse>(await this.callApi(params, req, runtime), new $_model.AssignQualityRuleOfAllRuleScopeSchedulesResponse({}));
  }

  /**
   * Binds quality rules to scheduling settings. Available since v5.4.2.
   * 
   * @param request - AssignQualityRuleOfAllRuleScopeSchedulesRequest
   * @returns AssignQualityRuleOfAllRuleScopeSchedulesResponse
   */
  async assignQualityRuleOfAllRuleScopeSchedules(request: $_model.AssignQualityRuleOfAllRuleScopeSchedulesRequest): Promise<$_model.AssignQualityRuleOfAllRuleScopeSchedulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.assignQualityRuleOfAllRuleScopeSchedulesWithOptions(request, runtime);
  }

  /**
   * Creates multiple derived metric drafts. Available since v6.5.0.
   * 
   * @remarks
   * Creates one or more automatically calculated derived metric drafts at a time without autocommit. First, use ListStatPeriods to select an epoch, and then invoke GetDerivedIndexOptions for each AtomicIndexId and StatPeriodId. The system matches or generates an aggregate table based on the selected granularity, so you do not need to pass the aggregate table ID. Upon success, read Data.Items in the input order, extract the DerivedIndexId of each item to form an array, and pass it to SubmitDerivedIndex. If the invocation fails, use ListDerivedIndex to verify by name before deciding whether to retry.
   * 
   * @param tmpReq - BatchCreateDerivedIndexesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCreateDerivedIndexesResponse
   */
  async batchCreateDerivedIndexesWithOptions(tmpReq: $_model.BatchCreateDerivedIndexesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCreateDerivedIndexesResponse> {
    tmpReq.validate();
    let request = new $_model.BatchCreateDerivedIndexesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCreateDerivedIndexes",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCreateDerivedIndexesResponse>(await this.callApi(params, req, runtime), new $_model.BatchCreateDerivedIndexesResponse({}));
  }

  /**
   * Creates multiple derived metric drafts. Available since v6.5.0.
   * 
   * @remarks
   * Creates one or more automatically calculated derived metric drafts at a time without autocommit. First, use ListStatPeriods to select an epoch, and then invoke GetDerivedIndexOptions for each AtomicIndexId and StatPeriodId. The system matches or generates an aggregate table based on the selected granularity, so you do not need to pass the aggregate table ID. Upon success, read Data.Items in the input order, extract the DerivedIndexId of each item to form an array, and pass it to SubmitDerivedIndex. If the invocation fails, use ListDerivedIndex to verify by name before deciding whether to retry.
   * 
   * @param request - BatchCreateDerivedIndexesRequest
   * @returns BatchCreateDerivedIndexesResponse
   */
  async batchCreateDerivedIndexes(request: $_model.BatchCreateDerivedIndexesRequest): Promise<$_model.BatchCreateDerivedIndexesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCreateDerivedIndexesWithOptions(request, runtime);
  }

  /**
   * Creates knowledge graph entity records in batches. Available since version v6.1.1.
   * 
   * @param tmpReq - BatchCreateKgEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCreateKgEntityResponse
   */
  async batchCreateKgEntityWithOptions(tmpReq: $_model.BatchCreateKgEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCreateKgEntityResponse> {
    tmpReq.validate();
    let request = new $_model.BatchCreateKgEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCreateKgEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCreateKgEntityResponse>(await this.callApi(params, req, runtime), new $_model.BatchCreateKgEntityResponse({}));
  }

  /**
   * Creates knowledge graph entity records in batches. Available since version v6.1.1.
   * 
   * @param request - BatchCreateKgEntityRequest
   * @returns BatchCreateKgEntityResponse
   */
  async batchCreateKgEntity(request: $_model.BatchCreateKgEntityRequest): Promise<$_model.BatchCreateKgEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCreateKgEntityWithOptions(request, runtime);
  }

  /**
   * Creates knowledge graph relation records in batches. Available since version v6.1.1.
   * 
   * @param tmpReq - BatchCreateKgRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCreateKgRelationResponse
   */
  async batchCreateKgRelationWithOptions(tmpReq: $_model.BatchCreateKgRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCreateKgRelationResponse> {
    tmpReq.validate();
    let request = new $_model.BatchCreateKgRelationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCreateKgRelation",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCreateKgRelationResponse>(await this.callApi(params, req, runtime), new $_model.BatchCreateKgRelationResponse({}));
  }

  /**
   * Creates knowledge graph relation records in batches. Available since version v6.1.1.
   * 
   * @param request - BatchCreateKgRelationRequest
   * @returns BatchCreateKgRelationResponse
   */
  async batchCreateKgRelation(request: $_model.BatchCreateKgRelationRequest): Promise<$_model.BatchCreateKgRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCreateKgRelationWithOptions(request, runtime);
  }

  /**
   * Transfers assets in batches. Released in version 6.3.2.
   * 
   * @param tmpReq - BatchHandoverAssetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchHandoverAssetResponse
   */
  async batchHandoverAssetWithOptions(tmpReq: $_model.BatchHandoverAssetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchHandoverAssetResponse> {
    tmpReq.validate();
    let request = new $_model.BatchHandoverAssetShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.handoverCommand)) {
      request.handoverCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.handoverCommand, "HandoverCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.handoverCommandShrink)) {
      body["HandoverCommand"] = request.handoverCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchHandoverAsset",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchHandoverAssetResponse>(await this.callApi(params, req, runtime), new $_model.BatchHandoverAssetResponse({}));
  }

  /**
   * Transfers assets in batches. Released in version 6.3.2.
   * 
   * @param request - BatchHandoverAssetRequest
   * @returns BatchHandoverAssetResponse
   */
  async batchHandoverAsset(request: $_model.BatchHandoverAssetRequest): Promise<$_model.BatchHandoverAssetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchHandoverAssetWithOptions(request, runtime);
  }

  /**
   * Checks the connectivity of a saved cluster. Available since v6.4.0.
   * 
   * @param request - CheckComputeClusterConnectivityByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckComputeClusterConnectivityByIdResponse
   */
  async checkComputeClusterConnectivityByIdWithOptions(request: $_model.CheckComputeClusterConnectivityByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckComputeClusterConnectivityByIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckComputeClusterConnectivityById",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckComputeClusterConnectivityByIdResponse>(await this.callApi(params, req, runtime), new $_model.CheckComputeClusterConnectivityByIdResponse({}));
  }

  /**
   * Checks the connectivity of a saved cluster. Available since v6.4.0.
   * 
   * @param request - CheckComputeClusterConnectivityByIdRequest
   * @returns CheckComputeClusterConnectivityByIdResponse
   */
  async checkComputeClusterConnectivityById(request: $_model.CheckComputeClusterConnectivityByIdRequest): Promise<$_model.CheckComputeClusterConnectivityByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkComputeClusterConnectivityByIdWithOptions(request, runtime);
  }

  /**
   * Validates the connectivity.
   * 
   * @param tmpReq - CheckComputeSourceConnectivityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckComputeSourceConnectivityResponse
   */
  async checkComputeSourceConnectivityWithOptions(tmpReq: $_model.CheckComputeSourceConnectivityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckComputeSourceConnectivityResponse> {
    tmpReq.validate();
    let request = new $_model.CheckComputeSourceConnectivityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.checkCommand)) {
      request.checkCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.checkCommand, "CheckCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.checkCommandShrink)) {
      body["CheckCommand"] = request.checkCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckComputeSourceConnectivity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckComputeSourceConnectivityResponse>(await this.callApi(params, req, runtime), new $_model.CheckComputeSourceConnectivityResponse({}));
  }

  /**
   * Validates the connectivity.
   * 
   * @param request - CheckComputeSourceConnectivityRequest
   * @returns CheckComputeSourceConnectivityResponse
   */
  async checkComputeSourceConnectivity(request: $_model.CheckComputeSourceConnectivityRequest): Promise<$_model.CheckComputeSourceConnectivityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkComputeSourceConnectivityWithOptions(request, runtime);
  }

  /**
   * Verifies the connectivity of an existing compute source by using the compute source ID.
   * 
   * @param request - CheckComputeSourceConnectivityByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckComputeSourceConnectivityByIdResponse
   */
  async checkComputeSourceConnectivityByIdWithOptions(request: $_model.CheckComputeSourceConnectivityByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckComputeSourceConnectivityByIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckComputeSourceConnectivityById",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckComputeSourceConnectivityByIdResponse>(await this.callApi(params, req, runtime), new $_model.CheckComputeSourceConnectivityByIdResponse({}));
  }

  /**
   * Verifies the connectivity of an existing compute source by using the compute source ID.
   * 
   * @param request - CheckComputeSourceConnectivityByIdRequest
   * @returns CheckComputeSourceConnectivityByIdResponse
   */
  async checkComputeSourceConnectivityById(request: $_model.CheckComputeSourceConnectivityByIdRequest): Promise<$_model.CheckComputeSourceConnectivityByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkComputeSourceConnectivityByIdWithOptions(request, runtime);
  }

  /**
   * Checks the connectivity of a datasource.
   * 
   * @param tmpReq - CheckDataSourceConnectivityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDataSourceConnectivityResponse
   */
  async checkDataSourceConnectivityWithOptions(tmpReq: $_model.CheckDataSourceConnectivityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDataSourceConnectivityResponse> {
    tmpReq.validate();
    let request = new $_model.CheckDataSourceConnectivityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.checkCommand)) {
      request.checkCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.checkCommand, "CheckCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.checkCommandShrink)) {
      body["CheckCommand"] = request.checkCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDataSourceConnectivity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDataSourceConnectivityResponse>(await this.callApi(params, req, runtime), new $_model.CheckDataSourceConnectivityResponse({}));
  }

  /**
   * Checks the connectivity of a datasource.
   * 
   * @param request - CheckDataSourceConnectivityRequest
   * @returns CheckDataSourceConnectivityResponse
   */
  async checkDataSourceConnectivity(request: $_model.CheckDataSourceConnectivityRequest): Promise<$_model.CheckDataSourceConnectivityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDataSourceConnectivityWithOptions(request, runtime);
  }

  /**
   * Checks the connectivity of a data source.
   * 
   * @param request - CheckDataSourceConnectivityByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDataSourceConnectivityByIdResponse
   */
  async checkDataSourceConnectivityByIdWithOptions(request: $_model.CheckDataSourceConnectivityByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDataSourceConnectivityByIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDataSourceConnectivityById",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDataSourceConnectivityByIdResponse>(await this.callApi(params, req, runtime), new $_model.CheckDataSourceConnectivityByIdResponse({}));
  }

  /**
   * Checks the connectivity of a data source.
   * 
   * @param request - CheckDataSourceConnectivityByIdRequest
   * @returns CheckDataSourceConnectivityByIdResponse
   */
  async checkDataSourceConnectivityById(request: $_model.CheckDataSourceConnectivityByIdRequest): Promise<$_model.CheckDataSourceConnectivityByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDataSourceConnectivityByIdWithOptions(request, runtime);
  }

  /**
   * Checks the connectivity of a data source on a specified schedule resource group. Available since version 6.3.2.
   * 
   * @remarks
   * Asynchronously initiates a data source connectivity check on a specified schedule resource group and immediately returns the check task ID in the Data field. You can poll the task result by calling GetCheckConnectivityJobByJobId. Difference from CheckDataSourceConnectivity: The check task of this operation is executed on the schedule resource group specified by the customer, which is applicable to scenarios where the network between the Dataphin server and the target data source is disconnected.
   * 
   * @param tmpReq - CheckDataSourceConnectivityOnResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDataSourceConnectivityOnResourceGroupResponse
   */
  async checkDataSourceConnectivityOnResourceGroupWithOptions(tmpReq: $_model.CheckDataSourceConnectivityOnResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDataSourceConnectivityOnResourceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.CheckDataSourceConnectivityOnResourceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.checkCommand)) {
      request.checkCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.checkCommand, "CheckCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.checkCommandShrink)) {
      body["CheckCommand"] = request.checkCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDataSourceConnectivityOnResourceGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDataSourceConnectivityOnResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.CheckDataSourceConnectivityOnResourceGroupResponse({}));
  }

  /**
   * Checks the connectivity of a data source on a specified schedule resource group. Available since version 6.3.2.
   * 
   * @remarks
   * Asynchronously initiates a data source connectivity check on a specified schedule resource group and immediately returns the check task ID in the Data field. You can poll the task result by calling GetCheckConnectivityJobByJobId. Difference from CheckDataSourceConnectivity: The check task of this operation is executed on the schedule resource group specified by the customer, which is applicable to scenarios where the network between the Dataphin server and the target data source is disconnected.
   * 
   * @param request - CheckDataSourceConnectivityOnResourceGroupRequest
   * @returns CheckDataSourceConnectivityOnResourceGroupResponse
   */
  async checkDataSourceConnectivityOnResourceGroup(request: $_model.CheckDataSourceConnectivityOnResourceGroupRequest): Promise<$_model.CheckDataSourceConnectivityOnResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDataSourceConnectivityOnResourceGroupWithOptions(request, runtime);
  }

  /**
   * Checks whether the project is depended on by data dependencies such as nodes.
   * 
   * @param request - CheckProjectHasDependencyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckProjectHasDependencyResponse
   */
  async checkProjectHasDependencyWithOptions(request: $_model.CheckProjectHasDependencyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckProjectHasDependencyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckProjectHasDependency",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckProjectHasDependencyResponse>(await this.callApi(params, req, runtime), new $_model.CheckProjectHasDependencyResponse({}));
  }

  /**
   * Checks whether the project is depended on by data dependencies such as nodes.
   * 
   * @param request - CheckProjectHasDependencyRequest
   * @returns CheckProjectHasDependencyResponse
   */
  async checkProjectHasDependency(request: $_model.CheckProjectHasDependencyRequest): Promise<$_model.CheckProjectHasDependencyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkProjectHasDependencyWithOptions(request, runtime);
  }

  /**
   * Checks whether a user has the specified resource permissions.
   * 
   * @param tmpReq - CheckResourcePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckResourcePermissionResponse
   */
  async checkResourcePermissionWithOptions(tmpReq: $_model.CheckResourcePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckResourcePermissionResponse> {
    tmpReq.validate();
    let request = new $_model.CheckResourcePermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.checkCommand)) {
      request.checkCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.checkCommand, "CheckCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.checkCommandShrink)) {
      body["CheckCommand"] = request.checkCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckResourcePermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckResourcePermissionResponse>(await this.callApi(params, req, runtime), new $_model.CheckResourcePermissionResponse({}));
  }

  /**
   * Checks whether a user has the specified resource permissions.
   * 
   * @param request - CheckResourcePermissionRequest
   * @returns CheckResourcePermissionResponse
   */
  async checkResourcePermission(request: $_model.CheckResourcePermissionRequest): Promise<$_model.CheckResourcePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkResourcePermissionWithOptions(request, runtime);
  }

  /**
   * Creates an ad hoc query file.
   * 
   * @param tmpReq - CreateAdHocFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAdHocFileResponse
   */
  async createAdHocFileWithOptions(tmpReq: $_model.CreateAdHocFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAdHocFileResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAdHocFileShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAdHocFile",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAdHocFileResponse>(await this.callApi(params, req, runtime), new $_model.CreateAdHocFileResponse({}));
  }

  /**
   * Creates an ad hoc query file.
   * 
   * @param request - CreateAdHocFileRequest
   * @returns CreateAdHocFileResponse
   */
  async createAdHocFile(request: $_model.CreateAdHocFileRequest): Promise<$_model.CreateAdHocFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAdHocFileWithOptions(request, runtime);
  }

  /**
   * 创建原子指标草稿
   * 
   * @remarks
   * 创建原生原子指标草稿。为已上线业务实体的每种所需时效提供一条计算逻辑。来源是事件事实表时可省略时间字段，流程事实表需提供事件时间字段，维度表和快照事实表还要提供时间格式。创建后用 Data.AtomicIndexId 调用 UpdateAtomicIndex 或 SubmitAtomicIndex。
   * 
   * @param tmpReq - CreateAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAtomicIndexResponse
   */
  async createAtomicIndexWithOptions(tmpReq: $_model.CreateAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAtomicIndexResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAtomicIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.CreateAtomicIndexResponse({}));
  }

  /**
   * 创建原子指标草稿
   * 
   * @remarks
   * 创建原生原子指标草稿。为已上线业务实体的每种所需时效提供一条计算逻辑。来源是事件事实表时可省略时间字段，流程事实表需提供事件时间字段，维度表和快照事实表还要提供时间格式。创建后用 Data.AtomicIndexId 调用 UpdateAtomicIndex 或 SubmitAtomicIndex。
   * 
   * @param request - CreateAtomicIndexRequest
   * @returns CreateAtomicIndexResponse
   */
  async createAtomicIndex(request: $_model.CreateAtomicIndexRequest): Promise<$_model.CreateAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Creates a Basic (single-environment) project.
   * 
   * @param tmpReq - CreateBasicProjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBasicProjectResponse
   */
  async createBasicProjectWithOptions(tmpReq: $_model.CreateBasicProjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBasicProjectResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBasicProjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBasicProject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBasicProjectResponse>(await this.callApi(params, req, runtime), new $_model.CreateBasicProjectResponse({}));
  }

  /**
   * Creates a Basic (single-environment) project.
   * 
   * @param request - CreateBasicProjectRequest
   * @returns CreateBasicProjectResponse
   */
  async createBasicProject(request: $_model.CreateBasicProjectRequest): Promise<$_model.CreateBasicProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBasicProjectWithOptions(request, runtime);
  }

  /**
   * Creates an offline computing task.
   * 
   * @param tmpReq - CreateBatchTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBatchTaskResponse
   */
  async createBatchTaskWithOptions(tmpReq: $_model.CreateBatchTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBatchTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBatchTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBatchTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBatchTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateBatchTaskResponse({}));
  }

  /**
   * Creates an offline computing task.
   * 
   * @param request - CreateBatchTaskRequest
   * @returns CreateBatchTaskResponse
   */
  async createBatchTask(request: $_model.CreateBatchTaskRequest): Promise<$_model.CreateBatchTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBatchTaskWithOptions(request, runtime);
  }

  /**
   * Creates an offline computing template. Available since version 6.4.0.
   * 
   * @param tmpReq - CreateBatchTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBatchTemplateResponse
   */
  async createBatchTemplateWithOptions(tmpReq: $_model.CreateBatchTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBatchTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBatchTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBatchTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBatchTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateBatchTemplateResponse({}));
  }

  /**
   * Creates an offline computing template. Available since version 6.4.0.
   * 
   * @param request - CreateBatchTemplateRequest
   * @returns CreateBatchTemplateResponse
   */
  async createBatchTemplate(request: $_model.CreateBatchTemplateRequest): Promise<$_model.CreateBatchTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBatchTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a business condition draft. Release version: v6.5.0.
   * 
   * @remarks
   * Creates a basic business condition draft for an online business entity. Specify a filter expression for each source instead of a complete query statement. After creation, use Data.BizConditionId to call UpdateBizCondition or SubmitBizCondition. To combine existing business conditions, use CreateCompositeBizCondition.
   * 
   * @param tmpReq - CreateBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBizConditionResponse
   */
  async createBizConditionWithOptions(tmpReq: $_model.CreateBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBizConditionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBizConditionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.CreateBizConditionResponse({}));
  }

  /**
   * Creates a business condition draft. Release version: v6.5.0.
   * 
   * @remarks
   * Creates a basic business condition draft for an online business entity. Specify a filter expression for each source instead of a complete query statement. After creation, use Data.BizConditionId to call UpdateBizCondition or SubmitBizCondition. To combine existing business conditions, use CreateCompositeBizCondition.
   * 
   * @param request - CreateBizConditionRequest
   * @returns CreateBizConditionResponse
   */
  async createBizCondition(request: $_model.CreateBizConditionRequest): Promise<$_model.CreateBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBizConditionWithOptions(request, runtime);
  }

  /**
   * Creates a business entity.
   * 
   * @param tmpReq - CreateBizEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBizEntityResponse
   */
  async createBizEntityWithOptions(tmpReq: $_model.CreateBizEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBizEntityResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBizEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBizEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBizEntityResponse>(await this.callApi(params, req, runtime), new $_model.CreateBizEntityResponse({}));
  }

  /**
   * Creates a business entity.
   * 
   * @param request - CreateBizEntityRequest
   * @returns CreateBizEntityResponse
   */
  async createBizEntity(request: $_model.CreateBizEntityRequest): Promise<$_model.CreateBizEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBizEntityWithOptions(request, runtime);
  }

  /**
   * Creates a business metric. Release version: v5.5.0.
   * 
   * @param tmpReq - CreateBizMetricRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBizMetricResponse
   */
  async createBizMetricWithOptions(tmpReq: $_model.CreateBizMetricRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBizMetricResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBizMetricShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createBizMetricCommand)) {
      request.createBizMetricCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createBizMetricCommand, "CreateBizMetricCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createBizMetricCommandShrink)) {
      body["CreateBizMetricCommand"] = request.createBizMetricCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBizMetric",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBizMetricResponse>(await this.callApi(params, req, runtime), new $_model.CreateBizMetricResponse({}));
  }

  /**
   * Creates a business metric. Release version: v5.5.0.
   * 
   * @param request - CreateBizMetricRequest
   * @returns CreateBizMetricResponse
   */
  async createBizMetric(request: $_model.CreateBizMetricRequest): Promise<$_model.CreateBizMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBizMetricWithOptions(request, runtime);
  }

  /**
   * Creates a business unit.
   * 
   * @param tmpReq - CreateBizUnitRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBizUnitResponse
   */
  async createBizUnitWithOptions(tmpReq: $_model.CreateBizUnitRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBizUnitResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBizUnitShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBizUnit",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBizUnitResponse>(await this.callApi(params, req, runtime), new $_model.CreateBizUnitResponse({}));
  }

  /**
   * Creates a business unit.
   * 
   * @param request - CreateBizUnitRequest
   * @returns CreateBizUnitResponse
   */
  async createBizUnit(request: $_model.CreateBizUnitRequest): Promise<$_model.CreateBizUnitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBizUnitWithOptions(request, runtime);
  }

  /**
   * Creates a draft of a composite business condition. Release version: v6.5.0.
   * 
   * @remarks
   * Combines at least two submitted business conditions under the same business entity into a new condition by using AND or OR. All references must share exactly one set of common source tables and timeliness. After the operation succeeds, use Data.BizConditionId to call UpdateCompositeBizCondition or SubmitBizCondition.
   * 
   * @param tmpReq - CreateCompositeBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCompositeBizConditionResponse
   */
  async createCompositeBizConditionWithOptions(tmpReq: $_model.CreateCompositeBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCompositeBizConditionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCompositeBizConditionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCompositeBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCompositeBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.CreateCompositeBizConditionResponse({}));
  }

  /**
   * Creates a draft of a composite business condition. Release version: v6.5.0.
   * 
   * @remarks
   * Combines at least two submitted business conditions under the same business entity into a new condition by using AND or OR. All references must share exactly one set of common source tables and timeliness. After the operation succeeds, use Data.BizConditionId to call UpdateCompositeBizCondition or SubmitBizCondition.
   * 
   * @param request - CreateCompositeBizConditionRequest
   * @returns CreateCompositeBizConditionResponse
   */
  async createCompositeBizCondition(request: $_model.CreateCompositeBizConditionRequest): Promise<$_model.CreateCompositeBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCompositeBizConditionWithOptions(request, runtime);
  }

  /**
   * Creates a cluster. Release version: v6.3.0.
   * 
   * @param tmpReq - CreateComputeClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateComputeClusterResponse
   */
  async createComputeClusterWithOptions(tmpReq: $_model.CreateComputeClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateComputeClusterResponse> {
    tmpReq.validate();
    let request = new $_model.CreateComputeClusterShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.clusterConfig)) {
      request.clusterConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.clusterConfig, "ClusterConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterConfigShrink)) {
      body["ClusterConfig"] = request.clusterConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateComputeCluster",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateComputeClusterResponse>(await this.callApi(params, req, runtime), new $_model.CreateComputeClusterResponse({}));
  }

  /**
   * Creates a cluster. Release version: v6.3.0.
   * 
   * @param request - CreateComputeClusterRequest
   * @returns CreateComputeClusterResponse
   */
  async createComputeCluster(request: $_model.CreateComputeClusterRequest): Promise<$_model.CreateComputeClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createComputeClusterWithOptions(request, runtime);
  }

  /**
   * Creates a compute source. Only business unit administrators and project administrators are authorized to perform this operation.
   * 
   * @param tmpReq - CreateComputeSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateComputeSourceResponse
   */
  async createComputeSourceWithOptions(tmpReq: $_model.CreateComputeSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateComputeSourceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateComputeSourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateComputeSource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateComputeSourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateComputeSourceResponse({}));
  }

  /**
   * Creates a compute source. Only business unit administrators and project administrators are authorized to perform this operation.
   * 
   * @param request - CreateComputeSourceRequest
   * @returns CreateComputeSourceResponse
   */
  async createComputeSource(request: $_model.CreateComputeSourceRequest): Promise<$_model.CreateComputeSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createComputeSourceWithOptions(request, runtime);
  }

  /**
   * Creates a data domain.
   * 
   * @param tmpReq - CreateDataDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataDomainResponse
   */
  async createDataDomainWithOptions(tmpReq: $_model.CreateDataDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataDomainResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDataDomainShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataDomain",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataDomainResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataDomainResponse({}));
  }

  /**
   * Creates a data domain.
   * 
   * @param request - CreateDataDomainRequest
   * @returns CreateDataDomainResponse
   */
  async createDataDomain(request: $_model.CreateDataDomainRequest): Promise<$_model.CreateDataDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataDomainWithOptions(request, runtime);
  }

  /**
   * Creates and submits a new data service API.
   * 
   * @param tmpReq - CreateDataServiceApiRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataServiceApiResponse
   */
  async createDataServiceApiWithOptions(tmpReq: $_model.CreateDataServiceApiRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataServiceApiResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDataServiceApiShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataServiceApi",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataServiceApiResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataServiceApiResponse({}));
  }

  /**
   * Creates and submits a new data service API.
   * 
   * @param request - CreateDataServiceApiRequest
   * @returns CreateDataServiceApiResponse
   */
  async createDataServiceApi(request: $_model.CreateDataServiceApiRequest): Promise<$_model.CreateDataServiceApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataServiceApiWithOptions(request, runtime);
  }

  /**
   * Creates a data service application. Only super administrators or system administration administrators can perform this operation.
   * Online version: v6.0.0.
   * 
   * @param tmpReq - CreateDataServiceAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataServiceAppResponse
   */
  async createDataServiceAppWithOptions(tmpReq: $_model.CreateDataServiceAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataServiceAppResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDataServiceAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataServiceApp",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataServiceAppResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataServiceAppResponse({}));
  }

  /**
   * Creates a data service application. Only super administrators or system administration administrators can perform this operation.
   * Online version: v6.0.0.
   * 
   * @param request - CreateDataServiceAppRequest
   * @returns CreateDataServiceAppResponse
   */
  async createDataServiceApp(request: $_model.CreateDataServiceAppRequest): Promise<$_model.CreateDataServiceAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataServiceAppWithOptions(request, runtime);
  }

  /**
   * Creates a data service application group. Only super administrators and system administrators can perform this operation.
   * Online version: v6.0.0.
   * 
   * @param request - CreateDataServiceAppGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataServiceAppGroupResponse
   */
  async createDataServiceAppGroupWithOptions(request: $_model.CreateDataServiceAppGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataServiceAppGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataServiceAppGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataServiceAppGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataServiceAppGroupResponse({}));
  }

  /**
   * Creates a data service application group. Only super administrators and system administrators can perform this operation.
   * Online version: v6.0.0.
   * 
   * @param request - CreateDataServiceAppGroupRequest
   * @returns CreateDataServiceAppGroupResponse
   */
  async createDataServiceAppGroup(request: $_model.CreateDataServiceAppGroupRequest): Promise<$_model.CreateDataServiceAppGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataServiceAppGroupWithOptions(request, runtime);
  }

  /**
   * Creates a data source. Only tenant administrators, data administrators, business unit administrators, project administrators, and operations administrators are authorized to perform this operation.
   * 
   * @param tmpReq - CreateDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataSourceResponse
   */
  async createDataSourceWithOptions(tmpReq: $_model.CreateDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataSourceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDataSourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataSource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataSourceResponse({}));
  }

  /**
   * Creates a data source. Only tenant administrators, data administrators, business unit administrators, project administrators, and operations administrators are authorized to perform this operation.
   * 
   * @param request - CreateDataSourceRequest
   * @returns CreateDataSourceResponse
   */
  async createDataSource(request: $_model.CreateDataSourceRequest): Promise<$_model.CreateDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataSourceWithOptions(request, runtime);
  }

  /**
   * Creates a dataset in a specified project. Released in version 6.2.0.
   * 
   * @remarks
   * ## Request description
   * - This API operation creates a dataset in a specified project.
   * - `ProjectId` is a required parameter that specifies the ID of the project in which to create the dataset.
   * - `CreateCommand` is a complex object that contains various configuration information required to create the dataset.
   * - `Name`, `Type`, `ContentType`, and `Scenario` are required fields that specify the dataset name, type, content type, and Scenarios, respectively.
   * - You can configure `FileStorageConfig` and `MetadataStorageConfig` in `VersionConfig` based on your actual requirements.
   * - If real-time metadata table configuration is required, provide the `RealtimeMetaTableConfig` information.
   * - Make sure that all required fields are correctly filled in. Otherwise, the request is failed.
   * 
   * @param tmpReq - CreateDatasetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDatasetResponse
   */
  async createDatasetWithOptions(tmpReq: $_model.CreateDatasetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDatasetResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDatasetShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataset",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDatasetResponse>(await this.callApi(params, req, runtime), new $_model.CreateDatasetResponse({}));
  }

  /**
   * Creates a dataset in a specified project. Released in version 6.2.0.
   * 
   * @remarks
   * ## Request description
   * - This API operation creates a dataset in a specified project.
   * - `ProjectId` is a required parameter that specifies the ID of the project in which to create the dataset.
   * - `CreateCommand` is a complex object that contains various configuration information required to create the dataset.
   * - `Name`, `Type`, `ContentType`, and `Scenario` are required fields that specify the dataset name, type, content type, and Scenarios, respectively.
   * - You can configure `FileStorageConfig` and `MetadataStorageConfig` in `VersionConfig` based on your actual requirements.
   * - If real-time metadata table configuration is required, provide the `RealtimeMetaTableConfig` information.
   * - Make sure that all required fields are correctly filled in. Otherwise, the request is failed.
   * 
   * @param request - CreateDatasetRequest
   * @returns CreateDatasetResponse
   */
  async createDataset(request: $_model.CreateDatasetRequest): Promise<$_model.CreateDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDatasetWithOptions(request, runtime);
  }

  /**
   * Creates a draft derived atomic metric. Release version: v6.5.0.
   * 
   * @remarks
   * Writes a formula by using the English names of submitted atomic metrics in the current business unit to create a draft derived atomic metric. At least one available common computing timeliness must exist. After the operation succeeds, use Data.AtomicIndexId to call UpdateDerivedAtomicIndex or SubmitAtomicIndex. To create derived metrics by statistical period, dimension, and qualifier, use BatchCreateDerivedIndexes instead.
   * 
   * @param tmpReq - CreateDerivedAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDerivedAtomicIndexResponse
   */
  async createDerivedAtomicIndexWithOptions(tmpReq: $_model.CreateDerivedAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDerivedAtomicIndexResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDerivedAtomicIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDerivedAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDerivedAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.CreateDerivedAtomicIndexResponse({}));
  }

  /**
   * Creates a draft derived atomic metric. Release version: v6.5.0.
   * 
   * @remarks
   * Writes a formula by using the English names of submitted atomic metrics in the current business unit to create a draft derived atomic metric. At least one available common computing timeliness must exist. After the operation succeeds, use Data.AtomicIndexId to call UpdateDerivedAtomicIndex or SubmitAtomicIndex. To create derived metrics by statistical period, dimension, and qualifier, use BatchCreateDerivedIndexes instead.
   * 
   * @param request - CreateDerivedAtomicIndexRequest
   * @returns CreateDerivedAtomicIndexResponse
   */
  async createDerivedAtomicIndex(request: $_model.CreateDerivedAtomicIndexRequest): Promise<$_model.CreateDerivedAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDerivedAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Creates a Dev-Prod (dual-environment) project.
   * 
   * @param tmpReq - CreateDevProdProjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDevProdProjectResponse
   */
  async createDevProdProjectWithOptions(tmpReq: $_model.CreateDevProdProjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDevProdProjectResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDevProdProjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDevProdProject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDevProdProjectResponse>(await this.callApi(params, req, runtime), new $_model.CreateDevProdProjectResponse({}));
  }

  /**
   * Creates a Dev-Prod (dual-environment) project.
   * 
   * @param request - CreateDevProdProjectRequest
   * @returns CreateDevProdProjectResponse
   */
  async createDevProdProject(request: $_model.CreateDevProdProjectRequest): Promise<$_model.CreateDevProdProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDevProdProjectWithOptions(request, runtime);
  }

  /**
   * Creates a dimension table draft. Released in version 6.5.0.
   * 
   * @remarks
   * Creates a common, enumeration, or virtual dimension draft for an online business object. You must specify the validity period for a common dimension, provide complete enumeration values for an enumeration dimension, and no source configuration is required for a virtual dimension. After saving, call GetDimTable with Data.ModelId and set QueryDraft to true. For a common dimension, use UpdateDimTable to complete fields and scheduling. For an enumeration dimension, use UpdateEnumDimTable. For a virtual dimension, you can only modify basic information. Call SubmitDimTable when the draft is ready.
   * 
   * @param tmpReq - CreateDimTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDimTableResponse
   */
  async createDimTableWithOptions(tmpReq: $_model.CreateDimTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDimTableResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDimTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDimTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDimTableResponse>(await this.callApi(params, req, runtime), new $_model.CreateDimTableResponse({}));
  }

  /**
   * Creates a dimension table draft. Released in version 6.5.0.
   * 
   * @remarks
   * Creates a common, enumeration, or virtual dimension draft for an online business object. You must specify the validity period for a common dimension, provide complete enumeration values for an enumeration dimension, and no source configuration is required for a virtual dimension. After saving, call GetDimTable with Data.ModelId and set QueryDraft to true. For a common dimension, use UpdateDimTable to complete fields and scheduling. For an enumeration dimension, use UpdateEnumDimTable. For a virtual dimension, you can only modify basic information. Call SubmitDimTable when the draft is ready.
   * 
   * @param request - CreateDimTableRequest
   * @returns CreateDimTableResponse
   */
  async createDimTable(request: $_model.CreateDimTableRequest): Promise<$_model.CreateDimTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDimTableWithOptions(request, runtime);
  }

  /**
   * Creates a menu tree directory to support features such as compute tasks, data integration, and synchronization tasks.
   * 
   * @param tmpReq - CreateDirectoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDirectoryResponse
   */
  async createDirectoryWithOptions(tmpReq: $_model.CreateDirectoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDirectoryResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDirectoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDirectory",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateDirectoryResponse({}));
  }

  /**
   * Creates a menu tree directory to support features such as compute tasks, data integration, and synchronization tasks.
   * 
   * @param request - CreateDirectoryRequest
   * @returns CreateDirectoryResponse
   */
  async createDirectory(request: $_model.CreateDirectoryRequest): Promise<$_model.CreateDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDirectoryWithOptions(request, runtime);
  }

  /**
   * Creates a fact table draft. Release version: v6.5.0.
   * 
   * @remarks
   * Creates a draft of an event, snapshot, or process fact table by using an online business activity. Specify the full table name and time granularity. After the operation succeeds, call GetFactTable with the Data.ModelId value and set QueryDraft to true. Then, call UpdateFactTable to save the fields, sources, and scheduling configurations. After checking the dependencies, call SubmitFactTable.
   * 
   * @param tmpReq - CreateFactTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFactTableResponse
   */
  async createFactTableWithOptions(tmpReq: $_model.CreateFactTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFactTableResponse> {
    tmpReq.validate();
    let request = new $_model.CreateFactTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFactTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFactTableResponse>(await this.callApi(params, req, runtime), new $_model.CreateFactTableResponse({}));
  }

  /**
   * Creates a fact table draft. Release version: v6.5.0.
   * 
   * @remarks
   * Creates a draft of an event, snapshot, or process fact table by using an online business activity. Specify the full table name and time granularity. After the operation succeeds, call GetFactTable with the Data.ModelId value and set QueryDraft to true. Then, call UpdateFactTable to save the fields, sources, and scheduling configurations. After checking the dependencies, call SubmitFactTable.
   * 
   * @param request - CreateFactTableRequest
   * @returns CreateFactTableResponse
   */
  async createFactTable(request: $_model.CreateFactTableRequest): Promise<$_model.CreateFactTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createFactTableWithOptions(request, runtime);
  }

  /**
   * Creates a knowledge graph entity record. Released in version v6.1.1.
   * 
   * @param tmpReq - CreateKgEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKgEntityResponse
   */
  async createKgEntityWithOptions(tmpReq: $_model.CreateKgEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKgEntityResponse> {
    tmpReq.validate();
    let request = new $_model.CreateKgEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKgEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKgEntityResponse>(await this.callApi(params, req, runtime), new $_model.CreateKgEntityResponse({}));
  }

  /**
   * Creates a knowledge graph entity record. Released in version v6.1.1.
   * 
   * @param request - CreateKgEntityRequest
   * @returns CreateKgEntityResponse
   */
  async createKgEntity(request: $_model.CreateKgEntityRequest): Promise<$_model.CreateKgEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createKgEntityWithOptions(request, runtime);
  }

  /**
   * Creates a knowledge graph relationship record. Available since v6.1.1.
   * 
   * @param tmpReq - CreateKgRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKgRelationResponse
   */
  async createKgRelationWithOptions(tmpReq: $_model.CreateKgRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKgRelationResponse> {
    tmpReq.validate();
    let request = new $_model.CreateKgRelationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKgRelation",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKgRelationResponse>(await this.callApi(params, req, runtime), new $_model.CreateKgRelationResponse({}));
  }

  /**
   * Creates a knowledge graph relationship record. Available since v6.1.1.
   * 
   * @param request - CreateKgRelationRequest
   * @returns CreateKgRelationResponse
   */
  async createKgRelation(request: $_model.CreateKgRelationRequest): Promise<$_model.CreateKgRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createKgRelationWithOptions(request, runtime);
  }

  /**
   * Creates a general data backfill task that supports list mode and massive mode. This operation generates data backfill instances that may affect the data output of related tables and runs nodes that incur computing and storage costs.
   * 
   * @param tmpReq - CreateNodeSupplementRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNodeSupplementResponse
   */
  async createNodeSupplementWithOptions(tmpReq: $_model.CreateNodeSupplementRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNodeSupplementResponse> {
    tmpReq.validate();
    let request = new $_model.CreateNodeSupplementShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNodeSupplement",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNodeSupplementResponse>(await this.callApi(params, req, runtime), new $_model.CreateNodeSupplementResponse({}));
  }

  /**
   * Creates a general data backfill task that supports list mode and massive mode. This operation generates data backfill instances that may affect the data output of related tables and runs nodes that incur computing and storage costs.
   * 
   * @param request - CreateNodeSupplementRequest
   * @returns CreateNodeSupplementResponse
   */
  async createNodeSupplement(request: $_model.CreateNodeSupplementRequest): Promise<$_model.CreateNodeSupplementResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNodeSupplementWithOptions(request, runtime);
  }

  /**
   * Creates an integration pipeline or unstructured workflow node.
   * 
   * @param tmpReq - CreatePipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePipelineResponse
   */
  async createPipelineWithOptions(tmpReq: $_model.CreatePipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePipelineResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePipelineShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePipeline",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.CreatePipelineResponse({}));
  }

  /**
   * Creates an integration pipeline or unstructured workflow node.
   * 
   * @param request - CreatePipelineRequest
   * @returns CreatePipelineResponse
   */
  async createPipeline(request: $_model.CreatePipelineRequest): Promise<$_model.CreatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPipelineWithOptions(request, runtime);
  }

  /**
   * Asynchronously creates a pipeline or unstructured workflow.
   * 
   * @param tmpReq - CreatePipelineByAsyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePipelineByAsyncResponse
   */
  async createPipelineByAsyncWithOptions(tmpReq: $_model.CreatePipelineByAsyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePipelineByAsyncResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePipelineByAsyncShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePipelineByAsync",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePipelineByAsyncResponse>(await this.callApi(params, req, runtime), new $_model.CreatePipelineByAsyncResponse({}));
  }

  /**
   * Asynchronously creates a pipeline or unstructured workflow.
   * 
   * @param request - CreatePipelineByAsyncRequest
   * @returns CreatePipelineByAsyncResponse
   */
  async createPipelineByAsync(request: $_model.CreatePipelineByAsyncRequest): Promise<$_model.CreatePipelineByAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPipelineByAsyncWithOptions(request, runtime);
  }

  /**
   * Creates a data integration task. Note: This operation is deprecated starting from Dataphin v5.3.1. Use CreatePipeline instead.
   * 
   * @param tmpReq - CreatePipelineNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePipelineNodeResponse
   */
  async createPipelineNodeWithOptions(tmpReq: $_model.CreatePipelineNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePipelineNodeResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePipelineNodeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createPipelineNodeCommand)) {
      request.createPipelineNodeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createPipelineNodeCommand, "CreatePipelineNodeCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createPipelineNodeCommandShrink)) {
      body["CreatePipelineNodeCommand"] = request.createPipelineNodeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePipelineNode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePipelineNodeResponse>(await this.callApi(params, req, runtime), new $_model.CreatePipelineNodeResponse({}));
  }

  /**
   * Creates a data integration task. Note: This operation is deprecated starting from Dataphin v5.3.1. Use CreatePipeline instead.
   * 
   * @param request - CreatePipelineNodeRequest
   * @returns CreatePipelineNodeResponse
   */
  async createPipelineNode(request: $_model.CreatePipelineNodeRequest): Promise<$_model.CreatePipelineNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPipelineNodeWithOptions(request, runtime);
  }

  /**
   * Creates a quality rectification process. Released in version 6.4.0.
   * 
   * @param tmpReq - CreateRectifyFlowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRectifyFlowResponse
   */
  async createRectifyFlowWithOptions(tmpReq: $_model.CreateRectifyFlowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRectifyFlowResponse> {
    tmpReq.validate();
    let request = new $_model.CreateRectifyFlowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRectifyFlow",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRectifyFlowResponse>(await this.callApi(params, req, runtime), new $_model.CreateRectifyFlowResponse({}));
  }

  /**
   * Creates a quality rectification process. Released in version 6.4.0.
   * 
   * @param request - CreateRectifyFlowRequest
   * @returns CreateRectifyFlowResponse
   */
  async createRectifyFlow(request: $_model.CreateRectifyFlowRequest): Promise<$_model.CreateRectifyFlowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRectifyFlowWithOptions(request, runtime);
  }

  /**
   * Creates a resource file.
   * 
   * @param tmpReq - CreateResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResourceResponse
   */
  async createResourceWithOptions(tmpReq: $_model.CreateResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResourceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateResourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateResourceResponse({}));
  }

  /**
   * Creates a resource file.
   * 
   * @param request - CreateResourceRequest
   * @returns CreateResourceResponse
   */
  async createResource(request: $_model.CreateResourceRequest): Promise<$_model.CreateResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createResourceWithOptions(request, runtime);
  }

  /**
   * Creates a row-level permission.
   * 
   * @remarks
   * Queries the details of published APIs based on the appKey.
   * 
   * @param tmpReq - CreateRowPermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRowPermissionResponse
   */
  async createRowPermissionWithOptions(tmpReq: $_model.CreateRowPermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRowPermissionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateRowPermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createRowPermissionCommand)) {
      request.createRowPermissionCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createRowPermissionCommand, "CreateRowPermissionCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createRowPermissionCommandShrink)) {
      body["CreateRowPermissionCommand"] = request.createRowPermissionCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRowPermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRowPermissionResponse>(await this.callApi(params, req, runtime), new $_model.CreateRowPermissionResponse({}));
  }

  /**
   * Creates a row-level permission.
   * 
   * @remarks
   * Queries the details of published APIs based on the appKey.
   * 
   * @param request - CreateRowPermissionRequest
   * @returns CreateRowPermissionResponse
   */
  async createRowPermission(request: $_model.CreateRowPermissionRequest): Promise<$_model.CreateRowPermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRowPermissionWithOptions(request, runtime);
  }

  /**
   * Creates a scheduling monitoring alerting configuration by specifying a monitored object and one or more alerting rules. Online version: v6.4.0.
   * 
   * @param tmpReq - CreateScheduleMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateScheduleMonitorResponse
   */
  async createScheduleMonitorWithOptions(tmpReq: $_model.CreateScheduleMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateScheduleMonitorResponse> {
    tmpReq.validate();
    let request = new $_model.CreateScheduleMonitorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateScheduleMonitor",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateScheduleMonitorResponse>(await this.callApi(params, req, runtime), new $_model.CreateScheduleMonitorResponse({}));
  }

  /**
   * Creates a scheduling monitoring alerting configuration by specifying a monitored object and one or more alerting rules. Online version: v6.4.0.
   * 
   * @param request - CreateScheduleMonitorRequest
   * @returns CreateScheduleMonitorResponse
   */
  async createScheduleMonitor(request: $_model.CreateScheduleMonitorRequest): Promise<$_model.CreateScheduleMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createScheduleMonitorWithOptions(request, runtime);
  }

  /**
   * Creates a data category. Available since v5.4.2.
   * 
   * @param tmpReq - CreateSecurityClassifyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityClassifyResponse
   */
  async createSecurityClassifyWithOptions(tmpReq: $_model.CreateSecurityClassifyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityClassifyResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSecurityClassifyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityClassify",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityClassifyResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityClassifyResponse({}));
  }

  /**
   * Creates a data category. Available since v5.4.2.
   * 
   * @param request - CreateSecurityClassifyRequest
   * @returns CreateSecurityClassifyResponse
   */
  async createSecurityClassify(request: $_model.CreateSecurityClassifyRequest): Promise<$_model.CreateSecurityClassifyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityClassifyWithOptions(request, runtime);
  }

  /**
   * Creates a data classification folder. Available since v5.4.2.
   * 
   * @param tmpReq - CreateSecurityClassifyCatalogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityClassifyCatalogResponse
   */
  async createSecurityClassifyCatalogWithOptions(tmpReq: $_model.CreateSecurityClassifyCatalogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityClassifyCatalogResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSecurityClassifyCatalogShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityClassifyCatalog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityClassifyCatalogResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityClassifyCatalogResponse({}));
  }

  /**
   * Creates a data classification folder. Available since v5.4.2.
   * 
   * @param request - CreateSecurityClassifyCatalogRequest
   * @returns CreateSecurityClassifyCatalogResponse
   */
  async createSecurityClassifyCatalog(request: $_model.CreateSecurityClassifyCatalogRequest): Promise<$_model.CreateSecurityClassifyCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityClassifyCatalogWithOptions(request, runtime);
  }

  /**
   * Creates a security identification result. Available since version 5.4.2.
   * 
   * @param tmpReq - CreateSecurityIdentifyResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityIdentifyResultResponse
   */
  async createSecurityIdentifyResultWithOptions(tmpReq: $_model.CreateSecurityIdentifyResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityIdentifyResultResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSecurityIdentifyResultShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityIdentifyResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityIdentifyResultResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityIdentifyResultResponse({}));
  }

  /**
   * Creates a security identification result. Available since version 5.4.2.
   * 
   * @param request - CreateSecurityIdentifyResultRequest
   * @returns CreateSecurityIdentifyResultResponse
   */
  async createSecurityIdentifyResult(request: $_model.CreateSecurityIdentifyResultRequest): Promise<$_model.CreateSecurityIdentifyResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityIdentifyResultWithOptions(request, runtime);
  }

  /**
   * Creates a data classification level. Available since v5.4.2.
   * 
   * @param tmpReq - CreateSecurityLevelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityLevelResponse
   */
  async createSecurityLevelWithOptions(tmpReq: $_model.CreateSecurityLevelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityLevelResponse> {
    tmpReq.validate();
    let request = new $_model.CreateSecurityLevelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityLevel",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityLevelResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityLevelResponse({}));
  }

  /**
   * Creates a data classification level. Available since v5.4.2.
   * 
   * @param request - CreateSecurityLevelRequest
   * @returns CreateSecurityLevelResponse
   */
  async createSecurityLevel(request: $_model.CreateSecurityLevelRequest): Promise<$_model.CreateSecurityLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityLevelWithOptions(request, runtime);
  }

  /**
   * Creates a standard. Release version: v5.4.2.
   * 
   * @param tmpReq - CreateStandardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardResponse
   */
  async createStandardWithOptions(tmpReq: $_model.CreateStandardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandard",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardResponse({}));
  }

  /**
   * Creates a standard. Release version: v5.4.2.
   * 
   * @param request - CreateStandardRequest
   * @returns CreateStandardResponse
   */
  async createStandard(request: $_model.CreateStandardRequest): Promise<$_model.CreateStandardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardWithOptions(request, runtime);
  }

  /**
   * Creates a data standard lookup table. Released in version v5.4.2.
   * 
   * @param tmpReq - CreateStandardLookupTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardLookupTableResponse
   */
  async createStandardLookupTableWithOptions(tmpReq: $_model.CreateStandardLookupTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardLookupTableResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardLookupTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandardLookupTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardLookupTableResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardLookupTableResponse({}));
  }

  /**
   * Creates a data standard lookup table. Released in version v5.4.2.
   * 
   * @param request - CreateStandardLookupTableRequest
   * @returns CreateStandardLookupTableResponse
   */
  async createStandardLookupTable(request: $_model.CreateStandardLookupTableRequest): Promise<$_model.CreateStandardLookupTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardLookupTableWithOptions(request, runtime);
  }

  /**
   * Creates standard mapping relationships, including valid and invalid mappings. Release version: v5.4.2.
   * 
   * @param tmpReq - CreateStandardMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardMappingResponse
   */
  async createStandardMappingWithOptions(tmpReq: $_model.CreateStandardMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardMappingResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardMappingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandardMapping",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardMappingResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardMappingResponse({}));
  }

  /**
   * Creates standard mapping relationships, including valid and invalid mappings. Release version: v5.4.2.
   * 
   * @param request - CreateStandardMappingRequest
   * @returns CreateStandardMappingResponse
   */
  async createStandardMapping(request: $_model.CreateStandardMappingRequest): Promise<$_model.CreateStandardMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardMappingWithOptions(request, runtime);
  }

  /**
   * Creates a standard association. Release version: v5.4.2.
   * 
   * @param tmpReq - CreateStandardRelationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardRelationsResponse
   */
  async createStandardRelationsWithOptions(tmpReq: $_model.CreateStandardRelationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardRelationsResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardRelationsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandardRelations",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardRelationsResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardRelationsResponse({}));
  }

  /**
   * Creates a standard association. Release version: v5.4.2.
   * 
   * @param request - CreateStandardRelationsRequest
   * @returns CreateStandardRelationsResponse
   */
  async createStandardRelations(request: $_model.CreateStandardRelationsRequest): Promise<$_model.CreateStandardRelationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardRelationsWithOptions(request, runtime);
  }

  /**
   * Creates a standard set. Released in version 5.4.2.
   * 
   * @param tmpReq - CreateStandardSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardSetResponse
   */
  async createStandardSetWithOptions(tmpReq: $_model.CreateStandardSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardSetResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardSetShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandardSet",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardSetResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardSetResponse({}));
  }

  /**
   * Creates a standard set. Released in version 5.4.2.
   * 
   * @param request - CreateStandardSetRequest
   * @returns CreateStandardSetResponse
   */
  async createStandardSet(request: $_model.CreateStandardSetRequest): Promise<$_model.CreateStandardSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardSetWithOptions(request, runtime);
  }

  /**
   * Creates a data standard template. Release version: v5.4.2.
   * 
   * @param tmpReq - CreateStandardTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardTemplateResponse
   */
  async createStandardTemplateWithOptions(tmpReq: $_model.CreateStandardTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandardTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardTemplateResponse({}));
  }

  /**
   * Creates a data standard template. Release version: v5.4.2.
   * 
   * @param request - CreateStandardTemplateRequest
   * @returns CreateStandardTemplateResponse
   */
  async createStandardTemplate(request: $_model.CreateStandardTemplateRequest): Promise<$_model.CreateStandardTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a data standard root word. Released in version v5.4.2.
   * 
   * @param tmpReq - CreateStandardWordRootRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStandardWordRootResponse
   */
  async createStandardWordRootWithOptions(tmpReq: $_model.CreateStandardWordRootRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStandardWordRootResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStandardWordRootShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStandardWordRoot",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStandardWordRootResponse>(await this.callApi(params, req, runtime), new $_model.CreateStandardWordRootResponse({}));
  }

  /**
   * Creates a data standard root word. Released in version v5.4.2.
   * 
   * @param request - CreateStandardWordRootRequest
   * @returns CreateStandardWordRootResponse
   */
  async createStandardWordRoot(request: $_model.CreateStandardWordRootRequest): Promise<$_model.CreateStandardWordRootResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStandardWordRootWithOptions(request, runtime);
  }

  /**
   * Creates a stream-batch integrated task.
   * 
   * @param tmpReq - CreateStreamBatchJobMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStreamBatchJobMappingResponse
   */
  async createStreamBatchJobMappingWithOptions(tmpReq: $_model.CreateStreamBatchJobMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStreamBatchJobMappingResponse> {
    tmpReq.validate();
    let request = new $_model.CreateStreamBatchJobMappingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.streamBatchJobMappingCreateCommand)) {
      request.streamBatchJobMappingCreateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.streamBatchJobMappingCreateCommand, "StreamBatchJobMappingCreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.streamBatchJobMappingCreateCommandShrink)) {
      body["StreamBatchJobMappingCreateCommand"] = request.streamBatchJobMappingCreateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStreamBatchJobMapping",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStreamBatchJobMappingResponse>(await this.callApi(params, req, runtime), new $_model.CreateStreamBatchJobMappingResponse({}));
  }

  /**
   * Creates a stream-batch integrated task.
   * 
   * @param request - CreateStreamBatchJobMappingRequest
   * @returns CreateStreamBatchJobMappingResponse
   */
  async createStreamBatchJobMapping(request: $_model.CreateStreamBatchJobMappingRequest): Promise<$_model.CreateStreamBatchJobMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStreamBatchJobMappingWithOptions(request, runtime);
  }

  /**
   * Creates a custom function.
   * 
   * @param tmpReq - CreateUdfRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUdfResponse
   */
  async createUdfWithOptions(tmpReq: $_model.CreateUdfRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUdfResponse> {
    tmpReq.validate();
    let request = new $_model.CreateUdfShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUdf",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUdfResponse>(await this.callApi(params, req, runtime), new $_model.CreateUdfResponse({}));
  }

  /**
   * Creates a custom function.
   * 
   * @param request - CreateUdfRequest
   * @returns CreateUdfResponse
   */
  async createUdf(request: $_model.CreateUdfRequest): Promise<$_model.CreateUdfResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUdfWithOptions(request, runtime);
  }

  /**
   * Creates a user group.
   * 
   * @param tmpReq - CreateUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserGroupResponse
   */
  async createUserGroupWithOptions(tmpReq: $_model.CreateUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserGroupResponse> {
    tmpReq.validate();
    let request = new $_model.CreateUserGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserGroupResponse({}));
  }

  /**
   * Creates a user group.
   * 
   * @param request - CreateUserGroupRequest
   * @returns CreateUserGroupResponse
   */
  async createUserGroup(request: $_model.CreateUserGroupRequest): Promise<$_model.CreateUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUserGroupWithOptions(request, runtime);
  }

  /**
   * Creates an unstructured workflow node using JSON script mode. Online since v6.2.0.
   * 
   * @param tmpReq - CreateWorkFlowByJsonRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkFlowByJsonResponse
   */
  async createWorkFlowByJsonWithOptions(tmpReq: $_model.CreateWorkFlowByJsonRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkFlowByJsonResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkFlowByJsonShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.createCommand)) {
      request.createCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.createCommand, "CreateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.createCommandShrink)) {
      body["CreateCommand"] = request.createCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkFlowByJson",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkFlowByJsonResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkFlowByJsonResponse({}));
  }

  /**
   * Creates an unstructured workflow node using JSON script mode. Online since v6.2.0.
   * 
   * @param request - CreateWorkFlowByJsonRequest
   * @returns CreateWorkFlowByJsonResponse
   */
  async createWorkFlowByJson(request: $_model.CreateWorkFlowByJsonRequest): Promise<$_model.CreateWorkFlowByJsonResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWorkFlowByJsonWithOptions(request, runtime);
  }

  /**
   * Deletes the ad hoc query file in the menu tree.
   * 
   * @param request - DeleteAdHocFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAdHocFileResponse
   */
  async deleteAdHocFileWithOptions(request: $_model.DeleteAdHocFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAdHocFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAdHocFile",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAdHocFileResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAdHocFileResponse({}));
  }

  /**
   * Deletes the ad hoc query file in the menu tree.
   * 
   * @param request - DeleteAdHocFileRequest
   * @returns DeleteAdHocFileResponse
   */
  async deleteAdHocFile(request: $_model.DeleteAdHocFileRequest): Promise<$_model.DeleteAdHocFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAdHocFileWithOptions(request, runtime);
  }

  /**
   * Deletes an atomic metric. Available since version 6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified atomic metric. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impacts before proceeding. This operation applies to native and derived atomic metrics. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later instead of initiating the operation again.
   * 
   * @param request - DeleteAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAtomicIndexResponse
   */
  async deleteAtomicIndexWithOptions(request: $_model.DeleteAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAtomicIndexResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.atomicIndexId)) {
      query["AtomicIndexId"] = request.atomicIndexId;
    }

    if (!$dara.isNull(request.deleteComment)) {
      query["DeleteComment"] = request.deleteComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAtomicIndexResponse({}));
  }

  /**
   * Deletes an atomic metric. Available since version 6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified atomic metric. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impacts before proceeding. This operation applies to native and derived atomic metrics. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later instead of initiating the operation again.
   * 
   * @param request - DeleteAtomicIndexRequest
   * @returns DeleteAtomicIndexResponse
   */
  async deleteAtomicIndex(request: $_model.DeleteAtomicIndexRequest): Promise<$_model.DeleteAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Deletes an offline computing task. If the task is not offline, you must take it offline before deleting it.
   * 
   * @param tmpReq - DeleteBatchTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBatchTaskResponse
   */
  async deleteBatchTaskWithOptions(tmpReq: $_model.DeleteBatchTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBatchTaskResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteBatchTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBatchTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBatchTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBatchTaskResponse({}));
  }

  /**
   * Deletes an offline computing task. If the task is not offline, you must take it offline before deleting it.
   * 
   * @param request - DeleteBatchTaskRequest
   * @returns DeleteBatchTaskResponse
   */
  async deleteBatchTask(request: $_model.DeleteBatchTaskRequest): Promise<$_model.DeleteBatchTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBatchTaskWithOptions(request, runtime);
  }

  /**
   * Deletes a business filter. Available since version 6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified business filter. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impacts before proceeding. This operation applies to basic and composite business filters. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later instead of initiating the operation again.
   * 
   * @param request - DeleteBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBizConditionResponse
   */
  async deleteBizConditionWithOptions(request: $_model.DeleteBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBizConditionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizConditionId)) {
      query["BizConditionId"] = request.bizConditionId;
    }

    if (!$dara.isNull(request.deleteComment)) {
      query["DeleteComment"] = request.deleteComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBizConditionResponse({}));
  }

  /**
   * Deletes a business filter. Available since version 6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified business filter. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impacts before proceeding. This operation applies to basic and composite business filters. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later instead of initiating the operation again.
   * 
   * @param request - DeleteBizConditionRequest
   * @returns DeleteBizConditionResponse
   */
  async deleteBizCondition(request: $_model.DeleteBizConditionRequest): Promise<$_model.DeleteBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBizConditionWithOptions(request, runtime);
  }

  /**
   * Deletes a business entity.
   * 
   * @param request - DeleteBizEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBizEntityResponse
   */
  async deleteBizEntityWithOptions(request: $_model.DeleteBizEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBizEntityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizUnitId)) {
      query["BizUnitId"] = request.bizUnitId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBizEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBizEntityResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBizEntityResponse({}));
  }

  /**
   * Deletes a business entity.
   * 
   * @param request - DeleteBizEntityRequest
   * @returns DeleteBizEntityResponse
   */
  async deleteBizEntity(request: $_model.DeleteBizEntityRequest): Promise<$_model.DeleteBizEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBizEntityWithOptions(request, runtime);
  }

  /**
   * Deletes a business metric. Release version: v5.5.0.
   * 
   * @param tmpReq - DeleteBizMetricRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBizMetricResponse
   */
  async deleteBizMetricWithOptions(tmpReq: $_model.DeleteBizMetricRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBizMetricResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteBizMetricShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteBizMetricCommand)) {
      request.deleteBizMetricCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteBizMetricCommand, "DeleteBizMetricCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteBizMetricCommandShrink)) {
      body["DeleteBizMetricCommand"] = request.deleteBizMetricCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBizMetric",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBizMetricResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBizMetricResponse({}));
  }

  /**
   * Deletes a business metric. Release version: v5.5.0.
   * 
   * @param request - DeleteBizMetricRequest
   * @returns DeleteBizMetricResponse
   */
  async deleteBizMetric(request: $_model.DeleteBizMetricRequest): Promise<$_model.DeleteBizMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBizMetricWithOptions(request, runtime);
  }

  /**
   * Deletes a data block.
   * 
   * @param request - DeleteBizUnitRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBizUnitResponse
   */
  async deleteBizUnitWithOptions(request: $_model.DeleteBizUnitRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBizUnitResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBizUnit",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBizUnitResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBizUnitResponse({}));
  }

  /**
   * Deletes a data block.
   * 
   * @param request - DeleteBizUnitRequest
   * @returns DeleteBizUnitResponse
   */
  async deleteBizUnit(request: $_model.DeleteBizUnitRequest): Promise<$_model.DeleteBizUnitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBizUnitWithOptions(request, runtime);
  }

  /**
   * Deletes a cluster. Online version: v6.3.0.
   * 
   * @param request - DeleteComputeClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteComputeClusterResponse
   */
  async deleteComputeClusterWithOptions(request: $_model.DeleteComputeClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteComputeClusterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteComputeCluster",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteComputeClusterResponse>(await this.callApi(params, req, runtime), new $_model.DeleteComputeClusterResponse({}));
  }

  /**
   * Deletes a cluster. Online version: v6.3.0.
   * 
   * @param request - DeleteComputeClusterRequest
   * @returns DeleteComputeClusterResponse
   */
  async deleteComputeCluster(request: $_model.DeleteComputeClusterRequest): Promise<$_model.DeleteComputeClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteComputeClusterWithOptions(request, runtime);
  }

  /**
   * Deletes a compute source.
   * 
   * @param request - DeleteComputeSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteComputeSourceResponse
   */
  async deleteComputeSourceWithOptions(request: $_model.DeleteComputeSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteComputeSourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteComputeSource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteComputeSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteComputeSourceResponse({}));
  }

  /**
   * Deletes a compute source.
   * 
   * @param request - DeleteComputeSourceRequest
   * @returns DeleteComputeSourceResponse
   */
  async deleteComputeSource(request: $_model.DeleteComputeSourceRequest): Promise<$_model.DeleteComputeSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteComputeSourceWithOptions(request, runtime);
  }

  /**
   * Deletes a subject area.
   * 
   * @param request - DeleteDataDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataDomainResponse
   */
  async deleteDataDomainWithOptions(request: $_model.DeleteDataDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizUnitId)) {
      query["BizUnitId"] = request.bizUnitId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataDomain",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataDomainResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataDomainResponse({}));
  }

  /**
   * Deletes a subject area.
   * 
   * @param request - DeleteDataDomainRequest
   * @returns DeleteDataDomainResponse
   */
  async deleteDataDomain(request: $_model.DeleteDataDomainRequest): Promise<$_model.DeleteDataDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataDomainWithOptions(request, runtime);
  }

  /**
   * Deletes a data service application. Only super administrators, system administrators, or application owners can perform this operation. Online version: v6.0.0.
   * 
   * @param request - DeleteDataServiceAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataServiceAppResponse
   */
  async deleteDataServiceAppWithOptions(request: $_model.DeleteDataServiceAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataServiceAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataServiceApp",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataServiceAppResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataServiceAppResponse({}));
  }

  /**
   * Deletes a data service application. Only super administrators, system administrators, or application owners can perform this operation. Online version: v6.0.0.
   * 
   * @param request - DeleteDataServiceAppRequest
   * @returns DeleteDataServiceAppResponse
   */
  async deleteDataServiceApp(request: $_model.DeleteDataServiceAppRequest): Promise<$_model.DeleteDataServiceAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataServiceAppWithOptions(request, runtime);
  }

  /**
   * Deletes a data service application group. Only super administrators and system administrators can perform this operation. Online version: v6.0.0.
   * 
   * @param request - DeleteDataServiceAppGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataServiceAppGroupResponse
   */
  async deleteDataServiceAppGroupWithOptions(request: $_model.DeleteDataServiceAppGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataServiceAppGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataServiceAppGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataServiceAppGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataServiceAppGroupResponse({}));
  }

  /**
   * Deletes a data service application group. Only super administrators and system administrators can perform this operation. Online version: v6.0.0.
   * 
   * @param request - DeleteDataServiceAppGroupRequest
   * @returns DeleteDataServiceAppGroupResponse
   */
  async deleteDataServiceAppGroup(request: $_model.DeleteDataServiceAppGroupRequest): Promise<$_model.DeleteDataServiceAppGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataServiceAppGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a data source.
   * 
   * @param tmpReq - DeleteDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataSourceResponse
   */
  async deleteDataSourceWithOptions(tmpReq: $_model.DeleteDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataSourceResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteDataSourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataSource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataSourceResponse({}));
  }

  /**
   * Deletes a data source.
   * 
   * @param request - DeleteDataSourceRequest
   * @returns DeleteDataSourceResponse
   */
  async deleteDataSource(request: $_model.DeleteDataSourceRequest): Promise<$_model.DeleteDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataSourceWithOptions(request, runtime);
  }

  /**
   * Deletes a dataset. Release version: v6.2.0.
   * 
   * @param request - DeleteDatasetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDatasetResponse
   */
  async deleteDatasetWithOptions(request: $_model.DeleteDatasetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDatasetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataset",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDatasetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDatasetResponse({}));
  }

  /**
   * Deletes a dataset. Release version: v6.2.0.
   * 
   * @param request - DeleteDatasetRequest
   * @returns DeleteDatasetResponse
   */
  async deleteDataset(request: $_model.DeleteDatasetRequest): Promise<$_model.DeleteDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDatasetWithOptions(request, runtime);
  }

  /**
   * Deletes derived metrics. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of the specified derived metrics. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target IDs and downstream impacts before proceeding. You can process multiple derived metrics in the same project at a time, but registered and attached metrics are not supported. Check the results of each item based on the ModelId in the returned details. A successful call only indicates that the request is accepted. To query the result, pass the original Data.SubmissionId to GetModelAsyncResult along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later and do not initiate the operation repeatedly.
   * 
   * @param tmpReq - DeleteDerivedIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDerivedIndexResponse
   */
  async deleteDerivedIndexWithOptions(tmpReq: $_model.DeleteDerivedIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDerivedIndexResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteDerivedIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDerivedIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDerivedIndexResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDerivedIndexResponse({}));
  }

  /**
   * Deletes derived metrics. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of the specified derived metrics. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target IDs and downstream impacts before proceeding. You can process multiple derived metrics in the same project at a time, but registered and attached metrics are not supported. Check the results of each item based on the ModelId in the returned details. A successful call only indicates that the request is accepted. To query the result, pass the original Data.SubmissionId to GetModelAsyncResult along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later and do not initiate the operation repeatedly.
   * 
   * @param request - DeleteDerivedIndexRequest
   * @returns DeleteDerivedIndexResponse
   */
  async deleteDerivedIndex(request: $_model.DeleteDerivedIndexRequest): Promise<$_model.DeleteDerivedIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDerivedIndexWithOptions(request, runtime);
  }

  /**
   * Deletes a dimension table. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified dimension table. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impacts before proceeding. This operation applies to common, enumeration, and virtual dimensions. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later instead of initiating the operation again.
   * 
   * @param request - DeleteDimTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDimTableResponse
   */
  async deleteDimTableWithOptions(request: $_model.DeleteDimTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDimTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deleteComment)) {
      query["DeleteComment"] = request.deleteComment;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDimTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDimTableResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDimTableResponse({}));
  }

  /**
   * Deletes a dimension table. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified dimension table. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impacts before proceeding. This operation applies to common, enumeration, and virtual dimensions. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later instead of initiating the operation again.
   * 
   * @param request - DeleteDimTableRequest
   * @returns DeleteDimTableResponse
   */
  async deleteDimTable(request: $_model.DeleteDimTableRequest): Promise<$_model.DeleteDimTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDimTableWithOptions(request, runtime);
  }

  /**
   * Deletes a folder in the menu tree.
   * 
   * @param request - DeleteDirectoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDirectoryResponse
   */
  async deleteDirectoryWithOptions(request: $_model.DeleteDirectoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDirectoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDirectory",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDirectoryResponse({}));
  }

  /**
   * Deletes a folder in the menu tree.
   * 
   * @param request - DeleteDirectoryRequest
   * @returns DeleteDirectoryResponse
   */
  async deleteDirectory(request: $_model.DeleteDirectoryRequest): Promise<$_model.DeleteDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDirectoryWithOptions(request, runtime);
  }

  /**
   * Deletes a fact table. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified fact table. If a submitted version exists, it is also taken offline without the need to call the offline API first. Confirm the target ID and downstream impacts before proceeding. This operation applies to logical fact tables. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later instead of initiating the operation repeatedly.
   * 
   * @param request - DeleteFactTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteFactTableResponse
   */
  async deleteFactTableWithOptions(request: $_model.DeleteFactTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteFactTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deleteComment)) {
      query["DeleteComment"] = request.deleteComment;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteFactTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteFactTableResponse>(await this.callApi(params, req, runtime), new $_model.DeleteFactTableResponse({}));
  }

  /**
   * Deletes a fact table. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified fact table. If a submitted version exists, it is also taken offline without the need to call the offline API first. Confirm the target ID and downstream impacts before proceeding. This operation applies to logical fact tables. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId as is to GetModelAsyncResult, using the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later instead of initiating the operation repeatedly.
   * 
   * @param request - DeleteFactTableRequest
   * @returns DeleteFactTableResponse
   */
  async deleteFactTable(request: $_model.DeleteFactTableRequest): Promise<$_model.DeleteFactTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteFactTableWithOptions(request, runtime);
  }

  /**
   * Deletes an entity record. Available since version 6.1.1.
   * 
   * @param request - DeleteKgEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteKgEntityResponse
   */
  async deleteKgEntityWithOptions(request: $_model.DeleteKgEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteKgEntityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.entityId)) {
      query["EntityId"] = request.entityId;
    }

    if (!$dara.isNull(request.entityType)) {
      query["EntityType"] = request.entityType;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteKgEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteKgEntityResponse>(await this.callApi(params, req, runtime), new $_model.DeleteKgEntityResponse({}));
  }

  /**
   * Deletes an entity record. Available since version 6.1.1.
   * 
   * @param request - DeleteKgEntityRequest
   * @returns DeleteKgEntityResponse
   */
  async deleteKgEntity(request: $_model.DeleteKgEntityRequest): Promise<$_model.DeleteKgEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteKgEntityWithOptions(request, runtime);
  }

  /**
   * Deletes a relationship record. Online version: v6.1.1.
   * 
   * @param request - DeleteKgRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteKgRelationResponse
   */
  async deleteKgRelationWithOptions(request: $_model.DeleteKgRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteKgRelationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.relationId)) {
      query["RelationId"] = request.relationId;
    }

    if (!$dara.isNull(request.relationType)) {
      query["RelationType"] = request.relationType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteKgRelation",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteKgRelationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteKgRelationResponse({}));
  }

  /**
   * Deletes a relationship record. Online version: v6.1.1.
   * 
   * @param request - DeleteKgRelationRequest
   * @returns DeleteKgRelationResponse
   */
  async deleteKgRelation(request: $_model.DeleteKgRelationRequest): Promise<$_model.DeleteKgRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteKgRelationWithOptions(request, runtime);
  }

  /**
   * Deletes a project. This applies to both Basic and Dev-Prod projects.
   * 
   * @param request - DeleteProjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProjectResponse
   */
  async deleteProjectWithOptions(request: $_model.DeleteProjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProjectResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProjectResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProjectResponse({}));
  }

  /**
   * Deletes a project. This applies to both Basic and Dev-Prod projects.
   * 
   * @param request - DeleteProjectRequest
   * @returns DeleteProjectResponse
   */
  async deleteProject(request: $_model.DeleteProjectRequest): Promise<$_model.DeleteProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProjectWithOptions(request, runtime);
  }

  /**
   * Deletes quality rule objects in batches. Released in version 5.4.2.
   * 
   * @param tmpReq - DeleteQualityRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteQualityRulesResponse
   */
  async deleteQualityRulesWithOptions(tmpReq: $_model.DeleteQualityRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteQualityRulesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteQualityRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteQualityRules",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteQualityRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteQualityRulesResponse({}));
  }

  /**
   * Deletes quality rule objects in batches. Released in version 5.4.2.
   * 
   * @param request - DeleteQualityRulesRequest
   * @returns DeleteQualityRulesResponse
   */
  async deleteQualityRules(request: $_model.DeleteQualityRulesRequest): Promise<$_model.DeleteQualityRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteQualityRulesWithOptions(request, runtime);
  }

  /**
   * Deletes multiple quality scheduling objects. Release version: v5.4.2.
   * 
   * @param tmpReq - DeleteQualitySchedulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteQualitySchedulesResponse
   */
  async deleteQualitySchedulesWithOptions(tmpReq: $_model.DeleteQualitySchedulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteQualitySchedulesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteQualitySchedulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteQualitySchedules",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteQualitySchedulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteQualitySchedulesResponse({}));
  }

  /**
   * Deletes multiple quality scheduling objects. Release version: v5.4.2.
   * 
   * @param request - DeleteQualitySchedulesRequest
   * @returns DeleteQualitySchedulesResponse
   */
  async deleteQualitySchedules(request: $_model.DeleteQualitySchedulesRequest): Promise<$_model.DeleteQualitySchedulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteQualitySchedulesWithOptions(request, runtime);
  }

  /**
   * Deletes quality template objects in batches. Available since version v5.4.2.
   * 
   * @param tmpReq - DeleteQualityTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteQualityTemplatesResponse
   */
  async deleteQualityTemplatesWithOptions(tmpReq: $_model.DeleteQualityTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteQualityTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteQualityTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteQualityTemplates",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteQualityTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteQualityTemplatesResponse({}));
  }

  /**
   * Deletes quality template objects in batches. Available since version v5.4.2.
   * 
   * @param request - DeleteQualityTemplatesRequest
   * @returns DeleteQualityTemplatesResponse
   */
  async deleteQualityTemplates(request: $_model.DeleteQualityTemplatesRequest): Promise<$_model.DeleteQualityTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteQualityTemplatesWithOptions(request, runtime);
  }

  /**
   * Deletes quality monitored objects in batches. Release version: v5.4.2.
   * 
   * @param tmpReq - DeleteQualityWatchesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteQualityWatchesResponse
   */
  async deleteQualityWatchesWithOptions(tmpReq: $_model.DeleteQualityWatchesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteQualityWatchesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteQualityWatchesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteQualityWatches",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteQualityWatchesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteQualityWatchesResponse({}));
  }

  /**
   * Deletes quality monitored objects in batches. Release version: v5.4.2.
   * 
   * @param request - DeleteQualityWatchesRequest
   * @returns DeleteQualityWatchesResponse
   */
  async deleteQualityWatches(request: $_model.DeleteQualityWatchesRequest): Promise<$_model.DeleteQualityWatchesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteQualityWatchesWithOptions(request, runtime);
  }

  /**
   * Deletes registered lineage. Available since version 5.4.0.
   * 
   * @param tmpReq - DeleteRegisterLineageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRegisterLineageResponse
   */
  async deleteRegisterLineageWithOptions(tmpReq: $_model.DeleteRegisterLineageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRegisterLineageResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteRegisterLineageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteRegisterLineageCommand)) {
      request.deleteRegisterLineageCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteRegisterLineageCommand, "DeleteRegisterLineageCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteRegisterLineageCommandShrink)) {
      body["DeleteRegisterLineageCommand"] = request.deleteRegisterLineageCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRegisterLineage",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRegisterLineageResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRegisterLineageResponse({}));
  }

  /**
   * Deletes registered lineage. Available since version 5.4.0.
   * 
   * @param request - DeleteRegisterLineageRequest
   * @returns DeleteRegisterLineageResponse
   */
  async deleteRegisterLineage(request: $_model.DeleteRegisterLineageRequest): Promise<$_model.DeleteRegisterLineageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteRegisterLineageWithOptions(request, runtime);
  }

  /**
   * Deletes a resource file.
   * 
   * @param request - DeleteResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceResponse
   */
  async deleteResourceWithOptions(request: $_model.DeleteResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.comment)) {
      query["Comment"] = request.comment;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceResponse({}));
  }

  /**
   * Deletes a resource file.
   * 
   * @param request - DeleteResourceRequest
   * @returns DeleteResourceResponse
   */
  async deleteResource(request: $_model.DeleteResourceRequest): Promise<$_model.DeleteResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResourceWithOptions(request, runtime);
  }

  /**
   * Deletes a resource file in a specified environment.
   * 
   * @remarks
   * Deletes a resource file in a project. You can use the Env parameter to specify whether to delete the resource file in the development environment (DEV) or production environment (PROD). If this parameter is not specified, the system executes the deletion based on the default environment logic of the project.
   * 
   * @param request - DeleteResourceWithEnvRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceWithEnvResponse
   */
  async deleteResourceWithEnvWithOptions(request: $_model.DeleteResourceWithEnvRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceWithEnvResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.comment)) {
      query["Comment"] = request.comment;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceWithEnv",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceWithEnvResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceWithEnvResponse({}));
  }

  /**
   * Deletes a resource file in a specified environment.
   * 
   * @remarks
   * Deletes a resource file in a project. You can use the Env parameter to specify whether to delete the resource file in the development environment (DEV) or production environment (PROD). If this parameter is not specified, the system executes the deletion based on the default environment logic of the project.
   * 
   * @param request - DeleteResourceWithEnvRequest
   * @returns DeleteResourceWithEnvResponse
   */
  async deleteResourceWithEnv(request: $_model.DeleteResourceWithEnvRequest): Promise<$_model.DeleteResourceWithEnvResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResourceWithEnvWithOptions(request, runtime);
  }

  /**
   * Deletes row-level permissions.
   * 
   * @param tmpReq - DeleteRowPermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRowPermissionResponse
   */
  async deleteRowPermissionWithOptions(tmpReq: $_model.DeleteRowPermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRowPermissionResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteRowPermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteRowPermissionCommand)) {
      request.deleteRowPermissionCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteRowPermissionCommand, "DeleteRowPermissionCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteRowPermissionCommandShrink)) {
      body["DeleteRowPermissionCommand"] = request.deleteRowPermissionCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRowPermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRowPermissionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRowPermissionResponse({}));
  }

  /**
   * Deletes row-level permissions.
   * 
   * @param request - DeleteRowPermissionRequest
   * @returns DeleteRowPermissionResponse
   */
  async deleteRowPermission(request: $_model.DeleteRowPermissionRequest): Promise<$_model.DeleteRowPermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteRowPermissionWithOptions(request, runtime);
  }

  /**
   * Deletes a data category. Released in version v5.4.2.
   * 
   * @param tmpReq - DeleteSecurityClassifyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityClassifyResponse
   */
  async deleteSecurityClassifyWithOptions(tmpReq: $_model.DeleteSecurityClassifyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityClassifyResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteSecurityClassifyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityClassify",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityClassifyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityClassifyResponse({}));
  }

  /**
   * Deletes a data category. Released in version v5.4.2.
   * 
   * @param request - DeleteSecurityClassifyRequest
   * @returns DeleteSecurityClassifyResponse
   */
  async deleteSecurityClassify(request: $_model.DeleteSecurityClassifyRequest): Promise<$_model.DeleteSecurityClassifyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityClassifyWithOptions(request, runtime);
  }

  /**
   * Deletes a data classification catalog. Available since version v5.4.2.
   * 
   * @param tmpReq - DeleteSecurityClassifyCatalogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityClassifyCatalogResponse
   */
  async deleteSecurityClassifyCatalogWithOptions(tmpReq: $_model.DeleteSecurityClassifyCatalogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityClassifyCatalogResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteSecurityClassifyCatalogShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityClassifyCatalog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityClassifyCatalogResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityClassifyCatalogResponse({}));
  }

  /**
   * Deletes a data classification catalog. Available since version v5.4.2.
   * 
   * @param request - DeleteSecurityClassifyCatalogRequest
   * @returns DeleteSecurityClassifyCatalogResponse
   */
  async deleteSecurityClassifyCatalog(request: $_model.DeleteSecurityClassifyCatalogRequest): Promise<$_model.DeleteSecurityClassifyCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityClassifyCatalogWithOptions(request, runtime);
  }

  /**
   * Deletes security identification results in batches. Released in version 5.4.2.
   * 
   * @param tmpReq - DeleteSecurityIdentifyResultsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityIdentifyResultsResponse
   */
  async deleteSecurityIdentifyResultsWithOptions(tmpReq: $_model.DeleteSecurityIdentifyResultsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityIdentifyResultsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteSecurityIdentifyResultsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityIdentifyResults",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityIdentifyResultsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityIdentifyResultsResponse({}));
  }

  /**
   * Deletes security identification results in batches. Released in version 5.4.2.
   * 
   * @param request - DeleteSecurityIdentifyResultsRequest
   * @returns DeleteSecurityIdentifyResultsResponse
   */
  async deleteSecurityIdentifyResults(request: $_model.DeleteSecurityIdentifyResultsRequest): Promise<$_model.DeleteSecurityIdentifyResultsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityIdentifyResultsWithOptions(request, runtime);
  }

  /**
   * Deletes a data classification level. Released in version 5.4.2.
   * 
   * @param tmpReq - DeleteSecurityLevelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityLevelResponse
   */
  async deleteSecurityLevelWithOptions(tmpReq: $_model.DeleteSecurityLevelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityLevelResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteSecurityLevelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityLevel",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityLevelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityLevelResponse({}));
  }

  /**
   * Deletes a data classification level. Released in version 5.4.2.
   * 
   * @param request - DeleteSecurityLevelRequest
   * @returns DeleteSecurityLevelResponse
   */
  async deleteSecurityLevel(request: $_model.DeleteSecurityLevelRequest): Promise<$_model.DeleteSecurityLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityLevelWithOptions(request, runtime);
  }

  /**
   * Deletes a standard. Release version: v5.4.2.
   * 
   * @param tmpReq - DeleteStandardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardResponse
   */
  async deleteStandardWithOptions(tmpReq: $_model.DeleteStandardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteStandardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandard",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardResponse({}));
  }

  /**
   * Deletes a standard. Release version: v5.4.2.
   * 
   * @param request - DeleteStandardRequest
   * @returns DeleteStandardResponse
   */
  async deleteStandard(request: $_model.DeleteStandardRequest): Promise<$_model.DeleteStandardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardWithOptions(request, runtime);
  }

  /**
   * Deletes invalid mapping relationships. Released in version v5.4.2.
   * 
   * @param tmpReq - DeleteStandardInValidMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardInValidMappingResponse
   */
  async deleteStandardInValidMappingWithOptions(tmpReq: $_model.DeleteStandardInValidMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardInValidMappingResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteStandardInValidMappingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandardInValidMapping",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardInValidMappingResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardInValidMappingResponse({}));
  }

  /**
   * Deletes invalid mapping relationships. Released in version v5.4.2.
   * 
   * @param request - DeleteStandardInValidMappingRequest
   * @returns DeleteStandardInValidMappingResponse
   */
  async deleteStandardInValidMapping(request: $_model.DeleteStandardInValidMappingRequest): Promise<$_model.DeleteStandardInValidMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardInValidMappingWithOptions(request, runtime);
  }

  /**
   * Deletes a data standard lookup table. Released in version 5.4.2.
   * 
   * @param request - DeleteStandardLookupTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardLookupTableResponse
   */
  async deleteStandardLookupTableWithOptions(request: $_model.DeleteStandardLookupTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardLookupTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandardLookupTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardLookupTableResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardLookupTableResponse({}));
  }

  /**
   * Deletes a data standard lookup table. Released in version 5.4.2.
   * 
   * @param request - DeleteStandardLookupTableRequest
   * @returns DeleteStandardLookupTableResponse
   */
  async deleteStandardLookupTable(request: $_model.DeleteStandardLookupTableRequest): Promise<$_model.DeleteStandardLookupTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardLookupTableWithOptions(request, runtime);
  }

  /**
   * Deletes standard associations in batches. Available since version 5.4.2.
   * 
   * @param tmpReq - DeleteStandardRelationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardRelationsResponse
   */
  async deleteStandardRelationsWithOptions(tmpReq: $_model.DeleteStandardRelationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardRelationsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteStandardRelationsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandardRelations",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardRelationsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardRelationsResponse({}));
  }

  /**
   * Deletes standard associations in batches. Available since version 5.4.2.
   * 
   * @param request - DeleteStandardRelationsRequest
   * @returns DeleteStandardRelationsResponse
   */
  async deleteStandardRelations(request: $_model.DeleteStandardRelationsRequest): Promise<$_model.DeleteStandardRelationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardRelationsWithOptions(request, runtime);
  }

  /**
   * Deletes a standard set. Release version: v5.4.2.
   * 
   * @param request - DeleteStandardSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardSetResponse
   */
  async deleteStandardSetWithOptions(request: $_model.DeleteStandardSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardSetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandardSet",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardSetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardSetResponse({}));
  }

  /**
   * Deletes a standard set. Release version: v5.4.2.
   * 
   * @param request - DeleteStandardSetRequest
   * @returns DeleteStandardSetResponse
   */
  async deleteStandardSet(request: $_model.DeleteStandardSetRequest): Promise<$_model.DeleteStandardSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardSetWithOptions(request, runtime);
  }

  /**
   * Deletes valid mapping relationships. Release version: v5.4.2.
   * 
   * @param tmpReq - DeleteStandardValidMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardValidMappingResponse
   */
  async deleteStandardValidMappingWithOptions(tmpReq: $_model.DeleteStandardValidMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardValidMappingResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteStandardValidMappingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deleteCommand)) {
      request.deleteCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deleteCommand, "DeleteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteCommandShrink)) {
      body["DeleteCommand"] = request.deleteCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandardValidMapping",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardValidMappingResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardValidMappingResponse({}));
  }

  /**
   * Deletes valid mapping relationships. Release version: v5.4.2.
   * 
   * @param request - DeleteStandardValidMappingRequest
   * @returns DeleteStandardValidMappingResponse
   */
  async deleteStandardValidMapping(request: $_model.DeleteStandardValidMappingRequest): Promise<$_model.DeleteStandardValidMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardValidMappingWithOptions(request, runtime);
  }

  /**
   * Deletes a data standard word root. Release version: v5.4.2.
   * 
   * @param request - DeleteStandardWordRootRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStandardWordRootResponse
   */
  async deleteStandardWordRootWithOptions(request: $_model.DeleteStandardWordRootRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStandardWordRootResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStandardWordRoot",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStandardWordRootResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStandardWordRootResponse({}));
  }

  /**
   * Deletes a data standard word root. Release version: v5.4.2.
   * 
   * @param request - DeleteStandardWordRootRequest
   * @returns DeleteStandardWordRootResponse
   */
  async deleteStandardWordRoot(request: $_model.DeleteStandardWordRootRequest): Promise<$_model.DeleteStandardWordRootResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStandardWordRootWithOptions(request, runtime);
  }

  /**
   * Deletes an aggregate table. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified aggregate table. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impact before proceeding. Use ListSummaryTables or GetSummaryTable to confirm the ProjectId and ModelId. A successful call only indicates that the request is accepted. Pass the Data.SubmissionId as is to GetModelAsyncResult along with the same tenant, operating user, and ProjectId to query the result. If the status is RUNNING, query again later and do not repeat the operation.
   * 
   * @param request - DeleteSummaryTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSummaryTableResponse
   */
  async deleteSummaryTableWithOptions(request: $_model.DeleteSummaryTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSummaryTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deleteComment)) {
      query["DeleteComment"] = request.deleteComment;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSummaryTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSummaryTableResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSummaryTableResponse({}));
  }

  /**
   * Deletes an aggregate table. Available since v6.5.0.
   * 
   * @remarks
   * Deletes the draft and submitted versions of a specified aggregate table. If a submitted version exists, it is also taken offline without the need to call the offline API first. Verify the target ID and downstream impact before proceeding. Use ListSummaryTables or GetSummaryTable to confirm the ProjectId and ModelId. A successful call only indicates that the request is accepted. Pass the Data.SubmissionId as is to GetModelAsyncResult along with the same tenant, operating user, and ProjectId to query the result. If the status is RUNNING, query again later and do not repeat the operation.
   * 
   * @param request - DeleteSummaryTableRequest
   * @returns DeleteSummaryTableResponse
   */
  async deleteSummaryTable(request: $_model.DeleteSummaryTableRequest): Promise<$_model.DeleteSummaryTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSummaryTableWithOptions(request, runtime);
  }

  /**
   * Deletes a custom function.
   * 
   * @param request - DeleteUdfRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUdfResponse
   */
  async deleteUdfWithOptions(request: $_model.DeleteUdfRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUdfResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.comment)) {
      query["Comment"] = request.comment;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUdf",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUdfResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUdfResponse({}));
  }

  /**
   * Deletes a custom function.
   * 
   * @param request - DeleteUdfRequest
   * @returns DeleteUdfResponse
   */
  async deleteUdf(request: $_model.DeleteUdfRequest): Promise<$_model.DeleteUdfResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUdfWithOptions(request, runtime);
  }

  /**
   * Deletes a user group.
   * 
   * @param request - DeleteUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserGroupResponse
   */
  async deleteUserGroupWithOptions(request: $_model.DeleteUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.userGroupId)) {
      query["UserGroupId"] = request.userGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUserGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUserGroupResponse({}));
  }

  /**
   * Deletes a user group.
   * 
   * @param request - DeleteUserGroupRequest
   * @returns DeleteUserGroupResponse
   */
  async deleteUserGroup(request: $_model.DeleteUserGroupRequest): Promise<$_model.DeleteUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUserGroupWithOptions(request, runtime);
  }

  /**
   * Executes a custom Cypher query. Available since v6.2.0.
   * 
   * @param tmpReq - ExecKgCypherRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecKgCypherResponse
   */
  async execKgCypherWithOptions(tmpReq: $_model.ExecKgCypherRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecKgCypherResponse> {
    tmpReq.validate();
    let request = new $_model.ExecKgCypherShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.execCommand)) {
      request.execCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.execCommand, "ExecCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.execCommandShrink)) {
      body["ExecCommand"] = request.execCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecKgCypher",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecKgCypherResponse>(await this.callApi(params, req, runtime), new $_model.ExecKgCypherResponse({}));
  }

  /**
   * Executes a custom Cypher query. Available since v6.2.0.
   * 
   * @param request - ExecKgCypherRequest
   * @returns ExecKgCypherResponse
   */
  async execKgCypher(request: $_model.ExecKgCypherRequest): Promise<$_model.ExecKgCypherResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.execKgCypherWithOptions(request, runtime);
  }

  /**
   * Executes a custom Cypher query. Available since v6.3.0.
   * 
   * @param tmpReq - ExecKgGremlinRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecKgGremlinResponse
   */
  async execKgGremlinWithOptions(tmpReq: $_model.ExecKgGremlinRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecKgGremlinResponse> {
    tmpReq.validate();
    let request = new $_model.ExecKgGremlinShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.execCommand)) {
      request.execCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.execCommand, "ExecCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.execCommandShrink)) {
      body["ExecCommand"] = request.execCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecKgGremlin",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecKgGremlinResponse>(await this.callApi(params, req, runtime), new $_model.ExecKgGremlinResponse({}));
  }

  /**
   * Executes a custom Cypher query. Available since v6.3.0.
   * 
   * @param request - ExecKgGremlinRequest
   * @returns ExecKgGremlinResponse
   */
  async execKgGremlin(request: $_model.ExecKgGremlinRequest): Promise<$_model.ExecKgGremlinResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.execKgGremlinWithOptions(request, runtime);
  }

  /**
   * Executes an ad hoc query task.
   * 
   * @param tmpReq - ExecuteAdHocTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteAdHocTaskResponse
   */
  async executeAdHocTaskWithOptions(tmpReq: $_model.ExecuteAdHocTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteAdHocTaskResponse> {
    tmpReq.validate();
    let request = new $_model.ExecuteAdHocTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.executeCommand)) {
      request.executeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.executeCommand, "ExecuteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.executeCommandShrink)) {
      body["ExecuteCommand"] = request.executeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteAdHocTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteAdHocTaskResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteAdHocTaskResponse({}));
  }

  /**
   * Executes an ad hoc query task.
   * 
   * @param request - ExecuteAdHocTaskRequest
   * @returns ExecuteAdHocTaskResponse
   */
  async executeAdHocTask(request: $_model.ExecuteAdHocTaskRequest): Promise<$_model.ExecuteAdHocTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeAdHocTaskWithOptions(request, runtime);
  }

  /**
   * Executes a table creation statement on a data source or compute source in a specified environment, allowing you to specify the execution engine and lake table format.
   * 
   * @param tmpReq - ExecuteDDLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteDDLResponse
   */
  async executeDDLWithOptions(tmpReq: $_model.ExecuteDDLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteDDLResponse> {
    tmpReq.validate();
    let request = new $_model.ExecuteDDLShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.DDLCommand)) {
      request.DDLCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.DDLCommand, "DDLCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.DDLCommandShrink)) {
      body["DDLCommand"] = request.DDLCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteDDL",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteDDLResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteDDLResponse({}));
  }

  /**
   * Executes a table creation statement on a data source or compute source in a specified environment, allowing you to specify the execution engine and lake table format.
   * 
   * @param request - ExecuteDDLRequest
   * @returns ExecuteDDLResponse
   */
  async executeDDL(request: $_model.ExecuteDDLRequest): Promise<$_model.ExecuteDDLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeDDLWithOptions(request, runtime);
  }

  /**
   * Runs a manually scheduled node.
   * 
   * @param tmpReq - ExecuteManualNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteManualNodeResponse
   */
  async executeManualNodeWithOptions(tmpReq: $_model.ExecuteManualNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteManualNodeResponse> {
    tmpReq.validate();
    let request = new $_model.ExecuteManualNodeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.executeCommand)) {
      request.executeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.executeCommand, "ExecuteCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.executeCommandShrink)) {
      body["ExecuteCommand"] = request.executeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteManualNode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteManualNodeResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteManualNodeResponse({}));
  }

  /**
   * Runs a manually scheduled node.
   * 
   * @param request - ExecuteManualNodeRequest
   * @returns ExecuteManualNodeResponse
   */
  async executeManualNode(request: $_model.ExecuteManualNodeRequest): Promise<$_model.ExecuteManualNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeManualNodeWithOptions(request, runtime);
  }

  /**
   * Runs a trigger node.
   * 
   * @param request - ExecuteTriggerNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteTriggerNodeResponse
   */
  async executeTriggerNodeWithOptions(request: $_model.ExecuteTriggerNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteTriggerNodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizDate)) {
      query["BizDate"] = request.bizDate;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.index)) {
      query["Index"] = request.index;
    }

    if (!$dara.isNull(request.nodeId)) {
      query["NodeId"] = request.nodeId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteTriggerNode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteTriggerNodeResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteTriggerNodeResponse({}));
  }

  /**
   * Runs a trigger node.
   * 
   * @param request - ExecuteTriggerNodeRequest
   * @returns ExecuteTriggerNodeResponse
   */
  async executeTriggerNode(request: $_model.ExecuteTriggerNodeRequest): Promise<$_model.ExecuteTriggerNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeTriggerNodeWithOptions(request, runtime);
  }

  /**
   * Exports the metadata definition of a knowledge graph. Release version: v6.1.1.
   * 
   * @param request - ExportKgSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportKgSchemaResponse
   */
  async exportKgSchemaWithOptions(request: $_model.ExportKgSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExportKgSchemaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.outputFormat)) {
      query["OutputFormat"] = request.outputFormat;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportKgSchema",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportKgSchemaResponse>(await this.callApi(params, req, runtime), new $_model.ExportKgSchemaResponse({}));
  }

  /**
   * Exports the metadata definition of a knowledge graph. Release version: v6.1.1.
   * 
   * @param request - ExportKgSchemaRequest
   * @returns ExportKgSchemaResponse
   */
  async exportKgSchema(request: $_model.ExportKgSchemaRequest): Promise<$_model.ExportKgSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.exportKgSchemaWithOptions(request, runtime);
  }

  /**
   * Reruns downstream nodes to repair pipeline data. Supports forced reruns. Impact: incurs computing costs and affects data output.
   * 
   * @param tmpReq - FixDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FixDataResponse
   */
  async fixDataWithOptions(tmpReq: $_model.FixDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FixDataResponse> {
    tmpReq.validate();
    let request = new $_model.FixDataShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.fixDataCommand)) {
      request.fixDataCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.fixDataCommand, "FixDataCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fixDataCommandShrink)) {
      body["FixDataCommand"] = request.fixDataCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FixData",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FixDataResponse>(await this.callApi(params, req, runtime), new $_model.FixDataResponse({}));
  }

  /**
   * Reruns downstream nodes to repair pipeline data. Supports forced reruns. Impact: incurs computing costs and affects data output.
   * 
   * @param request - FixDataRequest
   * @returns FixDataResponse
   */
  async fixData(request: $_model.FixDataRequest): Promise<$_model.FixDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.fixDataWithOptions(request, runtime);
  }

  /**
   * Retrieves all authorized accounts for a row-level permission by using the row-level permission ID.
   * 
   * @param tmpReq - GetAccountByRowPermissionIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAccountByRowPermissionIdResponse
   */
  async getAccountByRowPermissionIdWithOptions(tmpReq: $_model.GetAccountByRowPermissionIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAccountByRowPermissionIdResponse> {
    tmpReq.validate();
    let request = new $_model.GetAccountByRowPermissionIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.getAccountByRowPermissionIdQuery)) {
      request.getAccountByRowPermissionIdQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.getAccountByRowPermissionIdQuery, "GetAccountByRowPermissionIdQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.getAccountByRowPermissionIdQueryShrink)) {
      body["GetAccountByRowPermissionIdQuery"] = request.getAccountByRowPermissionIdQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAccountByRowPermissionId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAccountByRowPermissionIdResponse>(await this.callApi(params, req, runtime), new $_model.GetAccountByRowPermissionIdResponse({}));
  }

  /**
   * Retrieves all authorized accounts for a row-level permission by using the row-level permission ID.
   * 
   * @param request - GetAccountByRowPermissionIdRequest
   * @returns GetAccountByRowPermissionIdResponse
   */
  async getAccountByRowPermissionId(request: $_model.GetAccountByRowPermissionIdRequest): Promise<$_model.GetAccountByRowPermissionIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAccountByRowPermissionIdWithOptions(request, runtime);
  }

  /**
   * Queries ad hoc query files in the directory tree.
   * 
   * @param request - GetAdHocFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAdHocFileResponse
   */
  async getAdHocFileWithOptions(request: $_model.GetAdHocFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAdHocFileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAdHocFile",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAdHocFileResponse>(await this.callApi(params, req, runtime), new $_model.GetAdHocFileResponse({}));
  }

  /**
   * Queries ad hoc query files in the directory tree.
   * 
   * @param request - GetAdHocFileRequest
   * @returns GetAdHocFileResponse
   */
  async getAdHocFile(request: $_model.GetAdHocFileRequest): Promise<$_model.GetAdHocFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAdHocFileWithOptions(request, runtime);
  }

  /**
   * Retrieves the execution logs of an ad-hoc query task.
   * 
   * @param request - GetAdHocTaskLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAdHocTaskLogResponse
   */
  async getAdHocTaskLogWithOptions(request: $_model.GetAdHocTaskLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAdHocTaskLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.offset)) {
      query["Offset"] = request.offset;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.subTaskId)) {
      query["SubTaskId"] = request.subTaskId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAdHocTaskLog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAdHocTaskLogResponse>(await this.callApi(params, req, runtime), new $_model.GetAdHocTaskLogResponse({}));
  }

  /**
   * Retrieves the execution logs of an ad-hoc query task.
   * 
   * @param request - GetAdHocTaskLogRequest
   * @returns GetAdHocTaskLogResponse
   */
  async getAdHocTaskLog(request: $_model.GetAdHocTaskLogRequest): Promise<$_model.GetAdHocTaskLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAdHocTaskLogWithOptions(request, runtime);
  }

  /**
   * Retrieves the execution results of an ad hoc query task.
   * 
   * @param request - GetAdHocTaskResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAdHocTaskResultResponse
   */
  async getAdHocTaskResultWithOptions(request: $_model.GetAdHocTaskResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAdHocTaskResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.subTaskId)) {
      query["SubTaskId"] = request.subTaskId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAdHocTaskResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAdHocTaskResultResponse>(await this.callApi(params, req, runtime), new $_model.GetAdHocTaskResultResponse({}));
  }

  /**
   * Retrieves the execution results of an ad hoc query task.
   * 
   * @param request - GetAdHocTaskResultRequest
   * @returns GetAdHocTaskResultResponse
   */
  async getAdHocTaskResult(request: $_model.GetAdHocTaskResultRequest): Promise<$_model.GetAdHocTaskResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAdHocTaskResultWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an alert event.
   * 
   * @param request - GetAlertEventRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertEventResponse
   */
  async getAlertEventWithOptions(request: $_model.GetAlertEventRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertEventResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertEvent",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertEventResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertEventResponse({}));
  }

  /**
   * Retrieves the details of an alert event.
   * 
   * @param request - GetAlertEventRequest
   * @returns GetAlertEventResponse
   */
  async getAlertEvent(request: $_model.GetAlertEventRequest): Promise<$_model.GetAlertEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAlertEventWithOptions(request, runtime);
  }

  /**
   * Queries the details of an approval task based on the approval flow ID, including the approval process steps. Available from version 6.4.0.
   * 
   * @param request - GetApprovalTaskDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApprovalTaskDetailResponse
   */
  async getApprovalTaskDetailWithOptions(request: $_model.GetApprovalTaskDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetApprovalTaskDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.flowId)) {
      query["FlowId"] = request.flowId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApprovalTaskDetail",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApprovalTaskDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetApprovalTaskDetailResponse({}));
  }

  /**
   * Queries the details of an approval task based on the approval flow ID, including the approval process steps. Available from version 6.4.0.
   * 
   * @param request - GetApprovalTaskDetailRequest
   * @returns GetApprovalTaskDetailResponse
   */
  async getApprovalTaskDetail(request: $_model.GetApprovalTaskDetailRequest): Promise<$_model.GetApprovalTaskDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getApprovalTaskDetailWithOptions(request, runtime);
  }

  /**
   * Queries asset property values. Online version: v6.3.0.
   * 
   * @param tmpReq - GetAssetAttributesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAssetAttributesResponse
   */
  async getAssetAttributesWithOptions(tmpReq: $_model.GetAssetAttributesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAssetAttributesResponse> {
    tmpReq.validate();
    let request = new $_model.GetAssetAttributesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.queryCommand)) {
      request.queryCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.queryCommand, "QueryCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.queryCommandShrink)) {
      body["QueryCommand"] = request.queryCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAssetAttributes",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAssetAttributesResponse>(await this.callApi(params, req, runtime), new $_model.GetAssetAttributesResponse({}));
  }

  /**
   * Queries asset property values. Online version: v6.3.0.
   * 
   * @param request - GetAssetAttributesRequest
   * @returns GetAssetAttributesResponse
   */
  async getAssetAttributes(request: $_model.GetAssetAttributesRequest): Promise<$_model.GetAssetAttributesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAssetAttributesWithOptions(request, runtime);
  }

  /**
   * Queries the mapping relationships based on the asset object GUID. Release version: v5.4.2.
   * 
   * @param tmpReq - GetAssetMappingRelationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAssetMappingRelationsResponse
   */
  async getAssetMappingRelationsWithOptions(tmpReq: $_model.GetAssetMappingRelationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAssetMappingRelationsResponse> {
    tmpReq.validate();
    let request = new $_model.GetAssetMappingRelationsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetMappingQuery)) {
      request.assetMappingQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetMappingQuery, "AssetMappingQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assetMappingQueryShrink)) {
      body["AssetMappingQuery"] = request.assetMappingQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAssetMappingRelations",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAssetMappingRelationsResponse>(await this.callApi(params, req, runtime), new $_model.GetAssetMappingRelationsResponse({}));
  }

  /**
   * Queries the mapping relationships based on the asset object GUID. Release version: v5.4.2.
   * 
   * @param request - GetAssetMappingRelationsRequest
   * @returns GetAssetMappingRelationsResponse
   */
  async getAssetMappingRelations(request: $_model.GetAssetMappingRelationsRequest): Promise<$_model.GetAssetMappingRelationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAssetMappingRelationsWithOptions(request, runtime);
  }

  /**
   * Queries asset property definitions. Online version: v6.3.0.
   * 
   * @param request - GetAssetTypeAttributeCodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAssetTypeAttributeCodesResponse
   */
  async getAssetTypeAttributeCodesWithOptions(request: $_model.GetAssetTypeAttributeCodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAssetTypeAttributeCodesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.assetType)) {
      query["AssetType"] = request.assetType;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAssetTypeAttributeCodes",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAssetTypeAttributeCodesResponse>(await this.callApi(params, req, runtime), new $_model.GetAssetTypeAttributeCodesResponse({}));
  }

  /**
   * Queries asset property definitions. Online version: v6.3.0.
   * 
   * @param request - GetAssetTypeAttributeCodesRequest
   * @returns GetAssetTypeAttributeCodesResponse
   */
  async getAssetTypeAttributeCodes(request: $_model.GetAssetTypeAttributeCodesRequest): Promise<$_model.GetAssetTypeAttributeCodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAssetTypeAttributeCodesWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an offline computing task.
   * 
   * @param request - GetBatchTaskInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchTaskInfoResponse
   */
  async getBatchTaskInfoWithOptions(request: $_model.GetBatchTaskInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchTaskInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.includeAllUpStreams)) {
      query["IncludeAllUpStreams"] = request.includeAllUpStreams;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchTaskInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchTaskInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchTaskInfoResponse({}));
  }

  /**
   * Retrieves the details of an offline computing task.
   * 
   * @param request - GetBatchTaskInfoRequest
   * @returns GetBatchTaskInfoResponse
   */
  async getBatchTaskInfo(request: $_model.GetBatchTaskInfoRequest): Promise<$_model.GetBatchTaskInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBatchTaskInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a specified version of an offline computing task.
   * 
   * @param request - GetBatchTaskInfoByVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchTaskInfoByVersionResponse
   */
  async getBatchTaskInfoByVersionWithOptions(request: $_model.GetBatchTaskInfoByVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchTaskInfoByVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchTaskInfoByVersion",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchTaskInfoByVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchTaskInfoByVersionResponse({}));
  }

  /**
   * Retrieves the details of a specified version of an offline computing task.
   * 
   * @param request - GetBatchTaskInfoByVersionRequest
   * @returns GetBatchTaskInfoByVersionResponse
   */
  async getBatchTaskInfoByVersion(request: $_model.GetBatchTaskInfoByVersionRequest): Promise<$_model.GetBatchTaskInfoByVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBatchTaskInfoByVersionWithOptions(request, runtime);
  }

  /**
   * Retrieves the custom lineage of an offline task.
   * 
   * @param request - GetBatchTaskUdfLineagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchTaskUdfLineagesResponse
   */
  async getBatchTaskUdfLineagesWithOptions(request: $_model.GetBatchTaskUdfLineagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchTaskUdfLineagesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchTaskUdfLineages",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchTaskUdfLineagesResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchTaskUdfLineagesResponse({}));
  }

  /**
   * Retrieves the custom lineage of an offline task.
   * 
   * @param request - GetBatchTaskUdfLineagesRequest
   * @returns GetBatchTaskUdfLineagesResponse
   */
  async getBatchTaskUdfLineages(request: $_model.GetBatchTaskUdfLineagesRequest): Promise<$_model.GetBatchTaskUdfLineagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBatchTaskUdfLineagesWithOptions(request, runtime);
  }

  /**
   * Queries a list of batch taskfile versions.
   * 
   * @param request - GetBatchTaskVersionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchTaskVersionsResponse
   */
  async getBatchTaskVersionsWithOptions(request: $_model.GetBatchTaskVersionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchTaskVersionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchTaskVersions",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchTaskVersionsResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchTaskVersionsResponse({}));
  }

  /**
   * Queries a list of batch taskfile versions.
   * 
   * @param request - GetBatchTaskVersionsRequest
   * @returns GetBatchTaskVersionsResponse
   */
  async getBatchTaskVersions(request: $_model.GetBatchTaskVersionsRequest): Promise<$_model.GetBatchTaskVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBatchTaskVersionsWithOptions(request, runtime);
  }

  /**
   * Retrieves the version list for a specified offline template ID. Available since version: v6.2.0.
   * 
   * @param request - GetBatchTemplateVersionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBatchTemplateVersionsResponse
   */
  async getBatchTemplateVersionsWithOptions(request: $_model.GetBatchTemplateVersionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBatchTemplateVersionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBatchTemplateVersions",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBatchTemplateVersionsResponse>(await this.callApi(params, req, runtime), new $_model.GetBatchTemplateVersionsResponse({}));
  }

  /**
   * Retrieves the version list for a specified offline template ID. Available since version: v6.2.0.
   * 
   * @param request - GetBatchTemplateVersionsRequest
   * @returns GetBatchTemplateVersionsResponse
   */
  async getBatchTemplateVersions(request: $_model.GetBatchTemplateVersionsRequest): Promise<$_model.GetBatchTemplateVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBatchTemplateVersionsWithOptions(request, runtime);
  }

  /**
   * Queries the mapping relationships based on the GUID of the parent asset. Released in version 5.4.2.
   * 
   * @param tmpReq - GetBelongAssetMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBelongAssetMappingResponse
   */
  async getBelongAssetMappingWithOptions(tmpReq: $_model.GetBelongAssetMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBelongAssetMappingResponse> {
    tmpReq.validate();
    let request = new $_model.GetBelongAssetMappingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetMappingQuery)) {
      request.assetMappingQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetMappingQuery, "AssetMappingQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assetMappingQueryShrink)) {
      body["AssetMappingQuery"] = request.assetMappingQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBelongAssetMapping",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBelongAssetMappingResponse>(await this.callApi(params, req, runtime), new $_model.GetBelongAssetMappingResponse({}));
  }

  /**
   * Queries the mapping relationships based on the GUID of the parent asset. Released in version 5.4.2.
   * 
   * @param request - GetBelongAssetMappingRequest
   * @returns GetBelongAssetMappingResponse
   */
  async getBelongAssetMapping(request: $_model.GetBelongAssetMappingRequest): Promise<$_model.GetBelongAssetMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBelongAssetMappingWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a business entity.
   * 
   * @param request - GetBizEntityInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBizEntityInfoResponse
   */
  async getBizEntityInfoWithOptions(request: $_model.GetBizEntityInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBizEntityInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBizEntityInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBizEntityInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetBizEntityInfoResponse({}));
  }

  /**
   * Retrieves the details of a business entity.
   * 
   * @param request - GetBizEntityInfoRequest
   * @returns GetBizEntityInfoResponse
   */
  async getBizEntityInfo(request: $_model.GetBizEntityInfoRequest): Promise<$_model.GetBizEntityInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBizEntityInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specific version of a business entity.
   * 
   * @param request - GetBizEntityInfoByVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBizEntityInfoByVersionResponse
   */
  async getBizEntityInfoByVersionWithOptions(request: $_model.GetBizEntityInfoByVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBizEntityInfoByVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBizEntityInfoByVersion",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBizEntityInfoByVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetBizEntityInfoByVersionResponse({}));
  }

  /**
   * Queries the details of a specific version of a business entity.
   * 
   * @param request - GetBizEntityInfoByVersionRequest
   * @returns GetBizEntityInfoByVersionResponse
   */
  async getBizEntityInfoByVersion(request: $_model.GetBizEntityInfoByVersionRequest): Promise<$_model.GetBizEntityInfoByVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBizEntityInfoByVersionWithOptions(request, runtime);
  }

  /**
   * Queries the details of a business metric by name. Release version: v5.5.0.
   * 
   * @param tmpReq - GetBizMetricByNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBizMetricByNameResponse
   */
  async getBizMetricByNameWithOptions(tmpReq: $_model.GetBizMetricByNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBizMetricByNameResponse> {
    tmpReq.validate();
    let request = new $_model.GetBizMetricByNameShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.bizMetricByNameQuery)) {
      request.bizMetricByNameQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.bizMetricByNameQuery, "BizMetricByNameQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizMetricByNameQueryShrink)) {
      body["BizMetricByNameQuery"] = request.bizMetricByNameQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBizMetricByName",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBizMetricByNameResponse>(await this.callApi(params, req, runtime), new $_model.GetBizMetricByNameResponse({}));
  }

  /**
   * Queries the details of a business metric by name. Release version: v5.5.0.
   * 
   * @param request - GetBizMetricByNameRequest
   * @returns GetBizMetricByNameResponse
   */
  async getBizMetricByName(request: $_model.GetBizMetricByNameRequest): Promise<$_model.GetBizMetricByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBizMetricByNameWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data sector.
   * 
   * @param request - GetBizUnitInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBizUnitInfoResponse
   */
  async getBizUnitInfoWithOptions(request: $_model.GetBizUnitInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBizUnitInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBizUnitInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBizUnitInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetBizUnitInfoResponse({}));
  }

  /**
   * Retrieves the details of a data sector.
   * 
   * @param request - GetBizUnitInfoRequest
   * @returns GetBizUnitInfoResponse
   */
  async getBizUnitInfo(request: $_model.GetBizUnitInfoRequest): Promise<$_model.GetBizUnitInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBizUnitInfoWithOptions(request, runtime);
  }

  /**
   * Queries asset details. Release version: v6.1.0.
   * 
   * @param tmpReq - GetCatalogAssetDetailsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogAssetDetailsResponse
   */
  async getCatalogAssetDetailsWithOptions(tmpReq: $_model.GetCatalogAssetDetailsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogAssetDetailsResponse> {
    tmpReq.validate();
    let request = new $_model.GetCatalogAssetDetailsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.getCatalogAssetDetailsQuery)) {
      request.getCatalogAssetDetailsQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.getCatalogAssetDetailsQuery, "GetCatalogAssetDetailsQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.getCatalogAssetDetailsQueryShrink)) {
      body["GetCatalogAssetDetailsQuery"] = request.getCatalogAssetDetailsQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogAssetDetails",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogAssetDetailsResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogAssetDetailsResponse({}));
  }

  /**
   * Queries asset details. Release version: v6.1.0.
   * 
   * @param request - GetCatalogAssetDetailsRequest
   * @returns GetCatalogAssetDetailsResponse
   */
  async getCatalogAssetDetails(request: $_model.GetCatalogAssetDetailsRequest): Promise<$_model.GetCatalogAssetDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCatalogAssetDetailsWithOptions(request, runtime);
  }

  /**
   * Queries a data source connectivity check task by task ID. Release version: v6.3.2.
   * 
   * @remarks
   * Queries the latest status and fault message of a data source connectivity check node by node ID. This operation is used to poll the asynchronous task returned by CheckDataSourceConnectivityOnResourceGroup. If the node does not exist, Data is empty.
   * 
   * @param request - GetCheckConnectivityJobByJobIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCheckConnectivityJobByJobIdResponse
   */
  async getCheckConnectivityJobByJobIdWithOptions(request: $_model.GetCheckConnectivityJobByJobIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCheckConnectivityJobByJobIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCheckConnectivityJobByJobId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCheckConnectivityJobByJobIdResponse>(await this.callApi(params, req, runtime), new $_model.GetCheckConnectivityJobByJobIdResponse({}));
  }

  /**
   * Queries a data source connectivity check task by task ID. Release version: v6.3.2.
   * 
   * @remarks
   * Queries the latest status and fault message of a data source connectivity check node by node ID. This operation is used to poll the asynchronous task returned by CheckDataSourceConnectivityOnResourceGroup. If the node does not exist, Data is empty.
   * 
   * @param request - GetCheckConnectivityJobByJobIdRequest
   * @returns GetCheckConnectivityJobByJobIdResponse
   */
  async getCheckConnectivityJobByJobId(request: $_model.GetCheckConnectivityJobByJobIdRequest): Promise<$_model.GetCheckConnectivityJobByJobIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCheckConnectivityJobByJobIdWithOptions(request, runtime);
  }

  /**
   * Queries the connectivity check tasks for a specified data source ID. Includes null value validation and tenant permission verification to prevent cross-tenant access. Release version: v5.5.0.
   * 
   * @remarks
   * Queries the details of tested connectivity tasks for a data source ID.
   * 
   * @param request - GetCheckConnectivityJobsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCheckConnectivityJobsResponse
   */
  async getCheckConnectivityJobsWithOptions(request: $_model.GetCheckConnectivityJobsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCheckConnectivityJobsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataSourceId)) {
      query["DataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCheckConnectivityJobs",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCheckConnectivityJobsResponse>(await this.callApi(params, req, runtime), new $_model.GetCheckConnectivityJobsResponse({}));
  }

  /**
   * Queries the connectivity check tasks for a specified data source ID. Includes null value validation and tenant permission verification to prevent cross-tenant access. Release version: v5.5.0.
   * 
   * @remarks
   * Queries the details of tested connectivity tasks for a data source ID.
   * 
   * @param request - GetCheckConnectivityJobsRequest
   * @returns GetCheckConnectivityJobsResponse
   */
  async getCheckConnectivityJobs(request: $_model.GetCheckConnectivityJobsRequest): Promise<$_model.GetCheckConnectivityJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCheckConnectivityJobsWithOptions(request, runtime);
  }

  /**
   * Retrieves cluster information based on the environment.
   * 
   * @param request - GetClusterQueueInfoByEnvRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetClusterQueueInfoByEnvResponse
   */
  async getClusterQueueInfoByEnvWithOptions(request: $_model.GetClusterQueueInfoByEnvRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetClusterQueueInfoByEnvResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.streamBatchMode)) {
      query["StreamBatchMode"] = request.streamBatchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetClusterQueueInfoByEnv",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetClusterQueueInfoByEnvResponse>(await this.callApi(params, req, runtime), new $_model.GetClusterQueueInfoByEnvResponse({}));
  }

  /**
   * Retrieves cluster information based on the environment.
   * 
   * @param request - GetClusterQueueInfoByEnvRequest
   * @returns GetClusterQueueInfoByEnvResponse
   */
  async getClusterQueueInfoByEnv(request: $_model.GetClusterQueueInfoByEnvRequest): Promise<$_model.GetClusterQueueInfoByEnvResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getClusterQueueInfoByEnvWithOptions(request, runtime);
  }

  /**
   * Queries the details of a cluster. Available since version 6.3.0.
   * 
   * @remarks
   * Queries the details of tested connectivity tasks based on the data source ID.
   * 
   * @param request - GetComputeClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetComputeClusterResponse
   */
  async getComputeClusterWithOptions(request: $_model.GetComputeClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetComputeClusterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetComputeCluster",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetComputeClusterResponse>(await this.callApi(params, req, runtime), new $_model.GetComputeClusterResponse({}));
  }

  /**
   * Queries the details of a cluster. Available since version 6.3.0.
   * 
   * @remarks
   * Queries the details of tested connectivity tasks based on the data source ID.
   * 
   * @param request - GetComputeClusterRequest
   * @returns GetComputeClusterResponse
   */
  async getComputeCluster(request: $_model.GetComputeClusterRequest): Promise<$_model.GetComputeClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getComputeClusterWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a compute source by its ID.
   * 
   * @param request - GetComputeSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetComputeSourceResponse
   */
  async getComputeSourceWithOptions(request: $_model.GetComputeSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetComputeSourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetComputeSource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetComputeSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetComputeSourceResponse({}));
  }

  /**
   * Retrieves the details of a compute source by its ID.
   * 
   * @param request - GetComputeSourceRequest
   * @returns GetComputeSourceResponse
   */
  async getComputeSource(request: $_model.GetComputeSourceRequest): Promise<$_model.GetComputeSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getComputeSourceWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a specified issue checklist object based on the governance item ID. Available since v6.3.0.
   * 
   * @remarks
   * Queries the details of a governance object based on the Query Governance project ID.
   * 
   * @param tmpReq - GetDataAssetsGovernObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAssetsGovernObjectResponse
   */
  async getDataAssetsGovernObjectWithOptions(tmpReq: $_model.GetDataAssetsGovernObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAssetsGovernObjectResponse> {
    tmpReq.validate();
    let request = new $_model.GetDataAssetsGovernObjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAssetsGovernObject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAssetsGovernObjectResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAssetsGovernObjectResponse({}));
  }

  /**
   * Retrieves the details of a specified issue checklist object based on the governance item ID. Available since v6.3.0.
   * 
   * @remarks
   * Queries the details of a governance object based on the Query Governance project ID.
   * 
   * @param request - GetDataAssetsGovernObjectRequest
   * @returns GetDataAssetsGovernObjectResponse
   */
  async getDataAssetsGovernObject(request: $_model.GetDataAssetsGovernObjectRequest): Promise<$_model.GetDataAssetsGovernObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAssetsGovernObjectWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data domain.
   * 
   * @param request - GetDataDomainInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataDomainInfoResponse
   */
  async getDataDomainInfoWithOptions(request: $_model.GetDataDomainInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataDomainInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataDomainInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataDomainInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetDataDomainInfoResponse({}));
  }

  /**
   * Retrieves the details of a data domain.
   * 
   * @param request - GetDataDomainInfoRequest
   * @returns GetDataDomainInfoResponse
   */
  async getDataDomainInfo(request: $_model.GetDataDomainInfoRequest): Promise<$_model.GetDataDomainInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataDomainInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves the summary statistics of API calls for Service Monitoring.
   * 
   * @param request - GetDataServiceApiCallSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceApiCallSummaryResponse
   */
  async getDataServiceApiCallSummaryWithOptions(request: $_model.GetDataServiceApiCallSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceApiCallSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceApiCallSummary",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceApiCallSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceApiCallSummaryResponse({}));
  }

  /**
   * Retrieves the summary statistics of API calls for Service Monitoring.
   * 
   * @param request - GetDataServiceApiCallSummaryRequest
   * @returns GetDataServiceApiCallSummaryResponse
   */
  async getDataServiceApiCallSummary(request: $_model.GetDataServiceApiCallSummaryRequest): Promise<$_model.GetDataServiceApiCallSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceApiCallSummaryWithOptions(request, runtime);
  }

  /**
   * Queries the API access trend analysis for Service Monitoring.
   * 
   * @param request - GetDataServiceApiCallTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceApiCallTrendResponse
   */
  async getDataServiceApiCallTrendWithOptions(request: $_model.GetDataServiceApiCallTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceApiCallTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceApiCallTrend",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceApiCallTrendResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceApiCallTrendResponse({}));
  }

  /**
   * Queries the API access trend analysis for Service Monitoring.
   * 
   * @param request - GetDataServiceApiCallTrendRequest
   * @returns GetDataServiceApiCallTrendResponse
   */
  async getDataServiceApiCallTrend(request: $_model.GetDataServiceApiCallTrendRequest): Promise<$_model.GetDataServiceApiCallTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceApiCallTrendWithOptions(request, runtime);
  }

  /**
   * Retrieves the API documentation.
   * 
   * @param request - GetDataServiceApiDocumentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceApiDocumentResponse
   */
  async getDataServiceApiDocumentWithOptions(request: $_model.GetDataServiceApiDocumentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceApiDocumentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceApiDocument",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceApiDocumentResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceApiDocumentResponse({}));
  }

  /**
   * Retrieves the API documentation.
   * 
   * @param request - GetDataServiceApiDocumentRequest
   * @returns GetDataServiceApiDocumentResponse
   */
  async getDataServiceApiDocument(request: $_model.GetDataServiceApiDocumentRequest): Promise<$_model.GetDataServiceApiDocumentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceApiDocumentWithOptions(request, runtime);
  }

  /**
   * Retrieves the summary of API exception impacts.
   * 
   * @param request - GetDataServiceApiErrorImpactRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceApiErrorImpactResponse
   */
  async getDataServiceApiErrorImpactWithOptions(request: $_model.GetDataServiceApiErrorImpactRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceApiErrorImpactResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceApiErrorImpact",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceApiErrorImpactResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceApiErrorImpactResponse({}));
  }

  /**
   * Retrieves the summary of API exception impacts.
   * 
   * @param request - GetDataServiceApiErrorImpactRequest
   * @returns GetDataServiceApiErrorImpactResponse
   */
  async getDataServiceApiErrorImpact(request: $_model.GetDataServiceApiErrorImpactRequest): Promise<$_model.GetDataServiceApiErrorImpactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceApiErrorImpactWithOptions(request, runtime);
  }

  /**
   * Queries the list of data service API groups.
   * 
   * @param request - GetDataServiceApiGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceApiGroupsResponse
   */
  async getDataServiceApiGroupsWithOptions(request: $_model.GetDataServiceApiGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceApiGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceApiGroups",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceApiGroupsResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceApiGroupsResponse({}));
  }

  /**
   * Queries the list of data service API groups.
   * 
   * @param request - GetDataServiceApiGroupsRequest
   * @returns GetDataServiceApiGroupsResponse
   */
  async getDataServiceApiGroups(request: $_model.GetDataServiceApiGroupsRequest): Promise<$_model.GetDataServiceApiGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceApiGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a data service application, including the project, application name, authentication information, and IP address whitelist. Only application members can view this information. Released in v6.0.0.
   * 
   * @param request - GetDataServiceAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAppResponse
   */
  async getDataServiceAppWithOptions(request: $_model.GetDataServiceAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceApp",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAppResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAppResponse({}));
  }

  /**
   * Queries the details of a data service application, including the project, application name, authentication information, and IP address whitelist. Only application members can view this information. Released in v6.0.0.
   * 
   * @param request - GetDataServiceAppRequest
   * @returns GetDataServiceAppResponse
   */
  async getDataServiceApp(request: $_model.GetDataServiceAppRequest): Promise<$_model.GetDataServiceAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAppWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of users who have permissions for the application.
   * 
   * @param request - GetDataServiceAppAuthorizedUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAppAuthorizedUsersResponse
   */
  async getDataServiceAppAuthorizedUsersWithOptions(request: $_model.GetDataServiceAppAuthorizedUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAppAuthorizedUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceAppAuthorizedUsers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAppAuthorizedUsersResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAppAuthorizedUsersResponse({}));
  }

  /**
   * Retrieves the list of users who have permissions for the application.
   * 
   * @param request - GetDataServiceAppAuthorizedUsersRequest
   * @returns GetDataServiceAppAuthorizedUsersResponse
   */
  async getDataServiceAppAuthorizedUsers(request: $_model.GetDataServiceAppAuthorizedUsersRequest): Promise<$_model.GetDataServiceAppAuthorizedUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAppAuthorizedUsersWithOptions(request, runtime);
  }

  /**
   * Queries the list of application groups in a data service project.
   * 
   * @param request - GetDataServiceAppGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAppGroupsResponse
   */
  async getDataServiceAppGroupsWithOptions(request: $_model.GetDataServiceAppGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAppGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceAppGroups",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAppGroupsResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAppGroupsResponse({}));
  }

  /**
   * Queries the list of application groups in a data service project.
   * 
   * @param request - GetDataServiceAppGroupsRequest
   * @returns GetDataServiceAppGroupsResponse
   */
  async getDataServiceAppGroups(request: $_model.GetDataServiceAppGroupsRequest): Promise<$_model.GetDataServiceAppGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAppGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the members of a data service application, including regular members and owners. Only application owners can perform this query. Available since v6.0.0.
   * 
   * @param request - GetDataServiceAppMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAppMembersResponse
   */
  async getDataServiceAppMembersWithOptions(request: $_model.GetDataServiceAppMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAppMembersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceAppMembers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAppMembersResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAppMembersResponse({}));
  }

  /**
   * Queries the members of a data service application, including regular members and owners. Only application owners can perform this query. Available since v6.0.0.
   * 
   * @param request - GetDataServiceAppMembersRequest
   * @returns GetDataServiceAppMembersResponse
   */
  async getDataServiceAppMembers(request: $_model.GetDataServiceAppMembersRequest): Promise<$_model.GetDataServiceAppMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAppMembersWithOptions(request, runtime);
  }

  /**
   * Queries the applications in a group.
   * 
   * @param request - GetDataServiceAppsByGroupIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAppsByGroupIdResponse
   */
  async getDataServiceAppsByGroupIdWithOptions(request: $_model.GetDataServiceAppsByGroupIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAppsByGroupIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceAppsByGroupId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAppsByGroupIdResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAppsByGroupIdResponse({}));
  }

  /**
   * Queries the applications in a group.
   * 
   * @param request - GetDataServiceAppsByGroupIdRequest
   * @returns GetDataServiceAppsByGroupIdResponse
   */
  async getDataServiceAppsByGroupId(request: $_model.GetDataServiceAppsByGroupIdRequest): Promise<$_model.GetDataServiceAppsByGroupIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAppsByGroupIdWithOptions(request, runtime);
  }

  /**
   * Queries the applications that the account has permissions to access based on the application group ID.
   * 
   * @param request - GetDataServiceAuthorizedAppsByGroupIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAuthorizedAppsByGroupIdResponse
   */
  async getDataServiceAuthorizedAppsByGroupIdWithOptions(request: $_model.GetDataServiceAuthorizedAppsByGroupIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAuthorizedAppsByGroupIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceAuthorizedAppsByGroupId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAuthorizedAppsByGroupIdResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAuthorizedAppsByGroupIdResponse({}));
  }

  /**
   * Queries the applications that the account has permissions to access based on the application group ID.
   * 
   * @param request - GetDataServiceAuthorizedAppsByGroupIdRequest
   * @returns GetDataServiceAuthorizedAppsByGroupIdResponse
   */
  async getDataServiceAuthorizedAppsByGroupId(request: $_model.GetDataServiceAuthorizedAppsByGroupIdRequest): Promise<$_model.GetDataServiceAuthorizedAppsByGroupIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAuthorizedAppsByGroupIdWithOptions(request, runtime);
  }

  /**
   * Queries the list of projects that the user is authorized to access.
   * 
   * @param request - GetDataServiceAuthorizedProjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceAuthorizedProjectsResponse
   */
  async getDataServiceAuthorizedProjectsWithOptions(request: $_model.GetDataServiceAuthorizedProjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceAuthorizedProjectsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceAuthorizedProjects",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceAuthorizedProjectsResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceAuthorizedProjectsResponse({}));
  }

  /**
   * Queries the list of projects that the user is authorized to access.
   * 
   * @param request - GetDataServiceAuthorizedProjectsRequest
   * @returns GetDataServiceAuthorizedProjectsResponse
   */
  async getDataServiceAuthorizedProjects(request: $_model.GetDataServiceAuthorizedProjectsRequest): Promise<$_model.GetDataServiceAuthorizedProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceAuthorizedProjectsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of projects where the current user is the owner.
   * 
   * @param request - GetDataServiceMyProjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceMyProjectsResponse
   */
  async getDataServiceMyProjectsWithOptions(request: $_model.GetDataServiceMyProjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceMyProjectsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceMyProjects",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceMyProjectsResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceMyProjectsResponse({}));
  }

  /**
   * Retrieves the list of projects where the current user is the owner.
   * 
   * @param request - GetDataServiceMyProjectsRequest
   * @returns GetDataServiceMyProjectsResponse
   */
  async getDataServiceMyProjects(request: $_model.GetDataServiceMyProjectsRequest): Promise<$_model.GetDataServiceMyProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceMyProjectsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of users that can be added as project members.
   * 
   * @param request - GetDataServiceProjectAddableUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataServiceProjectAddableUsersResponse
   */
  async getDataServiceProjectAddableUsersWithOptions(request: $_model.GetDataServiceProjectAddableUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataServiceProjectAddableUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataServiceProjectAddableUsers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataServiceProjectAddableUsersResponse>(await this.callApi(params, req, runtime), new $_model.GetDataServiceProjectAddableUsersResponse({}));
  }

  /**
   * Retrieves a list of users that can be added as project members.
   * 
   * @param request - GetDataServiceProjectAddableUsersRequest
   * @returns GetDataServiceProjectAddableUsersResponse
   */
  async getDataServiceProjectAddableUsers(request: $_model.GetDataServiceProjectAddableUsersRequest): Promise<$_model.GetDataServiceProjectAddableUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataServiceProjectAddableUsersWithOptions(request, runtime);
  }

  /**
   * Queries the integration tasks and database SQL tasks affected by data source changes.
   * 
   * @param request - GetDataSourceDependenciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataSourceDependenciesResponse
   */
  async getDataSourceDependenciesWithOptions(request: $_model.GetDataSourceDependenciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataSourceDependenciesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataSourceDependencies",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataSourceDependenciesResponse>(await this.callApi(params, req, runtime), new $_model.GetDataSourceDependenciesResponse({}));
  }

  /**
   * Queries the integration tasks and database SQL tasks affected by data source changes.
   * 
   * @param request - GetDataSourceDependenciesRequest
   * @returns GetDataSourceDependenciesResponse
   */
  async getDataSourceDependencies(request: $_model.GetDataSourceDependenciesRequest): Promise<$_model.GetDataSourceDependenciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataSourceDependenciesWithOptions(request, runtime);
  }

  /**
   * Retrieves a dataset. Release version: v6.2.0.
   * 
   * @remarks
   * Queries the details of tested connectivity tasks based on the data source ID.
   * 
   * @param request - GetDatasetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDatasetResponse
   */
  async getDatasetWithOptions(request: $_model.GetDatasetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDatasetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataset",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDatasetResponse>(await this.callApi(params, req, runtime), new $_model.GetDatasetResponse({}));
  }

  /**
   * Retrieves a dataset. Release version: v6.2.0.
   * 
   * @remarks
   * Queries the details of tested connectivity tasks based on the data source ID.
   * 
   * @param request - GetDatasetRequest
   * @returns GetDatasetResponse
   */
  async getDataset(request: $_model.GetDatasetRequest): Promise<$_model.GetDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDatasetWithOptions(request, runtime);
  }

  /**
   * Queries the optional configurations for a derived metric. Release version: v6.5.0.
   * 
   * @remarks
   * Before creating a derived metric, query the available sources, business conditions, and dimension paths based on a submitted atomic metric and a statistical period. A native atomic metric returns itself, while a derived atomic metric can return multiple deduplicated sources. Place the input parameters AtomicIndexId and StatPeriodId in each Items element of BatchCreateDerivedIndexes, and then configure the conditions and dimensions by using the AtomicIndexId of each source in Data.Parents. Re-query after changing the statistical period or atomic metric.
   * 
   * @param request - GetDerivedIndexOptionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDerivedIndexOptionsResponse
   */
  async getDerivedIndexOptionsWithOptions(request: $_model.GetDerivedIndexOptionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDerivedIndexOptionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.atomicIndexId)) {
      query["AtomicIndexId"] = request.atomicIndexId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.statPeriodId)) {
      query["StatPeriodId"] = request.statPeriodId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDerivedIndexOptions",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDerivedIndexOptionsResponse>(await this.callApi(params, req, runtime), new $_model.GetDerivedIndexOptionsResponse({}));
  }

  /**
   * Queries the optional configurations for a derived metric. Release version: v6.5.0.
   * 
   * @remarks
   * Before creating a derived metric, query the available sources, business conditions, and dimension paths based on a submitted atomic metric and a statistical period. A native atomic metric returns itself, while a derived atomic metric can return multiple deduplicated sources. Place the input parameters AtomicIndexId and StatPeriodId in each Items element of BatchCreateDerivedIndexes, and then configure the conditions and dimensions by using the AtomicIndexId of each source in Data.Parents. Re-query after changing the statistical period or atomic metric.
   * 
   * @param request - GetDerivedIndexOptionsRequest
   * @returns GetDerivedIndexOptionsResponse
   */
  async getDerivedIndexOptions(request: $_model.GetDerivedIndexOptionsRequest): Promise<$_model.GetDerivedIndexOptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDerivedIndexOptionsWithOptions(request, runtime);
  }

  /**
   * Queries the upstream dependencies of a development object.
   * 
   * @param request - GetDevObjectDependencyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDevObjectDependencyResponse
   */
  async getDevObjectDependencyWithOptions(request: $_model.GetDevObjectDependencyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDevObjectDependencyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.objectFrom)) {
      query["ObjectFrom"] = request.objectFrom;
    }

    if (!$dara.isNull(request.objectId)) {
      query["ObjectId"] = request.objectId;
    }

    if (!$dara.isNull(request.objectType)) {
      query["ObjectType"] = request.objectType;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDevObjectDependency",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDevObjectDependencyResponse>(await this.callApi(params, req, runtime), new $_model.GetDevObjectDependencyResponse({}));
  }

  /**
   * Queries the upstream dependencies of a development object.
   * 
   * @param request - GetDevObjectDependencyRequest
   * @returns GetDevObjectDependencyResponse
   */
  async getDevObjectDependency(request: $_model.GetDevObjectDependencyRequest): Promise<$_model.GetDevObjectDependencyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDevObjectDependencyWithOptions(request, runtime);
  }

  /**
   * Retrieves the folder directory tree.
   * 
   * @param request - GetDirectoryTreeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDirectoryTreeResponse
   */
  async getDirectoryTreeWithOptions(request: $_model.GetDirectoryTreeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDirectoryTreeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDirectoryTree",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDirectoryTreeResponse>(await this.callApi(params, req, runtime), new $_model.GetDirectoryTreeResponse({}));
  }

  /**
   * Retrieves the folder directory tree.
   * 
   * @param request - GetDirectoryTreeRequest
   * @returns GetDirectoryTreeResponse
   */
  async getDirectoryTree(request: $_model.GetDirectoryTreeRequest): Promise<$_model.GetDirectoryTreeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDirectoryTreeWithOptions(request, runtime);
  }

  /**
   * Obtains temporary read and write authorization for file storage.
   * 
   * @param request - GetFileStorageCredentialRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFileStorageCredentialResponse
   */
  async getFileStorageCredentialWithOptions(request: $_model.GetFileStorageCredentialRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFileStorageCredentialResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.purpose)) {
      query["Purpose"] = request.purpose;
    }

    if (!$dara.isNull(request.useVpcEndpoint)) {
      query["UseVpcEndpoint"] = request.useVpcEndpoint;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFileStorageCredential",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFileStorageCredentialResponse>(await this.callApi(params, req, runtime), new $_model.GetFileStorageCredentialResponse({}));
  }

  /**
   * Obtains temporary read and write authorization for file storage.
   * 
   * @param request - GetFileStorageCredentialRequest
   * @returns GetFileStorageCredentialResponse
   */
  async getFileStorageCredential(request: $_model.GetFileStorageCredentialRequest): Promise<$_model.GetFileStorageCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFileStorageCredentialWithOptions(request, runtime);
  }

  /**
   * Obtains temporary read and write authorization for file storage (supports specifying the environment).
   * 
   * @remarks
   * Obtains temporary read and write authorization credentials for file storage and returns information such as AccessId, AccessKey, SecurityToken, Bucket, and Endpoint required to access the file storage. You can use the Env parameter to specify whether to retrieve credentials for the development environment (DEV) or production environment (PROD). If this parameter is not specified, credentials are returned based on the default environment logic of the project.
   * 
   * @param request - GetFileStorageCredentialWithEnvRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFileStorageCredentialWithEnvResponse
   */
  async getFileStorageCredentialWithEnvWithOptions(request: $_model.GetFileStorageCredentialWithEnvRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFileStorageCredentialWithEnvResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.purpose)) {
      query["Purpose"] = request.purpose;
    }

    if (!$dara.isNull(request.useVpcEndpoint)) {
      query["UseVpcEndpoint"] = request.useVpcEndpoint;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFileStorageCredentialWithEnv",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFileStorageCredentialWithEnvResponse>(await this.callApi(params, req, runtime), new $_model.GetFileStorageCredentialWithEnvResponse({}));
  }

  /**
   * Obtains temporary read and write authorization for file storage (supports specifying the environment).
   * 
   * @remarks
   * Obtains temporary read and write authorization credentials for file storage and returns information such as AccessId, AccessKey, SecurityToken, Bucket, and Endpoint required to access the file storage. You can use the Env parameter to specify whether to retrieve credentials for the development environment (DEV) or production environment (PROD). If this parameter is not specified, credentials are returned based on the default environment logic of the project.
   * 
   * @param request - GetFileStorageCredentialWithEnvRequest
   * @returns GetFileStorageCredentialWithEnvResponse
   */
  async getFileStorageCredentialWithEnv(request: $_model.GetFileStorageCredentialWithEnvRequest): Promise<$_model.GetFileStorageCredentialWithEnvResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFileStorageCredentialWithEnvWithOptions(request, runtime);
  }

  /**
   * Retrieves the statistical granularity information of an aggregate logical table. Available from version 6.4.0.
   * 
   * @remarks
   * Queries the statistical granularity of an aggregate logical table. Recursive objects are referenced by ID. Logical tree node IDs are valid only within the currently returned tree.
   * 
   * @param request - GetGranularityBySummaryIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGranularityBySummaryIdResponse
   */
  async getGranularityBySummaryIdWithOptions(request: $_model.GetGranularityBySummaryIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetGranularityBySummaryIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.queryDraft)) {
      query["QueryDraft"] = request.queryDraft;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGranularityBySummaryId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGranularityBySummaryIdResponse>(await this.callApi(params, req, runtime), new $_model.GetGranularityBySummaryIdResponse({}));
  }

  /**
   * Retrieves the statistical granularity information of an aggregate logical table. Available from version 6.4.0.
   * 
   * @remarks
   * Queries the statistical granularity of an aggregate logical table. Recursive objects are referenced by ID. Logical tree node IDs are valid only within the currently returned tree.
   * 
   * @param request - GetGranularityBySummaryIdRequest
   * @returns GetGranularityBySummaryIdResponse
   */
  async getGranularityBySummaryId(request: $_model.GetGranularityBySummaryIdRequest): Promise<$_model.GetGranularityBySummaryIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getGranularityBySummaryIdWithOptions(request, runtime);
  }

  /**
   * Queries the downstream instances of a specified starting instance.
   * 
   * @param tmpReq - GetInstanceDownStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceDownStreamResponse
   */
  async getInstanceDownStreamWithOptions(tmpReq: $_model.GetInstanceDownStreamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceDownStreamResponse> {
    tmpReq.validate();
    let request = new $_model.GetInstanceDownStreamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceGet)) {
      request.instanceGetShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceGet, "InstanceGet", "json");
    }

    let query = { };
    if (!$dara.isNull(request.downStreamDepth)) {
      query["DownStreamDepth"] = request.downStreamDepth;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.runStatus)) {
      query["RunStatus"] = request.runStatus;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceGetShrink)) {
      body["InstanceGet"] = request.instanceGetShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstanceDownStream",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceDownStreamResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceDownStreamResponse({}));
  }

  /**
   * Queries the downstream instances of a specified starting instance.
   * 
   * @param request - GetInstanceDownStreamRequest
   * @returns GetInstanceDownStreamResponse
   */
  async getInstanceDownStream(request: $_model.GetInstanceDownStreamRequest): Promise<$_model.GetInstanceDownStreamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getInstanceDownStreamWithOptions(request, runtime);
  }

  /**
   * Queries the upstream and downstream nodes of an instance. Supports logical tables and code nodes.
   * 
   * @param tmpReq - GetInstanceUpDownStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceUpDownStreamResponse
   */
  async getInstanceUpDownStreamWithOptions(tmpReq: $_model.GetInstanceUpDownStreamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceUpDownStreamResponse> {
    tmpReq.validate();
    let request = new $_model.GetInstanceUpDownStreamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceId)) {
      request.instanceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceId, "InstanceId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.downStreamDepth)) {
      query["DownStreamDepth"] = request.downStreamDepth;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.upStreamDepth)) {
      query["UpStreamDepth"] = request.upStreamDepth;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceIdShrink)) {
      body["InstanceId"] = request.instanceIdShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstanceUpDownStream",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceUpDownStreamResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceUpDownStreamResponse({}));
  }

  /**
   * Queries the upstream and downstream nodes of an instance. Supports logical tables and code nodes.
   * 
   * @param request - GetInstanceUpDownStreamRequest
   * @returns GetInstanceUpDownStreamResponse
   */
  async getInstanceUpDownStream(request: $_model.GetInstanceUpDownStreamRequest): Promise<$_model.GetInstanceUpDownStreamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getInstanceUpDownStreamWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of workspaces with authorized knowledge graphs. Release version: v6.3.0.
   * 
   * @param request - GetKgAuthorizedWorkspacesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKgAuthorizedWorkspacesResponse
   */
  async getKgAuthorizedWorkspacesWithOptions(request: $_model.GetKgAuthorizedWorkspacesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKgAuthorizedWorkspacesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKgAuthorizedWorkspaces",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKgAuthorizedWorkspacesResponse>(await this.callApi(params, req, runtime), new $_model.GetKgAuthorizedWorkspacesResponse({}));
  }

  /**
   * Retrieves a list of workspaces with authorized knowledge graphs. Release version: v6.3.0.
   * 
   * @param request - GetKgAuthorizedWorkspacesRequest
   * @returns GetKgAuthorizedWorkspacesResponse
   */
  async getKgAuthorizedWorkspaces(request: $_model.GetKgAuthorizedWorkspacesRequest): Promise<$_model.GetKgAuthorizedWorkspacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKgAuthorizedWorkspacesWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a knowledge graph entity record. Available since version 6.1.1.
   * 
   * @param request - GetKgEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKgEntityResponse
   */
  async getKgEntityWithOptions(request: $_model.GetKgEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKgEntityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.entityId)) {
      query["EntityId"] = request.entityId;
    }

    if (!$dara.isNull(request.entityType)) {
      query["EntityType"] = request.entityType;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKgEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKgEntityResponse>(await this.callApi(params, req, runtime), new $_model.GetKgEntityResponse({}));
  }

  /**
   * Retrieves the details of a knowledge graph entity record. Available since version 6.1.1.
   * 
   * @param request - GetKgEntityRequest
   * @returns GetKgEntityResponse
   */
  async getKgEntity(request: $_model.GetKgEntityRequest): Promise<$_model.GetKgEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKgEntityWithOptions(request, runtime);
  }

  /**
   * Retrieves the neighbor nodes of a graph model. Available since version v6.2.0.
   * 
   * @param tmpReq - GetKgNeighborRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKgNeighborResponse
   */
  async getKgNeighborWithOptions(tmpReq: $_model.GetKgNeighborRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKgNeighborResponse> {
    tmpReq.validate();
    let request = new $_model.GetKgNeighborShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.neighborsQuery)) {
      request.neighborsQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.neighborsQuery, "NeighborsQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.entityDataId)) {
      query["EntityDataId"] = request.entityDataId;
    }

    if (!$dara.isNull(request.entityType)) {
      query["EntityType"] = request.entityType;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.neighborsQueryShrink)) {
      body["NeighborsQuery"] = request.neighborsQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKgNeighbor",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKgNeighborResponse>(await this.callApi(params, req, runtime), new $_model.GetKgNeighborResponse({}));
  }

  /**
   * Retrieves the neighbor nodes of a graph model. Available since version v6.2.0.
   * 
   * @param request - GetKgNeighborRequest
   * @returns GetKgNeighborResponse
   */
  async getKgNeighbor(request: $_model.GetKgNeighborRequest): Promise<$_model.GetKgNeighborResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKgNeighborWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a knowledge graph relation record. Available since version 6.1.1.
   * 
   * @param request - GetKgRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKgRelationResponse
   */
  async getKgRelationWithOptions(request: $_model.GetKgRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKgRelationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.relationId)) {
      query["RelationId"] = request.relationId;
    }

    if (!$dara.isNull(request.relationType)) {
      query["RelationType"] = request.relationType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKgRelation",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKgRelationResponse>(await this.callApi(params, req, runtime), new $_model.GetKgRelationResponse({}));
  }

  /**
   * Retrieves the details of a knowledge graph relation record. Available since version 6.1.1.
   * 
   * @param request - GetKgRelationRequest
   * @returns GetKgRelationResponse
   */
  async getKgRelation(request: $_model.GetKgRelationRequest): Promise<$_model.GetKgRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKgRelationWithOptions(request, runtime);
  }

  /**
   * Retrieves the publish result of a graph model. Online version: v6.2.0.
   * 
   * @param request - GetKgSchemaPublishResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKgSchemaPublishResultResponse
   */
  async getKgSchemaPublishResultWithOptions(request: $_model.GetKgSchemaPublishResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKgSchemaPublishResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKgSchemaPublishResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKgSchemaPublishResultResponse>(await this.callApi(params, req, runtime), new $_model.GetKgSchemaPublishResultResponse({}));
  }

  /**
   * Retrieves the publish result of a graph model. Online version: v6.2.0.
   * 
   * @param request - GetKgSchemaPublishResultRequest
   * @returns GetKgSchemaPublishResultResponse
   */
  async getKgSchemaPublishResult(request: $_model.GetKgSchemaPublishResultRequest): Promise<$_model.GetKgSchemaPublishResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKgSchemaPublishResultWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of the latest pending release record.
   * 
   * @param tmpReq - GetLatestSubmitDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLatestSubmitDetailResponse
   */
  async getLatestSubmitDetailWithOptions(tmpReq: $_model.GetLatestSubmitDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetLatestSubmitDetailResponse> {
    tmpReq.validate();
    let request = new $_model.GetLatestSubmitDetailShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitDetailQuery)) {
      request.submitDetailQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitDetailQuery, "SubmitDetailQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitDetailQueryShrink)) {
      body["SubmitDetailQuery"] = request.submitDetailQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLatestSubmitDetail",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLatestSubmitDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetLatestSubmitDetailResponse({}));
  }

  /**
   * Retrieves the details of the latest pending release record.
   * 
   * @param request - GetLatestSubmitDetailRequest
   * @returns GetLatestSubmitDetailResponse
   */
  async getLatestSubmitDetail(request: $_model.GetLatestSubmitDetailRequest): Promise<$_model.GetLatestSubmitDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getLatestSubmitDetailWithOptions(request, runtime);
  }

  /**
   * Queries specific large model service providers and available models by name. Release version: v6.3.0.
   * 
   * @param request - GetLlmModelProviderByNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLlmModelProviderByNameResponse
   */
  async getLlmModelProviderByNameWithOptions(request: $_model.GetLlmModelProviderByNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetLlmModelProviderByNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLlmModelProviderByName",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLlmModelProviderByNameResponse>(await this.callApi(params, req, runtime), new $_model.GetLlmModelProviderByNameResponse({}));
  }

  /**
   * Queries specific large model service providers and available models by name. Release version: v6.3.0.
   * 
   * @param request - GetLlmModelProviderByNameRequest
   * @returns GetLlmModelProviderByNameResponse
   */
  async getLlmModelProviderByName(request: $_model.GetLlmModelProviderByNameRequest): Promise<$_model.GetLlmModelProviderByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getLlmModelProviderByNameWithOptions(request, runtime);
  }

  /**
   * Queries all large language model service providers and available models. Available since v6.3.0.
   * 
   * @param request - GetLlmModelProvidersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLlmModelProvidersResponse
   */
  async getLlmModelProvidersWithOptions(request: $_model.GetLlmModelProvidersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetLlmModelProvidersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLlmModelProviders",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLlmModelProvidersResponse>(await this.callApi(params, req, runtime), new $_model.GetLlmModelProvidersResponse({}));
  }

  /**
   * Queries all large language model service providers and available models. Available since v6.3.0.
   * 
   * @param request - GetLlmModelProvidersRequest
   * @returns GetLlmModelProvidersResponse
   */
  async getLlmModelProviders(request: $_model.GetLlmModelProvidersRequest): Promise<$_model.GetLlmModelProvidersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getLlmModelProvidersWithOptions(request, runtime);
  }

  /**
   * Queries the results of asynchronous modeling operations. Released in version 6.5.0.
   * 
   * @remarks
   * Tracks modeling submissions, offline operations, or deletions. Use the tenant ID, operating user ID, and ProjectId from when the operation was initiated, and pass the returned Data.SubmissionId exactly as is. Check whether the request is successful before checking Data.Status. If the status is RUNNING, requery using the same credential later. If the status is WAITING_APPROVAL, wait for approval. If the status is INTERRUPTED, resolve the issues in the details first. For terminal states, check Data.Items item by item to avoid duplicate operations on successful objects. If the submission is successful and PublishRequired is true, you must also publish it separately.
   * 
   * @param request - GetModelAsyncResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelAsyncResultResponse
   */
  async getModelAsyncResultWithOptions(request: $_model.GetModelAsyncResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelAsyncResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.submissionId)) {
      query["SubmissionId"] = request.submissionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelAsyncResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelAsyncResultResponse>(await this.callApi(params, req, runtime), new $_model.GetModelAsyncResultResponse({}));
  }

  /**
   * Queries the results of asynchronous modeling operations. Released in version 6.5.0.
   * 
   * @remarks
   * Tracks modeling submissions, offline operations, or deletions. Use the tenant ID, operating user ID, and ProjectId from when the operation was initiated, and pass the returned Data.SubmissionId exactly as is. Check whether the request is successful before checking Data.Status. If the status is RUNNING, requery using the same credential later. If the status is WAITING_APPROVAL, wait for approval. If the status is INTERRUPTED, resolve the issues in the details first. For terminal states, check Data.Items item by item to avoid duplicate operations on successful objects. If the submission is successful and PublishRequired is true, you must also publish it separately.
   * 
   * @param request - GetModelAsyncResultRequest
   * @returns GetModelAsyncResultResponse
   */
  async getModelAsyncResult(request: $_model.GetModelAsyncResultRequest): Promise<$_model.GetModelAsyncResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getModelAsyncResultWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of user roles.
   * 
   * @param request - GetMyRolesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMyRolesResponse
   */
  async getMyRolesWithOptions(request: $_model.GetMyRolesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMyRolesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMyRoles",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMyRolesResponse>(await this.callApi(params, req, runtime), new $_model.GetMyRolesResponse({}));
  }

  /**
   * Retrieves the list of user roles.
   * 
   * @param request - GetMyRolesRequest
   * @returns GetMyRolesResponse
   */
  async getMyRoles(request: $_model.GetMyRolesRequest): Promise<$_model.GetMyRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMyRolesWithOptions(request, runtime);
  }

  /**
   * Retrieves the tenants to which the current user belongs.
   * 
   * @param tmpReq - GetMyTenantsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMyTenantsResponse
   */
  async getMyTenantsWithOptions(tmpReq: $_model.GetMyTenantsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMyTenantsResponse> {
    tmpReq.validate();
    let request = new $_model.GetMyTenantsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.featureCodeList)) {
      request.featureCodeListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.featureCodeList, "FeatureCodeList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.featureCodeListShrink)) {
      body["FeatureCodeList"] = request.featureCodeListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMyTenants",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMyTenantsResponse>(await this.callApi(params, req, runtime), new $_model.GetMyTenantsResponse({}));
  }

  /**
   * Retrieves the tenants to which the current user belongs.
   * 
   * @param request - GetMyTenantsRequest
   * @returns GetMyTenantsResponse
   */
  async getMyTenants(request: $_model.GetMyTenantsRequest): Promise<$_model.GetMyTenantsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMyTenantsWithOptions(request, runtime);
  }

  /**
   * Queries the upstream and downstream nodes of a node.
   * 
   * @param tmpReq - GetNodeUpDownStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNodeUpDownStreamResponse
   */
  async getNodeUpDownStreamWithOptions(tmpReq: $_model.GetNodeUpDownStreamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNodeUpDownStreamResponse> {
    tmpReq.validate();
    let request = new $_model.GetNodeUpDownStreamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.nodeId)) {
      request.nodeIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodeId, "NodeId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.downStreamDepth)) {
      query["DownStreamDepth"] = request.downStreamDepth;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.upStreamDepth)) {
      query["UpStreamDepth"] = request.upStreamDepth;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nodeIdShrink)) {
      body["NodeId"] = request.nodeIdShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNodeUpDownStream",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNodeUpDownStreamResponse>(await this.callApi(params, req, runtime), new $_model.GetNodeUpDownStreamResponse({}));
  }

  /**
   * Queries the upstream and downstream nodes of a node.
   * 
   * @param request - GetNodeUpDownStreamRequest
   * @returns GetNodeUpDownStreamResponse
   */
  async getNodeUpDownStream(request: $_model.GetNodeUpDownStreamRequest): Promise<$_model.GetNodeUpDownStreamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNodeUpDownStreamWithOptions(request, runtime);
  }

  /**
   * Queries an execution record by ID. Available since version 6.2.0.
   * 
   * @param tmpReq - GetOperationRecordByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOperationRecordByIdResponse
   */
  async getOperationRecordByIdWithOptions(tmpReq: $_model.GetOperationRecordByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOperationRecordByIdResponse> {
    tmpReq.validate();
    let request = new $_model.GetOperationRecordByIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.detailCommand)) {
      request.detailCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.detailCommand, "DetailCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.detailCommandShrink)) {
      body["DetailCommand"] = request.detailCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOperationRecordById",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOperationRecordByIdResponse>(await this.callApi(params, req, runtime), new $_model.GetOperationRecordByIdResponse({}));
  }

  /**
   * Queries an execution record by ID. Available since version 6.2.0.
   * 
   * @param request - GetOperationRecordByIdRequest
   * @returns GetOperationRecordByIdResponse
   */
  async getOperationRecordById(request: $_model.GetOperationRecordByIdRequest): Promise<$_model.GetOperationRecordByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOperationRecordByIdWithOptions(request, runtime);
  }

  /**
   * Queries the details of an operation record. Available since version 6.2.0.
   * 
   * @param tmpReq - GetOperationRecordDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOperationRecordDetailResponse
   */
  async getOperationRecordDetailWithOptions(tmpReq: $_model.GetOperationRecordDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOperationRecordDetailResponse> {
    tmpReq.validate();
    let request = new $_model.GetOperationRecordDetailShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.recordDetailCommand)) {
      request.recordDetailCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.recordDetailCommand, "RecordDetailCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.recordDetailCommandShrink)) {
      body["RecordDetailCommand"] = request.recordDetailCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOperationRecordDetail",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOperationRecordDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetOperationRecordDetailResponse({}));
  }

  /**
   * Queries the details of an operation record. Available since version 6.2.0.
   * 
   * @param request - GetOperationRecordDetailRequest
   * @returns GetOperationRecordDetailResponse
   */
  async getOperationRecordDetail(request: $_model.GetOperationRecordDetailRequest): Promise<$_model.GetOperationRecordDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOperationRecordDetailWithOptions(request, runtime);
  }

  /**
   * Queries the executed code of operation records. Release version: v6.2.0.
   * 
   * @param tmpReq - GetOperationRecordRunCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOperationRecordRunCodeResponse
   */
  async getOperationRecordRunCodeWithOptions(tmpReq: $_model.GetOperationRecordRunCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOperationRecordRunCodeResponse> {
    tmpReq.validate();
    let request = new $_model.GetOperationRecordRunCodeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.codeCommand)) {
      request.codeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.codeCommand, "CodeCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.codeCommandShrink)) {
      body["CodeCommand"] = request.codeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOperationRecordRunCode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOperationRecordRunCodeResponse>(await this.callApi(params, req, runtime), new $_model.GetOperationRecordRunCodeResponse({}));
  }

  /**
   * Queries the executed code of operation records. Release version: v6.2.0.
   * 
   * @param request - GetOperationRecordRunCodeRequest
   * @returns GetOperationRecordRunCodeResponse
   */
  async getOperationRecordRunCode(request: $_model.GetOperationRecordRunCodeRequest): Promise<$_model.GetOperationRecordRunCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOperationRecordRunCodeWithOptions(request, runtime);
  }

  /**
   * Queries the submit status of data backfill.
   * 
   * @param request - GetOperationSubmitStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOperationSubmitStatusResponse
   */
  async getOperationSubmitStatusWithOptions(request: $_model.GetOperationSubmitStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOperationSubmitStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOperationSubmitStatus",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOperationSubmitStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetOperationSubmitStatusResponse({}));
  }

  /**
   * Queries the submit status of data backfill.
   * 
   * @param request - GetOperationSubmitStatusRequest
   * @returns GetOperationSubmitStatusResponse
   */
  async getOperationSubmitStatus(request: $_model.GetOperationSubmitStatusRequest): Promise<$_model.GetOperationSubmitStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOperationSubmitStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves instance information.
   * 
   * @param request - GetPhysicalInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPhysicalInstanceResponse
   */
  async getPhysicalInstanceWithOptions(request: $_model.GetPhysicalInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPhysicalInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPhysicalInstance",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPhysicalInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetPhysicalInstanceResponse({}));
  }

  /**
   * Retrieves instance information.
   * 
   * @param request - GetPhysicalInstanceRequest
   * @returns GetPhysicalInstanceResponse
   */
  async getPhysicalInstance(request: $_model.GetPhysicalInstanceRequest): Promise<$_model.GetPhysicalInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPhysicalInstanceWithOptions(request, runtime);
  }

  /**
   * Retrieves the execution logs of an instance. If the instance has been rerun multiple times, multiple log entries are returned.
   * 
   * @param request - GetPhysicalInstanceLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPhysicalInstanceLogResponse
   */
  async getPhysicalInstanceLogWithOptions(request: $_model.GetPhysicalInstanceLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPhysicalInstanceLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPhysicalInstanceLog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPhysicalInstanceLogResponse>(await this.callApi(params, req, runtime), new $_model.GetPhysicalInstanceLogResponse({}));
  }

  /**
   * Retrieves the execution logs of an instance. If the instance has been rerun multiple times, multiple log entries are returned.
   * 
   * @param request - GetPhysicalInstanceLogRequest
   * @returns GetPhysicalInstanceLogResponse
   */
  async getPhysicalInstanceLog(request: $_model.GetPhysicalInstanceLogRequest): Promise<$_model.GetPhysicalInstanceLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPhysicalInstanceLogWithOptions(request, runtime);
  }

  /**
   * Queries physical scheduling nodes.
   * 
   * @param request - GetPhysicalNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPhysicalNodeResponse
   */
  async getPhysicalNodeWithOptions(request: $_model.GetPhysicalNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPhysicalNodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.nodeId)) {
      query["NodeId"] = request.nodeId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPhysicalNode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPhysicalNodeResponse>(await this.callApi(params, req, runtime), new $_model.GetPhysicalNodeResponse({}));
  }

  /**
   * Queries physical scheduling nodes.
   * 
   * @param request - GetPhysicalNodeRequest
   * @returns GetPhysicalNodeResponse
   */
  async getPhysicalNode(request: $_model.GetPhysicalNodeRequest): Promise<$_model.GetPhysicalNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPhysicalNodeWithOptions(request, runtime);
  }

  /**
   * Queries physical nodes by output name. Only offline code nodes and integration task nodes are supported.
   * 
   * @param request - GetPhysicalNodeByOutputNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPhysicalNodeByOutputNameResponse
   */
  async getPhysicalNodeByOutputNameWithOptions(request: $_model.GetPhysicalNodeByOutputNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPhysicalNodeByOutputNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.outputName)) {
      query["OutputName"] = request.outputName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPhysicalNodeByOutputName",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPhysicalNodeByOutputNameResponse>(await this.callApi(params, req, runtime), new $_model.GetPhysicalNodeByOutputNameResponse({}));
  }

  /**
   * Queries physical nodes by output name. Only offline code nodes and integration task nodes are supported.
   * 
   * @param request - GetPhysicalNodeByOutputNameRequest
   * @returns GetPhysicalNodeByOutputNameResponse
   */
  async getPhysicalNodeByOutputName(request: $_model.GetPhysicalNodeByOutputNameRequest): Promise<$_model.GetPhysicalNodeByOutputNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPhysicalNodeByOutputNameWithOptions(request, runtime);
  }

  /**
   * Queries the code content of a scheduling node.
   * 
   * @param request - GetPhysicalNodeContentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPhysicalNodeContentResponse
   */
  async getPhysicalNodeContentWithOptions(request: $_model.GetPhysicalNodeContentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPhysicalNodeContentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.nodeId)) {
      query["NodeId"] = request.nodeId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPhysicalNodeContent",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPhysicalNodeContentResponse>(await this.callApi(params, req, runtime), new $_model.GetPhysicalNodeContentResponse({}));
  }

  /**
   * Queries the code content of a scheduling node.
   * 
   * @param request - GetPhysicalNodeContentRequest
   * @returns GetPhysicalNodeContentResponse
   */
  async getPhysicalNodeContent(request: $_model.GetPhysicalNodeContentRequest): Promise<$_model.GetPhysicalNodeContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPhysicalNodeContentWithOptions(request, runtime);
  }

  /**
   * Queries the node operation logs.
   * 
   * @param request - GetPhysicalNodeOperationLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPhysicalNodeOperationLogResponse
   */
  async getPhysicalNodeOperationLogWithOptions(request: $_model.GetPhysicalNodeOperationLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPhysicalNodeOperationLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.nodeId)) {
      query["NodeId"] = request.nodeId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPhysicalNodeOperationLog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPhysicalNodeOperationLogResponse>(await this.callApi(params, req, runtime), new $_model.GetPhysicalNodeOperationLogResponse({}));
  }

  /**
   * Queries the node operation logs.
   * 
   * @param request - GetPhysicalNodeOperationLogRequest
   * @returns GetPhysicalNodeOperationLogResponse
   */
  async getPhysicalNodeOperationLog(request: $_model.GetPhysicalNodeOperationLogRequest): Promise<$_model.GetPhysicalNodeOperationLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPhysicalNodeOperationLogWithOptions(request, runtime);
  }

  /**
   * Queries the execution result of an asynchronous pipeline task.
   * 
   * @param tmpReq - GetPipelineAsyncResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineAsyncResultResponse
   */
  async getPipelineAsyncResultWithOptions(tmpReq: $_model.GetPipelineAsyncResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineAsyncResultResponse> {
    tmpReq.validate();
    let request = new $_model.GetPipelineAsyncResultShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    let query = { };
    if (!$dara.isNull(request.asyncId)) {
      query["AsyncId"] = request.asyncId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipelineAsyncResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineAsyncResultResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineAsyncResultResponse({}));
  }

  /**
   * Queries the execution result of an asynchronous pipeline task.
   * 
   * @param request - GetPipelineAsyncResultRequest
   * @returns GetPipelineAsyncResultResponse
   */
  async getPipelineAsyncResult(request: $_model.GetPipelineAsyncResultRequest): Promise<$_model.GetPipelineAsyncResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPipelineAsyncResultWithOptions(request, runtime);
  }

  /**
   * Queries a pipeline node by pipeline node ID.
   * 
   * @param tmpReq - GetPipelineByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineByIdResponse
   */
  async getPipelineByIdWithOptions(tmpReq: $_model.GetPipelineByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineByIdResponse> {
    tmpReq.validate();
    let request = new $_model.GetPipelineByIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.queryId)) {
      request.queryIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.queryId, "QueryId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.queryIdShrink)) {
      body["QueryId"] = request.queryIdShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipelineById",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineByIdResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineByIdResponse({}));
  }

  /**
   * Queries a pipeline node by pipeline node ID.
   * 
   * @param request - GetPipelineByIdRequest
   * @returns GetPipelineByIdResponse
   */
  async getPipelineById(request: $_model.GetPipelineByIdRequest): Promise<$_model.GetPipelineByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPipelineByIdWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a project by project ID.
   * 
   * @param request - GetProjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProjectResponse
   */
  async getProjectWithOptions(request: $_model.GetProjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetProjectResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProjectResponse>(await this.callApi(params, req, runtime), new $_model.GetProjectResponse({}));
  }

  /**
   * Retrieves the details of a project by project ID.
   * 
   * @param request - GetProjectRequest
   * @returns GetProjectResponse
   */
  async getProject(request: $_model.GetProjectRequest): Promise<$_model.GetProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getProjectWithOptions(request, runtime);
  }

  /**
   * Retrieves project details by project name.
   * 
   * @param request - GetProjectByNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProjectByNameResponse
   */
  async getProjectByNameWithOptions(request: $_model.GetProjectByNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetProjectByNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProjectByName",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProjectByNameResponse>(await this.callApi(params, req, runtime), new $_model.GetProjectByNameResponse({}));
  }

  /**
   * Retrieves project details by project name.
   * 
   * @param request - GetProjectByNameRequest
   * @returns GetProjectByNameResponse
   */
  async getProjectByName(request: $_model.GetProjectByNameRequest): Promise<$_model.GetProjectByNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getProjectByNameWithOptions(request, runtime);
  }

  /**
   * Retrieves the production account for a project. Only super administrators can call this API operation.
   * 
   * @param request - GetProjectProduceUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProjectProduceUserResponse
   */
  async getProjectProduceUserWithOptions(request: $_model.GetProjectProduceUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetProjectProduceUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProjectProduceUser",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProjectProduceUserResponse>(await this.callApi(params, req, runtime), new $_model.GetProjectProduceUserResponse({}));
  }

  /**
   * Retrieves the production account for a project. Only super administrators can call this API operation.
   * 
   * @param request - GetProjectProduceUserRequest
   * @returns GetProjectProduceUserResponse
   */
  async getProjectProduceUser(request: $_model.GetProjectProduceUserRequest): Promise<$_model.GetProjectProduceUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getProjectProduceUserWithOptions(request, runtime);
  }

  /**
   * Retrieves the project whitelist.
   * 
   * @param request - GetProjectWhiteListsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProjectWhiteListsResponse
   */
  async getProjectWhiteListsWithOptions(request: $_model.GetProjectWhiteListsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetProjectWhiteListsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProjectWhiteLists",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProjectWhiteListsResponse>(await this.callApi(params, req, runtime), new $_model.GetProjectWhiteListsResponse({}));
  }

  /**
   * Retrieves the project whitelist.
   * 
   * @param request - GetProjectWhiteListsRequest
   * @returns GetProjectWhiteListsResponse
   */
  async getProjectWhiteLists(request: $_model.GetProjectWhiteListsRequest): Promise<$_model.GetProjectWhiteListsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getProjectWhiteListsWithOptions(request, runtime);
  }

  /**
   * Retrieves the alert configuration by monitored object ID. Available in version 5.4.2.
   * 
   * @param request - GetQualityAlertOfAllRuleScopeByWatchIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityAlertOfAllRuleScopeByWatchIdResponse
   */
  async getQualityAlertOfAllRuleScopeByWatchIdWithOptions(request: $_model.GetQualityAlertOfAllRuleScopeByWatchIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityAlertOfAllRuleScopeByWatchIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.watchId)) {
      query["WatchId"] = request.watchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityAlertOfAllRuleScopeByWatchId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityAlertOfAllRuleScopeByWatchIdResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityAlertOfAllRuleScopeByWatchIdResponse({}));
  }

  /**
   * Retrieves the alert configuration by monitored object ID. Available in version 5.4.2.
   * 
   * @param request - GetQualityAlertOfAllRuleScopeByWatchIdRequest
   * @returns GetQualityAlertOfAllRuleScopeByWatchIdResponse
   */
  async getQualityAlertOfAllRuleScopeByWatchId(request: $_model.GetQualityAlertOfAllRuleScopeByWatchIdRequest): Promise<$_model.GetQualityAlertOfAllRuleScopeByWatchIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityAlertOfAllRuleScopeByWatchIdWithOptions(request, runtime);
  }

  /**
   * Queries the execution progress and results of an asynchronous task for creating or modifying an exception archive table based on the progress ID. Release version: v6.3.0.
   * 
   * @param request - GetQualityArchiveTableProgressRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityArchiveTableProgressResponse
   */
  async getQualityArchiveTableProgressWithOptions(request: $_model.GetQualityArchiveTableProgressRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityArchiveTableProgressResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.progressId)) {
      query["ProgressId"] = request.progressId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityArchiveTableProgress",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityArchiveTableProgressResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityArchiveTableProgressResponse({}));
  }

  /**
   * Queries the execution progress and results of an asynchronous task for creating or modifying an exception archive table based on the progress ID. Release version: v6.3.0.
   * 
   * @param request - GetQualityArchiveTableProgressRequest
   * @returns GetQualityArchiveTableProgressResponse
   */
  async getQualityArchiveTableProgress(request: $_model.GetQualityArchiveTableProgressRequest): Promise<$_model.GetQualityArchiveTableProgressResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityArchiveTableProgressWithOptions(request, runtime);
  }

  /**
   * Retrieves a quality rule object. Released in version v5.4.2.
   * 
   * @param request - GetQualityRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityRuleResponse
   */
  async getQualityRuleWithOptions(request: $_model.GetQualityRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityRule",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityRuleResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityRuleResponse({}));
  }

  /**
   * Retrieves a quality rule object. Released in version v5.4.2.
   * 
   * @param request - GetQualityRuleRequest
   * @returns GetQualityRuleResponse
   */
  async getQualityRule(request: $_model.GetQualityRuleRequest): Promise<$_model.GetQualityRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityRuleWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a quality task object. Released in v5.4.2.
   * 
   * @param request - GetQualityRuleTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityRuleTaskResponse
   */
  async getQualityRuleTaskWithOptions(request: $_model.GetQualityRuleTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityRuleTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.ruleTaskId)) {
      query["RuleTaskId"] = request.ruleTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityRuleTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityRuleTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityRuleTaskResponse({}));
  }

  /**
   * Retrieves the details of a quality task object. Released in v5.4.2.
   * 
   * @param request - GetQualityRuleTaskRequest
   * @returns GetQualityRuleTaskResponse
   */
  async getQualityRuleTask(request: $_model.GetQualityRuleTaskRequest): Promise<$_model.GetQualityRuleTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityRuleTaskWithOptions(request, runtime);
  }

  /**
   * Retrieves the log content of a quality task object. Released in v5.4.2.
   * 
   * @param request - GetQualityRuleTaskLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityRuleTaskLogResponse
   */
  async getQualityRuleTaskLogWithOptions(request: $_model.GetQualityRuleTaskLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityRuleTaskLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.ruleTaskId)) {
      query["RuleTaskId"] = request.ruleTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityRuleTaskLog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityRuleTaskLogResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityRuleTaskLogResponse({}));
  }

  /**
   * Retrieves the log content of a quality task object. Released in v5.4.2.
   * 
   * @param request - GetQualityRuleTaskLogRequest
   * @returns GetQualityRuleTaskLogResponse
   */
  async getQualityRuleTaskLog(request: $_model.GetQualityRuleTaskLogRequest): Promise<$_model.GetQualityRuleTaskLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityRuleTaskLogWithOptions(request, runtime);
  }

  /**
   * Retrieves a quality schedule object. Released in version 5.4.2.
   * 
   * @param request - GetQualityScheduleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityScheduleResponse
   */
  async getQualityScheduleWithOptions(request: $_model.GetQualityScheduleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityScheduleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualitySchedule",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityScheduleResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityScheduleResponse({}));
  }

  /**
   * Retrieves a quality schedule object. Released in version 5.4.2.
   * 
   * @param request - GetQualityScheduleRequest
   * @returns GetQualityScheduleResponse
   */
  async getQualitySchedule(request: $_model.GetQualityScheduleRequest): Promise<$_model.GetQualityScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityScheduleWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of scheduling settings by monitored object ID. Release version: v5.4.2.
   * 
   * @param request - GetQualitySchedulesByWatchIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualitySchedulesByWatchIdResponse
   */
  async getQualitySchedulesByWatchIdWithOptions(request: $_model.GetQualitySchedulesByWatchIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualitySchedulesByWatchIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.watchId)) {
      query["WatchId"] = request.watchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualitySchedulesByWatchId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualitySchedulesByWatchIdResponse>(await this.callApi(params, req, runtime), new $_model.GetQualitySchedulesByWatchIdResponse({}));
  }

  /**
   * Retrieves the list of scheduling settings by monitored object ID. Release version: v5.4.2.
   * 
   * @param request - GetQualitySchedulesByWatchIdRequest
   * @returns GetQualitySchedulesByWatchIdResponse
   */
  async getQualitySchedulesByWatchId(request: $_model.GetQualitySchedulesByWatchIdRequest): Promise<$_model.GetQualitySchedulesByWatchIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualitySchedulesByWatchIdWithOptions(request, runtime);
  }

  /**
   * Retrieves a quality template object. Released in version v5.4.2.
   * 
   * @param request - GetQualityTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityTemplateResponse
   */
  async getQualityTemplateWithOptions(request: $_model.GetQualityTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityTemplateResponse({}));
  }

  /**
   * Retrieves a quality template object. Released in version v5.4.2.
   * 
   * @param request - GetQualityTemplateRequest
   * @returns GetQualityTemplateResponse
   */
  async getQualityTemplate(request: $_model.GetQualityTemplateRequest): Promise<$_model.GetQualityTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityTemplateWithOptions(request, runtime);
  }

  /**
   * Retrieves a quality monitoring object.
   * Online version: v5.4.2.
   * 
   * @param request - GetQualityWatchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityWatchResponse
   */
  async getQualityWatchWithOptions(request: $_model.GetQualityWatchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityWatchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityWatch",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityWatchResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityWatchResponse({}));
  }

  /**
   * Retrieves a quality monitoring object.
   * Online version: v5.4.2.
   * 
   * @param request - GetQualityWatchRequest
   * @returns GetQualityWatchResponse
   */
  async getQualityWatch(request: $_model.GetQualityWatchRequest): Promise<$_model.GetQualityWatchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityWatchWithOptions(request, runtime);
  }

  /**
   * Retrieves quality watchtask records by the original ID of the monitored object, such as a data source ID, table ID, or metric ID. Released in version v5.4.2.
   * 
   * @param request - GetQualityWatchByObjectIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityWatchByObjectIdResponse
   */
  async getQualityWatchByObjectIdWithOptions(request: $_model.GetQualityWatchByObjectIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityWatchByObjectIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.watchObjectId)) {
      query["WatchObjectId"] = request.watchObjectId;
    }

    if (!$dara.isNull(request.watchType)) {
      query["WatchType"] = request.watchType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityWatchByObjectId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityWatchByObjectIdResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityWatchByObjectIdResponse({}));
  }

  /**
   * Retrieves quality watchtask records by the original ID of the monitored object, such as a data source ID, table ID, or metric ID. Released in version v5.4.2.
   * 
   * @param request - GetQualityWatchByObjectIdRequest
   * @returns GetQualityWatchByObjectIdResponse
   */
  async getQualityWatchByObjectId(request: $_model.GetQualityWatchByObjectIdRequest): Promise<$_model.GetQualityWatchByObjectIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityWatchByObjectIdWithOptions(request, runtime);
  }

  /**
   * Retrieves a monitoring node object. Online version: v5.4.2.
   * 
   * @param request - GetQualityWatchTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityWatchTaskResponse
   */
  async getQualityWatchTaskWithOptions(request: $_model.GetQualityWatchTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityWatchTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.watchTaskId)) {
      query["WatchTaskId"] = request.watchTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityWatchTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityWatchTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityWatchTaskResponse({}));
  }

  /**
   * Retrieves a monitoring node object. Online version: v5.4.2.
   * 
   * @param request - GetQualityWatchTaskRequest
   * @returns GetQualityWatchTaskResponse
   */
  async getQualityWatchTask(request: $_model.GetQualityWatchTaskRequest): Promise<$_model.GetQualityWatchTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityWatchTaskWithOptions(request, runtime);
  }

  /**
   * Retrieves the log content of the monitoring task object. Released in v5.4.2.
   * 
   * @param request - GetQualityWatchTaskLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQualityWatchTaskLogResponse
   */
  async getQualityWatchTaskLogWithOptions(request: $_model.GetQualityWatchTaskLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQualityWatchTaskLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.watchTaskId)) {
      query["WatchTaskId"] = request.watchTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQualityWatchTaskLog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQualityWatchTaskLogResponse>(await this.callApi(params, req, runtime), new $_model.GetQualityWatchTaskLogResponse({}));
  }

  /**
   * Retrieves the log content of the monitoring task object. Released in v5.4.2.
   * 
   * @param request - GetQualityWatchTaskLogRequest
   * @returns GetQualityWatchTaskLogResponse
   */
  async getQualityWatchTaskLog(request: $_model.GetQualityWatchTaskLogRequest): Promise<$_model.GetQualityWatchTaskLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQualityWatchTaskLogWithOptions(request, runtime);
  }

  /**
   * Retrieves the cluster version based on the cluster ID.
   * 
   * @param request - GetQueueEngineVersionByEnvRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQueueEngineVersionByEnvResponse
   */
  async getQueueEngineVersionByEnvWithOptions(request: $_model.GetQueueEngineVersionByEnvRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetQueueEngineVersionByEnvResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clusterId)) {
      query["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.queueName)) {
      query["QueueName"] = request.queueName;
    }

    if (!$dara.isNull(request.streamBatchMode)) {
      query["StreamBatchMode"] = request.streamBatchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQueueEngineVersionByEnv",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQueueEngineVersionByEnvResponse>(await this.callApi(params, req, runtime), new $_model.GetQueueEngineVersionByEnvResponse({}));
  }

  /**
   * Retrieves the cluster version based on the cluster ID.
   * 
   * @param request - GetQueueEngineVersionByEnvRequest
   * @returns GetQueueEngineVersionByEnvResponse
   */
  async getQueueEngineVersionByEnv(request: $_model.GetQueueEngineVersionByEnvRequest): Promise<$_model.GetQueueEngineVersionByEnvResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getQueueEngineVersionByEnvWithOptions(request, runtime);
  }

  /**
   * Retrieves the quality rectification process. Released in version 6.4.0.
   * 
   * @param tmpReq - GetRectifyFlowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRectifyFlowResponse
   */
  async getRectifyFlowWithOptions(tmpReq: $_model.GetRectifyFlowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRectifyFlowResponse> {
    tmpReq.validate();
    let request = new $_model.GetRectifyFlowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.getQuery)) {
      request.getQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.getQuery, "GetQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.getQueryShrink)) {
      body["GetQuery"] = request.getQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRectifyFlow",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRectifyFlowResponse>(await this.callApi(params, req, runtime), new $_model.GetRectifyFlowResponse({}));
  }

  /**
   * Retrieves the quality rectification process. Released in version 6.4.0.
   * 
   * @param request - GetRectifyFlowRequest
   * @returns GetRectifyFlowResponse
   */
  async getRectifyFlow(request: $_model.GetRectifyFlowRequest): Promise<$_model.GetRectifyFlowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRectifyFlowWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a resource file.
   * 
   * @param request - GetResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceResponse
   */
  async getResourceWithOptions(request: $_model.GetResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceResponse({}));
  }

  /**
   * Retrieves the details of a resource file.
   * 
   * @param request - GetResourceRequest
   * @returns GetResourceResponse
   */
  async getResource(request: $_model.GetResourceRequest): Promise<$_model.GetResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourceWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a specified version of a resource file.
   * 
   * @param request - GetResourceByVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceByVersionResponse
   */
  async getResourceByVersionWithOptions(request: $_model.GetResourceByVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceByVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceByVersion",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceByVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceByVersionResponse({}));
  }

  /**
   * Retrieves the details of a specified version of a resource file.
   * 
   * @param request - GetResourceByVersionRequest
   * @returns GetResourceByVersionResponse
   */
  async getResourceByVersion(request: $_model.GetResourceByVersionRequest): Promise<$_model.GetResourceByVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourceByVersionWithOptions(request, runtime);
  }

  /**
   * Online version: v5.4.2.
   * 
   * @param tmpReq - GetRowPermissionByTableGuidsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRowPermissionByTableGuidsResponse
   */
  async getRowPermissionByTableGuidsWithOptions(tmpReq: $_model.GetRowPermissionByTableGuidsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRowPermissionByTableGuidsResponse> {
    tmpReq.validate();
    let request = new $_model.GetRowPermissionByTableGuidsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.getRowPermissionByTableGuidsQuery)) {
      request.getRowPermissionByTableGuidsQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.getRowPermissionByTableGuidsQuery, "GetRowPermissionByTableGuidsQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.getRowPermissionByTableGuidsQueryShrink)) {
      body["GetRowPermissionByTableGuidsQuery"] = request.getRowPermissionByTableGuidsQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRowPermissionByTableGuids",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRowPermissionByTableGuidsResponse>(await this.callApi(params, req, runtime), new $_model.GetRowPermissionByTableGuidsResponse({}));
  }

  /**
   * Online version: v5.4.2.
   * 
   * @param request - GetRowPermissionByTableGuidsRequest
   * @returns GetRowPermissionByTableGuidsResponse
   */
  async getRowPermissionByTableGuids(request: $_model.GetRowPermissionByTableGuidsRequest): Promise<$_model.GetRowPermissionByTableGuidsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRowPermissionByTableGuidsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a data classification. Release version: v5.4.2.
   * 
   * @param request - GetSecurityClassifyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSecurityClassifyResponse
   */
  async getSecurityClassifyWithOptions(request: $_model.GetSecurityClassifyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSecurityClassifyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSecurityClassify",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSecurityClassifyResponse>(await this.callApi(params, req, runtime), new $_model.GetSecurityClassifyResponse({}));
  }

  /**
   * Queries the details of a data classification. Release version: v5.4.2.
   * 
   * @param request - GetSecurityClassifyRequest
   * @returns GetSecurityClassifyResponse
   */
  async getSecurityClassify(request: $_model.GetSecurityClassifyRequest): Promise<$_model.GetSecurityClassifyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSecurityClassifyWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of the recognition result. Release version: v5.4.2.
   * 
   * @param request - GetSecurityIdentifyResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSecurityIdentifyResultResponse
   */
  async getSecurityIdentifyResultWithOptions(request: $_model.GetSecurityIdentifyResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSecurityIdentifyResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSecurityIdentifyResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSecurityIdentifyResultResponse>(await this.callApi(params, req, runtime), new $_model.GetSecurityIdentifyResultResponse({}));
  }

  /**
   * Retrieves the details of the recognition result. Release version: v5.4.2.
   * 
   * @param request - GetSecurityIdentifyResultRequest
   * @returns GetSecurityIdentifyResultResponse
   */
  async getSecurityIdentifyResult(request: $_model.GetSecurityIdentifyResultRequest): Promise<$_model.GetSecurityIdentifyResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSecurityIdentifyResultWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data classification level. Release version: v5.4.2.
   * 
   * @param request - GetSecurityLevelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSecurityLevelResponse
   */
  async getSecurityLevelWithOptions(request: $_model.GetSecurityLevelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSecurityLevelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.index)) {
      query["Index"] = request.index;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSecurityLevel",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSecurityLevelResponse>(await this.callApi(params, req, runtime), new $_model.GetSecurityLevelResponse({}));
  }

  /**
   * Retrieves the details of a data classification level. Release version: v5.4.2.
   * 
   * @param request - GetSecurityLevelRequest
   * @returns GetSecurityLevelResponse
   */
  async getSecurityLevel(request: $_model.GetSecurityLevelRequest): Promise<$_model.GetSecurityLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSecurityLevelWithOptions(request, runtime);
  }

  /**
   * Retrieves the value of a key by its name. Available since v5.4.2.
   * 
   * @param request - GetSecuritySecretKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSecuritySecretKeyResponse
   */
  async getSecuritySecretKeyWithOptions(request: $_model.GetSecuritySecretKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSecuritySecretKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSecuritySecretKey",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSecuritySecretKeyResponse>(await this.callApi(params, req, runtime), new $_model.GetSecuritySecretKeyResponse({}));
  }

  /**
   * Retrieves the value of a key by its name. Available since v5.4.2.
   * 
   * @param request - GetSecuritySecretKeyRequest
   * @returns GetSecuritySecretKeyResponse
   */
  async getSecuritySecretKey(request: $_model.GetSecuritySecretKeyRequest): Promise<$_model.GetSecuritySecretKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSecuritySecretKeyWithOptions(request, runtime);
  }

  /**
   * Retrieves the Dataphin server version.
   * 
   * @remarks
   * Queries the details of published APIs based on the appKey.
   * 
   * @param request - GetServerVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServerVersionResponse
   */
  async getServerVersionWithOptions(request: $_model.GetServerVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetServerVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServerVersion",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServerVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetServerVersionResponse({}));
  }

  /**
   * Retrieves the Dataphin server version.
   * 
   * @remarks
   * Queries the details of published APIs based on the appKey.
   * 
   * @param request - GetServerVersionRequest
   * @returns GetServerVersionResponse
   */
  async getServerVersion(request: $_model.GetServerVersionRequest): Promise<$_model.GetServerVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getServerVersionWithOptions(request, runtime);
  }

  /**
   * Retrieves the description and metadata of an integration source table, including the table description and field list. This operation supports three sources: project or compute source tables, direct query tables of data sources, and externally collected data sources. The query results are returned in real time. For external data sources, metadata collection must be completed first. Release version: v6.3.2.
   * 
   * @param tmpReq - GetSourceTableMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSourceTableMetaResponse
   */
  async getSourceTableMetaWithOptions(tmpReq: $_model.GetSourceTableMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSourceTableMetaResponse> {
    tmpReq.validate();
    let request = new $_model.GetSourceTableMetaShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.query)) {
      request.queryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.query, "Query", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.queryShrink)) {
      body["Query"] = request.queryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSourceTableMeta",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSourceTableMetaResponse>(await this.callApi(params, req, runtime), new $_model.GetSourceTableMetaResponse({}));
  }

  /**
   * Retrieves the description and metadata of an integration source table, including the table description and field list. This operation supports three sources: project or compute source tables, direct query tables of data sources, and externally collected data sources. The query results are returned in real time. For external data sources, metadata collection must be completed first. Release version: v6.3.2.
   * 
   * @param request - GetSourceTableMetaRequest
   * @returns GetSourceTableMetaResponse
   */
  async getSourceTableMeta(request: $_model.GetSourceTableMetaRequest): Promise<$_model.GetSourceTableMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSourceTableMetaWithOptions(request, runtime);
  }

  /**
   * Retrieves the Spark client information for the cluster associated with the compute source.
   * 
   * @param request - GetSparkLocalClientInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSparkLocalClientInfoResponse
   */
  async getSparkLocalClientInfoWithOptions(request: $_model.GetSparkLocalClientInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSparkLocalClientInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.envEnum)) {
      query["EnvEnum"] = request.envEnum;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSparkLocalClientInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSparkLocalClientInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetSparkLocalClientInfoResponse({}));
  }

  /**
   * Retrieves the Spark client information for the cluster associated with the compute source.
   * 
   * @param request - GetSparkLocalClientInfoRequest
   * @returns GetSparkLocalClientInfoResponse
   */
  async getSparkLocalClientInfo(request: $_model.GetSparkLocalClientInfoRequest): Promise<$_model.GetSparkLocalClientInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSparkLocalClientInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a standard. Released in v5.4.2.
   * 
   * @param tmpReq - GetStandardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStandardResponse
   */
  async getStandardWithOptions(tmpReq: $_model.GetStandardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStandardResponse> {
    tmpReq.validate();
    let request = new $_model.GetStandardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.standardGetQuery)) {
      request.standardGetQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.standardGetQuery, "StandardGetQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.standardGetQueryShrink)) {
      body["StandardGetQuery"] = request.standardGetQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStandard",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStandardResponse>(await this.callApi(params, req, runtime), new $_model.GetStandardResponse({}));
  }

  /**
   * Retrieves the details of a standard. Released in v5.4.2.
   * 
   * @param request - GetStandardRequest
   * @returns GetStandardResponse
   */
  async getStandard(request: $_model.GetStandardRequest): Promise<$_model.GetStandardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStandardWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data standard lookup table. Available in v5.4.2 and later.
   * 
   * @param request - GetStandardLookupTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStandardLookupTableResponse
   */
  async getStandardLookupTableWithOptions(request: $_model.GetStandardLookupTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStandardLookupTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.nullable)) {
      query["Nullable"] = request.nullable;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStandardLookupTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStandardLookupTableResponse>(await this.callApi(params, req, runtime), new $_model.GetStandardLookupTableResponse({}));
  }

  /**
   * Retrieves the details of a data standard lookup table. Available in v5.4.2 and later.
   * 
   * @param request - GetStandardLookupTableRequest
   * @returns GetStandardLookupTableResponse
   */
  async getStandardLookupTable(request: $_model.GetStandardLookupTableRequest): Promise<$_model.GetStandardLookupTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStandardLookupTableWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a standard set. Release version: v5.4.2.
   * 
   * @param request - GetStandardSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStandardSetResponse
   */
  async getStandardSetWithOptions(request: $_model.GetStandardSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStandardSetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.nullable)) {
      query["Nullable"] = request.nullable;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStandardSet",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStandardSetResponse>(await this.callApi(params, req, runtime), new $_model.GetStandardSetResponse({}));
  }

  /**
   * Retrieves the details of a standard set. Release version: v5.4.2.
   * 
   * @param request - GetStandardSetRequest
   * @returns GetStandardSetResponse
   */
  async getStandardSet(request: $_model.GetStandardSetRequest): Promise<$_model.GetStandardSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStandardSetWithOptions(request, runtime);
  }

  /**
   * Queries the statistics of standards by standard type under a directory.
   * Available since: v5.4.2.
   * 
   * @param tmpReq - GetStandardStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStandardStatisticsResponse
   */
  async getStandardStatisticsWithOptions(tmpReq: $_model.GetStandardStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStandardStatisticsResponse> {
    tmpReq.validate();
    let request = new $_model.GetStandardStatisticsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.statisticsQuery)) {
      request.statisticsQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.statisticsQuery, "StatisticsQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.statisticsQueryShrink)) {
      body["StatisticsQuery"] = request.statisticsQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStandardStatistics",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStandardStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.GetStandardStatisticsResponse({}));
  }

  /**
   * Queries the statistics of standards by standard type under a directory.
   * Available since: v5.4.2.
   * 
   * @param request - GetStandardStatisticsRequest
   * @returns GetStandardStatisticsResponse
   */
  async getStandardStatistics(request: $_model.GetStandardStatisticsRequest): Promise<$_model.GetStandardStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStandardStatisticsWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data standard template. Released in version v5.4.2.
   * 
   * @param tmpReq - GetStandardTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStandardTemplateResponse
   */
  async getStandardTemplateWithOptions(tmpReq: $_model.GetStandardTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStandardTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.GetStandardTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filterQuery)) {
      request.filterQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterQuery, "FilterQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.nullable)) {
      query["Nullable"] = request.nullable;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterQueryShrink)) {
      body["FilterQuery"] = request.filterQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStandardTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStandardTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetStandardTemplateResponse({}));
  }

  /**
   * Retrieves the details of a data standard template. Released in version v5.4.2.
   * 
   * @param request - GetStandardTemplateRequest
   * @returns GetStandardTemplateResponse
   */
  async getStandardTemplate(request: $_model.GetStandardTemplateRequest): Promise<$_model.GetStandardTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStandardTemplateWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a data standard word root. Released in v5.4.2.
   * 
   * @param request - GetStandardWordRootRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStandardWordRootResponse
   */
  async getStandardWordRootWithOptions(request: $_model.GetStandardWordRootRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStandardWordRootResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.nullable)) {
      query["Nullable"] = request.nullable;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStandardWordRoot",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStandardWordRootResponse>(await this.callApi(params, req, runtime), new $_model.GetStandardWordRootResponse({}));
  }

  /**
   * Retrieves the details of a data standard word root. Released in v5.4.2.
   * 
   * @param request - GetStandardWordRootRequest
   * @returns GetStandardWordRootResponse
   */
  async getStandardWordRoot(request: $_model.GetStandardWordRootRequest): Promise<$_model.GetStandardWordRootResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStandardWordRootWithOptions(request, runtime);
  }

  /**
   * Queries a list of real-time development tasks.
   * 
   * @param request - GetStreamJobsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStreamJobsResponse
   */
  async getStreamJobsWithOptions(request: $_model.GetStreamJobsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStreamJobsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStreamJobs",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStreamJobsResponse>(await this.callApi(params, req, runtime), new $_model.GetStreamJobsResponse({}));
  }

  /**
   * Queries a list of real-time development tasks.
   * 
   * @param request - GetStreamJobsRequest
   * @returns GetStreamJobsResponse
   */
  async getStreamJobs(request: $_model.GetStreamJobsRequest): Promise<$_model.GetStreamJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStreamJobsWithOptions(request, runtime);
  }

  /**
   * Retrieves the full text of JobManager or TaskManager logs. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves the full text of JobManager or TaskManager logs in the production environment.
   * 
   * @param request - GetStreamLogContentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStreamLogContentResponse
   */
  async getStreamLogContentWithOptions(request: $_model.GetStreamLogContentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStreamLogContentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deploymentInstanceId)) {
      query["DeploymentInstanceId"] = request.deploymentInstanceId;
    }

    if (!$dara.isNull(request.logName)) {
      query["LogName"] = request.logName;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.taskmanagerId)) {
      query["TaskmanagerId"] = request.taskmanagerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStreamLogContent",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStreamLogContentResponse>(await this.callApi(params, req, runtime), new $_model.GetStreamLogContentResponse({}));
  }

  /**
   * Retrieves the full text of JobManager or TaskManager logs. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves the full text of JobManager or TaskManager logs in the production environment.
   * 
   * @param request - GetStreamLogContentRequest
   * @returns GetStreamLogContentResponse
   */
  async getStreamLogContent(request: $_model.GetStreamLogContentRequest): Promise<$_model.GetStreamLogContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStreamLogContentWithOptions(request, runtime);
  }

  /**
   * Retrieves a single start or stop operation record and the log content. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves a single start or stop operation record and the log content by querying the production environment.
   * 
   * @param request - GetStreamOpsRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStreamOpsRecordResponse
   */
  async getStreamOpsRecordWithOptions(request: $_model.GetStreamOpsRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStreamOpsRecordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.opsRecordId)) {
      query["OpsRecordId"] = request.opsRecordId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStreamOpsRecord",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStreamOpsRecordResponse>(await this.callApi(params, req, runtime), new $_model.GetStreamOpsRecordResponse({}));
  }

  /**
   * Retrieves a single start or stop operation record and the log content. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves a single start or stop operation record and the log content by querying the production environment.
   * 
   * @param request - GetStreamOpsRecordRequest
   * @returns GetStreamOpsRecordResponse
   */
  async getStreamOpsRecord(request: $_model.GetStreamOpsRecordRequest): Promise<$_model.GetStreamOpsRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStreamOpsRecordWithOptions(request, runtime);
  }

  /**
   * Queries the basic information and running status of a real-time task. Available since v6.4.0.
   * 
   * @remarks
   * Queries the basic information and running status of a real-time task. The DEV and PROD environments are supported.
   * 
   * @param request - GetStreamTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetStreamTaskResponse
   */
  async getStreamTaskWithOptions(request: $_model.GetStreamTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetStreamTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetStreamTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetStreamTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetStreamTaskResponse({}));
  }

  /**
   * Queries the basic information and running status of a real-time task. Available since v6.4.0.
   * 
   * @remarks
   * Queries the basic information and running status of a real-time task. The DEV and PROD environments are supported.
   * 
   * @param request - GetStreamTaskRequest
   * @returns GetStreamTaskResponse
   */
  async getStreamTask(request: $_model.GetStreamTaskRequest): Promise<$_model.GetStreamTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getStreamTaskWithOptions(request, runtime);
  }

  /**
   * Queries an aggregate table. Available since version 6.5.0.
   * 
   * @remarks
   * Queries the current working version of an aggregate table in a specified environment, including the project, statistical granularity, primary key, partitions, and physical fields. Use the BizUnitId and ModelId returned by ListSummaryTables, and keep the same Env as the list query. You do not need to provide ProjectId or QueryDraft.
   * 
   * @param request - GetSummaryTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSummaryTableResponse
   */
  async getSummaryTableWithOptions(request: $_model.GetSummaryTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSummaryTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizUnitId)) {
      query["BizUnitId"] = request.bizUnitId;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSummaryTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSummaryTableResponse>(await this.callApi(params, req, runtime), new $_model.GetSummaryTableResponse({}));
  }

  /**
   * Queries an aggregate table. Available since version 6.5.0.
   * 
   * @remarks
   * Queries the current working version of an aggregate table in a specified environment, including the project, statistical granularity, primary key, partitions, and physical fields. Use the BizUnitId and ModelId returned by ListSummaryTables, and keep the same Env as the list query. You do not need to provide ProjectId or QueryDraft.
   * 
   * @param request - GetSummaryTableRequest
   * @returns GetSummaryTableResponse
   */
  async getSummaryTable(request: $_model.GetSummaryTableRequest): Promise<$_model.GetSummaryTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSummaryTableWithOptions(request, runtime);
  }

  /**
   * Retrieves the dagrun information for all business dates of a data backfill workflow.
   * 
   * @param request - GetSupplementDagrunRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSupplementDagrunResponse
   */
  async getSupplementDagrunWithOptions(request: $_model.GetSupplementDagrunRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSupplementDagrunResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.supplementId)) {
      query["SupplementId"] = request.supplementId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSupplementDagrun",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSupplementDagrunResponse>(await this.callApi(params, req, runtime), new $_model.GetSupplementDagrunResponse({}));
  }

  /**
   * Retrieves the dagrun information for all business dates of a data backfill workflow.
   * 
   * @param request - GetSupplementDagrunRequest
   * @returns GetSupplementDagrunResponse
   */
  async getSupplementDagrun(request: $_model.GetSupplementDagrunRequest): Promise<$_model.GetSupplementDagrunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSupplementDagrunWithOptions(request, runtime);
  }

  /**
   * Lists all node instances for a specific business date in a data backfill workflow.
   * 
   * @param request - GetSupplementDagrunInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSupplementDagrunInstanceResponse
   */
  async getSupplementDagrunInstanceWithOptions(request: $_model.GetSupplementDagrunInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSupplementDagrunInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dagrunId)) {
      query["DagrunId"] = request.dagrunId;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSupplementDagrunInstance",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSupplementDagrunInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetSupplementDagrunInstanceResponse({}));
  }

  /**
   * Lists all node instances for a specific business date in a data backfill workflow.
   * 
   * @param request - GetSupplementDagrunInstanceRequest
   * @returns GetSupplementDagrunInstanceResponse
   */
  async getSupplementDagrunInstance(request: $_model.GetSupplementDagrunInstanceRequest): Promise<$_model.GetSupplementDagrunInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSupplementDagrunInstanceWithOptions(request, runtime);
  }

  /**
   * Queries the details of the table asset inventory. Released in version 6.3.2.
   * 
   * @param request - GetTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableResponse
   */
  async getTableWithOptions(request: $_model.GetTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.tableGuid)) {
      query["TableGuid"] = request.tableGuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableResponse>(await this.callApi(params, req, runtime), new $_model.GetTableResponse({}));
  }

  /**
   * Queries the details of the table asset inventory. Released in version 6.3.2.
   * 
   * @param request - GetTableRequest
   * @returns GetTableResponse
   */
  async getTable(request: $_model.GetTableRequest): Promise<$_model.GetTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTableWithOptions(request, runtime);
  }

  /**
   * Queries the column lineage information of tables.
   * 
   * @param tmpReq - GetTableColumnLineageByTaskIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableColumnLineageByTaskIdResponse
   */
  async getTableColumnLineageByTaskIdWithOptions(tmpReq: $_model.GetTableColumnLineageByTaskIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableColumnLineageByTaskIdResponse> {
    tmpReq.validate();
    let request = new $_model.GetTableColumnLineageByTaskIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tableColumnLineageByTaskIdQuery)) {
      request.tableColumnLineageByTaskIdQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tableColumnLineageByTaskIdQuery, "TableColumnLineageByTaskIdQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tableColumnLineageByTaskIdQueryShrink)) {
      body["TableColumnLineageByTaskIdQuery"] = request.tableColumnLineageByTaskIdQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableColumnLineageByTaskId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableColumnLineageByTaskIdResponse>(await this.callApi(params, req, runtime), new $_model.GetTableColumnLineageByTaskIdResponse({}));
  }

  /**
   * Queries the column lineage information of tables.
   * 
   * @param request - GetTableColumnLineageByTaskIdRequest
   * @returns GetTableColumnLineageByTaskIdResponse
   */
  async getTableColumnLineageByTaskId(request: $_model.GetTableColumnLineageByTaskIdRequest): Promise<$_model.GetTableColumnLineageByTaskIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTableColumnLineageByTaskIdWithOptions(request, runtime);
  }

  /**
   * Queries the lineage information of asset table fields. Release version: v5.4.2.
   * 
   * @param tmpReq - GetTableColumnLineagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableColumnLineagesResponse
   */
  async getTableColumnLineagesWithOptions(tmpReq: $_model.GetTableColumnLineagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableColumnLineagesResponse> {
    tmpReq.validate();
    let request = new $_model.GetTableColumnLineagesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filterQuery)) {
      request.filterQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterQuery, "FilterQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.tableGuid)) {
      query["TableGuid"] = request.tableGuid;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterQueryShrink)) {
      body["FilterQuery"] = request.filterQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableColumnLineages",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableColumnLineagesResponse>(await this.callApi(params, req, runtime), new $_model.GetTableColumnLineagesResponse({}));
  }

  /**
   * Queries the lineage information of asset table fields. Release version: v5.4.2.
   * 
   * @param request - GetTableColumnLineagesRequest
   * @returns GetTableColumnLineagesResponse
   */
  async getTableColumnLineages(request: $_model.GetTableColumnLineagesRequest): Promise<$_model.GetTableColumnLineagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTableColumnLineagesWithOptions(request, runtime);
  }

  /**
   * Queries the fields of Dataphin tables in the asset inventory. Supported table types include logical dimension tables, logical fact tables, logical aggregate tables, logical tag tables, logical table views, physical tables, physical views, and materialized views. Released in version 5.4.2.
   * 
   * @param request - GetTableColumnsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableColumnsResponse
   */
  async getTableColumnsWithOptions(request: $_model.GetTableColumnsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableColumnsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalog)) {
      query["Catalog"] = request.catalog;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.tableGuid)) {
      query["TableGuid"] = request.tableGuid;
    }

    if (!$dara.isNull(request.tableName)) {
      query["TableName"] = request.tableName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableColumns",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableColumnsResponse>(await this.callApi(params, req, runtime), new $_model.GetTableColumnsResponse({}));
  }

  /**
   * Queries the fields of Dataphin tables in the asset inventory. Supported table types include logical dimension tables, logical fact tables, logical aggregate tables, logical tag tables, logical table views, physical tables, physical views, and materialized views. Released in version 5.4.2.
   * 
   * @param request - GetTableColumnsRequest
   * @returns GetTableColumnsResponse
   */
  async getTableColumns(request: $_model.GetTableColumnsRequest): Promise<$_model.GetTableColumnsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTableColumnsWithOptions(request, runtime);
  }

  /**
   * Queries table lineage information.
   * 
   * @param tmpReq - GetTableLineageByTaskIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableLineageByTaskIdResponse
   */
  async getTableLineageByTaskIdWithOptions(tmpReq: $_model.GetTableLineageByTaskIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableLineageByTaskIdResponse> {
    tmpReq.validate();
    let request = new $_model.GetTableLineageByTaskIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tableLineageByTaskIdQuery)) {
      request.tableLineageByTaskIdQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tableLineageByTaskIdQuery, "TableLineageByTaskIdQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tableLineageByTaskIdQueryShrink)) {
      body["TableLineageByTaskIdQuery"] = request.tableLineageByTaskIdQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableLineageByTaskId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableLineageByTaskIdResponse>(await this.callApi(params, req, runtime), new $_model.GetTableLineageByTaskIdResponse({}));
  }

  /**
   * Queries table lineage information.
   * 
   * @param request - GetTableLineageByTaskIdRequest
   * @returns GetTableLineageByTaskIdResponse
   */
  async getTableLineageByTaskId(request: $_model.GetTableLineageByTaskIdRequest): Promise<$_model.GetTableLineageByTaskIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTableLineageByTaskIdWithOptions(request, runtime);
  }

  /**
   * Queries the lineage information of asset tables. Available since v5.4.2.
   * 
   * @param tmpReq - GetTableLineagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableLineagesResponse
   */
  async getTableLineagesWithOptions(tmpReq: $_model.GetTableLineagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableLineagesResponse> {
    tmpReq.validate();
    let request = new $_model.GetTableLineagesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filterQuery)) {
      request.filterQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterQuery, "FilterQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.tableGuid)) {
      query["TableGuid"] = request.tableGuid;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterQueryShrink)) {
      body["FilterQuery"] = request.filterQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableLineages",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableLineagesResponse>(await this.callApi(params, req, runtime), new $_model.GetTableLineagesResponse({}));
  }

  /**
   * Queries the lineage information of asset tables. Available since v5.4.2.
   * 
   * @param request - GetTableLineagesRequest
   * @returns GetTableLineagesResponse
   */
  async getTableLineages(request: $_model.GetTableLineagesRequest): Promise<$_model.GetTableLineagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTableLineagesWithOptions(request, runtime);
  }

  /**
   * Queries the progress of a transfer task based on the transfer task ID.
   * 
   * @param request - GetTransferInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTransferInfoResponse
   */
  async getTransferInfoWithOptions(request: $_model.GetTransferInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTransferInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.proposalId)) {
      query["ProposalId"] = request.proposalId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTransferInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTransferInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetTransferInfoResponse({}));
  }

  /**
   * Queries the progress of a transfer task based on the transfer task ID.
   * 
   * @param request - GetTransferInfoRequest
   * @returns GetTransferInfoResponse
   */
  async getTransferInfo(request: $_model.GetTransferInfoRequest): Promise<$_model.GetTransferInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTransferInfoWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a custom function.
   * 
   * @param request - GetUdfRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUdfResponse
   */
  async getUdfWithOptions(request: $_model.GetUdfRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUdfResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUdf",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUdfResponse>(await this.callApi(params, req, runtime), new $_model.GetUdfResponse({}));
  }

  /**
   * Retrieves the details of a custom function.
   * 
   * @param request - GetUdfRequest
   * @returns GetUdfResponse
   */
  async getUdf(request: $_model.GetUdfRequest): Promise<$_model.GetUdfResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUdfWithOptions(request, runtime);
  }

  /**
   * Queries the details of a custom function version.
   * 
   * @param request - GetUdfByVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUdfByVersionResponse
   */
  async getUdfByVersionWithOptions(request: $_model.GetUdfByVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUdfByVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUdfByVersion",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUdfByVersionResponse>(await this.callApi(params, req, runtime), new $_model.GetUdfByVersionResponse({}));
  }

  /**
   * Queries the details of a custom function version.
   * 
   * @param request - GetUdfByVersionRequest
   * @returns GetUdfByVersionResponse
   */
  async getUdfByVersion(request: $_model.GetUdfByVersionRequest): Promise<$_model.GetUdfByVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUdfByVersionWithOptions(request, runtime);
  }

  /**
   * Retrieves the current user information based on the AccessKey ID and AccessKey secret used for request signing. Released in version 6.3.0.
   * 
   * @param request - GetUserByAccessKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserByAccessKeyResponse
   */
  async getUserByAccessKeyWithOptions(request: $_model.GetUserByAccessKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserByAccessKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserByAccessKey",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserByAccessKeyResponse>(await this.callApi(params, req, runtime), new $_model.GetUserByAccessKeyResponse({}));
  }

  /**
   * Retrieves the current user information based on the AccessKey ID and AccessKey secret used for request signing. Released in version 6.3.0.
   * 
   * @param request - GetUserByAccessKeyRequest
   * @returns GetUserByAccessKeyResponse
   */
  async getUserByAccessKey(request: $_model.GetUserByAccessKeyRequest): Promise<$_model.GetUserByAccessKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserByAccessKeyWithOptions(request, runtime);
  }

  /**
   * Retrieves user details by the original user ID.
   * 
   * @param request - GetUserBySourceIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserBySourceIdResponse
   */
  async getUserBySourceIdWithOptions(request: $_model.GetUserBySourceIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserBySourceIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserBySourceId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserBySourceIdResponse>(await this.callApi(params, req, runtime), new $_model.GetUserBySourceIdResponse({}));
  }

  /**
   * Retrieves user details by the original user ID.
   * 
   * @param request - GetUserBySourceIdRequest
   * @returns GetUserBySourceIdResponse
   */
  async getUserBySourceId(request: $_model.GetUserBySourceIdRequest): Promise<$_model.GetUserBySourceIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserBySourceIdWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a user group.
   * 
   * @param request - GetUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserGroupResponse
   */
  async getUserGroupWithOptions(request: $_model.GetUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.userGroupId)) {
      query["UserGroupId"] = request.userGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetUserGroupResponse({}));
  }

  /**
   * Retrieves the details of a user group.
   * 
   * @param request - GetUserGroupRequest
   * @returns GetUserGroupResponse
   */
  async getUserGroup(request: $_model.GetUserGroupRequest): Promise<$_model.GetUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserGroupWithOptions(request, runtime);
  }

  /**
   * Retrieves user information in batches based on user IDs.
   * 
   * @param tmpReq - GetUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUsersResponse
   */
  async getUsersWithOptions(tmpReq: $_model.GetUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUsersResponse> {
    tmpReq.validate();
    let request = new $_model.GetUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userIdList)) {
      request.userIdListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIdList, "UserIdList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userIdListShrink)) {
      body["UserIdList"] = request.userIdListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUsers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUsersResponse>(await this.callApi(params, req, runtime), new $_model.GetUsersResponse({}));
  }

  /**
   * Retrieves user information in batches based on user IDs.
   * 
   * @param request - GetUsersRequest
   * @returns GetUsersResponse
   */
  async getUsers(request: $_model.GetUsersRequest): Promise<$_model.GetUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUsersWithOptions(request, runtime);
  }

  /**
   * Grants permissions for an API.
   * 
   * @param tmpReq - GrantDataServiceApiRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GrantDataServiceApiResponse
   */
  async grantDataServiceApiWithOptions(tmpReq: $_model.GrantDataServiceApiRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GrantDataServiceApiResponse> {
    tmpReq.validate();
    let request = new $_model.GrantDataServiceApiShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.grantCommand)) {
      request.grantCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.grantCommand, "GrantCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.grantCommandShrink)) {
      body["GrantCommand"] = request.grantCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GrantDataServiceApi",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GrantDataServiceApiResponse>(await this.callApi(params, req, runtime), new $_model.GrantDataServiceApiResponse({}));
  }

  /**
   * Grants permissions for an API.
   * 
   * @param request - GrantDataServiceApiRequest
   * @returns GrantDataServiceApiResponse
   */
  async grantDataServiceApi(request: $_model.GrantDataServiceApiRequest): Promise<$_model.GrantDataServiceApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.grantDataServiceApiWithOptions(request, runtime);
  }

  /**
   * Grants resource permissions to users.
   * 
   * @param tmpReq - GrantResourcePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GrantResourcePermissionResponse
   */
  async grantResourcePermissionWithOptions(tmpReq: $_model.GrantResourcePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GrantResourcePermissionResponse> {
    tmpReq.validate();
    let request = new $_model.GrantResourcePermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.grantCommand)) {
      request.grantCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.grantCommand, "GrantCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.grantCommandShrink)) {
      body["GrantCommand"] = request.grantCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GrantResourcePermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GrantResourcePermissionResponse>(await this.callApi(params, req, runtime), new $_model.GrantResourcePermissionResponse({}));
  }

  /**
   * Grants resource permissions to users.
   * 
   * @param request - GrantResourcePermissionRequest
   * @returns GrantResourcePermissionResponse
   */
  async grantResourcePermission(request: $_model.GrantResourcePermissionRequest): Promise<$_model.GrantResourcePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.grantResourcePermissionWithOptions(request, runtime);
  }

  /**
   * Imports the knowledge graph model definition. Release version: v6.1.1.
   * 
   * @param tmpReq - ImportKgSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportKgSchemaResponse
   */
  async importKgSchemaWithOptions(tmpReq: $_model.ImportKgSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportKgSchemaResponse> {
    tmpReq.validate();
    let request = new $_model.ImportKgSchemaShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.importCommand)) {
      request.importCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.importCommand, "ImportCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.importCommandShrink)) {
      body["ImportCommand"] = request.importCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportKgSchema",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportKgSchemaResponse>(await this.callApi(params, req, runtime), new $_model.ImportKgSchemaResponse({}));
  }

  /**
   * Imports the knowledge graph model definition. Release version: v6.1.1.
   * 
   * @param request - ImportKgSchemaRequest
   * @returns ImportKgSchemaResponse
   */
  async importKgSchema(request: $_model.ImportKgSchemaRequest): Promise<$_model.ImportKgSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importKgSchemaWithOptions(request, runtime);
  }

  /**
   * Retrieves the global roles that can be assigned to tenant members. Only built-in global roles are supported. Custom global roles are not supported.
   * 
   * @param request - ListAddableRolesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAddableRolesResponse
   */
  async listAddableRolesWithOptions(request: $_model.ListAddableRolesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAddableRolesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAddableRoles",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAddableRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListAddableRolesResponse({}));
  }

  /**
   * Retrieves the global roles that can be assigned to tenant members. Only built-in global roles are supported. Custom global roles are not supported.
   * 
   * @param request - ListAddableRolesRequest
   * @returns ListAddableRolesResponse
   */
  async listAddableRoles(request: $_model.ListAddableRolesRequest): Promise<$_model.ListAddableRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAddableRolesWithOptions(request, runtime);
  }

  /**
   * Queries the users that can be added to a tenant. Only super administrators and system administrators can call this operation. The users must be added to the user member list of the Dataphin instance but have not yet been added to the tenant member list.
   * 
   * @param tmpReq - ListAddableUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAddableUsersResponse
   */
  async listAddableUsersWithOptions(tmpReq: $_model.ListAddableUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAddableUsersResponse> {
    tmpReq.validate();
    let request = new $_model.ListAddableUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAddableUsers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAddableUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListAddableUsersResponse({}));
  }

  /**
   * Queries the users that can be added to a tenant. Only super administrators and system administrators can call this operation. The users must be added to the user member list of the Dataphin instance but have not yet been added to the tenant member list.
   * 
   * @param request - ListAddableUsersRequest
   * @returns ListAddableUsersResponse
   */
  async listAddableUsers(request: $_model.ListAddableUsersRequest): Promise<$_model.ListAddableUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAddableUsersWithOptions(request, runtime);
  }

  /**
   * Queries multiple alerting events based on a conditional query.
   * 
   * @param tmpReq - ListAlertEventsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertEventsResponse
   */
  async listAlertEventsWithOptions(tmpReq: $_model.ListAlertEventsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertEventsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertEventsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertEvents",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertEventsResponse({}));
  }

  /**
   * Queries multiple alerting events based on a conditional query.
   * 
   * @param request - ListAlertEventsRequest
   * @returns ListAlertEventsResponse
   */
  async listAlertEvents(request: $_model.ListAlertEventsRequest): Promise<$_model.ListAlertEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAlertEventsWithOptions(request, runtime);
  }

  /**
   * Queries multiple push records based on conditions.
   * 
   * @param tmpReq - ListAlertNotificationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertNotificationsResponse
   */
  async listAlertNotificationsWithOptions(tmpReq: $_model.ListAlertNotificationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertNotificationsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertNotificationsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertNotifications",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertNotificationsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertNotificationsResponse({}));
  }

  /**
   * Queries multiple push records based on conditions.
   * 
   * @param request - ListAlertNotificationsRequest
   * @returns ListAlertNotificationsResponse
   */
  async listAlertNotifications(request: $_model.ListAlertNotificationsRequest): Promise<$_model.ListAlertNotificationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAlertNotificationsWithOptions(request, runtime);
  }

  /**
   * Queries the API list for an application.
   * 
   * @remarks
   * Queries the details of published APIs by AppKey.
   * 
   * @param tmpReq - ListApiByAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApiByAppResponse
   */
  async listApiByAppWithOptions(tmpReq: $_model.ListApiByAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApiByAppResponse> {
    tmpReq.validate();
    let request = new $_model.ListApiByAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.pageQuery)) {
      request.pageQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.pageQuery, "PageQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageQueryShrink)) {
      body["PageQuery"] = request.pageQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApiByApp",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApiByAppResponse>(await this.callApi(params, req, runtime), new $_model.ListApiByAppResponse({}));
  }

  /**
   * Queries the API list for an application.
   * 
   * @remarks
   * Queries the details of published APIs by AppKey.
   * 
   * @param request - ListApiByAppRequest
   * @returns ListApiByAppResponse
   */
  async listApiByApp(request: $_model.ListApiByAppRequest): Promise<$_model.ListApiByAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApiByAppWithOptions(request, runtime);
  }

  /**
   * Queries a paging list of approval nodes based on the relationship between the current user and the approval nodes. Online version number: v6.3.0.
   * 
   * @param tmpReq - ListApprovalTasksByUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalTasksByUserResponse
   */
  async listApprovalTasksByUserWithOptions(tmpReq: $_model.ListApprovalTasksByUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalTasksByUserResponse> {
    tmpReq.validate();
    let request = new $_model.ListApprovalTasksByUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovalTasksByUser",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalTasksByUserResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalTasksByUserResponse({}));
  }

  /**
   * Queries a paging list of approval nodes based on the relationship between the current user and the approval nodes. Online version number: v6.3.0.
   * 
   * @param request - ListApprovalTasksByUserRequest
   * @returns ListApprovalTasksByUserResponse
   */
  async listApprovalTasksByUser(request: $_model.ListApprovalTasksByUserRequest): Promise<$_model.ListApprovalTasksByUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalTasksByUserWithOptions(request, runtime);
  }

  /**
   * Queries the published folder list under a specified asset topic. Online version: v6.3.0.
   * 
   * @param tmpReq - ListAssetDirectoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAssetDirectoriesResponse
   */
  async listAssetDirectoriesWithOptions(tmpReq: $_model.ListAssetDirectoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAssetDirectoriesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAssetDirectoriesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAssetDirectories",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAssetDirectoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAssetDirectoriesResponse({}));
  }

  /**
   * Queries the published folder list under a specified asset topic. Online version: v6.3.0.
   * 
   * @param request - ListAssetDirectoriesRequest
   * @returns ListAssetDirectoriesResponse
   */
  async listAssetDirectories(request: $_model.ListAssetDirectoriesRequest): Promise<$_model.ListAssetDirectoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAssetDirectoriesWithOptions(request, runtime);
  }

  /**
   * Queries the list of published asset listing topics. Online version: v6.3.0.
   * 
   * @param tmpReq - ListAssetTopicsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAssetTopicsResponse
   */
  async listAssetTopicsWithOptions(tmpReq: $_model.ListAssetTopicsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAssetTopicsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAssetTopicsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAssetTopics",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAssetTopicsResponse>(await this.callApi(params, req, runtime), new $_model.ListAssetTopicsResponse({}));
  }

  /**
   * Queries the list of published asset listing topics. Online version: v6.3.0.
   * 
   * @param request - ListAssetTopicsRequest
   * @returns ListAssetTopicsResponse
   */
  async listAssetTopics(request: $_model.ListAssetTopicsRequest): Promise<$_model.ListAssetTopicsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAssetTopicsWithOptions(request, runtime);
  }

  /**
   * Queries the specific field list of APIs applied for by an application.
   * 
   * @remarks
   * ## Request description
   * This API allows you to query APIs authorized to an application by providing the tenant ID, AppKey, or keywords of the application name. Paged queries are supported. The returned data includes the API ID, name, associated project, authorization validity periods for the development and production environments, permission type, and field lists for the production and development environments (including field or parameter name, parameter type, description, example value, and authorization status). Note that paging parameters are required.
   * 
   * @param tmpReq - ListAuthorizedDataServiceApiDetailsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedDataServiceApiDetailsResponse
   */
  async listAuthorizedDataServiceApiDetailsWithOptions(tmpReq: $_model.ListAuthorizedDataServiceApiDetailsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedDataServiceApiDetailsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAuthorizedDataServiceApiDetailsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedDataServiceApiDetails",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedDataServiceApiDetailsResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedDataServiceApiDetailsResponse({}));
  }

  /**
   * Queries the specific field list of APIs applied for by an application.
   * 
   * @remarks
   * ## Request description
   * This API allows you to query APIs authorized to an application by providing the tenant ID, AppKey, or keywords of the application name. Paged queries are supported. The returned data includes the API ID, name, associated project, authorization validity periods for the development and production environments, permission type, and field lists for the production and development environments (including field or parameter name, parameter type, description, example value, and authorization status). Note that paging parameters are required.
   * 
   * @param request - ListAuthorizedDataServiceApiDetailsRequest
   * @returns ListAuthorizedDataServiceApiDetailsResponse
   */
  async listAuthorizedDataServiceApiDetails(request: $_model.ListAuthorizedDataServiceApiDetailsRequest): Promise<$_model.ListAuthorizedDataServiceApiDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAuthorizedDataServiceApiDetailsWithOptions(request, runtime);
  }

  /**
   * Queries a list of offline computing tasks. Supports fuzzy search by task name and exact matching by output table name to locate the task that generates the table and retrieve its file ID. Available since version 6.3.2.
   * 
   * @param tmpReq - ListBatchTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBatchTasksResponse
   */
  async listBatchTasksWithOptions(tmpReq: $_model.ListBatchTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBatchTasksResponse> {
    tmpReq.validate();
    let request = new $_model.ListBatchTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.batchTaskQuery)) {
      request.batchTaskQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.batchTaskQuery, "BatchTaskQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.batchTaskQueryShrink)) {
      body["BatchTaskQuery"] = request.batchTaskQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBatchTasks",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBatchTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListBatchTasksResponse({}));
  }

  /**
   * Queries a list of offline computing tasks. Supports fuzzy search by task name and exact matching by output table name to locate the task that generates the table and retrieve its file ID. Available since version 6.3.2.
   * 
   * @param request - ListBatchTasksRequest
   * @returns ListBatchTasksResponse
   */
  async listBatchTasks(request: $_model.ListBatchTasksRequest): Promise<$_model.ListBatchTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBatchTasksWithOptions(request, runtime);
  }

  /**
   * Queries offline computing templates by paging. Online version: v6.2.0.
   * 
   * @param tmpReq - ListBatchTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBatchTemplatesResponse
   */
  async listBatchTemplatesWithOptions(tmpReq: $_model.ListBatchTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBatchTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListBatchTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBatchTemplates",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBatchTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListBatchTemplatesResponse({}));
  }

  /**
   * Queries offline computing templates by paging. Online version: v6.2.0.
   * 
   * @param request - ListBatchTemplatesRequest
   * @returns ListBatchTemplatesResponse
   */
  async listBatchTemplates(request: $_model.ListBatchTemplatesRequest): Promise<$_model.ListBatchTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBatchTemplatesWithOptions(request, runtime);
  }

  /**
   * Queries a list of business entities.
   * 
   * @param tmpReq - ListBizEntitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBizEntitiesResponse
   */
  async listBizEntitiesWithOptions(tmpReq: $_model.ListBizEntitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBizEntitiesResponse> {
    tmpReq.validate();
    let request = new $_model.ListBizEntitiesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBizEntities",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBizEntitiesResponse>(await this.callApi(params, req, runtime), new $_model.ListBizEntitiesResponse({}));
  }

  /**
   * Queries a list of business entities.
   * 
   * @param request - ListBizEntitiesRequest
   * @returns ListBizEntitiesResponse
   */
  async listBizEntities(request: $_model.ListBizEntitiesRequest): Promise<$_model.ListBizEntitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBizEntitiesWithOptions(request, runtime);
  }

  /**
   * Queries all business units under the current tenant.
   * 
   * @param request - ListBizUnitsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBizUnitsResponse
   */
  async listBizUnitsWithOptions(request: $_model.ListBizUnitsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBizUnitsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBizUnits",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBizUnitsResponse>(await this.callApi(params, req, runtime), new $_model.ListBizUnitsResponse({}));
  }

  /**
   * Queries all business units under the current tenant.
   * 
   * @param request - ListBizUnitsRequest
   * @returns ListBizUnitsResponse
   */
  async listBizUnits(request: $_model.ListBizUnitsRequest): Promise<$_model.ListBizUnitsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBizUnitsWithOptions(request, runtime);
  }

  /**
   * Queries the list of asset catalog entries. Online version: v6.1.0.
   * 
   * @param tmpReq - ListCatalogAssetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCatalogAssetsResponse
   */
  async listCatalogAssetsWithOptions(tmpReq: $_model.ListCatalogAssetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCatalogAssetsResponse> {
    tmpReq.validate();
    let request = new $_model.ListCatalogAssetsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listCatalogAssetsQuery)) {
      request.listCatalogAssetsQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listCatalogAssetsQuery, "ListCatalogAssetsQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listCatalogAssetsQueryShrink)) {
      body["ListCatalogAssetsQuery"] = request.listCatalogAssetsQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCatalogAssets",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCatalogAssetsResponse>(await this.callApi(params, req, runtime), new $_model.ListCatalogAssetsResponse({}));
  }

  /**
   * Queries the list of asset catalog entries. Online version: v6.1.0.
   * 
   * @param request - ListCatalogAssetsRequest
   * @returns ListCatalogAssetsResponse
   */
  async listCatalogAssets(request: $_model.ListCatalogAssetsRequest): Promise<$_model.ListCatalogAssetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCatalogAssetsWithOptions(request, runtime);
  }

  /**
   * Queries the list of clusters. Release version: v6.3.0.
   * 
   * @remarks
   * Retrieves the list of clusters.
   * 
   * @param tmpReq - ListComputeClustersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListComputeClustersResponse
   */
  async listComputeClustersWithOptions(tmpReq: $_model.ListComputeClustersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListComputeClustersResponse> {
    tmpReq.validate();
    let request = new $_model.ListComputeClustersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListComputeClusters",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListComputeClustersResponse>(await this.callApi(params, req, runtime), new $_model.ListComputeClustersResponse({}));
  }

  /**
   * Queries the list of clusters. Release version: v6.3.0.
   * 
   * @remarks
   * Retrieves the list of clusters.
   * 
   * @param request - ListComputeClustersRequest
   * @returns ListComputeClustersResponse
   */
  async listComputeClusters(request: $_model.ListComputeClustersRequest): Promise<$_model.ListComputeClustersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listComputeClustersWithOptions(request, runtime);
  }

  /**
   * Queries a list of compute sources.
   * 
   * @param tmpReq - ListComputeSourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListComputeSourcesResponse
   */
  async listComputeSourcesWithOptions(tmpReq: $_model.ListComputeSourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListComputeSourcesResponse> {
    tmpReq.validate();
    let request = new $_model.ListComputeSourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListComputeSources",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListComputeSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListComputeSourcesResponse({}));
  }

  /**
   * Queries a list of compute sources.
   * 
   * @param request - ListComputeSourcesRequest
   * @returns ListComputeSourcesResponse
   */
  async listComputeSources(request: $_model.ListComputeSourcesRequest): Promise<$_model.ListComputeSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listComputeSourcesWithOptions(request, runtime);
  }

  /**
   * Queries the list of data domains.
   * 
   * @param tmpReq - ListDataDomainsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataDomainsResponse
   */
  async listDataDomainsWithOptions(tmpReq: $_model.ListDataDomainsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataDomainsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataDomainsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataDomains",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataDomainsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataDomainsResponse({}));
  }

  /**
   * Queries the list of data domains.
   * 
   * @param request - ListDataDomainsRequest
   * @returns ListDataDomainsResponse
   */
  async listDataDomains(request: $_model.ListDataDomainsRequest): Promise<$_model.ListDataDomainsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataDomainsWithOptions(request, runtime);
  }

  /**
   * Queries API invoke statistics information for O&M analysis.
   * 
   * @param tmpReq - ListDataServiceApiCallStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceApiCallStatisticsResponse
   */
  async listDataServiceApiCallStatisticsWithOptions(tmpReq: $_model.ListDataServiceApiCallStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceApiCallStatisticsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceApiCallStatisticsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceApiCallStatistics",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceApiCallStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceApiCallStatisticsResponse({}));
  }

  /**
   * Queries API invoke statistics information for O&M analysis.
   * 
   * @param request - ListDataServiceApiCallStatisticsRequest
   * @returns ListDataServiceApiCallStatisticsResponse
   */
  async listDataServiceApiCallStatistics(request: $_model.ListDataServiceApiCallStatisticsRequest): Promise<$_model.ListDataServiceApiCallStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceApiCallStatisticsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on data service invoke logs.
   * 
   * @param tmpReq - ListDataServiceApiCallsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceApiCallsResponse
   */
  async listDataServiceApiCallsWithOptions(tmpReq: $_model.ListDataServiceApiCallsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceApiCallsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceApiCallsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceApiCalls",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceApiCallsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceApiCallsResponse({}));
  }

  /**
   * Performs a paging query on data service invoke logs.
   * 
   * @param request - ListDataServiceApiCallsRequest
   * @returns ListDataServiceApiCallsResponse
   */
  async listDataServiceApiCalls(request: $_model.ListDataServiceApiCallsRequest): Promise<$_model.ListDataServiceApiCallsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceApiCallsWithOptions(request, runtime);
  }

  /**
   * Analyzes the impact of API call exceptions for operations and maintenance.
   * 
   * @param tmpReq - ListDataServiceApiImpactsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceApiImpactsResponse
   */
  async listDataServiceApiImpactsWithOptions(tmpReq: $_model.ListDataServiceApiImpactsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceApiImpactsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceApiImpactsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceApiImpacts",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceApiImpactsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceApiImpactsResponse({}));
  }

  /**
   * Analyzes the impact of API call exceptions for operations and maintenance.
   * 
   * @param request - ListDataServiceApiImpactsRequest
   * @returns ListDataServiceApiImpactsResponse
   */
  async listDataServiceApiImpacts(request: $_model.ListDataServiceApiImpactsRequest): Promise<$_model.ListDataServiceApiImpactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceApiImpactsWithOptions(request, runtime);
  }

  /**
   * Queries all applications under a data service tenant. All tenant members can perform this operation. Available since v6.0.0.
   * 
   * @param tmpReq - ListDataServiceAppsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceAppsResponse
   */
  async listDataServiceAppsWithOptions(tmpReq: $_model.ListDataServiceAppsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceAppsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceAppsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceApps",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceAppsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceAppsResponse({}));
  }

  /**
   * Queries all applications under a data service tenant. All tenant members can perform this operation. Available since v6.0.0.
   * 
   * @param request - ListDataServiceAppsRequest
   * @returns ListDataServiceAppsResponse
   */
  async listDataServiceApps(request: $_model.ListDataServiceAppsRequest): Promise<$_model.ListDataServiceAppsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceAppsWithOptions(request, runtime);
  }

  /**
   * Queries the applications that the current user is authorized to access.
   * 
   * @param tmpReq - ListDataServiceAuthorizedAppsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceAuthorizedAppsResponse
   */
  async listDataServiceAuthorizedAppsWithOptions(tmpReq: $_model.ListDataServiceAuthorizedAppsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceAuthorizedAppsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceAuthorizedAppsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceAuthorizedApps",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceAuthorizedAppsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceAuthorizedAppsResponse({}));
  }

  /**
   * Queries the applications that the current user is authorized to access.
   * 
   * @param request - ListDataServiceAuthorizedAppsRequest
   * @returns ListDataServiceAuthorizedAppsResponse
   */
  async listDataServiceAuthorizedApps(request: $_model.ListDataServiceAuthorizedAppsRequest): Promise<$_model.ListDataServiceAuthorizedAppsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceAuthorizedAppsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of API permissions managed by the current user.
   * 
   * @param tmpReq - ListDataServiceMyApiPermissionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceMyApiPermissionsResponse
   */
  async listDataServiceMyApiPermissionsWithOptions(tmpReq: $_model.ListDataServiceMyApiPermissionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceMyApiPermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceMyApiPermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceMyApiPermissions",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceMyApiPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceMyApiPermissionsResponse({}));
  }

  /**
   * Retrieves the list of API permissions managed by the current user.
   * 
   * @param request - ListDataServiceMyApiPermissionsRequest
   * @returns ListDataServiceMyApiPermissionsResponse
   */
  async listDataServiceMyApiPermissions(request: $_model.ListDataServiceMyApiPermissionsRequest): Promise<$_model.ListDataServiceMyApiPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceMyApiPermissionsWithOptions(request, runtime);
  }

  /**
   * Queries the applications that the current user has permissions to access.
   * 
   * @param tmpReq - ListDataServiceMyAppPermissionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServiceMyAppPermissionsResponse
   */
  async listDataServiceMyAppPermissionsWithOptions(tmpReq: $_model.ListDataServiceMyAppPermissionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServiceMyAppPermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServiceMyAppPermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServiceMyAppPermissions",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServiceMyAppPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServiceMyAppPermissionsResponse({}));
  }

  /**
   * Queries the applications that the current user has permissions to access.
   * 
   * @param request - ListDataServiceMyAppPermissionsRequest
   * @returns ListDataServiceMyAppPermissionsResponse
   */
  async listDataServiceMyAppPermissions(request: $_model.ListDataServiceMyAppPermissionsRequest): Promise<$_model.ListDataServiceMyAppPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServiceMyAppPermissionsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the list of published APIs.
   * 
   * @param tmpReq - ListDataServicePublishedApisRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataServicePublishedApisResponse
   */
  async listDataServicePublishedApisWithOptions(tmpReq: $_model.ListDataServicePublishedApisRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataServicePublishedApisResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataServicePublishedApisShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataServicePublishedApis",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataServicePublishedApisResponse>(await this.callApi(params, req, runtime), new $_model.ListDataServicePublishedApisResponse({}));
  }

  /**
   * Performs a paging query on the list of published APIs.
   * 
   * @param request - ListDataServicePublishedApisRequest
   * @returns ListDataServicePublishedApisResponse
   */
  async listDataServicePublishedApis(request: $_model.ListDataServicePublishedApisRequest): Promise<$_model.ListDataServicePublishedApisResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataServicePublishedApisWithOptions(request, runtime);
  }

  /**
   * Searches for data sources and returns results that include datasource config items.
   * 
   * @param tmpReq - ListDataSourceWithConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataSourceWithConfigResponse
   */
  async listDataSourceWithConfigWithOptions(tmpReq: $_model.ListDataSourceWithConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataSourceWithConfigResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataSourceWithConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataSourceWithConfig",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataSourceWithConfigResponse>(await this.callApi(params, req, runtime), new $_model.ListDataSourceWithConfigResponse({}));
  }

  /**
   * Searches for data sources and returns results that include datasource config items.
   * 
   * @param request - ListDataSourceWithConfigRequest
   * @returns ListDataSourceWithConfigResponse
   */
  async listDataSourceWithConfig(request: $_model.ListDataSourceWithConfigRequest): Promise<$_model.ListDataSourceWithConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataSourceWithConfigWithOptions(request, runtime);
  }

  /**
   * Queries a list of datasets in a project based on specified conditions. Online version: v6.2.0.
   * 
   * @remarks
   * ## Request description
   * This API allows you to retrieve dataset information in a specific project by providing the tenant ID, project ID, and other optional parameters such as keywords and type lists. Paged query is supported, and the returned data includes the basic information of the datasets and their version details. Note that `ProjectId` is required, while other parameters are optional and can be set as needed to filter the results.
   * 
   * @param tmpReq - ListDatasetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatasetsResponse
   */
  async listDatasetsWithOptions(tmpReq: $_model.ListDatasetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatasetsResponse> {
    tmpReq.validate();
    let request = new $_model.ListDatasetsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.datasetQuery)) {
      request.datasetQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.datasetQuery, "DatasetQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasetQueryShrink)) {
      body["DatasetQuery"] = request.datasetQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatasets",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatasetsResponse>(await this.callApi(params, req, runtime), new $_model.ListDatasetsResponse({}));
  }

  /**
   * Queries a list of datasets in a project based on specified conditions. Online version: v6.2.0.
   * 
   * @remarks
   * ## Request description
   * This API allows you to retrieve dataset information in a specific project by providing the tenant ID, project ID, and other optional parameters such as keywords and type lists. Paged query is supported, and the returned data includes the basic information of the datasets and their version details. Note that `ProjectId` is required, while other parameters are optional and can be set as needed to filter the results.
   * 
   * @param request - ListDatasetsRequest
   * @returns ListDatasetsResponse
   */
  async listDatasets(request: $_model.ListDatasetsRequest): Promise<$_model.ListDatasetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDatasetsWithOptions(request, runtime);
  }

  /**
   * Queries the list of files in a directory tree.
   * 
   * @param tmpReq - ListFilesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFilesResponse
   */
  async listFilesWithOptions(tmpReq: $_model.ListFilesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFilesResponse> {
    tmpReq.validate();
    let request = new $_model.ListFilesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFiles",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFilesResponse>(await this.callApi(params, req, runtime), new $_model.ListFilesResponse({}));
  }

  /**
   * Queries the list of files in a directory tree.
   * 
   * @param request - ListFilesRequest
   * @returns ListFilesResponse
   */
  async listFiles(request: $_model.ListFilesRequest): Promise<$_model.ListFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFilesWithOptions(request, runtime);
  }

  /**
   * Queries the issue list based on the governance type and filter conditions. Release version: v6.3.0.
   * 
   * @remarks
   * ## Request description
   * This API operation allows you to retrieve dataset information in a specific project by providing a tenant ID, a project ID, and other options such as keywords and type lists. Paged query and paging are supported. The returned data packet includes the basic information and version details of the datasets. Note that `ProjectId` is required, while other parameters are options and can be specified in the Settings to filter results as needed.
   * 
   * @param tmpReq - ListGovernObjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGovernObjectsResponse
   */
  async listGovernObjectsWithOptions(tmpReq: $_model.ListGovernObjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListGovernObjectsResponse> {
    tmpReq.validate();
    let request = new $_model.ListGovernObjectsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGovernObjects",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGovernObjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListGovernObjectsResponse({}));
  }

  /**
   * Queries the issue list based on the governance type and filter conditions. Release version: v6.3.0.
   * 
   * @remarks
   * ## Request description
   * This API operation allows you to retrieve dataset information in a specific project by providing a tenant ID, a project ID, and other options such as keywords and type lists. Paged query and paging are supported. The returned data packet includes the basic information and version details of the datasets. Note that `ProjectId` is required, while other parameters are options and can be specified in the Settings to filter results as needed.
   * 
   * @param request - ListGovernObjectsRequest
   * @returns ListGovernObjectsResponse
   */
  async listGovernObjects(request: $_model.ListGovernObjectsRequest): Promise<$_model.ListGovernObjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listGovernObjectsWithOptions(request, runtime);
  }

  /**
   * Queries instances by paging.
   * 
   * @param tmpReq - ListInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstancesResponse
   */
  async listInstancesWithOptions(tmpReq: $_model.ListInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.ListInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstances",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListInstancesResponse({}));
  }

  /**
   * Queries instances by paging.
   * 
   * @param request - ListInstancesRequest
   * @returns ListInstancesResponse
   */
  async listInstances(request: $_model.ListInstancesRequest): Promise<$_model.ListInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listInstancesWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of custom K8s resource groups under a tenant. Available since v6.4.0.
   * 
   * @param request - ListK8SResourceGroupIdsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListK8SResourceGroupIdsResponse
   */
  async listK8SResourceGroupIdsWithOptions(request: $_model.ListK8SResourceGroupIdsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListK8SResourceGroupIdsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListK8SResourceGroupIds",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListK8SResourceGroupIdsResponse>(await this.callApi(params, req, runtime), new $_model.ListK8SResourceGroupIdsResponse({}));
  }

  /**
   * Retrieves the list of custom K8s resource groups under a tenant. Available since v6.4.0.
   * 
   * @param request - ListK8SResourceGroupIdsRequest
   * @returns ListK8SResourceGroupIdsResponse
   */
  async listK8SResourceGroupIds(request: $_model.ListK8SResourceGroupIdsRequest): Promise<$_model.ListK8SResourceGroupIdsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listK8SResourceGroupIdsWithOptions(request, runtime);
  }

  /**
   * Queries knowledge graph entity records by paging. Online version: v6.1.1.
   * 
   * @param tmpReq - ListKgEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKgEntityResponse
   */
  async listKgEntityWithOptions(tmpReq: $_model.ListKgEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKgEntityResponse> {
    tmpReq.validate();
    let request = new $_model.ListKgEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.entityType)) {
      query["EntityType"] = request.entityType;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKgEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKgEntityResponse>(await this.callApi(params, req, runtime), new $_model.ListKgEntityResponse({}));
  }

  /**
   * Queries knowledge graph entity records by paging. Online version: v6.1.1.
   * 
   * @param request - ListKgEntityRequest
   * @returns ListKgEntityResponse
   */
  async listKgEntity(request: $_model.ListKgEntityRequest): Promise<$_model.ListKgEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKgEntityWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on knowledge graph relation records. Paging is available online in version v6.1.1.
   * 
   * @param tmpReq - ListKgRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKgRelationResponse
   */
  async listKgRelationWithOptions(tmpReq: $_model.ListKgRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKgRelationResponse> {
    tmpReq.validate();
    let request = new $_model.ListKgRelationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.relationType)) {
      query["RelationType"] = request.relationType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKgRelation",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKgRelationResponse>(await this.callApi(params, req, runtime), new $_model.ListKgRelationResponse({}));
  }

  /**
   * Performs a paged query on knowledge graph relation records. Paging is available online in version v6.1.1.
   * 
   * @param request - ListKgRelationRequest
   * @returns ListKgRelationResponse
   */
  async listKgRelation(request: $_model.ListKgRelationRequest): Promise<$_model.ListKgRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKgRelationWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on logical tables with paging. Online version: v6.5.0.
   * 
   * @remarks
   * Searches for dimension tables and fact tables that you have permissions to access within a project by page. To search by name, pass Query.Keyword, and then select GetDimTable or GetFactTable based on the returned TableType. Pass the original ProjectId, Env, and the ModelId of each row to the detail API. To read a recently saved draft, pass QueryDraft=true to the detail API. For aggregate tables, use ListSummaryTables.
   * 
   * @param tmpReq - ListLogicalTablesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLogicalTablesResponse
   */
  async listLogicalTablesWithOptions(tmpReq: $_model.ListLogicalTablesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListLogicalTablesResponse> {
    tmpReq.validate();
    let request = new $_model.ListLogicalTablesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.query)) {
      request.queryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.query, "Query", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.queryShrink)) {
      body["Query"] = request.queryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLogicalTables",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLogicalTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListLogicalTablesResponse({}));
  }

  /**
   * Performs a paged query on logical tables with paging. Online version: v6.5.0.
   * 
   * @remarks
   * Searches for dimension tables and fact tables that you have permissions to access within a project by page. To search by name, pass Query.Keyword, and then select GetDimTable or GetFactTable based on the returned TableType. Pass the original ProjectId, Env, and the ModelId of each row to the detail API. To read a recently saved draft, pass QueryDraft=true to the detail API. For aggregate tables, use ListSummaryTables.
   * 
   * @param request - ListLogicalTablesRequest
   * @returns ListLogicalTablesResponse
   */
  async listLogicalTables(request: $_model.ListLogicalTablesRequest): Promise<$_model.ListLogicalTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listLogicalTablesWithOptions(request, runtime);
  }

  /**
   * Queries the downstream of a node. The query results can be used as a data reference when you create a data backfill workflow.
   * 
   * @param tmpReq - ListNodeDownStreamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNodeDownStreamResponse
   */
  async listNodeDownStreamWithOptions(tmpReq: $_model.ListNodeDownStreamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNodeDownStreamResponse> {
    tmpReq.validate();
    let request = new $_model.ListNodeDownStreamShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNodeDownStream",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNodeDownStreamResponse>(await this.callApi(params, req, runtime), new $_model.ListNodeDownStreamResponse({}));
  }

  /**
   * Queries the downstream of a node. The query results can be used as a data reference when you create a data backfill workflow.
   * 
   * @param request - ListNodeDownStreamRequest
   * @returns ListNodeDownStreamResponse
   */
  async listNodeDownStream(request: $_model.ListNodeDownStreamRequest): Promise<$_model.ListNodeDownStreamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNodeDownStreamWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of scheduled nodes.
   * 
   * @param tmpReq - ListNodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNodesResponse
   */
  async listNodesWithOptions(tmpReq: $_model.ListNodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNodesResponse> {
    tmpReq.validate();
    let request = new $_model.ListNodesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNodes",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNodesResponse>(await this.callApi(params, req, runtime), new $_model.ListNodesResponse({}));
  }

  /**
   * Retrieves a list of scheduled nodes.
   * 
   * @param request - ListNodesRequest
   * @returns ListNodesResponse
   */
  async listNodes(request: $_model.ListNodesRequest): Promise<$_model.ListNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNodesWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the list of execution records. Online version: v6.2.0.
   * 
   * @param tmpReq - ListOperationRecordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOperationRecordResponse
   */
  async listOperationRecordWithOptions(tmpReq: $_model.ListOperationRecordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOperationRecordResponse> {
    tmpReq.validate();
    let request = new $_model.ListOperationRecordShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listCommand)) {
      request.listCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listCommand, "ListCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listCommandShrink)) {
      body["ListCommand"] = request.listCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOperationRecord",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOperationRecordResponse>(await this.callApi(params, req, runtime), new $_model.ListOperationRecordResponse({}));
  }

  /**
   * Performs a paging query on the list of execution records. Online version: v6.2.0.
   * 
   * @param request - ListOperationRecordRequest
   * @returns ListOperationRecordResponse
   */
  async listOperationRecord(request: $_model.ListOperationRecordRequest): Promise<$_model.ListOperationRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOperationRecordWithOptions(request, runtime);
  }

  /**
   * Queries a list of tasks, including offline integration, real-time integration, and unstructured workflows such as data ingestion, offline workflows, and real-time workflows. Supports filtering by directory, keyword, task type, submit status, schedule type, owner, tag, and creator. Returns paginated results.
   * 
   * @param tmpReq - ListPipelinesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPipelinesResponse
   */
  async listPipelinesWithOptions(tmpReq: $_model.ListPipelinesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPipelinesResponse> {
    tmpReq.validate();
    let request = new $_model.ListPipelinesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.listCommand)) {
      request.listCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listCommand, "ListCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.listCommandShrink)) {
      body["ListCommand"] = request.listCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPipelines",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPipelinesResponse>(await this.callApi(params, req, runtime), new $_model.ListPipelinesResponse({}));
  }

  /**
   * Queries a list of tasks, including offline integration, real-time integration, and unstructured workflows such as data ingestion, offline workflows, and real-time workflows. Supports filtering by directory, keyword, task type, submit status, schedule type, owner, tag, and creator. Returns paginated results.
   * 
   * @param request - ListPipelinesRequest
   * @returns ListPipelinesResponse
   */
  async listPipelines(request: $_model.ListPipelinesRequest): Promise<$_model.ListPipelinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPipelinesWithOptions(request, runtime);
  }

  /**
   * Queries the list of project members.
   * 
   * @param tmpReq - ListProjectMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectMembersResponse
   */
  async listProjectMembersWithOptions(tmpReq: $_model.ListProjectMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectMembersResponse> {
    tmpReq.validate();
    let request = new $_model.ListProjectMembersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjectMembers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectMembersResponse({}));
  }

  /**
   * Queries the list of project members.
   * 
   * @param request - ListProjectMembersRequest
   * @returns ListProjectMembersResponse
   */
  async listProjectMembers(request: $_model.ListProjectMembersRequest): Promise<$_model.ListProjectMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProjectMembersWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of project roles. Release version: v6.3.2.
   * 
   * @remarks
   * Retrieves a list of project roles under a specified project type for a tenant. The roleType field in the returned role list identifies the role type:
   * - BUILD_IN: built-in role
   * - CUSTOM: custom role
   * The ProjectType request parameter is required. Valid values: BASIC (basic mode project), DEV (development environment project), PROD (production environment project), and TAG (tag platform project).
   * 
   * @param request - ListProjectRolesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectRolesResponse
   */
  async listProjectRolesWithOptions(request: $_model.ListProjectRolesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectRolesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectType)) {
      query["ProjectType"] = request.projectType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjectRoles",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectRolesResponse({}));
  }

  /**
   * Retrieves a list of project roles. Release version: v6.3.2.
   * 
   * @remarks
   * Retrieves a list of project roles under a specified project type for a tenant. The roleType field in the returned role list identifies the role type:
   * - BUILD_IN: built-in role
   * - CUSTOM: custom role
   * The ProjectType request parameter is required. Valid values: BASIC (basic mode project), DEV (development environment project), PROD (production environment project), and TAG (tag platform project).
   * 
   * @param request - ListProjectRolesRequest
   * @returns ListProjectRolesResponse
   */
  async listProjectRoles(request: $_model.ListProjectRolesRequest): Promise<$_model.ListProjectRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProjectRolesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of projects.
   * 
   * @param tmpReq - ListProjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProjectsResponse
   */
  async listProjectsWithOptions(tmpReq: $_model.ListProjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProjectsResponse> {
    tmpReq.validate();
    let request = new $_model.ListProjectsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProjects",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListProjectsResponse({}));
  }

  /**
   * Retrieves a list of projects.
   * 
   * @param request - ListProjectsRequest
   * @returns ListProjectsResponse
   */
  async listProjects(request: $_model.ListProjectsRequest): Promise<$_model.ListProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProjectsWithOptions(request, runtime);
  }

  /**
   * Retrieves a paginated list of publish records.
   * 
   * @param tmpReq - ListPublishRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPublishRecordsResponse
   */
  async listPublishRecordsWithOptions(tmpReq: $_model.ListPublishRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPublishRecordsResponse> {
    tmpReq.validate();
    let request = new $_model.ListPublishRecordsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPublishRecords",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPublishRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListPublishRecordsResponse({}));
  }

  /**
   * Retrieves a paginated list of publish records.
   * 
   * @param request - ListPublishRecordsRequest
   * @returns ListPublishRecordsResponse
   */
  async listPublishRecords(request: $_model.ListPublishRecordsRequest): Promise<$_model.ListPublishRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPublishRecordsWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on Python third-party packages with paging. Online version: v6.4.0.
   * 
   * @param tmpReq - ListPythonModulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPythonModulesResponse
   */
  async listPythonModulesWithOptions(tmpReq: $_model.ListPythonModulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPythonModulesResponse> {
    tmpReq.validate();
    let request = new $_model.ListPythonModulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPythonModules",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPythonModulesResponse>(await this.callApi(params, req, runtime), new $_model.ListPythonModulesResponse({}));
  }

  /**
   * Performs a paged query on Python third-party packages with paging. Online version: v6.4.0.
   * 
   * @param request - ListPythonModulesRequest
   * @returns ListPythonModulesResponse
   */
  async listPythonModules(request: $_model.ListPythonModulesRequest): Promise<$_model.ListPythonModulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPythonModulesWithOptions(request, runtime);
  }

  /**
   * Queries the list of exception archived tables for a specified monitored object. Release version: v6.3.0.
   * 
   * @param tmpReq - ListQualityArchiveTablesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQualityArchiveTablesResponse
   */
  async listQualityArchiveTablesWithOptions(tmpReq: $_model.ListQualityArchiveTablesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQualityArchiveTablesResponse> {
    tmpReq.validate();
    let request = new $_model.ListQualityArchiveTablesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQualityArchiveTables",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQualityArchiveTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListQualityArchiveTablesResponse({}));
  }

  /**
   * Queries the list of exception archived tables for a specified monitored object. Release version: v6.3.0.
   * 
   * @param request - ListQualityArchiveTablesRequest
   * @returns ListQualityArchiveTablesResponse
   */
  async listQualityArchiveTables(request: $_model.ListQualityArchiveTablesRequest): Promise<$_model.ListQualityArchiveTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQualityArchiveTablesWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on quality rule nodes with paging. Online version: v5.4.2.
   * 
   * @param tmpReq - ListQualityRuleTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQualityRuleTasksResponse
   */
  async listQualityRuleTasksWithOptions(tmpReq: $_model.ListQualityRuleTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQualityRuleTasksResponse> {
    tmpReq.validate();
    let request = new $_model.ListQualityRuleTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQualityRuleTasks",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQualityRuleTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListQualityRuleTasksResponse({}));
  }

  /**
   * Performs a paged query on quality rule nodes with paging. Online version: v5.4.2.
   * 
   * @param request - ListQualityRuleTasksRequest
   * @returns ListQualityRuleTasksResponse
   */
  async listQualityRuleTasks(request: $_model.ListQualityRuleTasksRequest): Promise<$_model.ListQualityRuleTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQualityRuleTasksWithOptions(request, runtime);
  }

  /**
   * Performs a paged query of quality rules. Supports paging. Available online in version 5.4.2.
   * 
   * @param tmpReq - ListQualityRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQualityRulesResponse
   */
  async listQualityRulesWithOptions(tmpReq: $_model.ListQualityRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQualityRulesResponse> {
    tmpReq.validate();
    let request = new $_model.ListQualityRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQualityRules",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQualityRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListQualityRulesResponse({}));
  }

  /**
   * Performs a paged query of quality rules. Supports paging. Available online in version 5.4.2.
   * 
   * @param request - ListQualityRulesRequest
   * @returns ListQualityRulesResponse
   */
  async listQualityRules(request: $_model.ListQualityRulesRequest): Promise<$_model.ListQualityRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQualityRulesWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on quality templates. Online version: v5.4.2.
   * 
   * @param tmpReq - ListQualityTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQualityTemplatesResponse
   */
  async listQualityTemplatesWithOptions(tmpReq: $_model.ListQualityTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQualityTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListQualityTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQualityTemplates",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQualityTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListQualityTemplatesResponse({}));
  }

  /**
   * Performs a paging query on quality templates. Online version: v5.4.2.
   * 
   * @param request - ListQualityTemplatesRequest
   * @returns ListQualityTemplatesResponse
   */
  async listQualityTemplates(request: $_model.ListQualityTemplatesRequest): Promise<$_model.ListQualityTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQualityTemplatesWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on quality monitoring nodes with paging. Online version: v5.4.2.
   * 
   * @param tmpReq - ListQualityWatchTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQualityWatchTasksResponse
   */
  async listQualityWatchTasksWithOptions(tmpReq: $_model.ListQualityWatchTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQualityWatchTasksResponse> {
    tmpReq.validate();
    let request = new $_model.ListQualityWatchTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQualityWatchTasks",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQualityWatchTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListQualityWatchTasksResponse({}));
  }

  /**
   * Performs a paged query on quality monitoring nodes with paging. Online version: v5.4.2.
   * 
   * @param request - ListQualityWatchTasksRequest
   * @returns ListQualityWatchTasksResponse
   */
  async listQualityWatchTasks(request: $_model.ListQualityWatchTasksRequest): Promise<$_model.ListQualityWatchTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQualityWatchTasksWithOptions(request, runtime);
  }

  /**
   * Queries quality monitoring objects by using a paging query. Online version: v5.4.2.
   * 
   * @param tmpReq - ListQualityWatchesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListQualityWatchesResponse
   */
  async listQualityWatchesWithOptions(tmpReq: $_model.ListQualityWatchesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListQualityWatchesResponse> {
    tmpReq.validate();
    let request = new $_model.ListQualityWatchesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListQualityWatches",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListQualityWatchesResponse>(await this.callApi(params, req, runtime), new $_model.ListQualityWatchesResponse({}));
  }

  /**
   * Queries quality monitoring objects by using a paging query. Online version: v5.4.2.
   * 
   * @param request - ListQualityWatchesRequest
   * @returns ListQualityWatchesResponse
   */
  async listQualityWatches(request: $_model.ListQualityWatchesRequest): Promise<$_model.ListQualityWatchesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listQualityWatchesWithOptions(request, runtime);
  }

  /**
   * Queries quality rectification processes. Released in version v6.4.0.
   * 
   * @param tmpReq - ListRectifyFlowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRectifyFlowResponse
   */
  async listRectifyFlowWithOptions(tmpReq: $_model.ListRectifyFlowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRectifyFlowResponse> {
    tmpReq.validate();
    let request = new $_model.ListRectifyFlowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRectifyFlow",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRectifyFlowResponse>(await this.callApi(params, req, runtime), new $_model.ListRectifyFlowResponse({}));
  }

  /**
   * Queries quality rectification processes. Released in version v6.4.0.
   * 
   * @param request - ListRectifyFlowRequest
   * @returns ListRectifyFlowResponse
   */
  async listRectifyFlow(request: $_model.ListRectifyFlowRequest): Promise<$_model.ListRectifyFlowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRectifyFlowWithOptions(request, runtime);
  }

  /**
   * Retrieves a paginated list of permission operation logs.
   * 
   * @param tmpReq - ListResourcePermissionOperationLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourcePermissionOperationLogResponse
   */
  async listResourcePermissionOperationLogWithOptions(tmpReq: $_model.ListResourcePermissionOperationLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourcePermissionOperationLogResponse> {
    tmpReq.validate();
    let request = new $_model.ListResourcePermissionOperationLogShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourcePermissionOperationLog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourcePermissionOperationLogResponse>(await this.callApi(params, req, runtime), new $_model.ListResourcePermissionOperationLogResponse({}));
  }

  /**
   * Retrieves a paginated list of permission operation logs.
   * 
   * @param request - ListResourcePermissionOperationLogRequest
   * @returns ListResourcePermissionOperationLogResponse
   */
  async listResourcePermissionOperationLog(request: $_model.ListResourcePermissionOperationLogRequest): Promise<$_model.ListResourcePermissionOperationLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listResourcePermissionOperationLogWithOptions(request, runtime);
  }

  /**
   * Retrieves permission authorization records by page.
   * 
   * @param tmpReq - ListResourcePermissionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListResourcePermissionsResponse
   */
  async listResourcePermissionsWithOptions(tmpReq: $_model.ListResourcePermissionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListResourcePermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListResourcePermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListResourcePermissions",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListResourcePermissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListResourcePermissionsResponse({}));
  }

  /**
   * Retrieves permission authorization records by page.
   * 
   * @param request - ListResourcePermissionsRequest
   * @returns ListResourcePermissionsResponse
   */
  async listResourcePermissions(request: $_model.ListResourcePermissionsRequest): Promise<$_model.ListResourcePermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listResourcePermissionsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on row-level permissions.
   * 
   * @param tmpReq - ListRowPermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRowPermissionResponse
   */
  async listRowPermissionWithOptions(tmpReq: $_model.ListRowPermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRowPermissionResponse> {
    tmpReq.validate();
    let request = new $_model.ListRowPermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.pageRowPermissionQuery)) {
      request.pageRowPermissionQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.pageRowPermissionQuery, "PageRowPermissionQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageRowPermissionQueryShrink)) {
      body["PageRowPermissionQuery"] = request.pageRowPermissionQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRowPermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRowPermissionResponse>(await this.callApi(params, req, runtime), new $_model.ListRowPermissionResponse({}));
  }

  /**
   * Performs a paging query on row-level permissions.
   * 
   * @param request - ListRowPermissionRequest
   * @returns ListRowPermissionResponse
   */
  async listRowPermission(request: $_model.ListRowPermissionRequest): Promise<$_model.ListRowPermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRowPermissionWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the row-level permissions of a specified user.
   * 
   * @param tmpReq - ListRowPermissionByUserIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRowPermissionByUserIdResponse
   */
  async listRowPermissionByUserIdWithOptions(tmpReq: $_model.ListRowPermissionByUserIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRowPermissionByUserIdResponse> {
    tmpReq.validate();
    let request = new $_model.ListRowPermissionByUserIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listRowPermissionByUserIdQuery)) {
      request.listRowPermissionByUserIdQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listRowPermissionByUserIdQuery, "ListRowPermissionByUserIdQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listRowPermissionByUserIdQueryShrink)) {
      body["ListRowPermissionByUserIdQuery"] = request.listRowPermissionByUserIdQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRowPermissionByUserId",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRowPermissionByUserIdResponse>(await this.callApi(params, req, runtime), new $_model.ListRowPermissionByUserIdResponse({}));
  }

  /**
   * Performs a paging query on the row-level permissions of a specified user.
   * 
   * @param request - ListRowPermissionByUserIdRequest
   * @returns ListRowPermissionByUserIdResponse
   */
  async listRowPermissionByUserId(request: $_model.ListRowPermissionByUserIdRequest): Promise<$_model.ListRowPermissionByUserIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRowPermissionByUserIdWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the scheduling monitoring and alerting configuration list. Supports filtering by project, monitored object type, alerting cause, notification method, recipient, creator, on-call schedule, logical table or field, and keyword. Online version: v6.4.0.
   * 
   * @param tmpReq - ListScheduleMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListScheduleMonitorResponse
   */
  async listScheduleMonitorWithOptions(tmpReq: $_model.ListScheduleMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListScheduleMonitorResponse> {
    tmpReq.validate();
    let request = new $_model.ListScheduleMonitorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListScheduleMonitor",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListScheduleMonitorResponse>(await this.callApi(params, req, runtime), new $_model.ListScheduleMonitorResponse({}));
  }

  /**
   * Performs a paged query on the scheduling monitoring and alerting configuration list. Supports filtering by project, monitored object type, alerting cause, notification method, recipient, creator, on-call schedule, logical table or field, and keyword. Online version: v6.4.0.
   * 
   * @param request - ListScheduleMonitorRequest
   * @returns ListScheduleMonitorResponse
   */
  async listScheduleMonitor(request: $_model.ListScheduleMonitorRequest): Promise<$_model.ListScheduleMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listScheduleMonitorWithOptions(request, runtime);
  }

  /**
   * Queries a list of scheduling templates. Supports fuzzy search by template name and pagination, and is used to select a scheduling template when updating a task. Release version: v6.3.2.
   * 
   * @param tmpReq - ListScheduleTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListScheduleTemplatesResponse
   */
  async listScheduleTemplatesWithOptions(tmpReq: $_model.ListScheduleTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListScheduleTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListScheduleTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listScheduleTemplatesCommand)) {
      request.listScheduleTemplatesCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listScheduleTemplatesCommand, "ListScheduleTemplatesCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listScheduleTemplatesCommandShrink)) {
      body["ListScheduleTemplatesCommand"] = request.listScheduleTemplatesCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListScheduleTemplates",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListScheduleTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListScheduleTemplatesResponse({}));
  }

  /**
   * Queries a list of scheduling templates. Supports fuzzy search by template name and pagination, and is used to select a scheduling template when updating a task. Release version: v6.3.2.
   * 
   * @param request - ListScheduleTemplatesRequest
   * @returns ListScheduleTemplatesResponse
   */
  async listScheduleTemplates(request: $_model.ListScheduleTemplatesRequest): Promise<$_model.ListScheduleTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listScheduleTemplatesWithOptions(request, runtime);
  }

  /**
   * Queries the data classification list by paging.
   * 
   * @param tmpReq - ListSecurityClassifyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSecurityClassifyResponse
   */
  async listSecurityClassifyWithOptions(tmpReq: $_model.ListSecurityClassifyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSecurityClassifyResponse> {
    tmpReq.validate();
    let request = new $_model.ListSecurityClassifyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSecurityClassify",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSecurityClassifyResponse>(await this.callApi(params, req, runtime), new $_model.ListSecurityClassifyResponse({}));
  }

  /**
   * Queries the data classification list by paging.
   * 
   * @param request - ListSecurityClassifyRequest
   * @returns ListSecurityClassifyResponse
   */
  async listSecurityClassify(request: $_model.ListSecurityClassifyRequest): Promise<$_model.ListSecurityClassifyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSecurityClassifyWithOptions(request, runtime);
  }

  /**
   * Queries identification records of security identification results by using paging.
   * Online version: v5.4.2.
   * 
   * @param tmpReq - ListSecurityIdentifyRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSecurityIdentifyRecordsResponse
   */
  async listSecurityIdentifyRecordsWithOptions(tmpReq: $_model.ListSecurityIdentifyRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSecurityIdentifyRecordsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSecurityIdentifyRecordsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSecurityIdentifyRecords",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSecurityIdentifyRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListSecurityIdentifyRecordsResponse({}));
  }

  /**
   * Queries identification records of security identification results by using paging.
   * Online version: v5.4.2.
   * 
   * @param request - ListSecurityIdentifyRecordsRequest
   * @returns ListSecurityIdentifyRecordsResponse
   */
  async listSecurityIdentifyRecords(request: $_model.ListSecurityIdentifyRecordsRequest): Promise<$_model.ListSecurityIdentifyRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSecurityIdentifyRecordsWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on security identification results with paging. The online version is v5.4.2.
   * 
   * @param tmpReq - ListSecurityIdentifyResultsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSecurityIdentifyResultsResponse
   */
  async listSecurityIdentifyResultsWithOptions(tmpReq: $_model.ListSecurityIdentifyResultsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSecurityIdentifyResultsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSecurityIdentifyResultsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSecurityIdentifyResults",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSecurityIdentifyResultsResponse>(await this.callApi(params, req, runtime), new $_model.ListSecurityIdentifyResultsResponse({}));
  }

  /**
   * Performs a paged query on security identification results with paging. The online version is v5.4.2.
   * 
   * @param request - ListSecurityIdentifyResultsRequest
   * @returns ListSecurityIdentifyResultsResponse
   */
  async listSecurityIdentifyResults(request: $_model.ListSecurityIdentifyResultsRequest): Promise<$_model.ListSecurityIdentifyResultsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSecurityIdentifyResultsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the standard list. Released in version v5.4.2.
   * 
   * @param tmpReq - ListStandardsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStandardsResponse
   */
  async listStandardsWithOptions(tmpReq: $_model.ListStandardsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStandardsResponse> {
    tmpReq.validate();
    let request = new $_model.ListStandardsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStandards",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStandardsResponse>(await this.callApi(params, req, runtime), new $_model.ListStandardsResponse({}));
  }

  /**
   * Performs a paging query on the standard list. Released in version v5.4.2.
   * 
   * @param request - ListStandardsRequest
   * @returns ListStandardsResponse
   */
  async listStandards(request: $_model.ListStandardsRequest): Promise<$_model.ListStandardsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStandardsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on statistical periods. Online version: v6.5.0.
   * 
   * @remarks
   * Performs a paging query on the statistical periods of the current tenant and returns them in ascending order of statistical period ID. Use Query.Keyword to match the English or Chinese name. After selecting a period, pass StatPeriodId along with the submitted AtomicIndexId to GetDerivedIndexOptions, and use the same pair of IDs when creating a derived metric.
   * 
   * @param tmpReq - ListStatPeriodsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStatPeriodsResponse
   */
  async listStatPeriodsWithOptions(tmpReq: $_model.ListStatPeriodsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStatPeriodsResponse> {
    tmpReq.validate();
    let request = new $_model.ListStatPeriodsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.query)) {
      request.queryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.query, "Query", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.queryShrink)) {
      body["Query"] = request.queryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStatPeriods",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStatPeriodsResponse>(await this.callApi(params, req, runtime), new $_model.ListStatPeriodsResponse({}));
  }

  /**
   * Performs a paging query on statistical periods. Online version: v6.5.0.
   * 
   * @remarks
   * Performs a paging query on the statistical periods of the current tenant and returns them in ascending order of statistical period ID. Use Query.Keyword to match the English or Chinese name. After selecting a period, pass StatPeriodId along with the submitted AtomicIndexId to GetDerivedIndexOptions, and use the same pair of IDs when creating a derived metric.
   * 
   * @param request - ListStatPeriodsRequest
   * @returns ListStatPeriodsResponse
   */
  async listStatPeriods(request: $_model.ListStatPeriodsRequest): Promise<$_model.ListStatPeriodsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStatPeriodsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of historical running instances for a real-time task. Available since v6.4.0.
   * 
   * @remarks
   * Retrieves the list of historical running instances for a real-time task in the production environment.
   * 
   * @param request - ListStreamInstanceRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStreamInstanceRecordsResponse
   */
  async listStreamInstanceRecordsWithOptions(request: $_model.ListStreamInstanceRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStreamInstanceRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStreamInstanceRecords",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStreamInstanceRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListStreamInstanceRecordsResponse({}));
  }

  /**
   * Retrieves a list of historical running instances for a real-time task. Available since v6.4.0.
   * 
   * @remarks
   * Retrieves the list of historical running instances for a real-time task in the production environment.
   * 
   * @param request - ListStreamInstanceRecordsRequest
   * @returns ListStreamInstanceRecordsResponse
   */
  async listStreamInstanceRecords(request: $_model.ListStreamInstanceRecordsRequest): Promise<$_model.ListStreamInstanceRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStreamInstanceRecordsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of JobManager log files for a real-time task. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves the list of JobManager log files for a real-time task in the production environment.
   * 
   * @param request - ListStreamJobManagerLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStreamJobManagerLogsResponse
   */
  async listStreamJobManagerLogsWithOptions(request: $_model.ListStreamJobManagerLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStreamJobManagerLogsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deploymentInstanceId)) {
      query["DeploymentInstanceId"] = request.deploymentInstanceId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStreamJobManagerLogs",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStreamJobManagerLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListStreamJobManagerLogsResponse({}));
  }

  /**
   * Retrieves the list of JobManager log files for a real-time task. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves the list of JobManager log files for a real-time task in the production environment.
   * 
   * @param request - ListStreamJobManagerLogsRequest
   * @returns ListStreamJobManagerLogsResponse
   */
  async listStreamJobManagerLogs(request: $_model.ListStreamJobManagerLogsRequest): Promise<$_model.ListStreamJobManagerLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStreamJobManagerLogsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of start and stop operation records for real-time tasks. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves a list of start and stop operation records for real-time tasks in the production environment.
   * 
   * @param request - ListStreamOpsRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStreamOpsRecordsResponse
   */
  async listStreamOpsRecordsWithOptions(request: $_model.ListStreamOpsRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStreamOpsRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStreamOpsRecords",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStreamOpsRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListStreamOpsRecordsResponse({}));
  }

  /**
   * Retrieves a list of start and stop operation records for real-time tasks. Available since version 6.4.0.
   * 
   * @remarks
   * Retrieves a list of start and stop operation records for real-time tasks in the production environment.
   * 
   * @param request - ListStreamOpsRecordsRequest
   * @returns ListStreamOpsRecordsResponse
   */
  async listStreamOpsRecords(request: $_model.ListStreamOpsRecordsRequest): Promise<$_model.ListStreamOpsRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStreamOpsRecordsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of log files for a specified TaskManager. Available since v6.4.0.
   * 
   * @remarks
   * Retrieves the list of log files for a specified TaskManager in the production environment.
   * 
   * @param request - ListStreamTaskManagerLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStreamTaskManagerLogsResponse
   */
  async listStreamTaskManagerLogsWithOptions(request: $_model.ListStreamTaskManagerLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStreamTaskManagerLogsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deploymentInstanceId)) {
      query["DeploymentInstanceId"] = request.deploymentInstanceId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.taskmanagerId)) {
      query["TaskmanagerId"] = request.taskmanagerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStreamTaskManagerLogs",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStreamTaskManagerLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListStreamTaskManagerLogsResponse({}));
  }

  /**
   * Retrieves the list of log files for a specified TaskManager. Available since v6.4.0.
   * 
   * @remarks
   * Retrieves the list of log files for a specified TaskManager in the production environment.
   * 
   * @param request - ListStreamTaskManagerLogsRequest
   * @returns ListStreamTaskManagerLogsResponse
   */
  async listStreamTaskManagerLogs(request: $_model.ListStreamTaskManagerLogsRequest): Promise<$_model.ListStreamTaskManagerLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStreamTaskManagerLogsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of TaskManagers for a real-time task. Available since v6.4.0.
   * 
   * @remarks
   * Retrieves the list of TaskManagers for a real-time task in the production environment.
   * 
   * @param request - ListStreamTaskManagersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListStreamTaskManagersResponse
   */
  async listStreamTaskManagersWithOptions(request: $_model.ListStreamTaskManagersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListStreamTaskManagersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deploymentInstanceId)) {
      query["DeploymentInstanceId"] = request.deploymentInstanceId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListStreamTaskManagers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListStreamTaskManagersResponse>(await this.callApi(params, req, runtime), new $_model.ListStreamTaskManagersResponse({}));
  }

  /**
   * Retrieves the list of TaskManagers for a real-time task. Available since v6.4.0.
   * 
   * @remarks
   * Retrieves the list of TaskManagers for a real-time task in the production environment.
   * 
   * @param request - ListStreamTaskManagersRequest
   * @returns ListStreamTaskManagersResponse
   */
  async listStreamTaskManagers(request: $_model.ListStreamTaskManagersRequest): Promise<$_model.ListStreamTaskManagersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listStreamTaskManagersWithOptions(request, runtime);
  }

  /**
   * Retrieves a paginated list of pending release records.
   * 
   * @param tmpReq - ListSubmitRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSubmitRecordsResponse
   */
  async listSubmitRecordsWithOptions(tmpReq: $_model.ListSubmitRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSubmitRecordsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSubmitRecordsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSubmitRecords",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSubmitRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListSubmitRecordsResponse({}));
  }

  /**
   * Retrieves a paginated list of pending release records.
   * 
   * @param request - ListSubmitRecordsRequest
   * @returns ListSubmitRecordsResponse
   */
  async listSubmitRecords(request: $_model.ListSubmitRecordsRequest): Promise<$_model.ListSubmitRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSubmitRecordsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on aggregate tables. Online version: v6.5.0.
   * 
   * @remarks
   * Performs a paging query on aggregate tables that you have permissions to view by business unit and environment. You can narrow down the scope by using Query.Keyword or Query.PeriodTypes. To query details, pass the BizUnitId, ModelId, and original Env of the current row to GetSummaryTable. To take the table offline or delete it, use the ProjectId and ModelId of the row.
   * 
   * @param tmpReq - ListSummaryTablesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSummaryTablesResponse
   */
  async listSummaryTablesWithOptions(tmpReq: $_model.ListSummaryTablesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSummaryTablesResponse> {
    tmpReq.validate();
    let request = new $_model.ListSummaryTablesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.query)) {
      request.queryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.query, "Query", "json");
    }

    let query = { };
    if (!$dara.isNull(request.bizUnitId)) {
      query["BizUnitId"] = request.bizUnitId;
    }

    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.queryShrink)) {
      body["Query"] = request.queryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSummaryTables",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSummaryTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListSummaryTablesResponse({}));
  }

  /**
   * Performs a paging query on aggregate tables. Online version: v6.5.0.
   * 
   * @remarks
   * Performs a paging query on aggregate tables that you have permissions to view by business unit and environment. You can narrow down the scope by using Query.Keyword or Query.PeriodTypes. To query details, pass the BizUnitId, ModelId, and original Env of the current row to GetSummaryTable. To take the table offline or delete it, use the ProjectId and ModelId of the row.
   * 
   * @param request - ListSummaryTablesRequest
   * @returns ListSummaryTablesResponse
   */
  async listSummaryTables(request: $_model.ListSummaryTablesRequest): Promise<$_model.ListSummaryTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSummaryTablesWithOptions(request, runtime);
  }

  /**
   * Queries the metadata of asset tables through paging. Online version: v5.4.2.
   * 
   * @param tmpReq - ListTablesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTablesResponse
   */
  async listTablesWithOptions(tmpReq: $_model.ListTablesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTablesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTablesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTables",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListTablesResponse({}));
  }

  /**
   * Queries the metadata of asset tables through paging. Online version: v5.4.2.
   * 
   * @param request - ListTablesRequest
   * @returns ListTablesResponse
   */
  async listTables(request: $_model.ListTablesRequest): Promise<$_model.ListTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTablesWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of tenant members.
   * 
   * @param tmpReq - ListTenantMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantMembersResponse
   */
  async listTenantMembersWithOptions(tmpReq: $_model.ListTenantMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantMembersResponse> {
    tmpReq.validate();
    let request = new $_model.ListTenantMembersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantMembers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantMembersResponse({}));
  }

  /**
   * Retrieves a list of tenant members.
   * 
   * @param request - ListTenantMembersRequest
   * @returns ListTenantMembersResponse
   */
  async listTenantMembers(request: $_model.ListTenantMembersRequest): Promise<$_model.ListTenantMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTenantMembersWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of tenant roles. Available since version v6.3.2.
   * 
   * @remarks
   * Retrieves the list of tenant roles. The roleType field in the returned role list indicates the role type:
   * - BUILD_IN: built-in role.
   * - CUSTOM: custom role (created by the tenant).
   * This operation does not require additional business request parameters. The tenantId parameter is automatically injected by the POP gateway context.
   * 
   * @param request - ListTenantRolesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantRolesResponse
   */
  async listTenantRolesWithOptions(request: $_model.ListTenantRolesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantRolesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantRoles",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantRolesResponse({}));
  }

  /**
   * Retrieves the list of tenant roles. Available since version v6.3.2.
   * 
   * @remarks
   * Retrieves the list of tenant roles. The roleType field in the returned role list indicates the role type:
   * - BUILD_IN: built-in role.
   * - CUSTOM: custom role (created by the tenant).
   * This operation does not require additional business request parameters. The tenantId parameter is automatically injected by the POP gateway context.
   * 
   * @param request - ListTenantRolesRequest
   * @returns ListTenantRolesResponse
   */
  async listTenantRoles(request: $_model.ListTenantRolesRequest): Promise<$_model.ListTenantRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTenantRolesWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the members of a user group.
   * 
   * @param tmpReq - ListUserGroupMembersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserGroupMembersResponse
   */
  async listUserGroupMembersWithOptions(tmpReq: $_model.ListUserGroupMembersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserGroupMembersResponse> {
    tmpReq.validate();
    let request = new $_model.ListUserGroupMembersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserGroupMembers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserGroupMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListUserGroupMembersResponse({}));
  }

  /**
   * Performs a paging query on the members of a user group.
   * 
   * @param request - ListUserGroupMembersRequest
   * @returns ListUserGroupMembersResponse
   */
  async listUserGroupMembers(request: $_model.ListUserGroupMembersRequest): Promise<$_model.ListUserGroupMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserGroupMembersWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the user group list.
   * 
   * @param tmpReq - ListUserGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserGroupsResponse
   */
  async listUserGroupsWithOptions(tmpReq: $_model.ListUserGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserGroupsResponse> {
    tmpReq.validate();
    let request = new $_model.ListUserGroupsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserGroups",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListUserGroupsResponse({}));
  }

  /**
   * Performs a paging query on the user group list.
   * 
   * @param request - ListUserGroupsRequest
   * @returns ListUserGroupsResponse
   */
  async listUserGroups(request: $_model.ListUserGroupsRequest): Promise<$_model.ListUserGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the list of projects that a specified user participates in. Released in version v6.4.0.
   * 
   * @param tmpReq - ListUserProjectsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserProjectsResponse
   */
  async listUserProjectsWithOptions(tmpReq: $_model.ListUserProjectsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserProjectsResponse> {
    tmpReq.validate();
    let request = new $_model.ListUserProjectsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserProjects",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserProjectsResponse>(await this.callApi(params, req, runtime), new $_model.ListUserProjectsResponse({}));
  }

  /**
   * Queries the list of projects that a specified user participates in. Released in version v6.4.0.
   * 
   * @param request - ListUserProjectsRequest
   * @returns ListUserProjectsResponse
   */
  async listUserProjects(request: $_model.ListUserProjectsRequest): Promise<$_model.ListUserProjectsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserProjectsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the user list. Online version: v6.4.0.
   * 
   * @param tmpReq - ListUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersResponse
   */
  async listUsersWithOptions(tmpReq: $_model.ListUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersResponse> {
    tmpReq.validate();
    let request = new $_model.ListUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.listQuery)) {
      request.listQueryShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.listQuery, "ListQuery", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listQueryShrink)) {
      body["ListQuery"] = request.listQueryShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsers",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersResponse({}));
  }

  /**
   * Performs a paging query on the user list. Online version: v6.4.0.
   * 
   * @param request - ListUsersRequest
   * @returns ListUsersResponse
   */
  async listUsers(request: $_model.ListUsersRequest): Promise<$_model.ListUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUsersWithOptions(request, runtime);
  }

  /**
   * Takes an atomic metric offline. Introduced in v6.5.0.
   * 
   * @remarks
   * Takes a submitted atomic metric offline. You cannot take an atomic metric offline if it only has a draft. This operation applies to native and derived atomic metrics. A successful call only indicates that the request is accepted. To query the result, pass the original Data.SubmissionId to GetModelAsyncResult along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineAtomicIndexResponse
   */
  async offlineAtomicIndexWithOptions(request: $_model.OfflineAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineAtomicIndexResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.atomicIndexId)) {
      query["AtomicIndexId"] = request.atomicIndexId;
    }

    if (!$dara.isNull(request.offlineComment)) {
      query["OfflineComment"] = request.offlineComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.OfflineAtomicIndexResponse({}));
  }

  /**
   * Takes an atomic metric offline. Introduced in v6.5.0.
   * 
   * @remarks
   * Takes a submitted atomic metric offline. You cannot take an atomic metric offline if it only has a draft. This operation applies to native and derived atomic metrics. A successful call only indicates that the request is accepted. To query the result, pass the original Data.SubmissionId to GetModelAsyncResult along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineAtomicIndexRequest
   * @returns OfflineAtomicIndexResponse
   */
  async offlineAtomicIndex(request: $_model.OfflineAtomicIndexRequest): Promise<$_model.OfflineAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Takes an offline computing task offline.
   * 
   * @param request - OfflineBatchTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineBatchTaskResponse
   */
  async offlineBatchTaskWithOptions(request: $_model.OfflineBatchTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineBatchTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.comment)) {
      query["Comment"] = request.comment;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineBatchTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineBatchTaskResponse>(await this.callApi(params, req, runtime), new $_model.OfflineBatchTaskResponse({}));
  }

  /**
   * Takes an offline computing task offline.
   * 
   * @param request - OfflineBatchTaskRequest
   * @returns OfflineBatchTaskResponse
   */
  async offlineBatchTask(request: $_model.OfflineBatchTaskRequest): Promise<$_model.OfflineBatchTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineBatchTaskWithOptions(request, runtime);
  }

  /**
   * Takes a business condition offline. Available since version 6.5.0.
   * 
   * @remarks
   * Takes a submitted business condition offline. A business condition cannot be taken offline if it only has a draft. This operation applies to basic and composite business conditions. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to GetModelAsyncResult, along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineBizConditionResponse
   */
  async offlineBizConditionWithOptions(request: $_model.OfflineBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineBizConditionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizConditionId)) {
      query["BizConditionId"] = request.bizConditionId;
    }

    if (!$dara.isNull(request.offlineComment)) {
      query["OfflineComment"] = request.offlineComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.OfflineBizConditionResponse({}));
  }

  /**
   * Takes a business condition offline. Available since version 6.5.0.
   * 
   * @remarks
   * Takes a submitted business condition offline. A business condition cannot be taken offline if it only has a draft. This operation applies to basic and composite business conditions. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to GetModelAsyncResult, along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineBizConditionRequest
   * @returns OfflineBizConditionResponse
   */
  async offlineBizCondition(request: $_model.OfflineBizConditionRequest): Promise<$_model.OfflineBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineBizConditionWithOptions(request, runtime);
  }

  /**
   * Takes a business entity offline.
   * 
   * @param tmpReq - OfflineBizEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineBizEntityResponse
   */
  async offlineBizEntityWithOptions(tmpReq: $_model.OfflineBizEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineBizEntityResponse> {
    tmpReq.validate();
    let request = new $_model.OfflineBizEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.offlineCommand)) {
      request.offlineCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.offlineCommand, "OfflineCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.offlineCommandShrink)) {
      body["OfflineCommand"] = request.offlineCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineBizEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineBizEntityResponse>(await this.callApi(params, req, runtime), new $_model.OfflineBizEntityResponse({}));
  }

  /**
   * Takes a business entity offline.
   * 
   * @param request - OfflineBizEntityRequest
   * @returns OfflineBizEntityResponse
   */
  async offlineBizEntity(request: $_model.OfflineBizEntityRequest): Promise<$_model.OfflineBizEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineBizEntityWithOptions(request, runtime);
  }

  /**
   * Takes derived metrics offline. Released in version v6.5.0.
   * 
   * @remarks
   * Takes submitted derived metrics offline. Derived metrics that exist only as drafts cannot be taken offline. You can take multiple derived metrics in the same project offline at a time. Registered and mounted metrics are not supported. Check the results of each item based on the ModelId returned in the details. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult along with the same tenant, operation user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param tmpReq - OfflineDerivedIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineDerivedIndexResponse
   */
  async offlineDerivedIndexWithOptions(tmpReq: $_model.OfflineDerivedIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineDerivedIndexResponse> {
    tmpReq.validate();
    let request = new $_model.OfflineDerivedIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineDerivedIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineDerivedIndexResponse>(await this.callApi(params, req, runtime), new $_model.OfflineDerivedIndexResponse({}));
  }

  /**
   * Takes derived metrics offline. Released in version v6.5.0.
   * 
   * @remarks
   * Takes submitted derived metrics offline. Derived metrics that exist only as drafts cannot be taken offline. You can take multiple derived metrics in the same project offline at a time. Registered and mounted metrics are not supported. Check the results of each item based on the ModelId returned in the details. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId as is to GetModelAsyncResult along with the same tenant, operation user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineDerivedIndexRequest
   * @returns OfflineDerivedIndexResponse
   */
  async offlineDerivedIndex(request: $_model.OfflineDerivedIndexRequest): Promise<$_model.OfflineDerivedIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineDerivedIndexWithOptions(request, runtime);
  }

  /**
   * Takes a dimension table offline. Available since v6.5.0.
   * 
   * @remarks
   * Takes a submitted dimension table offline. A dimension table cannot be taken offline if it only has a draft. This operation applies to common, enumeration, and virtual dimensions. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to the GetModelAsyncResult operation, using the same tenant, operating user, and ProjectId. If the status is RUNNING, query the result again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineDimTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineDimTableResponse
   */
  async offlineDimTableWithOptions(request: $_model.OfflineDimTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineDimTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.offlineComment)) {
      query["OfflineComment"] = request.offlineComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineDimTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineDimTableResponse>(await this.callApi(params, req, runtime), new $_model.OfflineDimTableResponse({}));
  }

  /**
   * Takes a dimension table offline. Available since v6.5.0.
   * 
   * @remarks
   * Takes a submitted dimension table offline. A dimension table cannot be taken offline if it only has a draft. This operation applies to common, enumeration, and virtual dimensions. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to the GetModelAsyncResult operation, using the same tenant, operating user, and ProjectId. If the status is RUNNING, query the result again later. Do not initiate the operation repeatedly.
   * 
   * @param request - OfflineDimTableRequest
   * @returns OfflineDimTableResponse
   */
  async offlineDimTable(request: $_model.OfflineDimTableRequest): Promise<$_model.OfflineDimTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineDimTableWithOptions(request, runtime);
  }

  /**
   * 下线事实表
   * 
   * @remarks
   * 下线已提交的事实表。仅有草稿时不能下线。适用于事实逻辑表。调用成功只表示已受理。用同一租户、操作用户和 ProjectId，将 Data.SubmissionId 原样传给 GetModelAsyncResult 查询结果。RUNNING 时稍后重查，不要重复发起操作。
   * 
   * @param request - OfflineFactTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineFactTableResponse
   */
  async offlineFactTableWithOptions(request: $_model.OfflineFactTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineFactTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.offlineComment)) {
      query["OfflineComment"] = request.offlineComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineFactTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineFactTableResponse>(await this.callApi(params, req, runtime), new $_model.OfflineFactTableResponse({}));
  }

  /**
   * 下线事实表
   * 
   * @remarks
   * 下线已提交的事实表。仅有草稿时不能下线。适用于事实逻辑表。调用成功只表示已受理。用同一租户、操作用户和 ProjectId，将 Data.SubmissionId 原样传给 GetModelAsyncResult 查询结果。RUNNING 时稍后重查，不要重复发起操作。
   * 
   * @param request - OfflineFactTableRequest
   * @returns OfflineFactTableResponse
   */
  async offlineFactTable(request: $_model.OfflineFactTableRequest): Promise<$_model.OfflineFactTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineFactTableWithOptions(request, runtime);
  }

  /**
   * Takes an integration pipeline task offline.
   * 
   * @param tmpReq - OfflinePipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflinePipelineResponse
   */
  async offlinePipelineWithOptions(tmpReq: $_model.OfflinePipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflinePipelineResponse> {
    tmpReq.validate();
    let request = new $_model.OfflinePipelineShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.offlineCommand)) {
      request.offlineCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.offlineCommand, "OfflineCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.offlineCommandShrink)) {
      body["OfflineCommand"] = request.offlineCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflinePipeline",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflinePipelineResponse>(await this.callApi(params, req, runtime), new $_model.OfflinePipelineResponse({}));
  }

  /**
   * Takes an integration pipeline task offline.
   * 
   * @param request - OfflinePipelineRequest
   * @returns OfflinePipelineResponse
   */
  async offlinePipeline(request: $_model.OfflinePipelineRequest): Promise<$_model.OfflinePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlinePipelineWithOptions(request, runtime);
  }

  /**
   * Asynchronously takes an integration pipeline task offline.
   * 
   * @param tmpReq - OfflinePipelineByAsyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflinePipelineByAsyncResponse
   */
  async offlinePipelineByAsyncWithOptions(tmpReq: $_model.OfflinePipelineByAsyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflinePipelineByAsyncResponse> {
    tmpReq.validate();
    let request = new $_model.OfflinePipelineByAsyncShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.offlineCommand)) {
      request.offlineCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.offlineCommand, "OfflineCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.offlineCommandShrink)) {
      body["OfflineCommand"] = request.offlineCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflinePipelineByAsync",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflinePipelineByAsyncResponse>(await this.callApi(params, req, runtime), new $_model.OfflinePipelineByAsyncResponse({}));
  }

  /**
   * Asynchronously takes an integration pipeline task offline.
   * 
   * @param request - OfflinePipelineByAsyncRequest
   * @returns OfflinePipelineByAsyncResponse
   */
  async offlinePipelineByAsync(request: $_model.OfflinePipelineByAsyncRequest): Promise<$_model.OfflinePipelineByAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlinePipelineByAsyncWithOptions(request, runtime);
  }

  /**
   * Takes a standard offline. Introduced in version v5.4.2.
   * 
   * @param tmpReq - OfflineStandardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineStandardResponse
   */
  async offlineStandardWithOptions(tmpReq: $_model.OfflineStandardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineStandardResponse> {
    tmpReq.validate();
    let request = new $_model.OfflineStandardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.offlineCommand)) {
      request.offlineCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.offlineCommand, "OfflineCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.offlineCommandShrink)) {
      body["OfflineCommand"] = request.offlineCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineStandard",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineStandardResponse>(await this.callApi(params, req, runtime), new $_model.OfflineStandardResponse({}));
  }

  /**
   * Takes a standard offline. Introduced in version v5.4.2.
   * 
   * @param request - OfflineStandardRequest
   * @returns OfflineStandardResponse
   */
  async offlineStandard(request: $_model.OfflineStandardRequest): Promise<$_model.OfflineStandardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineStandardWithOptions(request, runtime);
  }

  /**
   * Takes an aggregate table offline. Available since v6.5.0.
   * 
   * @remarks
   * Takes a submitted aggregate table offline. An aggregate table cannot be taken offline if it only has a draft. Use ListSummaryTables or GetSummaryTable to confirm the ProjectId and ModelId first. A successful call only indicates that the request is accepted. Pass Data.SubmissionId as is to GetModelAsyncResult along with the same tenant, operating user, and ProjectId to query the result. If the status is RUNNING, query again later and do not repeat the operation.
   * 
   * @param request - OfflineSummaryTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineSummaryTableResponse
   */
  async offlineSummaryTableWithOptions(request: $_model.OfflineSummaryTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineSummaryTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.offlineComment)) {
      query["OfflineComment"] = request.offlineComment;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineSummaryTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineSummaryTableResponse>(await this.callApi(params, req, runtime), new $_model.OfflineSummaryTableResponse({}));
  }

  /**
   * Takes an aggregate table offline. Available since v6.5.0.
   * 
   * @remarks
   * Takes a submitted aggregate table offline. An aggregate table cannot be taken offline if it only has a draft. Use ListSummaryTables or GetSummaryTable to confirm the ProjectId and ModelId first. A successful call only indicates that the request is accepted. Pass Data.SubmissionId as is to GetModelAsyncResult along with the same tenant, operating user, and ProjectId to query the result. If the status is RUNNING, query again later and do not repeat the operation.
   * 
   * @param request - OfflineSummaryTableRequest
   * @returns OfflineSummaryTableResponse
   */
  async offlineSummaryTable(request: $_model.OfflineSummaryTableRequest): Promise<$_model.OfflineSummaryTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.offlineSummaryTableWithOptions(request, runtime);
  }

  /**
   * Brings a business entity online.
   * 
   * @param tmpReq - OnlineBizEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnlineBizEntityResponse
   */
  async onlineBizEntityWithOptions(tmpReq: $_model.OnlineBizEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnlineBizEntityResponse> {
    tmpReq.validate();
    let request = new $_model.OnlineBizEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.onlineCommand)) {
      request.onlineCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.onlineCommand, "OnlineCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.onlineCommandShrink)) {
      body["OnlineCommand"] = request.onlineCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnlineBizEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnlineBizEntityResponse>(await this.callApi(params, req, runtime), new $_model.OnlineBizEntityResponse({}));
  }

  /**
   * Brings a business entity online.
   * 
   * @param request - OnlineBizEntityRequest
   * @returns OnlineBizEntityResponse
   */
  async onlineBizEntity(request: $_model.OnlineBizEntityRequest): Promise<$_model.OnlineBizEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onlineBizEntityWithOptions(request, runtime);
  }

  /**
   * Performs batch O&M operations on instances, supporting physical instances and logical table instances.
   * 
   * @param tmpReq - OperateInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OperateInstanceResponse
   */
  async operateInstanceWithOptions(tmpReq: $_model.OperateInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OperateInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.OperateInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.operateCommand)) {
      request.operateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.operateCommand, "OperateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operateCommandShrink)) {
      body["OperateCommand"] = request.operateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OperateInstance",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OperateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.OperateInstanceResponse({}));
  }

  /**
   * Performs batch O&M operations on instances, supporting physical instances and logical table instances.
   * 
   * @param request - OperateInstanceRequest
   * @returns OperateInstanceResponse
   */
  async operateInstance(request: $_model.OperateInstanceRequest): Promise<$_model.OperateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.operateInstanceWithOptions(request, runtime);
  }

  /**
   * Parses the logical table dependencies of a batch task. Note that the upstream dependency information in the parsing result may contain self-dependent nodes (where the upstream node ID is the same as the node ID of the parsed code), which you must handle manually.
   * 
   * @param tmpReq - ParseBatchTaskDependencyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ParseBatchTaskDependencyResponse
   */
  async parseBatchTaskDependencyWithOptions(tmpReq: $_model.ParseBatchTaskDependencyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ParseBatchTaskDependencyResponse> {
    tmpReq.validate();
    let request = new $_model.ParseBatchTaskDependencyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.parseCommand)) {
      request.parseCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.parseCommand, "ParseCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.parseCommandShrink)) {
      body["ParseCommand"] = request.parseCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ParseBatchTaskDependency",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ParseBatchTaskDependencyResponse>(await this.callApi(params, req, runtime), new $_model.ParseBatchTaskDependencyResponse({}));
  }

  /**
   * Parses the logical table dependencies of a batch task. Note that the upstream dependency information in the parsing result may contain self-dependent nodes (where the upstream node ID is the same as the node ID of the parsed code), which you must handle manually.
   * 
   * @param request - ParseBatchTaskDependencyRequest
   * @returns ParseBatchTaskDependencyResponse
   */
  async parseBatchTaskDependency(request: $_model.ParseBatchTaskDependencyRequest): Promise<$_model.ParseBatchTaskDependencyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.parseBatchTaskDependencyWithOptions(request, runtime);
  }

  /**
   * Resolves the upstream dependencies of a logical table. Release version: v6.5.0.
   * 
   * @remarks
   * Resolves the scheduling dependencies of the current working version of a common dimension table or fact table. Save the source and field mappings before passing ProjectId and ModelId. This operation is read-only. It does not save data or automatically attach a root node. Save Data.UpstreamNodes as Command.Schedule.UpstreamNodes in UpdateDimTable or UpdateFactTable. If the result is empty, verify that no upstream dependencies exist. If a root node must be attached and Data.RootNode has a value, pass [Data.RootNode]. Do not directly write an empty array back to a table that already has dependencies.
   * 
   * @param request - ParseLogicalTableDependencyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ParseLogicalTableDependencyResponse
   */
  async parseLogicalTableDependencyWithOptions(request: $_model.ParseLogicalTableDependencyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ParseLogicalTableDependencyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ParseLogicalTableDependency",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ParseLogicalTableDependencyResponse>(await this.callApi(params, req, runtime), new $_model.ParseLogicalTableDependencyResponse({}));
  }

  /**
   * Resolves the upstream dependencies of a logical table. Release version: v6.5.0.
   * 
   * @remarks
   * Resolves the scheduling dependencies of the current working version of a common dimension table or fact table. Save the source and field mappings before passing ProjectId and ModelId. This operation is read-only. It does not save data or automatically attach a root node. Save Data.UpstreamNodes as Command.Schedule.UpstreamNodes in UpdateDimTable or UpdateFactTable. If the result is empty, verify that no upstream dependencies exist. If a root node must be attached and Data.RootNode has a value, pass [Data.RootNode]. Do not directly write an empty array back to a table that already has dependencies.
   * 
   * @param request - ParseLogicalTableDependencyRequest
   * @returns ParseLogicalTableDependencyResponse
   */
  async parseLogicalTableDependency(request: $_model.ParseLogicalTableDependencyRequest): Promise<$_model.ParseLogicalTableDependencyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.parseLogicalTableDependencyWithOptions(request, runtime);
  }

  /**
   * Pauses the scheduling of physical nodes. This suspends node scheduling and prevents downstream nodes from being triggered. Currently, only offline code nodes and integration nodes are supported.
   * 
   * @param tmpReq - PausePhysicalNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PausePhysicalNodeResponse
   */
  async pausePhysicalNodeWithOptions(tmpReq: $_model.PausePhysicalNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PausePhysicalNodeResponse> {
    tmpReq.validate();
    let request = new $_model.PausePhysicalNodeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.pauseCommand)) {
      request.pauseCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.pauseCommand, "PauseCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pauseCommandShrink)) {
      body["PauseCommand"] = request.pauseCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PausePhysicalNode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PausePhysicalNodeResponse>(await this.callApi(params, req, runtime), new $_model.PausePhysicalNodeResponse({}));
  }

  /**
   * Pauses the scheduling of physical nodes. This suspends node scheduling and prevents downstream nodes from being triggered. Currently, only offline code nodes and integration nodes are supported.
   * 
   * @param request - PausePhysicalNodeRequest
   * @returns PausePhysicalNodeResponse
   */
  async pausePhysicalNode(request: $_model.PausePhysicalNodeRequest): Promise<$_model.PausePhysicalNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.pausePhysicalNodeWithOptions(request, runtime);
  }

  /**
   * Publishes a data service API to the production environment.
   * 
   * @param request - PublishDataServiceApiRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishDataServiceApiResponse
   */
  async publishDataServiceApiWithOptions(request: $_model.PublishDataServiceApiRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PublishDataServiceApiResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.apiId)) {
      query["ApiId"] = request.apiId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.versionId)) {
      query["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishDataServiceApi",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishDataServiceApiResponse>(await this.callApi(params, req, runtime), new $_model.PublishDataServiceApiResponse({}));
  }

  /**
   * Publishes a data service API to the production environment.
   * 
   * @param request - PublishDataServiceApiRequest
   * @returns PublishDataServiceApiResponse
   */
  async publishDataServiceApi(request: $_model.PublishDataServiceApiRequest): Promise<$_model.PublishDataServiceApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.publishDataServiceApiWithOptions(request, runtime);
  }

  /**
   * Publishes a graph model. The online version is v6.2.0.
   * 
   * @param tmpReq - PublishKgSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishKgSchemaResponse
   */
  async publishKgSchemaWithOptions(tmpReq: $_model.PublishKgSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PublishKgSchemaResponse> {
    tmpReq.validate();
    let request = new $_model.PublishKgSchemaShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.publishCommand)) {
      request.publishCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.publishCommand, "PublishCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.publishCommandShrink)) {
      body["PublishCommand"] = request.publishCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishKgSchema",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishKgSchemaResponse>(await this.callApi(params, req, runtime), new $_model.PublishKgSchemaResponse({}));
  }

  /**
   * Publishes a graph model. The online version is v6.2.0.
   * 
   * @param request - PublishKgSchemaRequest
   * @returns PublishKgSchemaResponse
   */
  async publishKgSchema(request: $_model.PublishKgSchemaRequest): Promise<$_model.PublishKgSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.publishKgSchemaWithOptions(request, runtime);
  }

  /**
   * Publishes objects in batches.
   * 
   * @param tmpReq - PublishObjectListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishObjectListResponse
   */
  async publishObjectListWithOptions(tmpReq: $_model.PublishObjectListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PublishObjectListResponse> {
    tmpReq.validate();
    let request = new $_model.PublishObjectListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.publishCommand)) {
      request.publishCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.publishCommand, "PublishCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.publishCommandShrink)) {
      body["PublishCommand"] = request.publishCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishObjectList",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishObjectListResponse>(await this.callApi(params, req, runtime), new $_model.PublishObjectListResponse({}));
  }

  /**
   * Publishes objects in batches.
   * 
   * @param request - PublishObjectListRequest
   * @returns PublishObjectListResponse
   */
  async publishObjectList(request: $_model.PublishObjectListRequest): Promise<$_model.PublishObjectListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.publishObjectListWithOptions(request, runtime);
  }

  /**
   * Publishes a standard. Release version: v5.4.2.
   * 
   * @param tmpReq - PublishStandardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishStandardResponse
   */
  async publishStandardWithOptions(tmpReq: $_model.PublishStandardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PublishStandardResponse> {
    tmpReq.validate();
    let request = new $_model.PublishStandardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.publishCommand)) {
      request.publishCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.publishCommand, "PublishCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.publishCommandShrink)) {
      body["PublishCommand"] = request.publishCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishStandard",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishStandardResponse>(await this.callApi(params, req, runtime), new $_model.PublishStandardResponse({}));
  }

  /**
   * Publishes a standard. Release version: v5.4.2.
   * 
   * @param request - PublishStandardRequest
   * @returns PublishStandardResponse
   */
  async publishStandard(request: $_model.PublishStandardRequest): Promise<$_model.PublishStandardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.publishStandardWithOptions(request, runtime);
  }

  /**
   * Queries the submit result of a real-time integration task based on the submit detail ID. Available since v6.4.0.
   * 
   * @param tmpReq - QueryPipelineSubmitResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPipelineSubmitResultResponse
   */
  async queryPipelineSubmitResultWithOptions(tmpReq: $_model.QueryPipelineSubmitResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPipelineSubmitResultResponse> {
    tmpReq.validate();
    let request = new $_model.QueryPipelineSubmitResultShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.submitId)) {
      query["SubmitId"] = request.submitId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPipelineSubmitResult",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPipelineSubmitResultResponse>(await this.callApi(params, req, runtime), new $_model.QueryPipelineSubmitResultResponse({}));
  }

  /**
   * Queries the submit result of a real-time integration task based on the submit detail ID. Available since v6.4.0.
   * 
   * @param request - QueryPipelineSubmitResultRequest
   * @returns QueryPipelineSubmitResultResponse
   */
  async queryPipelineSubmitResult(request: $_model.QueryPipelineSubmitResultRequest): Promise<$_model.QueryPipelineSubmitResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryPipelineSubmitResultWithOptions(request, runtime);
  }

  /**
   * Deletes a regular member from a data service application. Only the application owner can perform this operation. Available since v6.0.0.
   * 
   * @param tmpReq - RemoveDataServiceAppMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveDataServiceAppMemberResponse
   */
  async removeDataServiceAppMemberWithOptions(tmpReq: $_model.RemoveDataServiceAppMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveDataServiceAppMemberResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveDataServiceAppMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.removeCommand)) {
      request.removeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeCommand, "RemoveCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removeCommandShrink)) {
      body["RemoveCommand"] = request.removeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveDataServiceAppMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveDataServiceAppMemberResponse>(await this.callApi(params, req, runtime), new $_model.RemoveDataServiceAppMemberResponse({}));
  }

  /**
   * Deletes a regular member from a data service application. Only the application owner can perform this operation. Available since v6.0.0.
   * 
   * @param request - RemoveDataServiceAppMemberRequest
   * @returns RemoveDataServiceAppMemberResponse
   */
  async removeDataServiceAppMember(request: $_model.RemoveDataServiceAppMemberRequest): Promise<$_model.RemoveDataServiceAppMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeDataServiceAppMemberWithOptions(request, runtime);
  }

  /**
   * Removes a project member.
   * 
   * @param tmpReq - RemoveProjectMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveProjectMemberResponse
   */
  async removeProjectMemberWithOptions(tmpReq: $_model.RemoveProjectMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveProjectMemberResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveProjectMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.removeCommand)) {
      request.removeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeCommand, "RemoveCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removeCommandShrink)) {
      body["RemoveCommand"] = request.removeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveProjectMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveProjectMemberResponse>(await this.callApi(params, req, runtime), new $_model.RemoveProjectMemberResponse({}));
  }

  /**
   * Removes a project member.
   * 
   * @param request - RemoveProjectMemberRequest
   * @returns RemoveProjectMemberResponse
   */
  async removeProjectMember(request: $_model.RemoveProjectMemberRequest): Promise<$_model.RemoveProjectMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeProjectMemberWithOptions(request, runtime);
  }

  /**
   * Deletes the bindings between quality rules and schedules in batches. Released in v5.4.2.
   * 
   * @param tmpReq - RemoveQualityRuleSchedulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveQualityRuleSchedulesResponse
   */
  async removeQualityRuleSchedulesWithOptions(tmpReq: $_model.RemoveQualityRuleSchedulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveQualityRuleSchedulesResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveQualityRuleSchedulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.removeCommand)) {
      request.removeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeCommand, "RemoveCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removeCommandShrink)) {
      body["RemoveCommand"] = request.removeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveQualityRuleSchedules",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveQualityRuleSchedulesResponse>(await this.callApi(params, req, runtime), new $_model.RemoveQualityRuleSchedulesResponse({}));
  }

  /**
   * Deletes the bindings between quality rules and schedules in batches. Released in v5.4.2.
   * 
   * @param request - RemoveQualityRuleSchedulesRequest
   * @returns RemoveQualityRuleSchedulesResponse
   */
  async removeQualityRuleSchedules(request: $_model.RemoveQualityRuleSchedulesRequest): Promise<$_model.RemoveQualityRuleSchedulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeQualityRuleSchedulesWithOptions(request, runtime);
  }

  /**
   * Deletes one or more scheduling monitoring alert configurations. Available since v6.4.0.
   * 
   * @param tmpReq - RemoveScheduleMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveScheduleMonitorResponse
   */
  async removeScheduleMonitorWithOptions(tmpReq: $_model.RemoveScheduleMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveScheduleMonitorResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveScheduleMonitorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.removeCommand)) {
      request.removeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeCommand, "RemoveCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removeCommandShrink)) {
      body["RemoveCommand"] = request.removeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveScheduleMonitor",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveScheduleMonitorResponse>(await this.callApi(params, req, runtime), new $_model.RemoveScheduleMonitorResponse({}));
  }

  /**
   * Deletes one or more scheduling monitoring alert configurations. Available since v6.4.0.
   * 
   * @param request - RemoveScheduleMonitorRequest
   * @returns RemoveScheduleMonitorResponse
   */
  async removeScheduleMonitor(request: $_model.RemoveScheduleMonitorRequest): Promise<$_model.RemoveScheduleMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeScheduleMonitorWithOptions(request, runtime);
  }

  /**
   * Removes a tenant member. Only super administrators and system administrators can invoke this API operation.
   * 
   * @param tmpReq - RemoveTenantMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveTenantMemberResponse
   */
  async removeTenantMemberWithOptions(tmpReq: $_model.RemoveTenantMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveTenantMemberResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveTenantMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.removeCommand)) {
      request.removeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeCommand, "RemoveCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removeCommandShrink)) {
      body["RemoveCommand"] = request.removeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveTenantMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveTenantMemberResponse>(await this.callApi(params, req, runtime), new $_model.RemoveTenantMemberResponse({}));
  }

  /**
   * Removes a tenant member. Only super administrators and system administrators can invoke this API operation.
   * 
   * @param request - RemoveTenantMemberRequest
   * @returns RemoveTenantMemberResponse
   */
  async removeTenantMember(request: $_model.RemoveTenantMemberRequest): Promise<$_model.RemoveTenantMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeTenantMemberWithOptions(request, runtime);
  }

  /**
   * Removes members from a user group.
   * 
   * @param tmpReq - RemoveUserGroupMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUserGroupMemberResponse
   */
  async removeUserGroupMemberWithOptions(tmpReq: $_model.RemoveUserGroupMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUserGroupMemberResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveUserGroupMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.removeCommand)) {
      request.removeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.removeCommand, "RemoveCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removeCommandShrink)) {
      body["RemoveCommand"] = request.removeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUserGroupMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUserGroupMemberResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUserGroupMemberResponse({}));
  }

  /**
   * Removes members from a user group.
   * 
   * @param request - RemoveUserGroupMemberRequest
   * @returns RemoveUserGroupMemberResponse
   */
  async removeUserGroupMember(request: $_model.RemoveUserGroupMemberRequest): Promise<$_model.RemoveUserGroupMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeUserGroupMemberWithOptions(request, runtime);
  }

  /**
   * Updates the project whitelist.
   * 
   * @param tmpReq - ReplaceProjectWhiteListsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceProjectWhiteListsResponse
   */
  async replaceProjectWhiteListsWithOptions(tmpReq: $_model.ReplaceProjectWhiteListsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceProjectWhiteListsResponse> {
    tmpReq.validate();
    let request = new $_model.ReplaceProjectWhiteListsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.replaceCommand)) {
      request.replaceCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.replaceCommand, "ReplaceCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.replaceCommandShrink)) {
      body["ReplaceCommand"] = request.replaceCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceProjectWhiteLists",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceProjectWhiteListsResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceProjectWhiteListsResponse({}));
  }

  /**
   * Updates the project whitelist.
   * 
   * @param request - ReplaceProjectWhiteListsRequest
   * @returns ReplaceProjectWhiteListsResponse
   */
  async replaceProjectWhiteLists(request: $_model.ReplaceProjectWhiteListsRequest): Promise<$_model.ReplaceProjectWhiteListsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.replaceProjectWhiteListsWithOptions(request, runtime);
  }

  /**
   * Resets the application key of a data service. Only the application owner can perform this operation. Released in v6.0.0.
   * 
   * @param tmpReq - ResetDataServiceAppSecretRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetDataServiceAppSecretResponse
   */
  async resetDataServiceAppSecretWithOptions(tmpReq: $_model.ResetDataServiceAppSecretRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetDataServiceAppSecretResponse> {
    tmpReq.validate();
    let request = new $_model.ResetDataServiceAppSecretShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetDataServiceAppSecret",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetDataServiceAppSecretResponse>(await this.callApi(params, req, runtime), new $_model.ResetDataServiceAppSecretResponse({}));
  }

  /**
   * Resets the application key of a data service. Only the application owner can perform this operation. Released in v6.0.0.
   * 
   * @param request - ResetDataServiceAppSecretRequest
   * @returns ResetDataServiceAppSecretResponse
   */
  async resetDataServiceAppSecret(request: $_model.ResetDataServiceAppSecretRequest): Promise<$_model.ResetDataServiceAppSecretResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetDataServiceAppSecretWithOptions(request, runtime);
  }

  /**
   * Resumes the scheduling of physical nodes.
   * 
   * @param tmpReq - ResumePhysicalNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResumePhysicalNodeResponse
   */
  async resumePhysicalNodeWithOptions(tmpReq: $_model.ResumePhysicalNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResumePhysicalNodeResponse> {
    tmpReq.validate();
    let request = new $_model.ResumePhysicalNodeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resumeCommand)) {
      request.resumeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resumeCommand, "ResumeCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.env)) {
      query["Env"] = request.env;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resumeCommandShrink)) {
      body["ResumeCommand"] = request.resumeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResumePhysicalNode",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResumePhysicalNodeResponse>(await this.callApi(params, req, runtime), new $_model.ResumePhysicalNodeResponse({}));
  }

  /**
   * Resumes the scheduling of physical nodes.
   * 
   * @param request - ResumePhysicalNodeRequest
   * @returns ResumePhysicalNodeResponse
   */
  async resumePhysicalNode(request: $_model.ResumePhysicalNodeRequest): Promise<$_model.ResumePhysicalNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resumePhysicalNodeWithOptions(request, runtime);
  }

  /**
   * Retransfers a failed transfer task.
   * 
   * @param tmpReq - RetryTransferOwnershipRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryTransferOwnershipResponse
   */
  async retryTransferOwnershipWithOptions(tmpReq: $_model.RetryTransferOwnershipRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RetryTransferOwnershipResponse> {
    tmpReq.validate();
    let request = new $_model.RetryTransferOwnershipShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.privilegeTransferRecord)) {
      request.privilegeTransferRecordShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.privilegeTransferRecord, "PrivilegeTransferRecord", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.privilegeTransferRecordShrink)) {
      body["PrivilegeTransferRecord"] = request.privilegeTransferRecordShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryTransferOwnership",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryTransferOwnershipResponse>(await this.callApi(params, req, runtime), new $_model.RetryTransferOwnershipResponse({}));
  }

  /**
   * Retransfers a failed transfer task.
   * 
   * @param request - RetryTransferOwnershipRequest
   * @returns RetryTransferOwnershipResponse
   */
  async retryTransferOwnership(request: $_model.RetryTransferOwnershipRequest): Promise<$_model.RetryTransferOwnershipResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.retryTransferOwnershipWithOptions(request, runtime);
  }

  /**
   * Reviews the quality rectification process. Release version: v6.4.0.
   * 
   * @param tmpReq - ReviewRectifyFlowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReviewRectifyFlowResponse
   */
  async reviewRectifyFlowWithOptions(tmpReq: $_model.ReviewRectifyFlowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReviewRectifyFlowResponse> {
    tmpReq.validate();
    let request = new $_model.ReviewRectifyFlowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.reviewCommand)) {
      request.reviewCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.reviewCommand, "ReviewCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reviewCommandShrink)) {
      body["ReviewCommand"] = request.reviewCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReviewRectifyFlow",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReviewRectifyFlowResponse>(await this.callApi(params, req, runtime), new $_model.ReviewRectifyFlowResponse({}));
  }

  /**
   * Reviews the quality rectification process. Release version: v6.4.0.
   * 
   * @param request - ReviewRectifyFlowRequest
   * @returns ReviewRectifyFlowResponse
   */
  async reviewRectifyFlow(request: $_model.ReviewRectifyFlowRequest): Promise<$_model.ReviewRectifyFlowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reviewRectifyFlowWithOptions(request, runtime);
  }

  /**
   * Revokes API authorization.
   * 
   * @param tmpReq - RevokeDataServiceApiRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeDataServiceApiResponse
   */
  async revokeDataServiceApiWithOptions(tmpReq: $_model.RevokeDataServiceApiRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeDataServiceApiResponse> {
    tmpReq.validate();
    let request = new $_model.RevokeDataServiceApiShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.revokeCommand)) {
      request.revokeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.revokeCommand, "RevokeCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.revokeCommandShrink)) {
      body["RevokeCommand"] = request.revokeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeDataServiceApi",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeDataServiceApiResponse>(await this.callApi(params, req, runtime), new $_model.RevokeDataServiceApiResponse({}));
  }

  /**
   * Revokes API authorization.
   * 
   * @param request - RevokeDataServiceApiRequest
   * @returns RevokeDataServiceApiResponse
   */
  async revokeDataServiceApi(request: $_model.RevokeDataServiceApiRequest): Promise<$_model.RevokeDataServiceApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokeDataServiceApiWithOptions(request, runtime);
  }

  /**
   * Revokes resource authorization for a user.
   * 
   * @param tmpReq - RevokeResourcePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeResourcePermissionResponse
   */
  async revokeResourcePermissionWithOptions(tmpReq: $_model.RevokeResourcePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeResourcePermissionResponse> {
    tmpReq.validate();
    let request = new $_model.RevokeResourcePermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.revokeCommand)) {
      request.revokeCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.revokeCommand, "RevokeCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.revokeCommandShrink)) {
      body["RevokeCommand"] = request.revokeCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeResourcePermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeResourcePermissionResponse>(await this.callApi(params, req, runtime), new $_model.RevokeResourcePermissionResponse({}));
  }

  /**
   * Revokes resource authorization for a user.
   * 
   * @param request - RevokeResourcePermissionRequest
   * @returns RevokeResourcePermissionResponse
   */
  async revokeResourcePermission(request: $_model.RevokeResourcePermissionRequest): Promise<$_model.RevokeResourcePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokeResourcePermissionWithOptions(request, runtime);
  }

  /**
   * Retrieves knowledge graph entity or relationship records through semantic search.
   * 
   * @param tmpReq - SearchKgBySemanticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchKgBySemanticResponse
   */
  async searchKgBySemanticWithOptions(tmpReq: $_model.SearchKgBySemanticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchKgBySemanticResponse> {
    tmpReq.validate();
    let request = new $_model.SearchKgBySemanticShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.searchCommand)) {
      request.searchCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.searchCommand, "SearchCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.searchCommandShrink)) {
      body["SearchCommand"] = request.searchCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchKgBySemantic",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchKgBySemanticResponse>(await this.callApi(params, req, runtime), new $_model.SearchKgBySemanticResponse({}));
  }

  /**
   * Retrieves knowledge graph entity or relationship records through semantic search.
   * 
   * @param request - SearchKgBySemanticRequest
   * @returns SearchKgBySemanticResponse
   */
  async searchKgBySemantic(request: $_model.SearchKgBySemanticRequest): Promise<$_model.SearchKgBySemanticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchKgBySemanticWithOptions(request, runtime);
  }

  /**
   * Starts an integrated full and incremental instance. Release version: v6.3.2.
   * 
   * @param tmpReq - StartPipelineIntegratedTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartPipelineIntegratedTaskResponse
   */
  async startPipelineIntegratedTaskWithOptions(tmpReq: $_model.StartPipelineIntegratedTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartPipelineIntegratedTaskResponse> {
    tmpReq.validate();
    let request = new $_model.StartPipelineIntegratedTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.startCommand)) {
      request.startCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.startCommand, "StartCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.startCommandShrink)) {
      body["StartCommand"] = request.startCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartPipelineIntegratedTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartPipelineIntegratedTaskResponse>(await this.callApi(params, req, runtime), new $_model.StartPipelineIntegratedTaskResponse({}));
  }

  /**
   * Starts an integrated full and incremental instance. Release version: v6.3.2.
   * 
   * @param request - StartPipelineIntegratedTaskRequest
   * @returns StartPipelineIntegratedTaskResponse
   */
  async startPipelineIntegratedTask(request: $_model.StartPipelineIntegratedTaskRequest): Promise<$_model.StartPipelineIntegratedTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startPipelineIntegratedTaskWithOptions(request, runtime);
  }

  /**
   * Stops an ad hoc query task.
   * 
   * @param request - StopAdHocTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopAdHocTaskResponse
   */
  async stopAdHocTaskWithOptions(request: $_model.StopAdHocTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopAdHocTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopAdHocTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopAdHocTaskResponse>(await this.callApi(params, req, runtime), new $_model.StopAdHocTaskResponse({}));
  }

  /**
   * Stops an ad hoc query task.
   * 
   * @param request - StopAdHocTaskRequest
   * @returns StopAdHocTaskResponse
   */
  async stopAdHocTask(request: $_model.StopAdHocTaskRequest): Promise<$_model.StopAdHocTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopAdHocTaskWithOptions(request, runtime);
  }

  /**
   * Stops multiple integrated incremental and full instances. Available since version v6.3.2.
   * 
   * @param tmpReq - StopPipelineIntegratedTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopPipelineIntegratedTaskResponse
   */
  async stopPipelineIntegratedTaskWithOptions(tmpReq: $_model.StopPipelineIntegratedTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopPipelineIntegratedTaskResponse> {
    tmpReq.validate();
    let request = new $_model.StopPipelineIntegratedTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.stopCommand)) {
      request.stopCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.stopCommand, "StopCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.stopCommandShrink)) {
      body["StopCommand"] = request.stopCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopPipelineIntegratedTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopPipelineIntegratedTaskResponse>(await this.callApi(params, req, runtime), new $_model.StopPipelineIntegratedTaskResponse({}));
  }

  /**
   * Stops multiple integrated incremental and full instances. Available since version v6.3.2.
   * 
   * @param request - StopPipelineIntegratedTaskRequest
   * @returns StopPipelineIntegratedTaskResponse
   */
  async stopPipelineIntegratedTask(request: $_model.StopPipelineIntegratedTaskRequest): Promise<$_model.StopPipelineIntegratedTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopPipelineIntegratedTaskWithOptions(request, runtime);
  }

  /**
   * Submits asset delisting. Online version: v6.3.0.
   * 
   * @param tmpReq - SubmitAssetsOffShelveRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAssetsOffShelveResponse
   */
  async submitAssetsOffShelveWithOptions(tmpReq: $_model.SubmitAssetsOffShelveRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAssetsOffShelveResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitAssetsOffShelveShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAssetsOffShelve",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAssetsOffShelveResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAssetsOffShelveResponse({}));
  }

  /**
   * Submits asset delisting. Online version: v6.3.0.
   * 
   * @param request - SubmitAssetsOffShelveRequest
   * @returns SubmitAssetsOffShelveResponse
   */
  async submitAssetsOffShelve(request: $_model.SubmitAssetsOffShelveRequest): Promise<$_model.SubmitAssetsOffShelveResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitAssetsOffShelveWithOptions(request, runtime);
  }

  /**
   * Submits assets for listing. Online version: v6.3.0.
   * 
   * @param tmpReq - SubmitAssetsOnShelveRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAssetsOnShelveResponse
   */
  async submitAssetsOnShelveWithOptions(tmpReq: $_model.SubmitAssetsOnShelveRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAssetsOnShelveResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitAssetsOnShelveShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAssetsOnShelve",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAssetsOnShelveResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAssetsOnShelveResponse({}));
  }

  /**
   * Submits assets for listing. Online version: v6.3.0.
   * 
   * @param request - SubmitAssetsOnShelveRequest
   * @returns SubmitAssetsOnShelveResponse
   */
  async submitAssetsOnShelve(request: $_model.SubmitAssetsOnShelveRequest): Promise<$_model.SubmitAssetsOnShelveResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitAssetsOnShelveWithOptions(request, runtime);
  }

  /**
   * Submits an atomic metric. Released in version v6.5.0.
   * 
   * @remarks
   * Submits the current draft of an atomic metric. This operation applies to native and derived atomic metrics. After a successful submission, check the PublishRequired field. If the value is true, you must publish the metric separately. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to the GetModelAsyncResult operation, using the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - SubmitAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAtomicIndexResponse
   */
  async submitAtomicIndexWithOptions(request: $_model.SubmitAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAtomicIndexResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.atomicIndexId)) {
      query["AtomicIndexId"] = request.atomicIndexId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.submitComment)) {
      query["SubmitComment"] = request.submitComment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAtomicIndexResponse({}));
  }

  /**
   * Submits an atomic metric. Released in version v6.5.0.
   * 
   * @remarks
   * Submits the current draft of an atomic metric. This operation applies to native and derived atomic metrics. After a successful submission, check the PublishRequired field. If the value is true, you must publish the metric separately. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to the GetModelAsyncResult operation, using the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later. Do not initiate the operation repeatedly.
   * 
   * @param request - SubmitAtomicIndexRequest
   * @returns SubmitAtomicIndexResponse
   */
  async submitAtomicIndex(request: $_model.SubmitAtomicIndexRequest): Promise<$_model.SubmitAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Submits an offline computing task.
   * 
   * @param tmpReq - SubmitBatchTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitBatchTaskResponse
   */
  async submitBatchTaskWithOptions(tmpReq: $_model.SubmitBatchTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitBatchTaskResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitBatchTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitBatchTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitBatchTaskResponse>(await this.callApi(params, req, runtime), new $_model.SubmitBatchTaskResponse({}));
  }

  /**
   * Submits an offline computing task.
   * 
   * @param request - SubmitBatchTaskRequest
   * @returns SubmitBatchTaskResponse
   */
  async submitBatchTask(request: $_model.SubmitBatchTaskRequest): Promise<$_model.SubmitBatchTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitBatchTaskWithOptions(request, runtime);
  }

  /**
   * Submits an offline computing template. Available since v6.4.0.
   * 
   * @param tmpReq - SubmitBatchTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitBatchTemplateResponse
   */
  async submitBatchTemplateWithOptions(tmpReq: $_model.SubmitBatchTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitBatchTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitBatchTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitBatchTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitBatchTemplateResponse>(await this.callApi(params, req, runtime), new $_model.SubmitBatchTemplateResponse({}));
  }

  /**
   * Submits an offline computing template. Available since v6.4.0.
   * 
   * @param request - SubmitBatchTemplateRequest
   * @returns SubmitBatchTemplateResponse
   */
  async submitBatchTemplate(request: $_model.SubmitBatchTemplateRequest): Promise<$_model.SubmitBatchTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitBatchTemplateWithOptions(request, runtime);
  }

  /**
   * Submits a business filter. Released in version 6.5.0.
   * 
   * @remarks
   * Submits the current draft of a business filter. This operation applies to basic and composite business filters. After a successful submission, check the PublishRequired field. If the value is true, you must publish the filter separately. A successful call only indicates that the request is accepted. To query the result, pass the original ProjectId, tenant ID, operator ID, and Data.SubmissionId to the GetModelAsyncResult operation. If the status is RUNNING, retry the query later. Do not initiate the operation repeatedly.
   * 
   * @param request - SubmitBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitBizConditionResponse
   */
  async submitBizConditionWithOptions(request: $_model.SubmitBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitBizConditionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizConditionId)) {
      query["BizConditionId"] = request.bizConditionId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.submitComment)) {
      query["SubmitComment"] = request.submitComment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.SubmitBizConditionResponse({}));
  }

  /**
   * Submits a business filter. Released in version 6.5.0.
   * 
   * @remarks
   * Submits the current draft of a business filter. This operation applies to basic and composite business filters. After a successful submission, check the PublishRequired field. If the value is true, you must publish the filter separately. A successful call only indicates that the request is accepted. To query the result, pass the original ProjectId, tenant ID, operator ID, and Data.SubmissionId to the GetModelAsyncResult operation. If the status is RUNNING, retry the query later. Do not initiate the operation repeatedly.
   * 
   * @param request - SubmitBizConditionRequest
   * @returns SubmitBizConditionResponse
   */
  async submitBizCondition(request: $_model.SubmitBizConditionRequest): Promise<$_model.SubmitBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitBizConditionWithOptions(request, runtime);
  }

  /**
   * Submits derived metrics. Release version: v6.5.0.
   * 
   * @remarks
   * Submits the current draft of derived metrics. You can operate on multiple derived metrics in the same project at a time, but registering and mounting metrics is not supported. Verify each result based on the ModelId returned in the details. After a successful submission, check PublishRequired. If the value is true, you must publish the metrics separately. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId exactly as returned to GetModelAsyncResult, along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later and do not repeatedly initiate the operation.
   * 
   * @param tmpReq - SubmitDerivedIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitDerivedIndexResponse
   */
  async submitDerivedIndexWithOptions(tmpReq: $_model.SubmitDerivedIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitDerivedIndexResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitDerivedIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitDerivedIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitDerivedIndexResponse>(await this.callApi(params, req, runtime), new $_model.SubmitDerivedIndexResponse({}));
  }

  /**
   * Submits derived metrics. Release version: v6.5.0.
   * 
   * @remarks
   * Submits the current draft of derived metrics. You can operate on multiple derived metrics in the same project at a time, but registering and mounting metrics is not supported. Verify each result based on the ModelId returned in the details. After a successful submission, check PublishRequired. If the value is true, you must publish the metrics separately. A successful call only indicates that the request is accepted. To query the result, pass Data.SubmissionId exactly as returned to GetModelAsyncResult, along with the same tenant, operating user, and ProjectId. If the status is RUNNING, query again later and do not repeatedly initiate the operation.
   * 
   * @param request - SubmitDerivedIndexRequest
   * @returns SubmitDerivedIndexResponse
   */
  async submitDerivedIndex(request: $_model.SubmitDerivedIndexRequest): Promise<$_model.SubmitDerivedIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitDerivedIndexWithOptions(request, runtime);
  }

  /**
   * Submits a dimension table. Available since v6.5.0.
   * 
   * @remarks
   * Submits the current draft of a dimension table. This operation applies to common, enumeration, and virtual dimensions. For tables with scheduling, save valid dependencies first. If approval is required, wait for the approval to complete before querying the status. After a successful submission, check the PublishRequired field. If the value is true, you must publish the table separately. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to the GetModelAsyncResult operation, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later. Do not initiate the operation repeatedly.
   * 
   * @param request - SubmitDimTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitDimTableResponse
   */
  async submitDimTableWithOptions(request: $_model.SubmitDimTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitDimTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.submitComment)) {
      query["SubmitComment"] = request.submitComment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitDimTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitDimTableResponse>(await this.callApi(params, req, runtime), new $_model.SubmitDimTableResponse({}));
  }

  /**
   * Submits a dimension table. Available since v6.5.0.
   * 
   * @remarks
   * Submits the current draft of a dimension table. This operation applies to common, enumeration, and virtual dimensions. For tables with scheduling, save valid dependencies first. If approval is required, wait for the approval to complete before querying the status. After a successful submission, check the PublishRequired field. If the value is true, you must publish the table separately. A successful call only indicates that the request is accepted. To query the result, pass the Data.SubmissionId value as is to the GetModelAsyncResult operation, using the same tenant, operating user, and ProjectId. If the status is RUNNING, retry the query later. Do not initiate the operation repeatedly.
   * 
   * @param request - SubmitDimTableRequest
   * @returns SubmitDimTableResponse
   */
  async submitDimTable(request: $_model.SubmitDimTableRequest): Promise<$_model.SubmitDimTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitDimTableWithOptions(request, runtime);
  }

  /**
   * 提交事实表
   * 
   * @remarks
   * 提交事实表的当前草稿。适用于事实逻辑表。有调度的表请先保存有效依赖。若需审批，等待审批完成后再查询。提交成功后检查 PublishRequired，值为 true 时还需另行发布。调用成功只表示已受理。用同一租户、操作用户和 ProjectId，将 Data.SubmissionId 原样传给 GetModelAsyncResult 查询结果。RUNNING 时稍后重查，不要重复发起操作。
   * 
   * @param request - SubmitFactTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitFactTableResponse
   */
  async submitFactTableWithOptions(request: $_model.SubmitFactTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitFactTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.submitComment)) {
      query["SubmitComment"] = request.submitComment;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitFactTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitFactTableResponse>(await this.callApi(params, req, runtime), new $_model.SubmitFactTableResponse({}));
  }

  /**
   * 提交事实表
   * 
   * @remarks
   * 提交事实表的当前草稿。适用于事实逻辑表。有调度的表请先保存有效依赖。若需审批，等待审批完成后再查询。提交成功后检查 PublishRequired，值为 true 时还需另行发布。调用成功只表示已受理。用同一租户、操作用户和 ProjectId，将 Data.SubmissionId 原样传给 GetModelAsyncResult 查询结果。RUNNING 时稍后重查，不要重复发起操作。
   * 
   * @param request - SubmitFactTableRequest
   * @returns SubmitFactTableResponse
   */
  async submitFactTable(request: $_model.SubmitFactTableRequest): Promise<$_model.SubmitFactTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitFactTableWithOptions(request, runtime);
  }

  /**
   * Performs an asynchronous commit of a real-time integration pipeline task based on the OAQueryId. Online version: v6.4.0.
   * 
   * @param tmpReq - SubmitPipelineAsyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitPipelineAsyncResponse
   */
  async submitPipelineAsyncWithOptions(tmpReq: $_model.SubmitPipelineAsyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitPipelineAsyncResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitPipelineAsyncShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.queryId)) {
      request.queryIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.queryId, "QueryId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.queryIdShrink)) {
      body["QueryId"] = request.queryIdShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitPipelineAsync",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitPipelineAsyncResponse>(await this.callApi(params, req, runtime), new $_model.SubmitPipelineAsyncResponse({}));
  }

  /**
   * Performs an asynchronous commit of a real-time integration pipeline task based on the OAQueryId. Online version: v6.4.0.
   * 
   * @param request - SubmitPipelineAsyncRequest
   * @returns SubmitPipelineAsyncResponse
   */
  async submitPipelineAsync(request: $_model.SubmitPipelineAsyncRequest): Promise<$_model.SubmitPipelineAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitPipelineAsyncWithOptions(request, runtime);
  }

  /**
   * Submits an integration pipeline task by OAQueryId.
   * 
   * @param tmpReq - SubmitPipelineByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitPipelineByIdResponse
   */
  async submitPipelineByIdWithOptions(tmpReq: $_model.SubmitPipelineByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitPipelineByIdResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitPipelineByIdShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.queryId)) {
      request.queryIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.queryId, "QueryId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.queryIdShrink)) {
      body["QueryId"] = request.queryIdShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitPipelineById",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitPipelineByIdResponse>(await this.callApi(params, req, runtime), new $_model.SubmitPipelineByIdResponse({}));
  }

  /**
   * Submits an integration pipeline task by OAQueryId.
   * 
   * @param request - SubmitPipelineByIdRequest
   * @returns SubmitPipelineByIdResponse
   */
  async submitPipelineById(request: $_model.SubmitPipelineByIdRequest): Promise<$_model.SubmitPipelineByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitPipelineByIdWithOptions(request, runtime);
  }

  /**
   * Submits rule tasks in batches and supports test runs. Available since version 5.4.2.
   * 
   * @param tmpReq - SubmitQualityRuleTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitQualityRuleTasksResponse
   */
  async submitQualityRuleTasksWithOptions(tmpReq: $_model.SubmitQualityRuleTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitQualityRuleTasksResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitQualityRuleTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitQualityRuleTasks",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitQualityRuleTasksResponse>(await this.callApi(params, req, runtime), new $_model.SubmitQualityRuleTasksResponse({}));
  }

  /**
   * Submits rule tasks in batches and supports test runs. Available since version 5.4.2.
   * 
   * @param request - SubmitQualityRuleTasksRequest
   * @returns SubmitQualityRuleTasksResponse
   */
  async submitQualityRuleTasks(request: $_model.SubmitQualityRuleTasksRequest): Promise<$_model.SubmitQualityRuleTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitQualityRuleTasksWithOptions(request, runtime);
  }

  /**
   * Submits multiple monitoring object check nodes in batches. Released in version v5.4.2.
   * 
   * @param tmpReq - SubmitQualityWatchTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitQualityWatchTasksResponse
   */
  async submitQualityWatchTasksWithOptions(tmpReq: $_model.SubmitQualityWatchTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitQualityWatchTasksResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitQualityWatchTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitQualityWatchTasks",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitQualityWatchTasksResponse>(await this.callApi(params, req, runtime), new $_model.SubmitQualityWatchTasksResponse({}));
  }

  /**
   * Submits multiple monitoring object check nodes in batches. Released in version v5.4.2.
   * 
   * @param request - SubmitQualityWatchTasksRequest
   * @returns SubmitQualityWatchTasksResponse
   */
  async submitQualityWatchTasks(request: $_model.SubmitQualityWatchTasksRequest): Promise<$_model.SubmitQualityWatchTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitQualityWatchTasksWithOptions(request, runtime);
  }

  /**
   * Submits a quality rectification process for review. Released in v6.4.0.
   * 
   * @param tmpReq - SubmitRectifyFlowForReviewRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitRectifyFlowForReviewResponse
   */
  async submitRectifyFlowForReviewWithOptions(tmpReq: $_model.SubmitRectifyFlowForReviewRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitRectifyFlowForReviewResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitRectifyFlowForReviewShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.submitCommand)) {
      request.submitCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.submitCommand, "SubmitCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.submitCommandShrink)) {
      body["SubmitCommand"] = request.submitCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitRectifyFlowForReview",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitRectifyFlowForReviewResponse>(await this.callApi(params, req, runtime), new $_model.SubmitRectifyFlowForReviewResponse({}));
  }

  /**
   * Submits a quality rectification process for review. Released in v6.4.0.
   * 
   * @param request - SubmitRectifyFlowForReviewRequest
   * @returns SubmitRectifyFlowForReviewResponse
   */
  async submitRectifyFlowForReview(request: $_model.SubmitRectifyFlowForReviewRequest): Promise<$_model.SubmitRectifyFlowForReviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitRectifyFlowForReviewWithOptions(request, runtime);
  }

  /**
   * Synchronizes department information.
   * 
   * @remarks
   * Queries the details of published APIs based on the appKey.
   * 
   * @param tmpReq - SyncDepartmentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncDepartmentResponse
   */
  async syncDepartmentWithOptions(tmpReq: $_model.SyncDepartmentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SyncDepartmentResponse> {
    tmpReq.validate();
    let request = new $_model.SyncDepartmentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.syncDepartmentCommand)) {
      request.syncDepartmentCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.syncDepartmentCommand, "SyncDepartmentCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.syncDepartmentCommandShrink)) {
      body["SyncDepartmentCommand"] = request.syncDepartmentCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncDepartment",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncDepartmentResponse>(await this.callApi(params, req, runtime), new $_model.SyncDepartmentResponse({}));
  }

  /**
   * Synchronizes department information.
   * 
   * @remarks
   * Queries the details of published APIs based on the appKey.
   * 
   * @param request - SyncDepartmentRequest
   * @returns SyncDepartmentResponse
   */
  async syncDepartment(request: $_model.SyncDepartmentRequest): Promise<$_model.SyncDepartmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.syncDepartmentWithOptions(request, runtime);
  }

  /**
   * Synchronizes department member information.
   * 
   * @remarks
   * Synchronizes the department mapping relationships of users. You can set departments for a specified user or clear all departments set for the user by passing an empty list for departmentIdList.
   * Usage notes:
   * - If departmentIdList is null (not passed): An error is returned directly to prevent the caller from accidentally clearing the data.
   * - If departmentIdList is an empty list []: All department mappings corresponding to the sourceUserId are explicitly cleared.
   * - If departmentIdList is a non-empty list: A full overwrite is performed. All old department mappings of the user are deleted first, and then the departments in the new list are inserted.
   * 
   * @param tmpReq - SyncDepartmentUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncDepartmentUserResponse
   */
  async syncDepartmentUserWithOptions(tmpReq: $_model.SyncDepartmentUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SyncDepartmentUserResponse> {
    tmpReq.validate();
    let request = new $_model.SyncDepartmentUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.syncDepartmentUserCommand)) {
      request.syncDepartmentUserCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.syncDepartmentUserCommand, "SyncDepartmentUserCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.syncDepartmentUserCommandShrink)) {
      body["SyncDepartmentUserCommand"] = request.syncDepartmentUserCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncDepartmentUser",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncDepartmentUserResponse>(await this.callApi(params, req, runtime), new $_model.SyncDepartmentUserResponse({}));
  }

  /**
   * Synchronizes department member information.
   * 
   * @remarks
   * Synchronizes the department mapping relationships of users. You can set departments for a specified user or clear all departments set for the user by passing an empty list for departmentIdList.
   * Usage notes:
   * - If departmentIdList is null (not passed): An error is returned directly to prevent the caller from accidentally clearing the data.
   * - If departmentIdList is an empty list []: All department mappings corresponding to the sourceUserId are explicitly cleared.
   * - If departmentIdList is a non-empty list: A full overwrite is performed. All old department mappings of the user are deleted first, and then the departments in the new list are inserted.
   * 
   * @param request - SyncDepartmentUserRequest
   * @returns SyncDepartmentUserResponse
   */
  async syncDepartmentUser(request: $_model.SyncDepartmentUserRequest): Promise<$_model.SyncDepartmentUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.syncDepartmentUserWithOptions(request, runtime);
  }

  /**
   * Transfers the ownership with one click.
   * 
   * @param tmpReq - TransferOwnershipForAllObjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TransferOwnershipForAllObjectResponse
   */
  async transferOwnershipForAllObjectWithOptions(tmpReq: $_model.TransferOwnershipForAllObjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TransferOwnershipForAllObjectResponse> {
    tmpReq.validate();
    let request = new $_model.TransferOwnershipForAllObjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.privilegeTransferRecord)) {
      request.privilegeTransferRecordShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.privilegeTransferRecord, "PrivilegeTransferRecord", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.privilegeTransferRecordShrink)) {
      body["PrivilegeTransferRecord"] = request.privilegeTransferRecordShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TransferOwnershipForAllObject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TransferOwnershipForAllObjectResponse>(await this.callApi(params, req, runtime), new $_model.TransferOwnershipForAllObjectResponse({}));
  }

  /**
   * Transfers the ownership with one click.
   * 
   * @param request - TransferOwnershipForAllObjectRequest
   * @returns TransferOwnershipForAllObjectResponse
   */
  async transferOwnershipForAllObject(request: $_model.TransferOwnershipForAllObjectRequest): Promise<$_model.TransferOwnershipForAllObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.transferOwnershipForAllObjectWithOptions(request, runtime);
  }

  /**
   * Modifies an ad hoc query file.
   * 
   * @param tmpReq - UpdateAdHocFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAdHocFileResponse
   */
  async updateAdHocFileWithOptions(tmpReq: $_model.UpdateAdHocFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAdHocFileResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAdHocFileShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAdHocFile",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAdHocFileResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAdHocFileResponse({}));
  }

  /**
   * Modifies an ad hoc query file.
   * 
   * @param request - UpdateAdHocFileRequest
   * @returns UpdateAdHocFileResponse
   */
  async updateAdHocFile(request: $_model.UpdateAdHocFileRequest): Promise<$_model.UpdateAdHocFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAdHocFileWithOptions(request, runtime);
  }

  /**
   * Updates asset property values. Online version: v6.3.0.
   * 
   * @param tmpReq - UpdateAssetAttributesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAssetAttributesResponse
   */
  async updateAssetAttributesWithOptions(tmpReq: $_model.UpdateAssetAttributesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAssetAttributesResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAssetAttributesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAssetAttributes",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAssetAttributesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAssetAttributesResponse({}));
  }

  /**
   * Updates asset property values. Online version: v6.3.0.
   * 
   * @param request - UpdateAssetAttributesRequest
   * @returns UpdateAssetAttributesResponse
   */
  async updateAssetAttributes(request: $_model.UpdateAssetAttributesRequest): Promise<$_model.UpdateAssetAttributesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAssetAttributesWithOptions(request, runtime);
  }

  /**
   * Updates the draft of an atomic metric. Release version: v6.5.0.
   * 
   * @remarks
   * Saves the draft of a native atomic metric. You can modify the basic information other than the name, or completely replace the Logics configured by time granularity. Omitted fields retain their original values. For derived atomic metrics, use UpdateDerivedAtomicIndex. Call SubmitAtomicIndex after saving.
   * 
   * @param tmpReq - UpdateAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAtomicIndexResponse
   */
  async updateAtomicIndexWithOptions(tmpReq: $_model.UpdateAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAtomicIndexResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAtomicIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.atomicIndexId)) {
      query["AtomicIndexId"] = request.atomicIndexId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAtomicIndexResponse({}));
  }

  /**
   * Updates the draft of an atomic metric. Release version: v6.5.0.
   * 
   * @remarks
   * Saves the draft of a native atomic metric. You can modify the basic information other than the name, or completely replace the Logics configured by time granularity. Omitted fields retain their original values. For derived atomic metrics, use UpdateDerivedAtomicIndex. Call SubmitAtomicIndex after saving.
   * 
   * @param request - UpdateAtomicIndexRequest
   * @returns UpdateAtomicIndexResponse
   */
  async updateAtomicIndex(request: $_model.UpdateAtomicIndexRequest): Promise<$_model.UpdateAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Updates a Basic (single-environment) project. The project name cannot be modified. You must specify the current project name.
   * 
   * @param tmpReq - UpdateBasicProjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBasicProjectResponse
   */
  async updateBasicProjectWithOptions(tmpReq: $_model.UpdateBasicProjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBasicProjectResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBasicProjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBasicProject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBasicProjectResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBasicProjectResponse({}));
  }

  /**
   * Updates a Basic (single-environment) project. The project name cannot be modified. You must specify the current project name.
   * 
   * @param request - UpdateBasicProjectRequest
   * @returns UpdateBasicProjectResponse
   */
  async updateBasicProject(request: $_model.UpdateBasicProjectRequest): Promise<$_model.UpdateBasicProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBasicProjectWithOptions(request, runtime);
  }

  /**
   * Updates an offline computing task.
   * 
   * @param tmpReq - UpdateBatchTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBatchTaskResponse
   */
  async updateBatchTaskWithOptions(tmpReq: $_model.UpdateBatchTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBatchTaskResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBatchTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBatchTask",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBatchTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBatchTaskResponse({}));
  }

  /**
   * Updates an offline computing task.
   * 
   * @param request - UpdateBatchTaskRequest
   * @returns UpdateBatchTaskResponse
   */
  async updateBatchTask(request: $_model.UpdateBatchTaskRequest): Promise<$_model.UpdateBatchTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBatchTaskWithOptions(request, runtime);
  }

  /**
   * Updates the custom lineage of an offline computing task.
   * 
   * @param tmpReq - UpdateBatchTaskUdfLineagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBatchTaskUdfLineagesResponse
   */
  async updateBatchTaskUdfLineagesWithOptions(tmpReq: $_model.UpdateBatchTaskUdfLineagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBatchTaskUdfLineagesResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBatchTaskUdfLineagesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBatchTaskUdfLineages",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBatchTaskUdfLineagesResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBatchTaskUdfLineagesResponse({}));
  }

  /**
   * Updates the custom lineage of an offline computing task.
   * 
   * @param request - UpdateBatchTaskUdfLineagesRequest
   * @returns UpdateBatchTaskUdfLineagesResponse
   */
  async updateBatchTaskUdfLineages(request: $_model.UpdateBatchTaskUdfLineagesRequest): Promise<$_model.UpdateBatchTaskUdfLineagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBatchTaskUdfLineagesWithOptions(request, runtime);
  }

  /**
   * Modifies an offline computing template. Available since v6.4.0.
   * 
   * @param tmpReq - UpdateBatchTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBatchTemplateResponse
   */
  async updateBatchTemplateWithOptions(tmpReq: $_model.UpdateBatchTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBatchTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBatchTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBatchTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBatchTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBatchTemplateResponse({}));
  }

  /**
   * Modifies an offline computing template. Available since v6.4.0.
   * 
   * @param request - UpdateBatchTemplateRequest
   * @returns UpdateBatchTemplateResponse
   */
  async updateBatchTemplate(request: $_model.UpdateBatchTemplateRequest): Promise<$_model.UpdateBatchTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBatchTemplateWithOptions(request, runtime);
  }

  /**
   * Updates a business condition draft. Available since v6.5.0.
   * 
   * @remarks
   * Saves a basic business condition draft. You must pass BizEntityId even if you only modify basic information. When adjusting filter logic, pass the complete Logics for each time period. Existing segmented logic cannot be overwritten by this operation. Call SubmitBizCondition after saving.
   * 
   * @param tmpReq - UpdateBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBizConditionResponse
   */
  async updateBizConditionWithOptions(tmpReq: $_model.UpdateBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBizConditionResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBizConditionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.bizConditionId)) {
      query["BizConditionId"] = request.bizConditionId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBizConditionResponse({}));
  }

  /**
   * Updates a business condition draft. Available since v6.5.0.
   * 
   * @remarks
   * Saves a basic business condition draft. You must pass BizEntityId even if you only modify basic information. When adjusting filter logic, pass the complete Logics for each time period. Existing segmented logic cannot be overwritten by this operation. Call SubmitBizCondition after saving.
   * 
   * @param request - UpdateBizConditionRequest
   * @returns UpdateBizConditionResponse
   */
  async updateBizCondition(request: $_model.UpdateBizConditionRequest): Promise<$_model.UpdateBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBizConditionWithOptions(request, runtime);
  }

  /**
   * Updates a business entity.
   * 
   * @param tmpReq - UpdateBizEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBizEntityResponse
   */
  async updateBizEntityWithOptions(tmpReq: $_model.UpdateBizEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBizEntityResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBizEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBizEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBizEntityResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBizEntityResponse({}));
  }

  /**
   * Updates a business entity.
   * 
   * @param request - UpdateBizEntityRequest
   * @returns UpdateBizEntityResponse
   */
  async updateBizEntity(request: $_model.UpdateBizEntityRequest): Promise<$_model.UpdateBizEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBizEntityWithOptions(request, runtime);
  }

  /**
   * Updates a business metric. Release version: v5.5.0.
   * 
   * @param tmpReq - UpdateBizMetricRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBizMetricResponse
   */
  async updateBizMetricWithOptions(tmpReq: $_model.UpdateBizMetricRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBizMetricResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBizMetricShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateBizMetricCommand)) {
      request.updateBizMetricCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateBizMetricCommand, "UpdateBizMetricCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateBizMetricCommandShrink)) {
      body["UpdateBizMetricCommand"] = request.updateBizMetricCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBizMetric",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBizMetricResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBizMetricResponse({}));
  }

  /**
   * Updates a business metric. Release version: v5.5.0.
   * 
   * @param request - UpdateBizMetricRequest
   * @returns UpdateBizMetricResponse
   */
  async updateBizMetric(request: $_model.UpdateBizMetricRequest): Promise<$_model.UpdateBizMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBizMetricWithOptions(request, runtime);
  }

  /**
   * Updates a business unit.
   * 
   * @param tmpReq - UpdateBizUnitRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBizUnitResponse
   */
  async updateBizUnitWithOptions(tmpReq: $_model.UpdateBizUnitRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBizUnitResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBizUnitShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBizUnit",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBizUnitResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBizUnitResponse({}));
  }

  /**
   * Updates a business unit.
   * 
   * @param request - UpdateBizUnitRequest
   * @returns UpdateBizUnitResponse
   */
  async updateBizUnit(request: $_model.UpdateBizUnitRequest): Promise<$_model.UpdateBizUnitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBizUnitWithOptions(request, runtime);
  }

  /**
   * Updates a composite business condition draft. Available since version 6.5.0.
   * 
   * @remarks
   * Saves a composite business condition draft. You must pass BizEntityId even if you only modify basic information. If you omit Expression, the original combination is retained. If you pass Expression, the entire expression is replaced. This operation cannot overwrite multi-validity period combinations or segmented logic. After saving, call SubmitBizCondition.
   * 
   * @param tmpReq - UpdateCompositeBizConditionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCompositeBizConditionResponse
   */
  async updateCompositeBizConditionWithOptions(tmpReq: $_model.UpdateCompositeBizConditionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCompositeBizConditionResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateCompositeBizConditionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.bizConditionId)) {
      query["BizConditionId"] = request.bizConditionId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCompositeBizCondition",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCompositeBizConditionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCompositeBizConditionResponse({}));
  }

  /**
   * Updates a composite business condition draft. Available since version 6.5.0.
   * 
   * @remarks
   * Saves a composite business condition draft. You must pass BizEntityId even if you only modify basic information. If you omit Expression, the original combination is retained. If you pass Expression, the entire expression is replaced. This operation cannot overwrite multi-validity period combinations or segmented logic. After saving, call SubmitBizCondition.
   * 
   * @param request - UpdateCompositeBizConditionRequest
   * @returns UpdateCompositeBizConditionResponse
   */
  async updateCompositeBizCondition(request: $_model.UpdateCompositeBizConditionRequest): Promise<$_model.UpdateCompositeBizConditionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateCompositeBizConditionWithOptions(request, runtime);
  }

  /**
   * Modifies a cluster. Available in v6.3.0 and later.
   * 
   * @param tmpReq - UpdateComputeClusterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateComputeClusterResponse
   */
  async updateComputeClusterWithOptions(tmpReq: $_model.UpdateComputeClusterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateComputeClusterResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateComputeClusterShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.clusterConfig)) {
      request.clusterConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.clusterConfig, "ClusterConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterConfigShrink)) {
      body["ClusterConfig"] = request.clusterConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateComputeCluster",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateComputeClusterResponse>(await this.callApi(params, req, runtime), new $_model.UpdateComputeClusterResponse({}));
  }

  /**
   * Modifies a cluster. Available in v6.3.0 and later.
   * 
   * @param request - UpdateComputeClusterRequest
   * @returns UpdateComputeClusterResponse
   */
  async updateComputeCluster(request: $_model.UpdateComputeClusterRequest): Promise<$_model.UpdateComputeClusterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateComputeClusterWithOptions(request, runtime);
  }

  /**
   * Updates a compute source. Only business unit administrators and project administrators have the permissions to perform this operation.
   * 
   * @param tmpReq - UpdateComputeSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateComputeSourceResponse
   */
  async updateComputeSourceWithOptions(tmpReq: $_model.UpdateComputeSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateComputeSourceResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateComputeSourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateComputeSource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateComputeSourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateComputeSourceResponse({}));
  }

  /**
   * Updates a compute source. Only business unit administrators and project administrators have the permissions to perform this operation.
   * 
   * @param request - UpdateComputeSourceRequest
   * @returns UpdateComputeSourceResponse
   */
  async updateComputeSource(request: $_model.UpdateComputeSourceRequest): Promise<$_model.UpdateComputeSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateComputeSourceWithOptions(request, runtime);
  }

  /**
   * Batch updates the status of issue checklist objects by governance item ID. Online since v6.3.0.
   * 
   * @remarks
   * ## Operation description
   * - This API operation updates the status of existing issue checklists under a specific project.
   * 
   * @param tmpReq - UpdateDataAssetsGovernObjectStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataAssetsGovernObjectStatusResponse
   */
  async updateDataAssetsGovernObjectStatusWithOptions(tmpReq: $_model.UpdateDataAssetsGovernObjectStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataAssetsGovernObjectStatusResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataAssetsGovernObjectStatusShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataAssetsGovernObjectStatus",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataAssetsGovernObjectStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataAssetsGovernObjectStatusResponse({}));
  }

  /**
   * Batch updates the status of issue checklist objects by governance item ID. Online since v6.3.0.
   * 
   * @remarks
   * ## Operation description
   * - This API operation updates the status of existing issue checklists under a specific project.
   * 
   * @param request - UpdateDataAssetsGovernObjectStatusRequest
   * @returns UpdateDataAssetsGovernObjectStatusResponse
   */
  async updateDataAssetsGovernObjectStatus(request: $_model.UpdateDataAssetsGovernObjectStatusRequest): Promise<$_model.UpdateDataAssetsGovernObjectStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataAssetsGovernObjectStatusWithOptions(request, runtime);
  }

  /**
   * Updates a data domain.
   * 
   * @param tmpReq - UpdateDataDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataDomainResponse
   */
  async updateDataDomainWithOptions(tmpReq: $_model.UpdateDataDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataDomainResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataDomainShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataDomain",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataDomainResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataDomainResponse({}));
  }

  /**
   * Updates a data domain.
   * 
   * @param request - UpdateDataDomainRequest
   * @returns UpdateDataDomainResponse
   */
  async updateDataDomain(request: $_model.UpdateDataDomainRequest): Promise<$_model.UpdateDataDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataDomainWithOptions(request, runtime);
  }

  /**
   * Updates a data service application. Only super administrators, system administrators, and application owners can perform this operation. Released in version: v6.0.0.
   * 
   * @param tmpReq - UpdateDataServiceAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataServiceAppResponse
   */
  async updateDataServiceAppWithOptions(tmpReq: $_model.UpdateDataServiceAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataServiceAppResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataServiceAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataServiceApp",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataServiceAppResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataServiceAppResponse({}));
  }

  /**
   * Updates a data service application. Only super administrators, system administrators, and application owners can perform this operation. Released in version: v6.0.0.
   * 
   * @param request - UpdateDataServiceAppRequest
   * @returns UpdateDataServiceAppResponse
   */
  async updateDataServiceApp(request: $_model.UpdateDataServiceAppRequest): Promise<$_model.UpdateDataServiceAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataServiceAppWithOptions(request, runtime);
  }

  /**
   * Updates an application group for the data service. Only super administrators and system administrators can perform this operation. Online version: v6.0.0.
   * 
   * @param tmpReq - UpdateDataServiceAppGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataServiceAppGroupResponse
   */
  async updateDataServiceAppGroupWithOptions(tmpReq: $_model.UpdateDataServiceAppGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataServiceAppGroupResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataServiceAppGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataServiceAppGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataServiceAppGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataServiceAppGroupResponse({}));
  }

  /**
   * Updates an application group for the data service. Only super administrators and system administrators can perform this operation. Online version: v6.0.0.
   * 
   * @param request - UpdateDataServiceAppGroupRequest
   * @returns UpdateDataServiceAppGroupResponse
   */
  async updateDataServiceAppGroup(request: $_model.UpdateDataServiceAppGroupRequest): Promise<$_model.UpdateDataServiceAppGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataServiceAppGroupWithOptions(request, runtime);
  }

  /**
   * Updates the regular members of a data service application. Only the application owner can perform this operation. Release version: v6.0.0.
   * 
   * @param tmpReq - UpdateDataServiceAppMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataServiceAppMemberResponse
   */
  async updateDataServiceAppMemberWithOptions(tmpReq: $_model.UpdateDataServiceAppMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataServiceAppMemberResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataServiceAppMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataServiceAppMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataServiceAppMemberResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataServiceAppMemberResponse({}));
  }

  /**
   * Updates the regular members of a data service application. Only the application owner can perform this operation. Release version: v6.0.0.
   * 
   * @param request - UpdateDataServiceAppMemberRequest
   * @returns UpdateDataServiceAppMemberResponse
   */
  async updateDataServiceAppMember(request: $_model.UpdateDataServiceAppMemberRequest): Promise<$_model.UpdateDataServiceAppMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataServiceAppMemberWithOptions(request, runtime);
  }

  /**
   * Modifies the basic information of a data source. Only tenant administrators, data administrators, business unit administrators, project administrators, and operations administrators can perform this operation.
   * 
   * @param tmpReq - UpdateDataSourceBasicInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataSourceBasicInfoResponse
   */
  async updateDataSourceBasicInfoWithOptions(tmpReq: $_model.UpdateDataSourceBasicInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataSourceBasicInfoResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataSourceBasicInfoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataSourceBasicInfo",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataSourceBasicInfoResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataSourceBasicInfoResponse({}));
  }

  /**
   * Modifies the basic information of a data source. Only tenant administrators, data administrators, business unit administrators, project administrators, and operations administrators can perform this operation.
   * 
   * @param request - UpdateDataSourceBasicInfoRequest
   * @returns UpdateDataSourceBasicInfoResponse
   */
  async updateDataSourceBasicInfo(request: $_model.UpdateDataSourceBasicInfoRequest): Promise<$_model.UpdateDataSourceBasicInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataSourceBasicInfoWithOptions(request, runtime);
  }

  /**
   * Modifies the connection configuration items of a datasource. Only tenant administrators, data administrators, business unit administrators, project administrators, and operations administrators are authorized to perform this operation.
   * 
   * @param tmpReq - UpdateDataSourceConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataSourceConfigResponse
   */
  async updateDataSourceConfigWithOptions(tmpReq: $_model.UpdateDataSourceConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataSourceConfigResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDataSourceConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataSourceConfig",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataSourceConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataSourceConfigResponse({}));
  }

  /**
   * Modifies the connection configuration items of a datasource. Only tenant administrators, data administrators, business unit administrators, project administrators, and operations administrators are authorized to perform this operation.
   * 
   * @param request - UpdateDataSourceConfigRequest
   * @returns UpdateDataSourceConfigResponse
   */
  async updateDataSourceConfig(request: $_model.UpdateDataSourceConfigRequest): Promise<$_model.UpdateDataSourceConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataSourceConfigWithOptions(request, runtime);
  }

  /**
   * Updates the information of a dataset in a specified project. Available since version 6.2.0.
   * 
   * @remarks
   * ## Request description
   * - This API operation updates the details of an existing dataset in a specific project.
   * - You must specify the `ProjectId` and `UpdateCommand` parameters. The `UpdateCommand` parameter contains the specific fields of the dataset to be updated.
   * - The `Id` field in `UpdateCommand` is required to identify the dataset to be updated.
   * - Other fields such as `Name`, `Type`, and `DataCellId` are optional. Specify them as needed.
   * - `VersionConfig` and `RealtimeMetaTableConfig` provide more detailed configuration options, such as storage paths and table schemas. These are also optional.
   * - Make sure that all provided ID values, such as `ProjectId`, `Id`, and `DataSourceId`, are valid and correctly associated in the system.
   * 
   * @param tmpReq - UpdateDatasetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDatasetResponse
   */
  async updateDatasetWithOptions(tmpReq: $_model.UpdateDatasetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDatasetResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDatasetShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataset",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDatasetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDatasetResponse({}));
  }

  /**
   * Updates the information of a dataset in a specified project. Available since version 6.2.0.
   * 
   * @remarks
   * ## Request description
   * - This API operation updates the details of an existing dataset in a specific project.
   * - You must specify the `ProjectId` and `UpdateCommand` parameters. The `UpdateCommand` parameter contains the specific fields of the dataset to be updated.
   * - The `Id` field in `UpdateCommand` is required to identify the dataset to be updated.
   * - Other fields such as `Name`, `Type`, and `DataCellId` are optional. Specify them as needed.
   * - `VersionConfig` and `RealtimeMetaTableConfig` provide more detailed configuration options, such as storage paths and table schemas. These are also optional.
   * - Make sure that all provided ID values, such as `ProjectId`, `Id`, and `DataSourceId`, are valid and correctly associated in the system.
   * 
   * @param request - UpdateDatasetRequest
   * @returns UpdateDatasetResponse
   */
  async updateDataset(request: $_model.UpdateDatasetRequest): Promise<$_model.UpdateDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDatasetWithOptions(request, runtime);
  }

  /**
   * Updates the draft of a derived atomic metric. Released in version 6.5.0.
   * 
   * @remarks
   * Saves the basic information, data domain, or calculation formula of a derived atomic metric. Omit the Expression parameter if you only modify the basic information. When you change the formula, ensure that at least one timeliness option is available. If downstream dependencies prevent the removal of a timeliness option, resolve the dependencies first. After saving, call SubmitAtomicIndex.
   * 
   * @param tmpReq - UpdateDerivedAtomicIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDerivedAtomicIndexResponse
   */
  async updateDerivedAtomicIndexWithOptions(tmpReq: $_model.UpdateDerivedAtomicIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDerivedAtomicIndexResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDerivedAtomicIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.atomicIndexId)) {
      query["AtomicIndexId"] = request.atomicIndexId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDerivedAtomicIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDerivedAtomicIndexResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDerivedAtomicIndexResponse({}));
  }

  /**
   * Updates the draft of a derived atomic metric. Released in version 6.5.0.
   * 
   * @remarks
   * Saves the basic information, data domain, or calculation formula of a derived atomic metric. Omit the Expression parameter if you only modify the basic information. When you change the formula, ensure that at least one timeliness option is available. If downstream dependencies prevent the removal of a timeliness option, resolve the dependencies first. After saving, call SubmitAtomicIndex.
   * 
   * @param request - UpdateDerivedAtomicIndexRequest
   * @returns UpdateDerivedAtomicIndexResponse
   */
  async updateDerivedAtomicIndex(request: $_model.UpdateDerivedAtomicIndexRequest): Promise<$_model.UpdateDerivedAtomicIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDerivedAtomicIndexWithOptions(request, runtime);
  }

  /**
   * Updates a derived metric draft. Release version: v6.5.0.
   * 
   * @remarks
   * Saves only the working version of an automatically calculated derived metric. You can modify the basic information, business filters for each source, or scheduling configurations. Modifying the statistical period, atomic metric, statistical granularity, and path is not supported. Before modifying filters, call GetDerivedIndexOptions based on the original metric and period. After saving, add Data.DerivedIndexId to the DerivedIndexIdList parameter of SubmitDerivedIndex.
   * 
   * @param tmpReq - UpdateDerivedIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDerivedIndexResponse
   */
  async updateDerivedIndexWithOptions(tmpReq: $_model.UpdateDerivedIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDerivedIndexResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDerivedIndexShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.derivedIndexId)) {
      query["DerivedIndexId"] = request.derivedIndexId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDerivedIndex",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDerivedIndexResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDerivedIndexResponse({}));
  }

  /**
   * Updates a derived metric draft. Release version: v6.5.0.
   * 
   * @remarks
   * Saves only the working version of an automatically calculated derived metric. You can modify the basic information, business filters for each source, or scheduling configurations. Modifying the statistical period, atomic metric, statistical granularity, and path is not supported. Before modifying filters, call GetDerivedIndexOptions based on the original metric and period. After saving, add Data.DerivedIndexId to the DerivedIndexIdList parameter of SubmitDerivedIndex.
   * 
   * @param request - UpdateDerivedIndexRequest
   * @returns UpdateDerivedIndexResponse
   */
  async updateDerivedIndex(request: $_model.UpdateDerivedIndexRequest): Promise<$_model.UpdateDerivedIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDerivedIndexWithOptions(request, runtime);
  }

  /**
   * Modifies a Dev-Prod (dual-environment) project.
   * 
   * @param tmpReq - UpdateDevProdProjectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDevProdProjectResponse
   */
  async updateDevProdProjectWithOptions(tmpReq: $_model.UpdateDevProdProjectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDevProdProjectResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDevProdProjectShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDevProdProject",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDevProdProjectResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDevProdProjectResponse({}));
  }

  /**
   * Modifies a Dev-Prod (dual-environment) project.
   * 
   * @param request - UpdateDevProdProjectRequest
   * @returns UpdateDevProdProjectResponse
   */
  async updateDevProdProject(request: $_model.UpdateDevProdProjectRequest): Promise<$_model.UpdateDevProdProjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDevProdProjectWithOptions(request, runtime);
  }

  /**
   * Updates a dimension table draft. Release version: v6.5.0.
   * 
   * @remarks
   * Saves the working version of a common dimension or virtual dimension. To modify only basic information, pass only DisplayName or Description. Before editing the structure of a common dimension, call GetDimTable to query the draft and retain the IDs of the primary key and system partition. For virtual dimensions, only basic information can be modified. For enumeration dimensions, use UpdateEnumDimTable. Hierarchy dimensions are not supported. After saving, you must call SubmitDimTable.
   * 
   * @param tmpReq - UpdateDimTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDimTableResponse
   */
  async updateDimTableWithOptions(tmpReq: $_model.UpdateDimTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDimTableResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDimTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDimTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDimTableResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDimTableResponse({}));
  }

  /**
   * Updates a dimension table draft. Release version: v6.5.0.
   * 
   * @remarks
   * Saves the working version of a common dimension or virtual dimension. To modify only basic information, pass only DisplayName or Description. Before editing the structure of a common dimension, call GetDimTable to query the draft and retain the IDs of the primary key and system partition. For virtual dimensions, only basic information can be modified. For enumeration dimensions, use UpdateEnumDimTable. Hierarchy dimensions are not supported. After saving, you must call SubmitDimTable.
   * 
   * @param request - UpdateDimTableRequest
   * @returns UpdateDimTableResponse
   */
  async updateDimTable(request: $_model.UpdateDimTableRequest): Promise<$_model.UpdateDimTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDimTableWithOptions(request, runtime);
  }

  /**
   * Updates the draft of an enumeration dimension table. Release version: v6.5.0.
   * 
   * @remarks
   * Saves the working version of an enumeration dimension table. You can modify only the basic information or replace the entire set of enumeration values. To add, modify, or remove a single enumeration value, first call GetDimTable to query the draft, merge the changes, and then pass the complete EnumValues. After saving, call SubmitDimTable.
   * 
   * @param tmpReq - UpdateEnumDimTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEnumDimTableResponse
   */
  async updateEnumDimTableWithOptions(tmpReq: $_model.UpdateEnumDimTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEnumDimTableResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateEnumDimTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEnumDimTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEnumDimTableResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEnumDimTableResponse({}));
  }

  /**
   * Updates the draft of an enumeration dimension table. Release version: v6.5.0.
   * 
   * @remarks
   * Saves the working version of an enumeration dimension table. You can modify only the basic information or replace the entire set of enumeration values. To add, modify, or remove a single enumeration value, first call GetDimTable to query the draft, merge the changes, and then pass the complete EnumValues. After saving, call SubmitDimTable.
   * 
   * @param request - UpdateEnumDimTableRequest
   * @returns UpdateEnumDimTableResponse
   */
  async updateEnumDimTable(request: $_model.UpdateEnumDimTableRequest): Promise<$_model.UpdateEnumDimTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateEnumDimTableWithOptions(request, runtime);
  }

  /**
   * 更新事实表草稿
   * 
   * @remarks
   * 保存事件、快照或流程事实表的工作版本。只改基本信息或调度时省略 Attributes 和 Sources。调整结构前先用 GetFactTable 查询草稿并保留原字段 ID。来源变更后可用 ParseLogicalTableDependency 重新解析并保存调度依赖。保存后调用 SubmitFactTable。不支持多事务事实表。
   * 
   * @param tmpReq - UpdateFactTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFactTableResponse
   */
  async updateFactTableWithOptions(tmpReq: $_model.UpdateFactTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFactTableResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateFactTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFactTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFactTableResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFactTableResponse({}));
  }

  /**
   * 更新事实表草稿
   * 
   * @remarks
   * 保存事件、快照或流程事实表的工作版本。只改基本信息或调度时省略 Attributes 和 Sources。调整结构前先用 GetFactTable 查询草稿并保留原字段 ID。来源变更后可用 ParseLogicalTableDependency 重新解析并保存调度依赖。保存后调用 SubmitFactTable。不支持多事务事实表。
   * 
   * @param request - UpdateFactTableRequest
   * @returns UpdateFactTableResponse
   */
  async updateFactTable(request: $_model.UpdateFactTableRequest): Promise<$_model.UpdateFactTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateFactTableWithOptions(request, runtime);
  }

  /**
   * Moves a menu tree file to a new location.
   * 
   * @param request - UpdateFileDirectoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFileDirectoryResponse
   */
  async updateFileDirectoryWithOptions(request: $_model.UpdateFileDirectoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFileDirectoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.directory)) {
      query["Directory"] = request.directory;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFileDirectory",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFileDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFileDirectoryResponse({}));
  }

  /**
   * Moves a menu tree file to a new location.
   * 
   * @param request - UpdateFileDirectoryRequest
   * @returns UpdateFileDirectoryResponse
   */
  async updateFileDirectory(request: $_model.UpdateFileDirectoryRequest): Promise<$_model.UpdateFileDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateFileDirectoryWithOptions(request, runtime);
  }

  /**
   * Updates the file name.
   * 
   * @param request - UpdateFileNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateFileNameResponse
   */
  async updateFileNameWithOptions(request: $_model.UpdateFileNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateFileNameResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateFileName",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateFileNameResponse>(await this.callApi(params, req, runtime), new $_model.UpdateFileNameResponse({}));
  }

  /**
   * Updates the file name.
   * 
   * @param request - UpdateFileNameRequest
   * @returns UpdateFileNameResponse
   */
  async updateFileName(request: $_model.UpdateFileNameRequest): Promise<$_model.UpdateFileNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateFileNameWithOptions(request, runtime);
  }

  /**
   * Edits a knowledge graph entity record. Available since v6.1.1.
   * 
   * @param tmpReq - UpdateKgEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKgEntityResponse
   */
  async updateKgEntityWithOptions(tmpReq: $_model.UpdateKgEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKgEntityResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateKgEntityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKgEntity",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKgEntityResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKgEntityResponse({}));
  }

  /**
   * Edits a knowledge graph entity record. Available since v6.1.1.
   * 
   * @param request - UpdateKgEntityRequest
   * @returns UpdateKgEntityResponse
   */
  async updateKgEntity(request: $_model.UpdateKgEntityRequest): Promise<$_model.UpdateKgEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateKgEntityWithOptions(request, runtime);
  }

  /**
   * Updates a knowledge graph relationship record. Release version: v6.1.1.
   * 
   * @param tmpReq - UpdateKgRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKgRelationResponse
   */
  async updateKgRelationWithOptions(tmpReq: $_model.UpdateKgRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKgRelationResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateKgRelationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKgRelation",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKgRelationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKgRelationResponse({}));
  }

  /**
   * Updates a knowledge graph relationship record. Release version: v6.1.1.
   * 
   * @param request - UpdateKgRelationRequest
   * @returns UpdateKgRelationResponse
   */
  async updateKgRelation(request: $_model.UpdateKgRelationRequest): Promise<$_model.UpdateKgRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateKgRelationWithOptions(request, runtime);
  }

  /**
   * Updates O&M owners in batches. This is an OpenAPI wrapper for the "Change Owner" page feature and only supports offline nodes: compute nodes, integration nodes, and logical tables. Real-time nodes are not supported. Available since v6.3.0.
   * 
   * @param tmpReq - UpdateNodeOpsOwnerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNodeOpsOwnerResponse
   */
  async updateNodeOpsOwnerWithOptions(tmpReq: $_model.UpdateNodeOpsOwnerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNodeOpsOwnerResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateNodeOpsOwnerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.command)) {
      request.commandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.command, "Command", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandShrink)) {
      body["Command"] = request.commandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNodeOpsOwner",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNodeOpsOwnerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNodeOpsOwnerResponse({}));
  }

  /**
   * Updates O&M owners in batches. This is an OpenAPI wrapper for the "Change Owner" page feature and only supports offline nodes: compute nodes, integration nodes, and logical tables. Real-time nodes are not supported. Available since v6.3.0.
   * 
   * @param request - UpdateNodeOpsOwnerRequest
   * @returns UpdateNodeOpsOwnerResponse
   */
  async updateNodeOpsOwner(request: $_model.UpdateNodeOpsOwnerRequest): Promise<$_model.UpdateNodeOpsOwnerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNodeOpsOwnerWithOptions(request, runtime);
  }

  /**
   * Updates an integration pipeline or unstructured workflow node.
   * 
   * @param tmpReq - UpdatePipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePipelineResponse
   */
  async updatePipelineWithOptions(tmpReq: $_model.UpdatePipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePipelineResponse> {
    tmpReq.validate();
    let request = new $_model.UpdatePipelineShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePipeline",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePipelineResponse({}));
  }

  /**
   * Updates an integration pipeline or unstructured workflow node.
   * 
   * @param request - UpdatePipelineRequest
   * @returns UpdatePipelineResponse
   */
  async updatePipeline(request: $_model.UpdatePipelineRequest): Promise<$_model.UpdatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePipelineWithOptions(request, runtime);
  }

  /**
   * Asynchronously updates a pipeline or unstructured workflow task.
   * 
   * @param tmpReq - UpdatePipelineByAsyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePipelineByAsyncResponse
   */
  async updatePipelineByAsyncWithOptions(tmpReq: $_model.UpdatePipelineByAsyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePipelineByAsyncResponse> {
    tmpReq.validate();
    let request = new $_model.UpdatePipelineByAsyncShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.context)) {
      request.contextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.context, "Context", "json");
    }

    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextShrink)) {
      body["Context"] = request.contextShrink;
    }

    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePipelineByAsync",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePipelineByAsyncResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePipelineByAsyncResponse({}));
  }

  /**
   * Asynchronously updates a pipeline or unstructured workflow task.
   * 
   * @param request - UpdatePipelineByAsyncRequest
   * @returns UpdatePipelineByAsyncResponse
   */
  async updatePipelineByAsync(request: $_model.UpdatePipelineByAsyncRequest): Promise<$_model.UpdatePipelineByAsyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePipelineByAsyncWithOptions(request, runtime);
  }

  /**
   * Modifies the members of a project.
   * 
   * @param tmpReq - UpdateProjectMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProjectMemberResponse
   */
  async updateProjectMemberWithOptions(tmpReq: $_model.UpdateProjectMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProjectMemberResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateProjectMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProjectMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProjectMemberResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProjectMemberResponse({}));
  }

  /**
   * Modifies the members of a project.
   * 
   * @param request - UpdateProjectMemberRequest
   * @returns UpdateProjectMemberResponse
   */
  async updateProjectMember(request: $_model.UpdateProjectMemberRequest): Promise<$_model.UpdateProjectMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProjectMemberWithOptions(request, runtime);
  }

  /**
   * Enables or disables quality rules in batches. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateQualityRuleSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateQualityRuleSwitchResponse
   */
  async updateQualityRuleSwitchWithOptions(tmpReq: $_model.UpdateQualityRuleSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateQualityRuleSwitchResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateQualityRuleSwitchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateQualityRuleSwitch",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateQualityRuleSwitchResponse>(await this.callApi(params, req, runtime), new $_model.UpdateQualityRuleSwitchResponse({}));
  }

  /**
   * Enables or disables quality rules in batches. Release version: v5.4.2.
   * 
   * @param request - UpdateQualityRuleSwitchRequest
   * @returns UpdateQualityRuleSwitchResponse
   */
  async updateQualityRuleSwitch(request: $_model.UpdateQualityRuleSwitchRequest): Promise<$_model.UpdateQualityRuleSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateQualityRuleSwitchWithOptions(request, runtime);
  }

  /**
   * Enables or disables quality monitored objects in batches. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateQualityWatchSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateQualityWatchSwitchResponse
   */
  async updateQualityWatchSwitchWithOptions(tmpReq: $_model.UpdateQualityWatchSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateQualityWatchSwitchResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateQualityWatchSwitchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateQualityWatchSwitch",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateQualityWatchSwitchResponse>(await this.callApi(params, req, runtime), new $_model.UpdateQualityWatchSwitchResponse({}));
  }

  /**
   * Enables or disables quality monitored objects in batches. Release version: v5.4.2.
   * 
   * @param request - UpdateQualityWatchSwitchRequest
   * @returns UpdateQualityWatchSwitchResponse
   */
  async updateQualityWatchSwitch(request: $_model.UpdateQualityWatchSwitchRequest): Promise<$_model.UpdateQualityWatchSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateQualityWatchSwitchWithOptions(request, runtime);
  }

  /**
   * Updates a resource file.
   * 
   * @param tmpReq - UpdateResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateResourceResponse
   */
  async updateResourceWithOptions(tmpReq: $_model.UpdateResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateResourceResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateResourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateResource",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateResourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateResourceResponse({}));
  }

  /**
   * Updates a resource file.
   * 
   * @param request - UpdateResourceRequest
   * @returns UpdateResourceResponse
   */
  async updateResource(request: $_model.UpdateResourceRequest): Promise<$_model.UpdateResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateResourceWithOptions(request, runtime);
  }

  /**
   * Updates row-level permissions.
   * 
   * @param tmpReq - UpdateRowPermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRowPermissionResponse
   */
  async updateRowPermissionWithOptions(tmpReq: $_model.UpdateRowPermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRowPermissionResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateRowPermissionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateRowPermissionCommand)) {
      request.updateRowPermissionCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateRowPermissionCommand, "UpdateRowPermissionCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateRowPermissionCommandShrink)) {
      body["UpdateRowPermissionCommand"] = request.updateRowPermissionCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRowPermission",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRowPermissionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRowPermissionResponse({}));
  }

  /**
   * Updates row-level permissions.
   * 
   * @param request - UpdateRowPermissionRequest
   * @returns UpdateRowPermissionResponse
   */
  async updateRowPermission(request: $_model.UpdateRowPermissionRequest): Promise<$_model.UpdateRowPermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateRowPermissionWithOptions(request, runtime);
  }

  /**
   * Updates existing scheduling monitoring and alert configurations by modifying monitored objects or alert rules. Available since version 6.4.0.
   * 
   * @param tmpReq - UpdateScheduleMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateScheduleMonitorResponse
   */
  async updateScheduleMonitorWithOptions(tmpReq: $_model.UpdateScheduleMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateScheduleMonitorResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateScheduleMonitorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateScheduleMonitor",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateScheduleMonitorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateScheduleMonitorResponse({}));
  }

  /**
   * Updates existing scheduling monitoring and alert configurations by modifying monitored objects or alert rules. Available since version 6.4.0.
   * 
   * @param request - UpdateScheduleMonitorRequest
   * @returns UpdateScheduleMonitorResponse
   */
  async updateScheduleMonitor(request: $_model.UpdateScheduleMonitorRequest): Promise<$_model.UpdateScheduleMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateScheduleMonitorWithOptions(request, runtime);
  }

  /**
   * Updates a data classification. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateSecurityClassifyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecurityClassifyResponse
   */
  async updateSecurityClassifyWithOptions(tmpReq: $_model.UpdateSecurityClassifyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecurityClassifyResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSecurityClassifyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecurityClassify",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecurityClassifyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecurityClassifyResponse({}));
  }

  /**
   * Updates a data classification. Release version: v5.4.2.
   * 
   * @param request - UpdateSecurityClassifyRequest
   * @returns UpdateSecurityClassifyResponse
   */
  async updateSecurityClassify(request: $_model.UpdateSecurityClassifyRequest): Promise<$_model.UpdateSecurityClassifyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSecurityClassifyWithOptions(request, runtime);
  }

  /**
   * Updates the data classification catalog. Released in version 5.4.2.
   * 
   * @param tmpReq - UpdateSecurityClassifyCatalogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecurityClassifyCatalogResponse
   */
  async updateSecurityClassifyCatalogWithOptions(tmpReq: $_model.UpdateSecurityClassifyCatalogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecurityClassifyCatalogResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSecurityClassifyCatalogShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecurityClassifyCatalog",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecurityClassifyCatalogResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecurityClassifyCatalogResponse({}));
  }

  /**
   * Updates the data classification catalog. Released in version 5.4.2.
   * 
   * @param request - UpdateSecurityClassifyCatalogRequest
   * @returns UpdateSecurityClassifyCatalogResponse
   */
  async updateSecurityClassifyCatalog(request: $_model.UpdateSecurityClassifyCatalogRequest): Promise<$_model.UpdateSecurityClassifyCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSecurityClassifyCatalogWithOptions(request, runtime);
  }

  /**
   * Updates the effective status of security identification results. Released in version 5.4.2.
   * 
   * @param tmpReq - UpdateSecurityIdentifyResultStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecurityIdentifyResultStatusResponse
   */
  async updateSecurityIdentifyResultStatusWithOptions(tmpReq: $_model.UpdateSecurityIdentifyResultStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecurityIdentifyResultStatusResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSecurityIdentifyResultStatusShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecurityIdentifyResultStatus",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecurityIdentifyResultStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecurityIdentifyResultStatusResponse({}));
  }

  /**
   * Updates the effective status of security identification results. Released in version 5.4.2.
   * 
   * @param request - UpdateSecurityIdentifyResultStatusRequest
   * @returns UpdateSecurityIdentifyResultStatusResponse
   */
  async updateSecurityIdentifyResultStatus(request: $_model.UpdateSecurityIdentifyResultStatusRequest): Promise<$_model.UpdateSecurityIdentifyResultStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSecurityIdentifyResultStatusWithOptions(request, runtime);
  }

  /**
   * Updates the data classification level. Released in version 5.4.2.
   * 
   * @param tmpReq - UpdateSecurityLevelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecurityLevelResponse
   */
  async updateSecurityLevelWithOptions(tmpReq: $_model.UpdateSecurityLevelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecurityLevelResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateSecurityLevelShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecurityLevel",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecurityLevelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecurityLevelResponse({}));
  }

  /**
   * Updates the data classification level. Released in version 5.4.2.
   * 
   * @param request - UpdateSecurityLevelRequest
   * @returns UpdateSecurityLevelResponse
   */
  async updateSecurityLevel(request: $_model.UpdateSecurityLevelRequest): Promise<$_model.UpdateSecurityLevelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSecurityLevelWithOptions(request, runtime);
  }

  /**
   * Updates a standard. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateStandardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateStandardResponse
   */
  async updateStandardWithOptions(tmpReq: $_model.UpdateStandardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateStandardResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateStandardShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateStandard",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateStandardResponse>(await this.callApi(params, req, runtime), new $_model.UpdateStandardResponse({}));
  }

  /**
   * Updates a standard. Release version: v5.4.2.
   * 
   * @param request - UpdateStandardRequest
   * @returns UpdateStandardResponse
   */
  async updateStandard(request: $_model.UpdateStandardRequest): Promise<$_model.UpdateStandardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateStandardWithOptions(request, runtime);
  }

  /**
   * Updates a data standard lookup table. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateStandardLookupTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateStandardLookupTableResponse
   */
  async updateStandardLookupTableWithOptions(tmpReq: $_model.UpdateStandardLookupTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateStandardLookupTableResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateStandardLookupTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateStandardLookupTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateStandardLookupTableResponse>(await this.callApi(params, req, runtime), new $_model.UpdateStandardLookupTableResponse({}));
  }

  /**
   * Updates a data standard lookup table. Release version: v5.4.2.
   * 
   * @param request - UpdateStandardLookupTableRequest
   * @returns UpdateStandardLookupTableResponse
   */
  async updateStandardLookupTable(request: $_model.UpdateStandardLookupTableRequest): Promise<$_model.UpdateStandardLookupTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateStandardLookupTableWithOptions(request, runtime);
  }

  /**
   * Invalidates standard mapping relationships. Released in version 5.4.2.
   * 
   * @param tmpReq - UpdateStandardMappingToInvalidRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateStandardMappingToInvalidResponse
   */
  async updateStandardMappingToInvalidWithOptions(tmpReq: $_model.UpdateStandardMappingToInvalidRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateStandardMappingToInvalidResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateStandardMappingToInvalidShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateStandardMappingToInvalid",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateStandardMappingToInvalidResponse>(await this.callApi(params, req, runtime), new $_model.UpdateStandardMappingToInvalidResponse({}));
  }

  /**
   * Invalidates standard mapping relationships. Released in version 5.4.2.
   * 
   * @param request - UpdateStandardMappingToInvalidRequest
   * @returns UpdateStandardMappingToInvalidResponse
   */
  async updateStandardMappingToInvalid(request: $_model.UpdateStandardMappingToInvalidRequest): Promise<$_model.UpdateStandardMappingToInvalidResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateStandardMappingToInvalidWithOptions(request, runtime);
  }

  /**
   * Updates a standard set. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateStandardSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateStandardSetResponse
   */
  async updateStandardSetWithOptions(tmpReq: $_model.UpdateStandardSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateStandardSetResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateStandardSetShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateStandardSet",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateStandardSetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateStandardSetResponse({}));
  }

  /**
   * Updates a standard set. Release version: v5.4.2.
   * 
   * @param request - UpdateStandardSetRequest
   * @returns UpdateStandardSetResponse
   */
  async updateStandardSet(request: $_model.UpdateStandardSetRequest): Promise<$_model.UpdateStandardSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateStandardSetWithOptions(request, runtime);
  }

  /**
   * Updates a data standard template. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateStandardTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateStandardTemplateResponse
   */
  async updateStandardTemplateWithOptions(tmpReq: $_model.UpdateStandardTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateStandardTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateStandardTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateStandardTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateStandardTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateStandardTemplateResponse({}));
  }

  /**
   * Updates a data standard template. Release version: v5.4.2.
   * 
   * @param request - UpdateStandardTemplateRequest
   * @returns UpdateStandardTemplateResponse
   */
  async updateStandardTemplate(request: $_model.UpdateStandardTemplateRequest): Promise<$_model.UpdateStandardTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateStandardTemplateWithOptions(request, runtime);
  }

  /**
   * Updates a data standard word root. Release version: v5.4.2.
   * 
   * @param tmpReq - UpdateStandardWordRootRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateStandardWordRootResponse
   */
  async updateStandardWordRootWithOptions(tmpReq: $_model.UpdateStandardWordRootRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateStandardWordRootResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateStandardWordRootShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateStandardWordRoot",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateStandardWordRootResponse>(await this.callApi(params, req, runtime), new $_model.UpdateStandardWordRootResponse({}));
  }

  /**
   * Updates a data standard word root. Release version: v5.4.2.
   * 
   * @param request - UpdateStandardWordRootRequest
   * @returns UpdateStandardWordRootResponse
   */
  async updateStandardWordRoot(request: $_model.UpdateStandardWordRootRequest): Promise<$_model.UpdateStandardWordRootResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateStandardWordRootWithOptions(request, runtime);
  }

  /**
   * Modifies the computing settings of a tenant.
   * 
   * @param tmpReq - UpdateTenantComputeEngineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantComputeEngineResponse
   */
  async updateTenantComputeEngineWithOptions(tmpReq: $_model.UpdateTenantComputeEngineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantComputeEngineResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateTenantComputeEngineShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantComputeEngine",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantComputeEngineResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantComputeEngineResponse({}));
  }

  /**
   * Modifies the computing settings of a tenant.
   * 
   * @param request - UpdateTenantComputeEngineRequest
   * @returns UpdateTenantComputeEngineResponse
   */
  async updateTenantComputeEngine(request: $_model.UpdateTenantComputeEngineRequest): Promise<$_model.UpdateTenantComputeEngineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateTenantComputeEngineWithOptions(request, runtime);
  }

  /**
   * Modifies tenant members.
   * 
   * @param tmpReq - UpdateTenantMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantMemberResponse
   */
  async updateTenantMemberWithOptions(tmpReq: $_model.UpdateTenantMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantMemberResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateTenantMemberShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantMember",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantMemberResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantMemberResponse({}));
  }

  /**
   * Modifies tenant members.
   * 
   * @param request - UpdateTenantMemberRequest
   * @returns UpdateTenantMemberResponse
   */
  async updateTenantMember(request: $_model.UpdateTenantMemberRequest): Promise<$_model.UpdateTenantMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateTenantMemberWithOptions(request, runtime);
  }

  /**
   * Modifies a custom function.
   * 
   * @param tmpReq - UpdateUdfRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUdfResponse
   */
  async updateUdfWithOptions(tmpReq: $_model.UpdateUdfRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUdfResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateUdfShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUdf",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUdfResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUdfResponse({}));
  }

  /**
   * Modifies a custom function.
   * 
   * @param request - UpdateUdfRequest
   * @returns UpdateUdfResponse
   */
  async updateUdf(request: $_model.UpdateUdfRequest): Promise<$_model.UpdateUdfResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUdfWithOptions(request, runtime);
  }

  /**
   * Updates a user group.
   * 
   * @param tmpReq - UpdateUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserGroupResponse
   */
  async updateUserGroupWithOptions(tmpReq: $_model.UpdateUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserGroupResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateUserGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateCommand)) {
      request.updateCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateCommand, "UpdateCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.updateCommandShrink)) {
      body["UpdateCommand"] = request.updateCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserGroup",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserGroupResponse({}));
  }

  /**
   * Updates a user group.
   * 
   * @param request - UpdateUserGroupRequest
   * @returns UpdateUserGroupResponse
   */
  async updateUserGroup(request: $_model.UpdateUserGroupRequest): Promise<$_model.UpdateUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUserGroupWithOptions(request, runtime);
  }

  /**
   * Updates the enabled status of a user group.
   * 
   * @param request - UpdateUserGroupSwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserGroupSwitchResponse
   */
  async updateUserGroupSwitchWithOptions(request: $_model.UpdateUserGroupSwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserGroupSwitchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.active)) {
      query["Active"] = request.active;
    }

    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    if (!$dara.isNull(request.userGroupId)) {
      query["UserGroupId"] = request.userGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserGroupSwitch",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserGroupSwitchResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserGroupSwitchResponse({}));
  }

  /**
   * Updates the enabled status of a user group.
   * 
   * @param request - UpdateUserGroupSwitchRequest
   * @returns UpdateUserGroupSwitchResponse
   */
  async updateUserGroupSwitch(request: $_model.UpdateUserGroupSwitchRequest): Promise<$_model.UpdateUserGroupSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUserGroupSwitchWithOptions(request, runtime);
  }

  /**
   * Uploads a datasource authentication file. Available since v6.3.0.
   * 
   * @param tmpReq - UploadDataSourceFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadDataSourceFileResponse
   */
  async uploadDataSourceFileWithOptions(tmpReq: $_model.UploadDataSourceFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UploadDataSourceFileResponse> {
    tmpReq.validate();
    let request = new $_model.UploadDataSourceFileShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.uploadCommand)) {
      request.uploadCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.uploadCommand, "UploadCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uploadCommandShrink)) {
      body["UploadCommand"] = request.uploadCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadDataSourceFile",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadDataSourceFileResponse>(await this.callApi(params, req, runtime), new $_model.UploadDataSourceFileResponse({}));
  }

  /**
   * Uploads a datasource authentication file. Available since v6.3.0.
   * 
   * @param request - UploadDataSourceFileRequest
   * @returns UploadDataSourceFileResponse
   */
  async uploadDataSourceFile(request: $_model.UploadDataSourceFileRequest): Promise<$_model.UploadDataSourceFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.uploadDataSourceFileWithOptions(request, runtime);
  }

  /**
   * Creates or updates an exception archived table for a monitored object. Online version: v6.3.0.
   * 
   * @param tmpReq - UpsertQualityArchiveTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertQualityArchiveTableResponse
   */
  async upsertQualityArchiveTableWithOptions(tmpReq: $_model.UpsertQualityArchiveTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertQualityArchiveTableResponse> {
    tmpReq.validate();
    let request = new $_model.UpsertQualityArchiveTableShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.upsertCommand)) {
      request.upsertCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.upsertCommand, "UpsertCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.upsertCommandShrink)) {
      body["UpsertCommand"] = request.upsertCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertQualityArchiveTable",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertQualityArchiveTableResponse>(await this.callApi(params, req, runtime), new $_model.UpsertQualityArchiveTableResponse({}));
  }

  /**
   * Creates or updates an exception archived table for a monitored object. Online version: v6.3.0.
   * 
   * @param request - UpsertQualityArchiveTableRequest
   * @returns UpsertQualityArchiveTableResponse
   */
  async upsertQualityArchiveTable(request: $_model.UpsertQualityArchiveTableRequest): Promise<$_model.UpsertQualityArchiveTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertQualityArchiveTableWithOptions(request, runtime);
  }

  /**
   * Creates or updates a quality rule.
   * Release version: v5.4.2.
   * 
   * @param tmpReq - UpsertQualityRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertQualityRuleResponse
   */
  async upsertQualityRuleWithOptions(tmpReq: $_model.UpsertQualityRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertQualityRuleResponse> {
    tmpReq.validate();
    let request = new $_model.UpsertQualityRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.upsertCommand)) {
      request.upsertCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.upsertCommand, "UpsertCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.upsertCommandShrink)) {
      body["UpsertCommand"] = request.upsertCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertQualityRule",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertQualityRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpsertQualityRuleResponse({}));
  }

  /**
   * Creates or updates a quality rule.
   * Release version: v5.4.2.
   * 
   * @param request - UpsertQualityRuleRequest
   * @returns UpsertQualityRuleResponse
   */
  async upsertQualityRule(request: $_model.UpsertQualityRuleRequest): Promise<$_model.UpsertQualityRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertQualityRuleWithOptions(request, runtime);
  }

  /**
   * Creates or modifies scheduling settings. Released in version 5.4.2.
   * 
   * @param tmpReq - UpsertQualityScheduleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertQualityScheduleResponse
   */
  async upsertQualityScheduleWithOptions(tmpReq: $_model.UpsertQualityScheduleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertQualityScheduleResponse> {
    tmpReq.validate();
    let request = new $_model.UpsertQualityScheduleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.upsertCommand)) {
      request.upsertCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.upsertCommand, "UpsertCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.upsertCommandShrink)) {
      body["UpsertCommand"] = request.upsertCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertQualitySchedule",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertQualityScheduleResponse>(await this.callApi(params, req, runtime), new $_model.UpsertQualityScheduleResponse({}));
  }

  /**
   * Creates or modifies scheduling settings. Released in version 5.4.2.
   * 
   * @param request - UpsertQualityScheduleRequest
   * @returns UpsertQualityScheduleResponse
   */
  async upsertQualitySchedule(request: $_model.UpsertQualityScheduleRequest): Promise<$_model.UpsertQualityScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertQualityScheduleWithOptions(request, runtime);
  }

  /**
   * Creates or updates a quality template. Released in version 5.4.2.
   * 
   * @param tmpReq - UpsertQualityTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertQualityTemplateResponse
   */
  async upsertQualityTemplateWithOptions(tmpReq: $_model.UpsertQualityTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertQualityTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpsertQualityTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.upsertCommand)) {
      request.upsertCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.upsertCommand, "UpsertCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.upsertCommandShrink)) {
      body["UpsertCommand"] = request.upsertCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertQualityTemplate",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertQualityTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpsertQualityTemplateResponse({}));
  }

  /**
   * Creates or updates a quality template. Released in version 5.4.2.
   * 
   * @param request - UpsertQualityTemplateRequest
   * @returns UpsertQualityTemplateResponse
   */
  async upsertQualityTemplate(request: $_model.UpsertQualityTemplateRequest): Promise<$_model.UpsertQualityTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertQualityTemplateWithOptions(request, runtime);
  }

  /**
   * Creates or updates a quality monitored object. You can add multiple types of quality monitored objects, including Dataphin tables, global tables, data sources, metrics, and real-time metatables. Release version: v5.4.2.
   * 
   * @param tmpReq - UpsertQualityWatchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertQualityWatchResponse
   */
  async upsertQualityWatchWithOptions(tmpReq: $_model.UpsertQualityWatchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertQualityWatchResponse> {
    tmpReq.validate();
    let request = new $_model.UpsertQualityWatchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.upsertCommand)) {
      request.upsertCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.upsertCommand, "UpsertCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.upsertCommandShrink)) {
      body["UpsertCommand"] = request.upsertCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertQualityWatch",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertQualityWatchResponse>(await this.callApi(params, req, runtime), new $_model.UpsertQualityWatchResponse({}));
  }

  /**
   * Creates or updates a quality monitored object. You can add multiple types of quality monitored objects, including Dataphin tables, global tables, data sources, metrics, and real-time metatables. Release version: v5.4.2.
   * 
   * @param request - UpsertQualityWatchRequest
   * @returns UpsertQualityWatchResponse
   */
  async upsertQualityWatch(request: $_model.UpsertQualityWatchRequest): Promise<$_model.UpsertQualityWatchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertQualityWatchWithOptions(request, runtime);
  }

  /**
   * Creates or modifies the alert settings for a monitored object. Released in version 5.4.2.
   * 
   * @param tmpReq - UpsertQualityWatchAlertRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertQualityWatchAlertResponse
   */
  async upsertQualityWatchAlertWithOptions(tmpReq: $_model.UpsertQualityWatchAlertRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertQualityWatchAlertResponse> {
    tmpReq.validate();
    let request = new $_model.UpsertQualityWatchAlertShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.upsertCommand)) {
      request.upsertCommandShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.upsertCommand, "UpsertCommand", "json");
    }

    let query = { };
    if (!$dara.isNull(request.opTenantId)) {
      query["OpTenantId"] = request.opTenantId;
    }

    if (!$dara.isNull(request.opUserId)) {
      query["OpUserId"] = request.opUserId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.upsertCommandShrink)) {
      body["UpsertCommand"] = request.upsertCommandShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertQualityWatchAlert",
      version: "2023-06-30",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertQualityWatchAlertResponse>(await this.callApi(params, req, runtime), new $_model.UpsertQualityWatchAlertResponse({}));
  }

  /**
   * Creates or modifies the alert settings for a monitored object. Released in version 5.4.2.
   * 
   * @param request - UpsertQualityWatchAlertRequest
   * @returns UpsertQualityWatchAlertResponse
   */
  async upsertQualityWatchAlert(request: $_model.UpsertQualityWatchAlertRequest): Promise<$_model.UpsertQualityWatchAlertResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertQualityWatchAlertWithOptions(request, runtime);
  }

}
