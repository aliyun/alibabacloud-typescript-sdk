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
    this._productId = "eds-user";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("eds-user", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Associates specified user groups with a specified logon policy.
   * 
   * @param request - AttachUserLoginPolicyUserGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachUserLoginPolicyUserGroupsResponse
   */
  async attachUserLoginPolicyUserGroupsWithOptions(request: $_model.AttachUserLoginPolicyUserGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachUserLoginPolicyUserGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      query["UserGroupIds"] = request.userGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachUserLoginPolicyUserGroups",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachUserLoginPolicyUserGroupsResponse>(await this.callApi(params, req, runtime), new $_model.AttachUserLoginPolicyUserGroupsResponse({}));
  }

  /**
   * Associates specified user groups with a specified logon policy.
   * 
   * @param request - AttachUserLoginPolicyUserGroupsRequest
   * @returns AttachUserLoginPolicyUserGroupsResponse
   */
  async attachUserLoginPolicyUserGroups(request: $_model.AttachUserLoginPolicyUserGroupsRequest): Promise<$_model.AttachUserLoginPolicyUserGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachUserLoginPolicyUserGroupsWithOptions(request, runtime);
  }

  /**
   * Grants SASE service authorization.
   * 
   * @param request - AuthorizeSaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeSaseResponse
   */
  async authorizeSaseWithOptions(request: $_model.AuthorizeSaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeSaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeSase",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeSaseResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeSaseResponse({}));
  }

  /**
   * Grants SASE service authorization.
   * 
   * @param request - AuthorizeSaseRequest
   * @returns AuthorizeSaseResponse
   */
  async authorizeSase(request: $_model.AuthorizeSaseRequest): Promise<$_model.AuthorizeSaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.authorizeSaseWithOptions(request, runtime);
  }

  /**
   * Deletes custom user properties in batches.
   * 
   * @param request - BatchDeleteUserPropertiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteUserPropertiesResponse
   */
  async batchDeleteUserPropertiesWithOptions(request: $_model.BatchDeleteUserPropertiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteUserPropertiesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.properties)) {
      query["Properties"] = request.properties;
    }

    if (!$dara.isNull(request.users)) {
      query["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteUserProperties",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteUserPropertiesResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteUserPropertiesResponse({}));
  }

  /**
   * Deletes custom user properties in batches.
   * 
   * @param request - BatchDeleteUserPropertiesRequest
   * @returns BatchDeleteUserPropertiesResponse
   */
  async batchDeleteUserProperties(request: $_model.BatchDeleteUserPropertiesRequest): Promise<$_model.BatchDeleteUserPropertiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchDeleteUserPropertiesWithOptions(request, runtime);
  }

  /**
   * Grants or revokes local administrator permissions on a cloud desktop for a convenience account.
   * 
   * @remarks
   * A convenience account with local administrator permissions can install software or modify specific system settings on the cloud desktop.
   * 
   * @param request - BatchSetDesktopManagerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchSetDesktopManagerResponse
   */
  async batchSetDesktopManagerWithOptions(request: $_model.BatchSetDesktopManagerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchSetDesktopManagerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.isDesktopManager)) {
      body["IsDesktopManager"] = request.isDesktopManager;
    }

    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchSetDesktopManager",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchSetDesktopManagerResponse>(await this.callApi(params, req, runtime), new $_model.BatchSetDesktopManagerResponse({}));
  }

  /**
   * Grants or revokes local administrator permissions on a cloud desktop for a convenience account.
   * 
   * @remarks
   * A convenience account with local administrator permissions can install software or modify specific system settings on the cloud desktop.
   * 
   * @param request - BatchSetDesktopManagerRequest
   * @returns BatchSetDesktopManagerResponse
   */
  async batchSetDesktopManager(request: $_model.BatchSetDesktopManagerRequest): Promise<$_model.BatchSetDesktopManagerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchSetDesktopManagerWithOptions(request, runtime);
  }

  /**
   * Sets custom user properties in batches.
   * 
   * @param request - BatchSetUserPropertiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchSetUserPropertiesResponse
   */
  async batchSetUserPropertiesWithOptions(request: $_model.BatchSetUserPropertiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchSetUserPropertiesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.properties)) {
      query["Properties"] = request.properties;
    }

    if (!$dara.isNull(request.users)) {
      query["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchSetUserProperties",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchSetUserPropertiesResponse>(await this.callApi(params, req, runtime), new $_model.BatchSetUserPropertiesResponse({}));
  }

  /**
   * Sets custom user properties in batches.
   * 
   * @param request - BatchSetUserPropertiesRequest
   * @returns BatchSetUserPropertiesResponse
   */
  async batchSetUserProperties(request: $_model.BatchSetUserPropertiesRequest): Promise<$_model.BatchSetUserPropertiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchSetUserPropertiesWithOptions(request, runtime);
  }

  /**
   * Cancels SASE tasks.
   * 
   * @param request - CancelSaseTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelSaseTasksResponse
   */
  async cancelSaseTasksWithOptions(request: $_model.CancelSaseTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelSaseTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.taskIds)) {
      query["TaskIds"] = request.taskIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelSaseTasks",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelSaseTasksResponse>(await this.callApi(params, req, runtime), new $_model.CancelSaseTasksResponse({}));
  }

  /**
   * Cancels SASE tasks.
   * 
   * @param request - CancelSaseTasksRequest
   * @returns CancelSaseTasksResponse
   */
  async cancelSaseTasks(request: $_model.CancelSaseTasksRequest): Promise<$_model.CancelSaseTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelSaseTasksWithOptions(request, runtime);
  }

  /**
   * Modifies the logon password of a user in administrator activation mode.
   * 
   * @param request - ChangeUserPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeUserPasswordResponse
   */
  async changeUserPasswordWithOptions(request: $_model.ChangeUserPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeUserPasswordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.newPassword)) {
      body["NewPassword"] = request.newPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeUserPassword",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeUserPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ChangeUserPasswordResponse({}));
  }

  /**
   * Modifies the logon password of a user in administrator activation mode.
   * 
   * @param request - ChangeUserPasswordRequest
   * @returns ChangeUserPasswordResponse
   */
  async changeUserPassword(request: $_model.ChangeUserPasswordRequest): Promise<$_model.ChangeUserPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeUserPasswordWithOptions(request, runtime);
  }

  /**
   * Queries whether the current caller has SASE service authorization.
   * 
   * @param request - CheckSasePermissionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckSasePermissionResponse
   */
  async checkSasePermissionWithOptions(request: $_model.CheckSasePermissionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckSasePermissionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "CheckSasePermission",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckSasePermissionResponse>(await this.callApi(params, req, runtime), new $_model.CheckSasePermissionResponse({}));
  }

  /**
   * Queries whether the current caller has SASE service authorization.
   * 
   * @param request - CheckSasePermissionRequest
   * @returns CheckSasePermissionResponse
   */
  async checkSasePermission(request: $_model.CheckSasePermissionRequest): Promise<$_model.CheckSasePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkSasePermissionWithOptions(request, runtime);
  }

  /**
   * Queries the number of convenience accounts associated with a specified custom property.
   * 
   * @param request - CheckUsedPropertyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckUsedPropertyResponse
   */
  async checkUsedPropertyWithOptions(request: $_model.CheckUsedPropertyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckUsedPropertyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.propertyId)) {
      query["PropertyId"] = request.propertyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckUsedProperty",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckUsedPropertyResponse>(await this.callApi(params, req, runtime), new $_model.CheckUsedPropertyResponse({}));
  }

  /**
   * Queries the number of convenience accounts associated with a specified custom property.
   * 
   * @param request - CheckUsedPropertyRequest
   * @returns CheckUsedPropertyResponse
   */
  async checkUsedProperty(request: $_model.CheckUsedPropertyRequest): Promise<$_model.CheckUsedPropertyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkUsedPropertyWithOptions(request, runtime);
  }

  /**
   * Queries the number of convenience accounts associated with a specified custom property value.
   * 
   * @param request - CheckUsedPropertyValueRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckUsedPropertyValueResponse
   */
  async checkUsedPropertyValueWithOptions(request: $_model.CheckUsedPropertyValueRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckUsedPropertyValueResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.propertyId)) {
      query["PropertyId"] = request.propertyId;
    }

    if (!$dara.isNull(request.propertyValueId)) {
      query["PropertyValueId"] = request.propertyValueId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckUsedPropertyValue",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckUsedPropertyValueResponse>(await this.callApi(params, req, runtime), new $_model.CheckUsedPropertyValueResponse({}));
  }

  /**
   * Queries the number of convenience accounts associated with a specified custom property value.
   * 
   * @param request - CheckUsedPropertyValueRequest
   * @returns CheckUsedPropertyValueResponse
   */
  async checkUsedPropertyValue(request: $_model.CheckUsedPropertyValueRequest): Promise<$_model.CheckUsedPropertyValueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkUsedPropertyValueWithOptions(request, runtime);
  }

  /**
   * Creates a user group.
   * 
   * @param request - CreateGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupResponse
   */
  async createGroupWithOptions(request: $_model.CreateGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.parentGroupId)) {
      query["ParentGroupId"] = request.parentGroupId;
    }

    if (!$dara.isNull(request.solutionId)) {
      query["SolutionId"] = request.solutionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupResponse({}));
  }

  /**
   * Creates a user group.
   * 
   * @param request - CreateGroupRequest
   * @returns CreateGroupResponse
   */
  async createGroup(request: $_model.CreateGroupRequest): Promise<$_model.CreateGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGroupWithOptions(request, runtime);
  }

  /**
   * Creates an organization.
   * 
   * @param request - CreateOrgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOrgResponse
   */
  async createOrgWithOptions(request: $_model.CreateOrgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOrgResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.orgName)) {
      query["OrgName"] = request.orgName;
    }

    if (!$dara.isNull(request.parentOrgId)) {
      query["ParentOrgId"] = request.parentOrgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOrg",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOrgResponse>(await this.callApi(params, req, runtime), new $_model.CreateOrgResponse({}));
  }

  /**
   * Creates an organization.
   * 
   * @param request - CreateOrgRequest
   * @returns CreateOrgResponse
   */
  async createOrg(request: $_model.CreateOrgRequest): Promise<$_model.CreateOrgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOrgWithOptions(request, runtime);
  }

  /**
   * Creates a user property.
   * 
   * @remarks
   * - You can create up to 10 different properties under an Alibaba Cloud account. Each property includes a property key (PropertyKey) and multiple property values (PropertyValue).
   * - You can add up to 50 different property values to a single property.
   * 
   * @param request - CreatePropertyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePropertyResponse
   */
  async createPropertyWithOptions(request: $_model.CreatePropertyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePropertyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.propertyKey)) {
      body["PropertyKey"] = request.propertyKey;
    }

    if (!$dara.isNull(request.propertyValues)) {
      body["PropertyValues"] = request.propertyValues;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProperty",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePropertyResponse>(await this.callApi(params, req, runtime), new $_model.CreatePropertyResponse({}));
  }

  /**
   * Creates a user property.
   * 
   * @remarks
   * - You can create up to 10 different properties under an Alibaba Cloud account. Each property includes a property key (PropertyKey) and multiple property values (PropertyValue).
   * - You can add up to 50 different property values to a single property.
   * 
   * @param request - CreatePropertyRequest
   * @returns CreatePropertyResponse
   */
  async createProperty(request: $_model.CreatePropertyRequest): Promise<$_model.CreatePropertyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPropertyWithOptions(request, runtime);
  }

  /**
   * Creates a resource group.
   * 
   * @remarks
   * The number of resource groups in each categorization is subject to the enterprise resource group quota limit. By default, a maximum of 20 resource groups are allowed for each categorization, but the quota limit configured for your enterprise may vary. If the quota limit is reached, the ExceedNumberQuota error is returned. You can invoke the DescribeResourceGroups operation to query the number of existing resource groups in the corresponding categorization.
   * 
   * @param request - CreateResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateResourceGroupResponse
   */
  async createResourceGroupWithOptions(request: $_model.CreateResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.enableAliyunResourceGroup)) {
      query["EnableAliyunResourceGroup"] = request.enableAliyunResourceGroup;
    }

    if (!$dara.isNull(request.isResourceGroupWithOfficeSite)) {
      query["IsResourceGroupWithOfficeSite"] = request.isResourceGroupWithOfficeSite;
    }

    if (!$dara.isNull(request.platform)) {
      query["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.resourceClassification)) {
      query["ResourceClassification"] = request.resourceClassification;
    }

    if (!$dara.isNull(request.resourceGroupDescription)) {
      query["ResourceGroupDescription"] = request.resourceGroupDescription;
    }

    if (!$dara.isNull(request.resourceGroupName)) {
      query["ResourceGroupName"] = request.resourceGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateResourceGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateResourceGroupResponse({}));
  }

  /**
   * Creates a resource group.
   * 
   * @remarks
   * The number of resource groups in each categorization is subject to the enterprise resource group quota limit. By default, a maximum of 20 resource groups are allowed for each categorization, but the quota limit configured for your enterprise may vary. If the quota limit is reached, the ExceedNumberQuota error is returned. You can invoke the DescribeResourceGroups operation to query the number of existing resource groups in the corresponding categorization.
   * 
   * @param request - CreateResourceGroupRequest
   * @returns CreateResourceGroupResponse
   */
  async createResourceGroup(request: $_model.CreateResourceGroupRequest): Promise<$_model.CreateResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createResourceGroupWithOptions(request, runtime);
  }

  /**
   * Creates a convenience account for an end user.
   * 
   * @remarks
   * <props="china">A convenience account is an account system dedicated to Wuying Workspace, which is suitable for simple scenarios where you do not want to connect to an enterprise Active Directory (AD). The information of a convenience account includes the username, email address, and phone number. The username is required, and you must specify at least one of the email address and phone number.
   * <props="intl">A convenience account is an account system dedicated to Wuying Workspace, which is suitable for simple scenarios where you do not want to connect to an enterprise Active Directory (AD). The information of a convenience account includes the username and email address, both of which are required.
   * 
   * @param request - CreateUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUsersResponse
   */
  async createUsersWithOptions(request: $_model.CreateUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoLockTime)) {
      query["AutoLockTime"] = request.autoLockTime;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.isLocalAdmin)) {
      query["IsLocalAdmin"] = request.isLocalAdmin;
    }

    if (!$dara.isNull(request.passwordExpireDays)) {
      query["PasswordExpireDays"] = request.passwordExpireDays;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.password)) {
      body["Password"] = request.password;
    }

    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUsersResponse>(await this.callApi(params, req, runtime), new $_model.CreateUsersResponse({}));
  }

  /**
   * Creates a convenience account for an end user.
   * 
   * @remarks
   * <props="china">A convenience account is an account system dedicated to Wuying Workspace, which is suitable for simple scenarios where you do not want to connect to an enterprise Active Directory (AD). The information of a convenience account includes the username, email address, and phone number. The username is required, and you must specify at least one of the email address and phone number.
   * <props="intl">A convenience account is an account system dedicated to Wuying Workspace, which is suitable for simple scenarios where you do not want to connect to an enterprise Active Directory (AD). The information of a convenience account includes the username and email address, both of which are required.
   * 
   * @param request - CreateUsersRequest
   * @returns CreateUsersResponse
   */
  async createUsers(request: $_model.CreateUsersRequest): Promise<$_model.CreateUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUsersWithOptions(request, runtime);
  }

  /**
   * Deletes a resource group.
   * 
   * @param request - DeleteResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceGroupResponse
   */
  async deleteResourceGroupWithOptions(request: $_model.DeleteResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceGroupIds)) {
      query["ResourceGroupIds"] = request.resourceGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceGroupResponse({}));
  }

  /**
   * Deletes a resource group.
   * 
   * @param request - DeleteResourceGroupRequest
   * @returns DeleteResourceGroupResponse
   */
  async deleteResourceGroup(request: $_model.DeleteResourceGroupRequest): Promise<$_model.DeleteResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResourceGroupWithOptions(request, runtime);
  }

  /**
   * Deletes the identity provider metadata of a specified SAML identity source.
   * 
   * @param request - DeleteSamlIdpMetadataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSamlIdpMetadataResponse
   */
  async deleteSamlIdpMetadataWithOptions(request: $_model.DeleteSamlIdpMetadataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSamlIdpMetadataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.idpId)) {
      body["IdpId"] = request.idpId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSamlIdpMetadata",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSamlIdpMetadataResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSamlIdpMetadataResponse({}));
  }

  /**
   * Deletes the identity provider metadata of a specified SAML identity source.
   * 
   * @param request - DeleteSamlIdpMetadataRequest
   * @returns DeleteSamlIdpMetadataResponse
   */
  async deleteSamlIdpMetadata(request: $_model.DeleteSamlIdpMetadataRequest): Promise<$_model.DeleteSamlIdpMetadataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSamlIdpMetadataWithOptions(request, runtime);
  }

  /**
   * Dissociates a user from a user property.
   * 
   * @param request - DeleteUserPropertyValueRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserPropertyValueResponse
   */
  async deleteUserPropertyValueWithOptions(request: $_model.DeleteUserPropertyValueRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserPropertyValueResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.propertyId)) {
      body["PropertyId"] = request.propertyId;
    }

    if (!$dara.isNull(request.propertyValueId)) {
      body["PropertyValueId"] = request.propertyValueId;
    }

    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUserPropertyValue",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUserPropertyValueResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUserPropertyValueResponse({}));
  }

  /**
   * Dissociates a user from a user property.
   * 
   * @param request - DeleteUserPropertyValueRequest
   * @returns DeleteUserPropertyValueResponse
   */
  async deleteUserPropertyValue(request: $_model.DeleteUserPropertyValueRequest): Promise<$_model.DeleteUserPropertyValueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUserPropertyValueWithOptions(request, runtime);
  }

  /**
   * Queries the list of bound RAM user IDs.
   * 
   * @param request - DescribeBoundRamUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBoundRamUsersResponse
   */
  async describeBoundRamUsersWithOptions(request: $_model.DescribeBoundRamUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBoundRamUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBoundRamUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBoundRamUsersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBoundRamUsersResponse({}));
  }

  /**
   * Queries the list of bound RAM user IDs.
   * 
   * @param request - DescribeBoundRamUsersRequest
   * @returns DescribeBoundRamUsersResponse
   */
  async describeBoundRamUsers(request: $_model.DescribeBoundRamUsersRequest): Promise<$_model.DescribeBoundRamUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBoundRamUsersWithOptions(request, runtime);
  }

  /**
   * Queries the members of a user group.
   * 
   * @param request - DescribeGroupUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGroupUserResponse
   */
  async describeGroupUserWithOptions(request: $_model.DescribeGroupUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGroupUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.solutionId)) {
      query["SolutionId"] = request.solutionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGroupUser",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGroupUserResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGroupUserResponse({}));
  }

  /**
   * Queries the members of a user group.
   * 
   * @param request - DescribeGroupUserRequest
   * @returns DescribeGroupUserResponse
   */
  async describeGroupUser(request: $_model.DescribeGroupUserRequest): Promise<$_model.DescribeGroupUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGroupUserWithOptions(request, runtime);
  }

  /**
   * Queries user groups.
   * 
   * @param request - DescribeGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGroupsResponse
   */
  async describeGroupsWithOptions(request: $_model.DescribeGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.excludeAttachedLoginPolicyGroups)) {
      query["ExcludeAttachedLoginPolicyGroups"] = request.excludeAttachedLoginPolicyGroups;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.idpId)) {
      query["IdpId"] = request.idpId;
    }

    if (!$dara.isNull(request.loginPolicyId)) {
      query["LoginPolicyId"] = request.loginPolicyId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.solutionId)) {
      query["SolutionId"] = request.solutionId;
    }

    if (!$dara.isNull(request.transferFileNeedApproval)) {
      query["TransferFileNeedApproval"] = request.transferFileNeedApproval;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGroups",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGroupsResponse({}));
  }

  /**
   * Queries user groups.
   * 
   * @param request - DescribeGroupsRequest
   * @returns DescribeGroupsResponse
   */
  async describeGroups(request: $_model.DescribeGroupsRequest): Promise<$_model.DescribeGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the content of an API key.
   * 
   * @param request - DescribeKeyContentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeKeyContentResponse
   */
  async describeKeyContentWithOptions(request: $_model.DescribeKeyContentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeKeyContentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyId)) {
      query["KeyId"] = request.keyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeKeyContent",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeKeyContentResponse>(await this.callApi(params, req, runtime), new $_model.DescribeKeyContentResponse({}));
  }

  /**
   * Queries the content of an API key.
   * 
   * @param request - DescribeKeyContentRequest
   * @returns DescribeKeyContentResponse
   */
  async describeKeyContent(request: $_model.DescribeKeyContentRequest): Promise<$_model.DescribeKeyContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeKeyContentWithOptions(request, runtime);
  }

  /**
   * Queries the virtual MFA devices bound to convenience accounts.
   * 
   * @param request - DescribeMfaDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMfaDevicesResponse
   */
  async describeMfaDevicesWithOptions(request: $_model.DescribeMfaDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMfaDevicesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adDomain)) {
      query["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserIds)) {
      query["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.serialNumbers)) {
      query["SerialNumbers"] = request.serialNumbers;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMfaDevices",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMfaDevicesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMfaDevicesResponse({}));
  }

  /**
   * Queries the virtual MFA devices bound to convenience accounts.
   * 
   * @param request - DescribeMfaDevicesRequest
   * @returns DescribeMfaDevicesResponse
   */
  async describeMfaDevices(request: $_model.DescribeMfaDevicesRequest): Promise<$_model.DescribeMfaDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMfaDevicesWithOptions(request, runtime);
  }

  /**
   * Queries subordinate organizations.
   * 
   * @param request - DescribeOrgByLayerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOrgByLayerResponse
   */
  async describeOrgByLayerWithOptions(request: $_model.DescribeOrgByLayerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOrgByLayerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.orgName)) {
      body["OrgName"] = request.orgName;
    }

    if (!$dara.isNull(request.parentOrgId)) {
      body["ParentOrgId"] = request.parentOrgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOrgByLayer",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOrgByLayerResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOrgByLayerResponse({}));
  }

  /**
   * Queries subordinate organizations.
   * 
   * @param request - DescribeOrgByLayerRequest
   * @returns DescribeOrgByLayerResponse
   */
  async describeOrgByLayer(request: $_model.DescribeOrgByLayerRequest): Promise<$_model.DescribeOrgByLayerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOrgByLayerWithOptions(request, runtime);
  }

  /**
   * Queries the list of organizations.
   * 
   * @remarks
   * Organizations use a tree structure. The root organization ID is org-aliyun-wy-org-id.
   * 
   * @param tmpReq - DescribeOrgsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOrgsResponse
   */
  async describeOrgsWithOptions(tmpReq: $_model.DescribeOrgsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOrgsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeOrgsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.showExtras)) {
      request.showExtrasShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.showExtras, "ShowExtras", "json");
    }

    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.includeOrgIds)) {
      query["IncludeOrgIds"] = request.includeOrgIds;
    }

    if (!$dara.isNull(request.isQueryAllSubOrgs)) {
      query["IsQueryAllSubOrgs"] = request.isQueryAllSubOrgs;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orgName)) {
      query["OrgName"] = request.orgName;
    }

    if (!$dara.isNull(request.parentOrgId)) {
      query["ParentOrgId"] = request.parentOrgId;
    }

    if (!$dara.isNull(request.showExtrasShrink)) {
      query["ShowExtras"] = request.showExtrasShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOrgs",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOrgsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOrgsResponse({}));
  }

  /**
   * Queries the list of organizations.
   * 
   * @remarks
   * Organizations use a tree structure. The root organization ID is org-aliyun-wy-org-id.
   * 
   * @param request - DescribeOrgsRequest
   * @returns DescribeOrgsResponse
   */
  async describeOrgs(request: $_model.DescribeOrgsRequest): Promise<$_model.DescribeOrgsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOrgsWithOptions(request, runtime);
  }

  /**
   * Queries resource groups.
   * 
   * @param request - DescribeResourceGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeResourceGroupsResponse
   */
  async describeResourceGroupsWithOptions(request: $_model.DescribeResourceGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeResourceGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.aliyunResourceGroupIds)) {
      query["AliyunResourceGroupIds"] = request.aliyunResourceGroupIds;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.needContainResourceGroupWithOfficeSite)) {
      query["NeedContainResourceGroupWithOfficeSite"] = request.needContainResourceGroupWithOfficeSite;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.platform)) {
      query["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.resourceClassification)) {
      query["ResourceClassification"] = request.resourceClassification;
    }

    if (!$dara.isNull(request.resourceGroupIds)) {
      query["ResourceGroupIds"] = request.resourceGroupIds;
    }

    if (!$dara.isNull(request.resourceGroupName)) {
      query["ResourceGroupName"] = request.resourceGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeResourceGroups",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeResourceGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeResourceGroupsResponse({}));
  }

  /**
   * Queries resource groups.
   * 
   * @param request - DescribeResourceGroupsRequest
   * @returns DescribeResourceGroupsResponse
   */
  async describeResourceGroups(request: $_model.DescribeResourceGroupsRequest): Promise<$_model.DescribeResourceGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeResourceGroupsWithOptions(request, runtime);
  }

  /**
   * Queries applications.
   * 
   * @param request - DescribeThirdAppsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeThirdAppsResponse
   */
  async describeThirdAppsWithOptions(request: $_model.DescribeThirdAppsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeThirdAppsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKeys)) {
      query["AppKeys"] = request.appKeys;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeThirdApps",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeThirdAppsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeThirdAppsResponse({}));
  }

  /**
   * Queries applications.
   * 
   * @param request - DescribeThirdAppsRequest
   * @returns DescribeThirdAppsResponse
   */
  async describeThirdApps(request: $_model.DescribeThirdAppsRequest): Promise<$_model.DescribeThirdAppsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeThirdAppsWithOptions(request, runtime);
  }

  /**
   * Queries the basic information of a user.
   * 
   * @param request - DescribeUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserResponse
   */
  async describeUserWithOptions(request: $_model.DescribeUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.requireExtraAttributes)) {
      query["RequireExtraAttributes"] = request.requireExtraAttributes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUser",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserResponse({}));
  }

  /**
   * Queries the basic information of a user.
   * 
   * @param request - DescribeUserRequest
   * @returns DescribeUserResponse
   */
  async describeUser(request: $_model.DescribeUserRequest): Promise<$_model.DescribeUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserWithOptions(request, runtime);
  }

  /**
   * Queries logon policies.
   * 
   * @param request - DescribeUserLoginPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserLoginPoliciesResponse
   */
  async describeUserLoginPoliciesWithOptions(request: $_model.DescribeUserLoginPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserLoginPoliciesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.policyIds)) {
      query["PolicyIds"] = request.policyIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserLoginPolicies",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserLoginPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserLoginPoliciesResponse({}));
  }

  /**
   * Queries logon policies.
   * 
   * @param request - DescribeUserLoginPoliciesRequest
   * @returns DescribeUserLoginPoliciesResponse
   */
  async describeUserLoginPolicies(request: $_model.DescribeUserLoginPoliciesRequest): Promise<$_model.DescribeUserLoginPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserLoginPoliciesWithOptions(request, runtime);
  }

  /**
   * Queries the information about convenience accounts, such as usernames, email addresses, and remarks.
   * 
   * @param tmpReq - DescribeUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUsersResponse
   */
  async describeUsersWithOptions(tmpReq: $_model.DescribeUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUsersResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filterMap)) {
      request.filterMapShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterMap, "FilterMap", "json");
    }

    if (!$dara.isNull(tmpReq.filterWithAssignedResource)) {
      request.filterWithAssignedResourceShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterWithAssignedResource, "FilterWithAssignedResource", "json");
    }

    if (!$dara.isNull(tmpReq.filterWithAssignedResources)) {
      request.filterWithAssignedResourcesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterWithAssignedResources, "FilterWithAssignedResources", "json");
    }

    if (!$dara.isNull(tmpReq.showExtras)) {
      request.showExtrasShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.showExtras, "ShowExtras", "json");
    }

    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.filterMapShrink)) {
      query["FilterMap"] = request.filterMapShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.excludeEndUserIds)) {
      body["ExcludeEndUserIds"] = request.excludeEndUserIds;
    }

    if (!$dara.isNull(request.excludeGroupId)) {
      body["ExcludeGroupId"] = request.excludeGroupId;
    }

    if (!$dara.isNull(request.filterWithAssignedResourceShrink)) {
      body["FilterWithAssignedResource"] = request.filterWithAssignedResourceShrink;
    }

    if (!$dara.isNull(request.filterWithAssignedResourcesShrink)) {
      body["FilterWithAssignedResources"] = request.filterWithAssignedResourcesShrink;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.isQueryAllSubOrgs)) {
      body["IsQueryAllSubOrgs"] = request.isQueryAllSubOrgs;
    }

    if (!$dara.isNull(request.orgId)) {
      body["OrgId"] = request.orgId;
    }

    if (!$dara.isNull(request.showExtrasShrink)) {
      body["ShowExtras"] = request.showExtrasShrink;
    }

    if (!$dara.isNull(request.solutionId)) {
      body["SolutionId"] = request.solutionId;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUsersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUsersResponse({}));
  }

  /**
   * Queries the information about convenience accounts, such as usernames, email addresses, and remarks.
   * 
   * @param request - DescribeUsersRequest
   * @returns DescribeUsersResponse
   */
  async describeUsers(request: $_model.DescribeUsersRequest): Promise<$_model.DescribeUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUsersWithOptions(request, runtime);
  }

  /**
   * Queries the basic information of users.
   * 
   * @param request - DescribeUsersBasicInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUsersBasicInfoResponse
   */
  async describeUsersBasicInfoWithOptions(request: $_model.DescribeUsersBasicInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUsersBasicInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserIds)) {
      query["EndUserIds"] = request.endUserIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUsersBasicInfo",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUsersBasicInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUsersBasicInfoResponse({}));
  }

  /**
   * Queries the basic information of users.
   * 
   * @param request - DescribeUsersBasicInfoRequest
   * @returns DescribeUsersBasicInfoResponse
   */
  async describeUsersBasicInfo(request: $_model.DescribeUsersBasicInfoRequest): Promise<$_model.DescribeUsersBasicInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUsersBasicInfoWithOptions(request, runtime);
  }

  /**
   * Queries the basic user information by WyId.
   * 
   * @param request - DescribeUsersBasicInfoByWyIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUsersBasicInfoByWyIdResponse
   */
  async describeUsersBasicInfoByWyIdWithOptions(request: $_model.DescribeUsersBasicInfoByWyIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUsersBasicInfoByWyIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.wyIds)) {
      query["WyIds"] = request.wyIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUsersBasicInfoByWyId",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUsersBasicInfoByWyIdResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUsersBasicInfoByWyIdResponse({}));
  }

  /**
   * Queries the basic user information by WyId.
   * 
   * @param request - DescribeUsersBasicInfoByWyIdRequest
   * @returns DescribeUsersBasicInfoByWyIdResponse
   */
  async describeUsersBasicInfoByWyId(request: $_model.DescribeUsersBasicInfoByWyIdRequest): Promise<$_model.DescribeUsersBasicInfoByWyIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUsersBasicInfoByWyIdWithOptions(request, runtime);
  }

  /**
   * Dissociates the specified user groups from the logon policy.
   * 
   * @param request - DetachUserLoginPolicyUserGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachUserLoginPolicyUserGroupsResponse
   */
  async detachUserLoginPolicyUserGroupsWithOptions(request: $_model.DetachUserLoginPolicyUserGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachUserLoginPolicyUserGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      query["UserGroupIds"] = request.userGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachUserLoginPolicyUserGroups",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachUserLoginPolicyUserGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DetachUserLoginPolicyUserGroupsResponse({}));
  }

  /**
   * Dissociates the specified user groups from the logon policy.
   * 
   * @param request - DetachUserLoginPolicyUserGroupsRequest
   * @returns DetachUserLoginPolicyUserGroupsResponse
   */
  async detachUserLoginPolicyUserGroups(request: $_model.DetachUserLoginPolicyUserGroupsRequest): Promise<$_model.DetachUserLoginPolicyUserGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachUserLoginPolicyUserGroupsWithOptions(request, runtime);
  }

  /**
   * Imports users from a file.
   * 
   * @param request - FileImportUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FileImportUsersResponse
   */
  async fileImportUsersWithOptions(request: $_model.FileImportUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FileImportUsersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoLockTime)) {
      body["AutoLockTime"] = request.autoLockTime;
    }

    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.filePath)) {
      body["FilePath"] = request.filePath;
    }

    if (!$dara.isNull(request.isLocalAdmin)) {
      body["IsLocalAdmin"] = request.isLocalAdmin;
    }

    if (!$dara.isNull(request.ownerType)) {
      body["OwnerType"] = request.ownerType;
    }

    if (!$dara.isNull(request.passwordExpireDays)) {
      body["PasswordExpireDays"] = request.passwordExpireDays;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FileImportUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FileImportUsersResponse>(await this.callApi(params, req, runtime), new $_model.FileImportUsersResponse({}));
  }

  /**
   * Imports users from a file.
   * 
   * @param request - FileImportUsersRequest
   * @returns FileImportUsersResponse
   */
  async fileImportUsers(request: $_model.FileImportUsersRequest): Promise<$_model.FileImportUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.fileImportUsersWithOptions(request, runtime);
  }

  /**
   * Queries convenience account information filtered by user property.
   * 
   * @param tmpReq - FilterUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FilterUsersResponse
   */
  async filterUsersWithOptions(tmpReq: $_model.FilterUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FilterUsersResponse> {
    tmpReq.validate();
    let request = new $_model.FilterUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filterMap)) {
      request.filterMapShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterMap, "FilterMap", "json");
    }

    if (!$dara.isNull(tmpReq.orderParam)) {
      request.orderParamShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.orderParam, "OrderParam", "json");
    }

    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.excludeEndUserIds)) {
      query["ExcludeEndUserIds"] = request.excludeEndUserIds;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.filterMapShrink)) {
      query["FilterMap"] = request.filterMapShrink;
    }

    if (!$dara.isNull(request.includeDesktopCount)) {
      query["IncludeDesktopCount"] = request.includeDesktopCount;
    }

    if (!$dara.isNull(request.includeDesktopGroupCount)) {
      query["IncludeDesktopGroupCount"] = request.includeDesktopGroupCount;
    }

    if (!$dara.isNull(request.includeEndUserIds)) {
      query["IncludeEndUserIds"] = request.includeEndUserIds;
    }

    if (!$dara.isNull(request.includeOrgInfo)) {
      query["IncludeOrgInfo"] = request.includeOrgInfo;
    }

    if (!$dara.isNull(request.includeSupportIdps)) {
      query["IncludeSupportIdps"] = request.includeSupportIdps;
    }

    if (!$dara.isNull(request.isQueryAllSubOrgs)) {
      query["IsQueryAllSubOrgs"] = request.isQueryAllSubOrgs;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderParamShrink)) {
      query["OrderParam"] = request.orderParamShrink;
    }

    if (!$dara.isNull(request.orgId)) {
      query["OrgId"] = request.orgId;
    }

    if (!$dara.isNull(request.ownerType)) {
      query["OwnerType"] = request.ownerType;
    }

    if (!$dara.isNull(request.propertyFilterParam)) {
      query["PropertyFilterParam"] = request.propertyFilterParam;
    }

    if (!$dara.isNull(request.propertyKeyValueFilterParam)) {
      query["PropertyKeyValueFilterParam"] = request.propertyKeyValueFilterParam;
    }

    if (!$dara.isNull(request.showExtras)) {
      query["ShowExtras"] = request.showExtras;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FilterUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FilterUsersResponse>(await this.callApi(params, req, runtime), new $_model.FilterUsersResponse({}));
  }

  /**
   * Queries convenience account information filtered by user property.
   * 
   * @param request - FilterUsersRequest
   * @returns FilterUsersResponse
   */
  async filterUsers(request: $_model.FilterUsersRequest): Promise<$_model.FilterUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.filterUsersWithOptions(request, runtime);
  }

  /**
   * Retrieves the number of Active Directory (AD) users.
   * 
   * @remarks
   * For security purposes, you can lock convenience accounts. Locked convenience users cannot log on to Wuying terminals and therefore cannot access any Wuying cloud resources.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query convenience account information. If the returned `Status` value is 0, the convenience account is not locked. If the `Status` value is 9, the convenience account is locked.
   * 
   * @param request - GetAdUsersCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAdUsersCountResponse
   */
  async getAdUsersCountWithOptions(request: $_model.GetAdUsersCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAdUsersCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.solutionId)) {
      body["SolutionId"] = request.solutionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAdUsersCount",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAdUsersCountResponse>(await this.callApi(params, req, runtime), new $_model.GetAdUsersCountResponse({}));
  }

  /**
   * Retrieves the number of Active Directory (AD) users.
   * 
   * @remarks
   * For security purposes, you can lock convenience accounts. Locked convenience users cannot log on to Wuying terminals and therefore cannot access any Wuying cloud resources.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query convenience account information. If the returned `Status` value is 0, the convenience account is not locked. If the `Status` value is 9, the convenience account is locked.
   * 
   * @param request - GetAdUsersCountRequest
   * @returns GetAdUsersCountResponse
   */
  async getAdUsersCount(request: $_model.GetAdUsersCountRequest): Promise<$_model.GetAdUsersCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAdUsersCountWithOptions(request, runtime);
  }

  /**
   * Retrieves the information of the currently logged-on administrator based on the authorization code.
   * 
   * @param request - GetManagerInfoByAuthCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetManagerInfoByAuthCodeResponse
   */
  async getManagerInfoByAuthCodeWithOptions(request: $_model.GetManagerInfoByAuthCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetManagerInfoByAuthCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.authCode)) {
      query["AuthCode"] = request.authCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetManagerInfoByAuthCode",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetManagerInfoByAuthCodeResponse>(await this.callApi(params, req, runtime), new $_model.GetManagerInfoByAuthCodeResponse({}));
  }

  /**
   * Retrieves the information of the currently logged-on administrator based on the authorization code.
   * 
   * @param request - GetManagerInfoByAuthCodeRequest
   * @returns GetManagerInfoByAuthCodeResponse
   */
  async getManagerInfoByAuthCode(request: $_model.GetManagerInfoByAuthCodeRequest): Promise<$_model.GetManagerInfoByAuthCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getManagerInfoByAuthCodeWithOptions(request, runtime);
  }

  /**
   * Queries the password configuration of a tenant.
   * 
   * @param request - GetTenantPasswordStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTenantPasswordStrategyResponse
   */
  async getTenantPasswordStrategyWithOptions(request: $_model.GetTenantPasswordStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTenantPasswordStrategyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTenantPasswordStrategy",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTenantPasswordStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetTenantPasswordStrategyResponse({}));
  }

  /**
   * Queries the password configuration of a tenant.
   * 
   * @param request - GetTenantPasswordStrategyRequest
   * @returns GetTenantPasswordStrategyResponse
   */
  async getTenantPasswordStrategy(request: $_model.GetTenantPasswordStrategyRequest): Promise<$_model.GetTenantPasswordStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTenantPasswordStrategyWithOptions(request, runtime);
  }

  /**
   * Retrieves the total number of Wuying convenience users.
   * 
   * @remarks
   * For security purposes, you can lock convenience accounts. Locked convenience users cannot log on to Wuying terminals and therefore cannot access any Wuying cloud resources.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query convenience account information. If the `Status` value in the returned data is 0, the convenience account is not locked. If the `Status` value is 9, the convenience account is locked.
   * 
   * @param request - GetUsersCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUsersCountResponse
   */
  async getUsersCountWithOptions(request: $_model.GetUsersCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUsersCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.solutionId)) {
      body["SolutionId"] = request.solutionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUsersCount",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUsersCountResponse>(await this.callApi(params, req, runtime), new $_model.GetUsersCountResponse({}));
  }

  /**
   * Retrieves the total number of Wuying convenience users.
   * 
   * @remarks
   * For security purposes, you can lock convenience accounts. Locked convenience users cannot log on to Wuying terminals and therefore cannot access any Wuying cloud resources.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query convenience account information. If the `Status` value in the returned data is 0, the convenience account is not locked. If the `Status` value is 9, the convenience account is locked.
   * 
   * @param request - GetUsersCountRequest
   * @returns GetUsersCountResponse
   */
  async getUsersCount(request: $_model.GetUsersCountRequest): Promise<$_model.GetUsersCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUsersCountWithOptions(request, runtime);
  }

  /**
   * Initializes the organization ID.
   * 
   * @param request - InitTenantAliasRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitTenantAliasResponse
   */
  async initTenantAliasWithOptions(request: $_model.InitTenantAliasRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InitTenantAliasResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitTenantAlias",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitTenantAliasResponse>(await this.callApi(params, req, runtime), new $_model.InitTenantAliasResponse({}));
  }

  /**
   * Initializes the organization ID.
   * 
   * @param request - InitTenantAliasRequest
   * @returns InitTenantAliasResponse
   */
  async initTenantAlias(request: $_model.InitTenantAliasRequest): Promise<$_model.InitTenantAliasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.initTenantAliasWithOptions(request, runtime);
  }

  /**
   * Queries all AD workspaces for a tenant.
   * 
   * @param request - ListAdOfficeSitesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAdOfficeSitesResponse
   */
  async listAdOfficeSitesWithOptions(request: $_model.ListAdOfficeSitesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAdOfficeSitesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAdOfficeSites",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAdOfficeSitesResponse>(await this.callApi(params, req, runtime), new $_model.ListAdOfficeSitesResponse({}));
  }

  /**
   * Queries all AD workspaces for a tenant.
   * 
   * @param request - ListAdOfficeSitesRequest
   * @returns ListAdOfficeSitesResponse
   */
  async listAdOfficeSites(request: $_model.ListAdOfficeSitesRequest): Promise<$_model.ListAdOfficeSitesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAdOfficeSitesWithOptions(request, runtime);
  }

  /**
   * Queries the list of user properties under the current account.
   * 
   * @param request - ListPropertyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPropertyResponse
   */
  async listPropertyWithOptions(request: $_model.ListPropertyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPropertyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProperty",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPropertyResponse>(await this.callApi(params, req, runtime), new $_model.ListPropertyResponse({}));
  }

  /**
   * Queries the list of user properties under the current account.
   * 
   * @param request - ListPropertyRequest
   * @returns ListPropertyResponse
   */
  async listProperty(request: $_model.ListPropertyRequest): Promise<$_model.ListPropertyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPropertyWithOptions(request, runtime);
  }

  /**
   * Queries the list of property values for a specific user property.
   * 
   * @param request - ListPropertyValueRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPropertyValueResponse
   */
  async listPropertyValueWithOptions(request: $_model.ListPropertyValueRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPropertyValueResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.propertyId)) {
      query["PropertyId"] = request.propertyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPropertyValue",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPropertyValueResponse>(await this.callApi(params, req, runtime), new $_model.ListPropertyValueResponse({}));
  }

  /**
   * Queries the list of property values for a specific user property.
   * 
   * @param request - ListPropertyValueRequest
   * @returns ListPropertyValueResponse
   */
  async listPropertyValue(request: $_model.ListPropertyValueRequest): Promise<$_model.ListPropertyValueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPropertyValueWithOptions(request, runtime);
  }

  /**
   * Locks the virtual MFA device bound to a convenience account.
   * 
   * @remarks
   * After the device is locked, the status of the virtual MFA device changes to LOCKED. When the corresponding convenience account logs on to a Wuying terminal through an office network with MFA enabled, the logon fails because the MFA device cannot be authenticated. You can call [UnlockMfaDevice](~~UnlockMfaDevice~~) to unlock the device.
   * 
   * @param request - LockMfaDeviceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LockMfaDeviceResponse
   */
  async lockMfaDeviceWithOptions(request: $_model.LockMfaDeviceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LockMfaDeviceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adDomain)) {
      query["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.serialNumber)) {
      query["SerialNumber"] = request.serialNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "LockMfaDevice",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LockMfaDeviceResponse>(await this.callApi(params, req, runtime), new $_model.LockMfaDeviceResponse({}));
  }

  /**
   * Locks the virtual MFA device bound to a convenience account.
   * 
   * @remarks
   * After the device is locked, the status of the virtual MFA device changes to LOCKED. When the corresponding convenience account logs on to a Wuying terminal through an office network with MFA enabled, the logon fails because the MFA device cannot be authenticated. You can call [UnlockMfaDevice](~~UnlockMfaDevice~~) to unlock the device.
   * 
   * @param request - LockMfaDeviceRequest
   * @returns LockMfaDeviceResponse
   */
  async lockMfaDevice(request: $_model.LockMfaDeviceRequest): Promise<$_model.LockMfaDeviceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.lockMfaDeviceWithOptions(request, runtime);
  }

  /**
   * Locks one or more convenience accounts. Locked convenience accounts cannot log on to cloud desktop terminals.
   * 
   * @remarks
   * For security purposes, you can lock convenience accounts. Locked convenience users cannot log on to cloud desktop terminals and therefore cannot access any cloud desktop resources.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query convenience account information. If the `Status` value in the response is 0, the convenience account is not locked. If the `Status` value is 9, the convenience account is locked.
   * 
   * @param request - LockUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LockUsersResponse
   */
  async lockUsersWithOptions(request: $_model.LockUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LockUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.logoutSession)) {
      query["LogoutSession"] = request.logoutSession;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LockUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LockUsersResponse>(await this.callApi(params, req, runtime), new $_model.LockUsersResponse({}));
  }

  /**
   * Locks one or more convenience accounts. Locked convenience accounts cannot log on to cloud desktop terminals.
   * 
   * @remarks
   * For security purposes, you can lock convenience accounts. Locked convenience users cannot log on to cloud desktop terminals and therefore cannot access any cloud desktop resources.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query convenience account information. If the `Status` value in the response is 0, the convenience account is not locked. If the `Status` value is 9, the convenience account is locked.
   * 
   * @param request - LockUsersRequest
   * @returns LockUsersResponse
   */
  async lockUsers(request: $_model.LockUsersRequest): Promise<$_model.LockUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.lockUsersWithOptions(request, runtime);
  }

  /**
   * Updates the name and description of a user group.
   * 
   * @param request - ModifyGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyGroupResponse
   */
  async modifyGroupWithOptions(request: $_model.ModifyGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.newGroupName)) {
      query["NewGroupName"] = request.newGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyGroupResponse>(await this.callApi(params, req, runtime), new $_model.ModifyGroupResponse({}));
  }

  /**
   * Updates the name and description of a user group.
   * 
   * @param request - ModifyGroupRequest
   * @returns ModifyGroupResponse
   */
  async modifyGroup(request: $_model.ModifyGroupRequest): Promise<$_model.ModifyGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyGroupWithOptions(request, runtime);
  }

  /**
   * Modifies the status of an identity source.
   * 
   * @param request - ModifyIdpStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyIdpStatusResponse
   */
  async modifyIdpStatusWithOptions(request: $_model.ModifyIdpStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyIdpStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.idpId)) {
      query["IdpId"] = request.idpId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyIdpStatus",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyIdpStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyIdpStatusResponse({}));
  }

  /**
   * Modifies the status of an identity source.
   * 
   * @param request - ModifyIdpStatusRequest
   * @returns ModifyIdpStatusResponse
   */
  async modifyIdpStatus(request: $_model.ModifyIdpStatusRequest): Promise<$_model.ModifyIdpStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyIdpStatusWithOptions(request, runtime);
  }

  /**
   * Enables or disables the logon method for a specified identity source.
   * 
   * @param request - ModifyLoginMethodStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyLoginMethodStatusResponse
   */
  async modifyLoginMethodStatusWithOptions(request: $_model.ModifyLoginMethodStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyLoginMethodStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.enable)) {
      query["Enable"] = request.enable;
    }

    if (!$dara.isNull(request.idpId)) {
      query["IdpId"] = request.idpId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyLoginMethodStatus",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyLoginMethodStatusResponse>(await this.callApi(params, req, runtime), new $_model.ModifyLoginMethodStatusResponse({}));
  }

  /**
   * Enables or disables the logon method for a specified identity source.
   * 
   * @param request - ModifyLoginMethodStatusRequest
   * @returns ModifyLoginMethodStatusResponse
   */
  async modifyLoginMethodStatus(request: $_model.ModifyLoginMethodStatusRequest): Promise<$_model.ModifyLoginMethodStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyLoginMethodStatusWithOptions(request, runtime);
  }

  /**
   * Updates an organization.
   * 
   * @param request - ModifyOrgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyOrgResponse
   */
  async modifyOrgWithOptions(request: $_model.ModifyOrgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyOrgResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.orgId)) {
      query["OrgId"] = request.orgId;
    }

    if (!$dara.isNull(request.orgName)) {
      query["OrgName"] = request.orgName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyOrg",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyOrgResponse>(await this.callApi(params, req, runtime), new $_model.ModifyOrgResponse({}));
  }

  /**
   * Updates an organization.
   * 
   * @param request - ModifyOrgRequest
   * @returns ModifyOrgResponse
   */
  async modifyOrg(request: $_model.ModifyOrgRequest): Promise<$_model.ModifyOrgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyOrgWithOptions(request, runtime);
  }

  /**
   * Updates the contact information of a convenience account.
   * 
   * @param request - ModifyUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserResponse
   */
  async modifyUserWithOptions(request: $_model.ModifyUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.phone)) {
      query["Phone"] = request.phone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUser",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserResponse({}));
  }

  /**
   * Updates the contact information of a convenience account.
   * 
   * @param request - ModifyUserRequest
   * @returns ModifyUserResponse
   */
  async modifyUser(request: $_model.ModifyUserRequest): Promise<$_model.ModifyUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserWithOptions(request, runtime);
  }

  /**
   * Updates the basic information of a user.
   * 
   * @param request - ModifyUserBasicInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserBasicInfoResponse
   */
  async modifyUserBasicInfoWithOptions(request: $_model.ModifyUserBasicInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserBasicInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.phone)) {
      query["Phone"] = request.phone;
    }

    if (!$dara.isNull(request.realNickName)) {
      query["RealNickName"] = request.realNickName;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserBasicInfo",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserBasicInfoResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserBasicInfoResponse({}));
  }

  /**
   * Updates the basic information of a user.
   * 
   * @param request - ModifyUserBasicInfoRequest
   * @returns ModifyUserBasicInfoResponse
   */
  async modifyUserBasicInfo(request: $_model.ModifyUserBasicInfoRequest): Promise<$_model.ModifyUserBasicInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserBasicInfoWithOptions(request, runtime);
  }

  /**
   * Modifies the order of logon policies. The request parameters provide the policy IDs arranged in the target order.
   * 
   * @param request - ModifyUserLoginPolicyOrderRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserLoginPolicyOrderResponse
   */
  async modifyUserLoginPolicyOrderWithOptions(request: $_model.ModifyUserLoginPolicyOrderRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserLoginPolicyOrderResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.policyIds)) {
      query["PolicyIds"] = request.policyIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserLoginPolicyOrder",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserLoginPolicyOrderResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserLoginPolicyOrderResponse({}));
  }

  /**
   * Modifies the order of logon policies. The request parameters provide the policy IDs arranged in the target order.
   * 
   * @param request - ModifyUserLoginPolicyOrderRequest
   * @returns ModifyUserLoginPolicyOrderResponse
   */
  async modifyUserLoginPolicyOrder(request: $_model.ModifyUserLoginPolicyOrderRequest): Promise<$_model.ModifyUserLoginPolicyOrderResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserLoginPolicyOrderWithOptions(request, runtime);
  }

  /**
   * Sets the password expiration period in days for the specified users in batches.
   * 
   * @param request - ModifyUserPasswordExpireDaysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserPasswordExpireDaysResponse
   */
  async modifyUserPasswordExpireDaysWithOptions(request: $_model.ModifyUserPasswordExpireDaysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserPasswordExpireDaysResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.passwordExpireDays)) {
      body["PasswordExpireDays"] = request.passwordExpireDays;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserPasswordExpireDays",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserPasswordExpireDaysResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserPasswordExpireDaysResponse({}));
  }

  /**
   * Sets the password expiration period in days for the specified users in batches.
   * 
   * @param request - ModifyUserPasswordExpireDaysRequest
   * @returns ModifyUserPasswordExpireDaysResponse
   */
  async modifyUserPasswordExpireDays(request: $_model.ModifyUserPasswordExpireDaysRequest): Promise<$_model.ModifyUserPasswordExpireDaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserPasswordExpireDaysWithOptions(request, runtime);
  }

  /**
   * Modifies the logon policy.
   * 
   * @param request - ModifyUserPolicyBasicInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyUserPolicyBasicInfoResponse
   */
  async modifyUserPolicyBasicInfoWithOptions(request: $_model.ModifyUserPolicyBasicInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyUserPolicyBasicInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyUserPolicyBasicInfo",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyUserPolicyBasicInfoResponse>(await this.callApi(params, req, runtime), new $_model.ModifyUserPolicyBasicInfoResponse({}));
  }

  /**
   * Modifies the logon policy.
   * 
   * @param request - ModifyUserPolicyBasicInfoRequest
   * @returns ModifyUserPolicyBasicInfoResponse
   */
  async modifyUserPolicyBasicInfo(request: $_model.ModifyUserPolicyBasicInfoRequest): Promise<$_model.ModifyUserPolicyBasicInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyUserPolicyBasicInfoWithOptions(request, runtime);
  }

  /**
   * Moves an organization.
   * 
   * @param request - MoveOrgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveOrgResponse
   */
  async moveOrgWithOptions(request: $_model.MoveOrgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveOrgResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.newParentOrgId)) {
      body["NewParentOrgId"] = request.newParentOrgId;
    }

    if (!$dara.isNull(request.orgId)) {
      body["OrgId"] = request.orgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveOrg",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveOrgResponse>(await this.callApi(params, req, runtime), new $_model.MoveOrgResponse({}));
  }

  /**
   * Moves an organization.
   * 
   * @param request - MoveOrgRequest
   * @returns MoveOrgResponse
   */
  async moveOrg(request: $_model.MoveOrgRequest): Promise<$_model.MoveOrgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveOrgWithOptions(request, runtime);
  }

  /**
   * Moves users to the target organizational structure.
   * 
   * @param request - MoveUserOrgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveUserOrgResponse
   */
  async moveUserOrgWithOptions(request: $_model.MoveUserOrgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveUserOrgResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.orgId)) {
      body["OrgId"] = request.orgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveUserOrg",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveUserOrgResponse>(await this.callApi(params, req, runtime), new $_model.MoveUserOrgResponse({}));
  }

  /**
   * Moves users to the target organizational structure.
   * 
   * @param request - MoveUserOrgRequest
   * @returns MoveUserOrgResponse
   */
  async moveUserOrg(request: $_model.MoveUserOrgRequest): Promise<$_model.MoveUserOrgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveUserOrgWithOptions(request, runtime);
  }

  /**
   * Processes keys.
   * 
   * @param request - OperateThirdAppSecretsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OperateThirdAppSecretsResponse
   */
  async operateThirdAppSecretsWithOptions(request: $_model.OperateThirdAppSecretsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OperateThirdAppSecretsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.operateType)) {
      query["OperateType"] = request.operateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OperateThirdAppSecrets",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OperateThirdAppSecretsResponse>(await this.callApi(params, req, runtime), new $_model.OperateThirdAppSecretsResponse({}));
  }

  /**
   * Processes keys.
   * 
   * @param request - OperateThirdAppSecretsRequest
   * @returns OperateThirdAppSecretsResponse
   */
  async operateThirdAppSecrets(request: $_model.OperateThirdAppSecretsRequest): Promise<$_model.OperateThirdAppSecretsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.operateThirdAppSecretsWithOptions(request, runtime);
  }

  /**
   * Prepares MCP delegated access authorization for cloud desktop pool resources for a specified end user. If the user does not exist, automatic creation of a convenience account is performed and a delegated access credential is issued.
   * 
   * @param tmpReq - PrepareMcpAuthorizationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PrepareMcpAuthorizationResponse
   */
  async prepareMcpAuthorizationWithOptions(tmpReq: $_model.PrepareMcpAuthorizationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PrepareMcpAuthorizationResponse> {
    tmpReq.validate();
    let request = new $_model.PrepareMcpAuthorizationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resource)) {
      request.resourceShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resource, "Resource", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.expiration)) {
      body["Expiration"] = request.expiration;
    }

    if (!$dara.isNull(request.resourceShrink)) {
      body["Resource"] = request.resourceShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PrepareMcpAuthorization",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PrepareMcpAuthorizationResponse>(await this.callApi(params, req, runtime), new $_model.PrepareMcpAuthorizationResponse({}));
  }

  /**
   * Prepares MCP delegated access authorization for cloud desktop pool resources for a specified end user. If the user does not exist, automatic creation of a convenience account is performed and a delegated access credential is issued.
   * 
   * @param request - PrepareMcpAuthorizationRequest
   * @returns PrepareMcpAuthorizationResponse
   */
  async prepareMcpAuthorization(request: $_model.PrepareMcpAuthorizationRequest): Promise<$_model.PrepareMcpAuthorizationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.prepareMcpAuthorizationWithOptions(request, runtime);
  }

  /**
   * Queries the user synchronization status.
   * 
   * @param request - QuerySyncStatusByAliUidRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySyncStatusByAliUidResponse
   */
  async querySyncStatusByAliUidWithOptions(request: $_model.QuerySyncStatusByAliUidRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySyncStatusByAliUidResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySyncStatusByAliUid",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySyncStatusByAliUidResponse>(await this.callApi(params, req, runtime), new $_model.QuerySyncStatusByAliUidResponse({}));
  }

  /**
   * Queries the user synchronization status.
   * 
   * @param request - QuerySyncStatusByAliUidRequest
   * @returns QuerySyncStatusByAliUidResponse
   */
  async querySyncStatusByAliUid(request: $_model.QuerySyncStatusByAliUidRequest): Promise<$_model.QuerySyncStatusByAliUidResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySyncStatusByAliUidWithOptions(request, runtime);
  }

  /**
   * Deletes one or more user groups. Batch operations are supported.
   * 
   * @param request - RemoveGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveGroupResponse
   */
  async removeGroupWithOptions(request: $_model.RemoveGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupIds)) {
      query["GroupIds"] = request.groupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveGroupResponse>(await this.callApi(params, req, runtime), new $_model.RemoveGroupResponse({}));
  }

  /**
   * Deletes one or more user groups. Batch operations are supported.
   * 
   * @param request - RemoveGroupRequest
   * @returns RemoveGroupResponse
   */
  async removeGroup(request: $_model.RemoveGroupRequest): Promise<$_model.RemoveGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeGroupWithOptions(request, runtime);
  }

  /**
   * Deletes the virtual MFA device bound to a convenience user.
   * 
   * @remarks
   * Deleting the virtual MFA device bound to a convenience user unbinds the MFA device, which is equivalent to resetting or disabling the MFA device. The convenience user must bind a new virtual MFA device when logging on to the Wuying terminal.
   * 
   * @param request - RemoveMfaDeviceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveMfaDeviceResponse
   */
  async removeMfaDeviceWithOptions(request: $_model.RemoveMfaDeviceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveMfaDeviceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adDomain)) {
      query["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.serialNumber)) {
      query["SerialNumber"] = request.serialNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveMfaDevice",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveMfaDeviceResponse>(await this.callApi(params, req, runtime), new $_model.RemoveMfaDeviceResponse({}));
  }

  /**
   * Deletes the virtual MFA device bound to a convenience user.
   * 
   * @remarks
   * Deleting the virtual MFA device bound to a convenience user unbinds the MFA device, which is equivalent to resetting or disabling the MFA device. The convenience user must bind a new virtual MFA device when logging on to the Wuying terminal.
   * 
   * @param request - RemoveMfaDeviceRequest
   * @returns RemoveMfaDeviceResponse
   */
  async removeMfaDevice(request: $_model.RemoveMfaDeviceRequest): Promise<$_model.RemoveMfaDeviceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeMfaDeviceWithOptions(request, runtime);
  }

  /**
   * Removes an organization.
   * 
   * @param request - RemoveOrgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveOrgResponse
   */
  async removeOrgWithOptions(request: $_model.RemoveOrgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveOrgResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.orgId)) {
      body["OrgId"] = request.orgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveOrg",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveOrgResponse>(await this.callApi(params, req, runtime), new $_model.RemoveOrgResponse({}));
  }

  /**
   * Removes an organization.
   * 
   * @param request - RemoveOrgRequest
   * @returns RemoveOrgResponse
   */
  async removeOrg(request: $_model.RemoveOrgRequest): Promise<$_model.RemoveOrgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeOrgWithOptions(request, runtime);
  }

  /**
   * Removes an organization and its child organizations.
   * 
   * @param request - RemoveOrgChildrenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveOrgChildrenResponse
   */
  async removeOrgChildrenWithOptions(request: $_model.RemoveOrgChildrenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveOrgChildrenResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.orgId)) {
      body["OrgId"] = request.orgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveOrgChildren",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveOrgChildrenResponse>(await this.callApi(params, req, runtime), new $_model.RemoveOrgChildrenResponse({}));
  }

  /**
   * Removes an organization and its child organizations.
   * 
   * @param request - RemoveOrgChildrenRequest
   * @returns RemoveOrgChildrenResponse
   */
  async removeOrgChildren(request: $_model.RemoveOrgChildrenRequest): Promise<$_model.RemoveOrgChildrenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeOrgChildrenWithOptions(request, runtime);
  }

  /**
   * Deletes a set of user properties.
   * 
   * @param request - RemovePropertyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemovePropertyResponse
   */
  async removePropertyWithOptions(request: $_model.RemovePropertyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemovePropertyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.propertyId)) {
      body["PropertyId"] = request.propertyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveProperty",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemovePropertyResponse>(await this.callApi(params, req, runtime), new $_model.RemovePropertyResponse({}));
  }

  /**
   * Deletes a set of user properties.
   * 
   * @param request - RemovePropertyRequest
   * @returns RemovePropertyResponse
   */
  async removeProperty(request: $_model.RemovePropertyRequest): Promise<$_model.RemovePropertyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removePropertyWithOptions(request, runtime);
  }

  /**
   * Deletes an application.
   * 
   * @param request - RemoveThirdAppsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveThirdAppsResponse
   */
  async removeThirdAppsWithOptions(request: $_model.RemoveThirdAppsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveThirdAppsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKeys)) {
      query["AppKeys"] = request.appKeys;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveThirdApps",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveThirdAppsResponse>(await this.callApi(params, req, runtime), new $_model.RemoveThirdAppsResponse({}));
  }

  /**
   * Deletes an application.
   * 
   * @param request - RemoveThirdAppsRequest
   * @returns RemoveThirdAppsResponse
   */
  async removeThirdApps(request: $_model.RemoveThirdAppsRequest): Promise<$_model.RemoveThirdAppsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeThirdAppsWithOptions(request, runtime);
  }

  /**
   * Deletes a logon policy.
   * 
   * @param request - RemoveUserLoginPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUserLoginPoliciesResponse
   */
  async removeUserLoginPoliciesWithOptions(request: $_model.RemoveUserLoginPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUserLoginPoliciesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.policyIds)) {
      query["PolicyIds"] = request.policyIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUserLoginPolicies",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUserLoginPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUserLoginPoliciesResponse({}));
  }

  /**
   * Deletes a logon policy.
   * 
   * @param request - RemoveUserLoginPoliciesRequest
   * @returns RemoveUserLoginPoliciesResponse
   */
  async removeUserLoginPolicies(request: $_model.RemoveUserLoginPoliciesRequest): Promise<$_model.RemoveUserLoginPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeUserLoginPoliciesWithOptions(request, runtime);
  }

  /**
   * Deletes one or more convenience users.
   * 
   * @param request - RemoveUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUsersResponse
   */
  async removeUsersWithOptions(request: $_model.RemoveUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.unbindDesktops)) {
      query["UnbindDesktops"] = request.unbindDesktops;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUsersResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUsersResponse({}));
  }

  /**
   * Deletes one or more convenience users.
   * 
   * @param request - RemoveUsersRequest
   * @returns RemoveUsersResponse
   */
  async removeUsers(request: $_model.RemoveUsersRequest): Promise<$_model.RemoveUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeUsersWithOptions(request, runtime);
  }

  /**
   * Deletes an administrator.
   * 
   * @param request - RemoveWaIdsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveWaIdsResponse
   */
  async removeWaIdsWithOptions(request: $_model.RemoveWaIdsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveWaIdsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.platform)) {
      query["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.waIds)) {
      query["WaIds"] = request.waIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveWaIds",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveWaIdsResponse>(await this.callApi(params, req, runtime), new $_model.RemoveWaIdsResponse({}));
  }

  /**
   * Deletes an administrator.
   * 
   * @param request - RemoveWaIdsRequest
   * @returns RemoveWaIdsResponse
   */
  async removeWaIds(request: $_model.RemoveWaIdsRequest): Promise<$_model.RemoveWaIdsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeWaIdsWithOptions(request, runtime);
  }

  /**
   * Resets the password of a convenience user, including generating a password reset token and sending a password reset email to the email address of the convenience user.
   * 
   * @param request - ResetUserPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetUserPasswordResponse
   */
  async resetUserPasswordWithOptions(request: $_model.ResetUserPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetUserPasswordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.notifyType)) {
      body["NotifyType"] = request.notifyType;
    }

    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetUserPassword",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetUserPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetUserPasswordResponse({}));
  }

  /**
   * Resets the password of a convenience user, including generating a password reset token and sending a password reset email to the email address of the convenience user.
   * 
   * @param request - ResetUserPasswordRequest
   * @returns ResetUserPasswordResponse
   */
  async resetUserPassword(request: $_model.ResetUserPasswordRequest): Promise<$_model.ResetUserPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetUserPasswordWithOptions(request, runtime);
  }

  /**
   * Sets the tenant administrator status for a specified convenience account.
   * 
   * @param request - SetManagerUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetManagerUserResponse
   */
  async setManagerUserWithOptions(request: $_model.SetManagerUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetManagerUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.isTenantManager)) {
      query["IsTenantManager"] = request.isTenantManager;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetManagerUser",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetManagerUserResponse>(await this.callApi(params, req, runtime), new $_model.SetManagerUserResponse({}));
  }

  /**
   * Sets the tenant administrator status for a specified convenience account.
   * 
   * @param request - SetManagerUserRequest
   * @returns SetManagerUserResponse
   */
  async setManagerUser(request: $_model.SetManagerUserRequest): Promise<$_model.SetManagerUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setManagerUserWithOptions(request, runtime);
  }

  /**
   * Sets custom user property values.
   * 
   * @param request - SetUserPropertiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetUserPropertiesResponse
   */
  async setUserPropertiesWithOptions(request: $_model.SetUserPropertiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetUserPropertiesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.properties)) {
      query["Properties"] = request.properties;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    if (!$dara.isNull(request.userName)) {
      body["UserName"] = request.userName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetUserProperties",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetUserPropertiesResponse>(await this.callApi(params, req, runtime), new $_model.SetUserPropertiesResponse({}));
  }

  /**
   * Sets custom user property values.
   * 
   * @param request - SetUserPropertiesRequest
   * @returns SetUserPropertiesResponse
   */
  async setUserProperties(request: $_model.SetUserPropertiesRequest): Promise<$_model.SetUserPropertiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setUserPropertiesWithOptions(request, runtime);
  }

  /**
   * Associates a user property with a specified user.
   * 
   * @param request - SetUserPropertyValueRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetUserPropertyValueResponse
   */
  async setUserPropertyValueWithOptions(request: $_model.SetUserPropertyValueRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetUserPropertyValueResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.propertyId)) {
      body["PropertyId"] = request.propertyId;
    }

    if (!$dara.isNull(request.propertyValueId)) {
      body["PropertyValueId"] = request.propertyValueId;
    }

    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    if (!$dara.isNull(request.userName)) {
      body["UserName"] = request.userName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetUserPropertyValue",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetUserPropertyValueResponse>(await this.callApi(params, req, runtime), new $_model.SetUserPropertyValueResponse({}));
  }

  /**
   * Associates a user property with a specified user.
   * 
   * @param request - SetUserPropertyValueRequest
   * @returns SetUserPropertyValueResponse
   */
  async setUserPropertyValue(request: $_model.SetUserPropertyValueRequest): Promise<$_model.SetUserPropertyValueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setUserPropertyValueWithOptions(request, runtime);
  }

  /**
   * Stops a user synchronization task.
   * 
   * @param request - StopSyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopSyncResponse
   */
  async stopSyncWithOptions(request: $_model.StopSyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopSyncResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adDomain)) {
      query["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.idpId)) {
      query["IdpId"] = request.idpId;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      query["OfficeSiteId"] = request.officeSiteId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopSync",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopSyncResponse>(await this.callApi(params, req, runtime), new $_model.StopSyncResponse({}));
  }

  /**
   * Stops a user synchronization task.
   * 
   * @param request - StopSyncRequest
   * @returns StopSyncResponse
   */
  async stopSync(request: $_model.StopSyncRequest): Promise<$_model.StopSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopSyncWithOptions(request, runtime);
  }

  /**
   * Enables or disables the workspace logon feature.
   * 
   * @param request - SwitchOfficeSiteLoginRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SwitchOfficeSiteLoginResponse
   */
  async switchOfficeSiteLoginWithOptions(request: $_model.SwitchOfficeSiteLoginRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SwitchOfficeSiteLoginResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.enabled)) {
      query["Enabled"] = request.enabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SwitchOfficeSiteLogin",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SwitchOfficeSiteLoginResponse>(await this.callApi(params, req, runtime), new $_model.SwitchOfficeSiteLoginResponse({}));
  }

  /**
   * Enables or disables the workspace logon feature.
   * 
   * @param request - SwitchOfficeSiteLoginRequest
   * @returns SwitchOfficeSiteLoginResponse
   */
  async switchOfficeSiteLogin(request: $_model.SwitchOfficeSiteLoginRequest): Promise<$_model.SwitchOfficeSiteLoginResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.switchOfficeSiteLoginWithOptions(request, runtime);
  }

  /**
   * Synchronizes all education information.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncAllEduInfoResponse
   */
  async syncAllEduInfoWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.SyncAllEduInfoResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "SyncAllEduInfo",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncAllEduInfoResponse>(await this.callApi(params, req, runtime), new $_model.SyncAllEduInfoResponse({}));
  }

  /**
   * Synchronizes all education information.
   * @returns SyncAllEduInfoResponse
   */
  async syncAllEduInfo(): Promise<$_model.SyncAllEduInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.syncAllEduInfoWithOptions(runtime);
  }

  /**
   * Transfers resources to a resource group.
   * 
   * @param request - TransferResourcesIntoGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TransferResourcesIntoGroupResponse
   */
  async transferResourcesIntoGroupWithOptions(request: $_model.TransferResourcesIntoGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TransferResourcesIntoGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.platform)) {
      query["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resources)) {
      query["Resources"] = request.resources;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TransferResourcesIntoGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TransferResourcesIntoGroupResponse>(await this.callApi(params, req, runtime), new $_model.TransferResourcesIntoGroupResponse({}));
  }

  /**
   * Transfers resources to a resource group.
   * 
   * @param request - TransferResourcesIntoGroupRequest
   * @returns TransferResourcesIntoGroupResponse
   */
  async transferResourcesIntoGroup(request: $_model.TransferResourcesIntoGroupRequest): Promise<$_model.TransferResourcesIntoGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.transferResourcesIntoGroupWithOptions(request, runtime);
  }

  /**
   * Moves resources out of a resource group.
   * 
   * @param request - TransferResourcesOutofGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TransferResourcesOutofGroupResponse
   */
  async transferResourcesOutofGroupWithOptions(request: $_model.TransferResourcesOutofGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TransferResourcesOutofGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appRuleId)) {
      query["AppRuleId"] = request.appRuleId;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.platform)) {
      query["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resources)) {
      query["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.targetResourceGroupId)) {
      query["TargetResourceGroupId"] = request.targetResourceGroupId;
    }

    if (!$dara.isNull(request.timerId)) {
      query["TimerId"] = request.timerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TransferResourcesOutofGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TransferResourcesOutofGroupResponse>(await this.callApi(params, req, runtime), new $_model.TransferResourcesOutofGroupResponse({}));
  }

  /**
   * Moves resources out of a resource group.
   * 
   * @param request - TransferResourcesOutofGroupRequest
   * @returns TransferResourcesOutofGroupResponse
   */
  async transferResourcesOutofGroup(request: $_model.TransferResourcesOutofGroupRequest): Promise<$_model.TransferResourcesOutofGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.transferResourcesOutofGroupWithOptions(request, runtime);
  }

  /**
   * Transfers user resources.
   * 
   * @param request - TransferUserResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TransferUserResourcesResponse
   */
  async transferUserResourcesWithOptions(request: $_model.TransferUserResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TransferUserResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.sourceUser)) {
      query["SourceUser"] = request.sourceUser;
    }

    if (!$dara.isNull(request.targetUser)) {
      query["TargetUser"] = request.targetUser;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TransferUserResources",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TransferUserResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TransferUserResourcesResponse({}));
  }

  /**
   * Transfers user resources.
   * 
   * @param request - TransferUserResourcesRequest
   * @returns TransferUserResourcesResponse
   */
  async transferUserResources(request: $_model.TransferUserResourcesRequest): Promise<$_model.TransferUserResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.transferUserResourcesWithOptions(request, runtime);
  }

  /**
   * Unlocks the virtual MFA device bound to a convenience account.
   * 
   * @param request - UnlockMfaDeviceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnlockMfaDeviceResponse
   */
  async unlockMfaDeviceWithOptions(request: $_model.UnlockMfaDeviceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnlockMfaDeviceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adDomain)) {
      query["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.serialNumber)) {
      query["SerialNumber"] = request.serialNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnlockMfaDevice",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnlockMfaDeviceResponse>(await this.callApi(params, req, runtime), new $_model.UnlockMfaDeviceResponse({}));
  }

  /**
   * Unlocks the virtual MFA device bound to a convenience account.
   * 
   * @param request - UnlockMfaDeviceRequest
   * @returns UnlockMfaDeviceResponse
   */
  async unlockMfaDevice(request: $_model.UnlockMfaDeviceRequest): Promise<$_model.UnlockMfaDeviceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unlockMfaDeviceWithOptions(request, runtime);
  }

  /**
   * Unlocks one or more convenience users. Unlocked convenience users can log on to Wuying terminals.
   * 
   * @remarks
   * Locked convenience users cannot log on to Wuying terminals and therefore cannot access any Wuying cloud resources. To allow a convenience user to log on to a Wuying terminal, you must unlock the user first.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query the information of convenience users. If the `Status` parameter in the response is 0, the convenience user is not locked. If the `Status` parameter is 9, the convenience user is locked.
   * 
   * @param request - UnlockUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnlockUsersResponse
   */
  async unlockUsersWithOptions(request: $_model.UnlockUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnlockUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoLockTime)) {
      query["AutoLockTime"] = request.autoLockTime;
    }

    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnlockUsers",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnlockUsersResponse>(await this.callApi(params, req, runtime), new $_model.UnlockUsersResponse({}));
  }

  /**
   * Unlocks one or more convenience users. Unlocked convenience users can log on to Wuying terminals.
   * 
   * @remarks
   * Locked convenience users cannot log on to Wuying terminals and therefore cannot access any Wuying cloud resources. To allow a convenience user to log on to a Wuying terminal, you must unlock the user first.
   * > You can call [DescribeUsers](https://help.aliyun.com/document_detail/283609.html) to query the information of convenience users. If the `Status` parameter in the response is 0, the convenience user is not locked. If the `Status` parameter is 9, the convenience user is locked.
   * 
   * @param request - UnlockUsersRequest
   * @returns UnlockUsersResponse
   */
  async unlockUsers(request: $_model.UnlockUsersRequest): Promise<$_model.UnlockUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unlockUsersWithOptions(request, runtime);
  }

  /**
   * Updates user properties.
   * 
   * @param request - UpdatePropertyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePropertyResponse
   */
  async updatePropertyWithOptions(request: $_model.UpdatePropertyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePropertyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.propertyId)) {
      body["PropertyId"] = request.propertyId;
    }

    if (!$dara.isNull(request.propertyKey)) {
      body["PropertyKey"] = request.propertyKey;
    }

    if (!$dara.isNull(request.propertyValues)) {
      body["PropertyValues"] = request.propertyValues;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProperty",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePropertyResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePropertyResponse({}));
  }

  /**
   * Updates user properties.
   * 
   * @param request - UpdatePropertyRequest
   * @returns UpdatePropertyResponse
   */
  async updateProperty(request: $_model.UpdatePropertyRequest): Promise<$_model.UpdatePropertyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePropertyWithOptions(request, runtime);
  }

  /**
   * Adds users to a user group in batches.
   * 
   * @param request - UserBatchJoinGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UserBatchJoinGroupResponse
   */
  async userBatchJoinGroupWithOptions(request: $_model.UserBatchJoinGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UserBatchJoinGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UserBatchJoinGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UserBatchJoinGroupResponse>(await this.callApi(params, req, runtime), new $_model.UserBatchJoinGroupResponse({}));
  }

  /**
   * Adds users to a user group in batches.
   * 
   * @param request - UserBatchJoinGroupRequest
   * @returns UserBatchJoinGroupResponse
   */
  async userBatchJoinGroup(request: $_model.UserBatchJoinGroupRequest): Promise<$_model.UserBatchJoinGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.userBatchJoinGroupWithOptions(request, runtime);
  }

  /**
   * Removes multiple users from a user group.
   * 
   * @param request - UserBatchQuitGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UserBatchQuitGroupResponse
   */
  async userBatchQuitGroupWithOptions(request: $_model.UserBatchQuitGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UserBatchQuitGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessChannel)) {
      body["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UserBatchQuitGroup",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UserBatchQuitGroupResponse>(await this.callApi(params, req, runtime), new $_model.UserBatchQuitGroupResponse({}));
  }

  /**
   * Removes multiple users from a user group.
   * 
   * @param request - UserBatchQuitGroupRequest
   * @returns UserBatchQuitGroupResponse
   */
  async userBatchQuitGroup(request: $_model.UserBatchQuitGroupRequest): Promise<$_model.UserBatchQuitGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.userBatchQuitGroupWithOptions(request, runtime);
  }

  /**
   * Checks whether the resource ownership in a resource group is unique.
   * 
   * @param request - VerifyResourceOwnershipUniqueRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyResourceOwnershipUniqueResponse
   */
  async verifyResourceOwnershipUniqueWithOptions(request: $_model.VerifyResourceOwnershipUniqueRequest, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyResourceOwnershipUniqueResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessChannel)) {
      query["BusinessChannel"] = request.businessChannel;
    }

    if (!$dara.isNull(request.resourceGroupIds)) {
      query["ResourceGroupIds"] = request.resourceGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyResourceOwnershipUnique",
      version: "2021-03-08",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyResourceOwnershipUniqueResponse>(await this.callApi(params, req, runtime), new $_model.VerifyResourceOwnershipUniqueResponse({}));
  }

  /**
   * Checks whether the resource ownership in a resource group is unique.
   * 
   * @param request - VerifyResourceOwnershipUniqueRequest
   * @returns VerifyResourceOwnershipUniqueResponse
   */
  async verifyResourceOwnershipUnique(request: $_model.VerifyResourceOwnershipUniqueRequest): Promise<$_model.VerifyResourceOwnershipUniqueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.verifyResourceOwnershipUniqueWithOptions(request, runtime);
  }

}
