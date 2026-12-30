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
    this._productId = "appstream-center";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("appstream-center", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds a third-party access configuration of the current tenant to a self-managed model group within the same business. Supports both managed and custom access. All existing and subsequently added models under this configuration are added to the group along with the configuration.
   * 
   * @param request - AddProviderTemplateToModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddProviderTemplateToModelTemplateResponse
   */
  async addProviderTemplateToModelTemplateWithOptions(request: $_model.AddProviderTemplateToModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddProviderTemplateToModelTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddProviderTemplateToModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddProviderTemplateToModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.AddProviderTemplateToModelTemplateResponse({}));
  }

  /**
   * Adds a third-party access configuration of the current tenant to a self-managed model group within the same business. Supports both managed and custom access. All existing and subsequently added models under this configuration are added to the group along with the configuration.
   * 
   * @param request - AddProviderTemplateToModelTemplateRequest
   * @returns AddProviderTemplateToModelTemplateResponse
   */
  async addProviderTemplateToModelTemplate(request: $_model.AddProviderTemplateToModelTemplateRequest): Promise<$_model.AddProviderTemplateToModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addProviderTemplateToModelTemplateWithOptions(request, runtime);
  }

  /**
   * Sets the execution time settings for an OTA upgrade.
   * 
   * @param request - ApproveOtaTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApproveOtaTaskResponse
   */
  async approveOtaTaskWithOptions(request: $_model.ApproveOtaTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApproveOtaTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.otaType)) {
      body["OtaType"] = request.otaType;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApproveOtaTask",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApproveOtaTaskResponse>(await this.callApi(params, req, runtime), new $_model.ApproveOtaTaskResponse({}));
  }

  /**
   * Sets the execution time settings for an OTA upgrade.
   * 
   * @param request - ApproveOtaTaskRequest
   * @returns ApproveOtaTaskResponse
   */
  async approveOtaTask(request: $_model.ApproveOtaTaskRequest): Promise<$_model.ApproveOtaTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.approveOtaTaskWithOptions(request, runtime);
  }

  /**
   * Assigns secondary private IP addresses to a development host.
   * 
   * @param request - AssignWuyingServerPrivateAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssignWuyingServerPrivateAddressesResponse
   */
  async assignWuyingServerPrivateAddressesWithOptions(request: $_model.AssignWuyingServerPrivateAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssignWuyingServerPrivateAddressesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.secondaryPrivateIpAddressCount)) {
      body["SecondaryPrivateIpAddressCount"] = request.secondaryPrivateIpAddressCount;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssignWuyingServerPrivateAddresses",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssignWuyingServerPrivateAddressesResponse>(await this.callApi(params, req, runtime), new $_model.AssignWuyingServerPrivateAddressesResponse({}));
  }

  /**
   * Assigns secondary private IP addresses to a development host.
   * 
   * @param request - AssignWuyingServerPrivateAddressesRequest
   * @returns AssignWuyingServerPrivateAddressesResponse
   */
  async assignWuyingServerPrivateAddresses(request: $_model.AssignWuyingServerPrivateAddressesRequest): Promise<$_model.AssignWuyingServerPrivateAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.assignWuyingServerPrivateAddressesWithOptions(request, runtime);
  }

  /**
   * Adds or removes assigned users for a delivery group. Only users added as assigned users can access cloud applications.
   * 
   * @remarks
   * > After you change assigned users, the selected users receive notification emails. Changes typically take about 2 minutes to take effect on the client.
   * 
   * @param tmpReq - AuthorizeInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeInstanceGroupResponse
   */
  async authorizeInstanceGroupWithOptions(tmpReq: $_model.AuthorizeInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeInstanceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.AuthorizeInstanceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userMeta)) {
      request.userMetaShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userMeta, "UserMeta", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      body["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.appInstancePersistentId)) {
      body["AppInstancePersistentId"] = request.appInstancePersistentId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authorizeUserGroupIds)) {
      bodyFlat["AuthorizeUserGroupIds"] = request.authorizeUserGroupIds;
    }

    if (!$dara.isNull(request.authorizeUserIds)) {
      bodyFlat["AuthorizeUserIds"] = request.authorizeUserIds;
    }

    if (!$dara.isNull(request.avatarId)) {
      body["AvatarId"] = request.avatarId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.unAuthorizeUserGroupIds)) {
      bodyFlat["UnAuthorizeUserGroupIds"] = request.unAuthorizeUserGroupIds;
    }

    if (!$dara.isNull(request.unAuthorizeUserIds)) {
      bodyFlat["UnAuthorizeUserIds"] = request.unAuthorizeUserIds;
    }

    if (!$dara.isNull(request.userMetaShrink)) {
      body["UserMeta"] = request.userMetaShrink;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeInstanceGroupResponse({}));
  }

  /**
   * Adds or removes assigned users for a delivery group. Only users added as assigned users can access cloud applications.
   * 
   * @remarks
   * > After you change assigned users, the selected users receive notification emails. Changes typically take about 2 minutes to take effect on the client.
   * 
   * @param request - AuthorizeInstanceGroupRequest
   * @returns AuthorizeInstanceGroupResponse
   */
  async authorizeInstanceGroup(request: $_model.AuthorizeInstanceGroupRequest): Promise<$_model.AuthorizeInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.authorizeInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Adds or removes authorized users for a specified application deployed in an app instance group. Only authorized users can access the application.
   * 
   * @remarks
   * ## Operation description
   * This operation manages user authorization for an app instance group at the application level. The authorization result applies only to the application specified by AppId and does not affect the authorization relationships of other applications in the app instance group. To authorize users for the entire app instance group, call the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation.
   * ## Before you begin
   * - The app instance group is created, and **the application specified by AppId is deployed in the image used by the app instance group**. Otherwise, the error code `InvalidAppId.NotFound` is returned.
   * - The app instance group **is not added to an active app instance group set**. App instance groups added to a set cannot be authorized individually and must be authorized through the set. Otherwise, the error code `InvalidAppInstanceGroup.AuthorizeBlockedBySet` is returned.
   * - If the workspace to which the app instance group belongs is an AD workspace, **UserMeta must be specified**, the value of `UserMeta.Type` must be `ad`, and the value of `UserMeta.AdDomain` must be the same as the AD domain bound to the workspace.
   * - If the app instance group has been authorized through a user group and mixed authorization of users and user groups is not supported, you cannot authorize individual users. Otherwise, the error code `AuthAppInstanceGroup.MixNotSupported` is returned.
   * ## Parameter description
   * - **Specify at least one of AuthorizeUserIds and UnAuthorizeUserIds**, or specify both. If both are empty, no authorization relationships are changed when you invoke this operation.
   * - When adding authorization, the sum of the current number of authorized users for the application and the number of newly added users cannot exceed the authorized user quota for the application. If the quota is exceeded, the error code `ExceedAppAuthUserQuota` is returned. Removing authorization is not subject to the quota limit.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](https://help.aliyun.com/document_detail/428506.html) or [GetAppInstanceGroup](https://help.aliyun.com/document_detail/600836.html) operation to obtain the app instance group ID (AppInstanceGroupId) and the application IDs of the applications deployed in the app instance group (AppId in the Apps list).
   * 2. Call the [DescribeUsers](https://help.aliyun.com/document_detail/436936.html) operation to obtain the usernames of the users to be authorized or whose authorization is to be removed.
   * 3. Call this operation to complete the authorization change.
   * > After the authorization is changed, the selected users will receive a notification email. Generally, it takes about 2 minutes for the changes to take effect on the terminal.
   * 
   * @param tmpReq - AuthorizeUsersForAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AuthorizeUsersForAppResponse
   */
  async authorizeUsersForAppWithOptions(tmpReq: $_model.AuthorizeUsersForAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AuthorizeUsersForAppResponse> {
    tmpReq.validate();
    let request = new $_model.AuthorizeUsersForAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userMeta)) {
      request.userMetaShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userMeta, "UserMeta", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.authorizeUserIds)) {
      body["AuthorizeUserIds"] = request.authorizeUserIds;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.unAuthorizeUserIds)) {
      body["UnAuthorizeUserIds"] = request.unAuthorizeUserIds;
    }

    if (!$dara.isNull(request.userMetaShrink)) {
      body["UserMeta"] = request.userMetaShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AuthorizeUsersForApp",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AuthorizeUsersForAppResponse>(await this.callApi(params, req, runtime), new $_model.AuthorizeUsersForAppResponse({}));
  }

  /**
   * Adds or removes authorized users for a specified application deployed in an app instance group. Only authorized users can access the application.
   * 
   * @remarks
   * ## Operation description
   * This operation manages user authorization for an app instance group at the application level. The authorization result applies only to the application specified by AppId and does not affect the authorization relationships of other applications in the app instance group. To authorize users for the entire app instance group, call the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation.
   * ## Before you begin
   * - The app instance group is created, and **the application specified by AppId is deployed in the image used by the app instance group**. Otherwise, the error code `InvalidAppId.NotFound` is returned.
   * - The app instance group **is not added to an active app instance group set**. App instance groups added to a set cannot be authorized individually and must be authorized through the set. Otherwise, the error code `InvalidAppInstanceGroup.AuthorizeBlockedBySet` is returned.
   * - If the workspace to which the app instance group belongs is an AD workspace, **UserMeta must be specified**, the value of `UserMeta.Type` must be `ad`, and the value of `UserMeta.AdDomain` must be the same as the AD domain bound to the workspace.
   * - If the app instance group has been authorized through a user group and mixed authorization of users and user groups is not supported, you cannot authorize individual users. Otherwise, the error code `AuthAppInstanceGroup.MixNotSupported` is returned.
   * ## Parameter description
   * - **Specify at least one of AuthorizeUserIds and UnAuthorizeUserIds**, or specify both. If both are empty, no authorization relationships are changed when you invoke this operation.
   * - When adding authorization, the sum of the current number of authorized users for the application and the number of newly added users cannot exceed the authorized user quota for the application. If the quota is exceeded, the error code `ExceedAppAuthUserQuota` is returned. Removing authorization is not subject to the quota limit.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](https://help.aliyun.com/document_detail/428506.html) or [GetAppInstanceGroup](https://help.aliyun.com/document_detail/600836.html) operation to obtain the app instance group ID (AppInstanceGroupId) and the application IDs of the applications deployed in the app instance group (AppId in the Apps list).
   * 2. Call the [DescribeUsers](https://help.aliyun.com/document_detail/436936.html) operation to obtain the usernames of the users to be authorized or whose authorization is to be removed.
   * 3. Call this operation to complete the authorization change.
   * > After the authorization is changed, the selected users will receive a notification email. Generally, it takes about 2 minutes for the changes to take effect on the terminal.
   * 
   * @param request - AuthorizeUsersForAppRequest
   * @returns AuthorizeUsersForAppResponse
   */
  async authorizeUsersForApp(request: $_model.AuthorizeUsersForAppRequest): Promise<$_model.AuthorizeUsersForAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.authorizeUsersForAppWithOptions(request, runtime);
  }

  /**
   * Configures third-party channels for multiple agent runtimes in batches, delivers different channel configurations to different runtimes, and returns the configuration result for each configuration item.
   * 
   * @param request - BatchConfigRuntimeChannelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchConfigRuntimeChannelResponse
   */
  async batchConfigRuntimeChannelWithOptions(request: $_model.BatchConfigRuntimeChannelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchConfigRuntimeChannelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentPlatform)) {
      body["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      body["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.channelConfigs)) {
      body["ChannelConfigs"] = request.channelConfigs;
    }

    if (!$dara.isNull(request.runtimeType)) {
      body["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchConfigRuntimeChannel",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchConfigRuntimeChannelResponse>(await this.callApi(params, req, runtime), new $_model.BatchConfigRuntimeChannelResponse({}));
  }

  /**
   * Configures third-party channels for multiple agent runtimes in batches, delivers different channel configurations to different runtimes, and returns the configuration result for each configuration item.
   * 
   * @param request - BatchConfigRuntimeChannelRequest
   * @returns BatchConfigRuntimeChannelResponse
   */
  async batchConfigRuntimeChannel(request: $_model.BatchConfigRuntimeChannelRequest): Promise<$_model.BatchConfigRuntimeChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchConfigRuntimeChannelWithOptions(request, runtime);
  }

  /**
   * Creates LLM templates in batches.
   * 
   * @remarks
   * You can perform batch model creation for model templates under the model provider template in the Wuying Agent Management Center. You can add multiple models at a time and specify one of them as the default model. Existing models are automatically skipped and are not created again. Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - BatchCreateLlmTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCreateLlmTemplatesResponse
   */
  async batchCreateLlmTemplatesWithOptions(request: $_model.BatchCreateLlmTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCreateLlmTemplatesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.llmTemplateItems)) {
      body["LlmTemplateItems"] = request.llmTemplateItems;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      body["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.providerName)) {
      body["ProviderName"] = request.providerName;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      body["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCreateLlmTemplates",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCreateLlmTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.BatchCreateLlmTemplatesResponse({}));
  }

  /**
   * Creates LLM templates in batches.
   * 
   * @remarks
   * You can perform batch model creation for model templates under the model provider template in the Wuying Agent Management Center. You can add multiple models at a time and specify one of them as the default model. Existing models are automatically skipped and are not created again. Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - BatchCreateLlmTemplatesRequest
   * @returns BatchCreateLlmTemplatesResponse
   */
  async batchCreateLlmTemplates(request: $_model.BatchCreateLlmTemplatesRequest): Promise<$_model.BatchCreateLlmTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCreateLlmTemplatesWithOptions(request, runtime);
  }

  /**
   * Creates a custom image based on an existing image and starts an image creation task.
   * 
   * @remarks
   * Before you call this operation, make sure that the parent image is available and an available image distribution record exists in the creation region.
   * 1. Call ListImage to obtain the parent image ID.
   * 2. Specify the creation mode, cloud disk capacity, and resource type, and then call this operation.
   * 3. Save the returned ImageId, VersionId, and TaskId.
   * 4. Call GetTask to query the creation progress. **A successful request does not indicate that the image creation is complete.**
   * 
   * @param tmpReq - BuilderImageByParentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BuilderImageByParentResponse
   */
  async builderImageByParentWithOptions(tmpReq: $_model.BuilderImageByParentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BuilderImageByParentResponse> {
    tmpReq.validate();
    let request = new $_model.BuilderImageByParentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.propertyMap)) {
      request.propertyMapShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.propertyMap, "PropertyMap", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.dataDiskSize)) {
      body["DataDiskSize"] = request.dataDiskSize;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.distro)) {
      body["Distro"] = request.distro;
    }

    if (!$dara.isNull(request.driverIdList)) {
      body["DriverIdList"] = request.driverIdList;
    }

    if (!$dara.isNull(request.imageCreateMode)) {
      body["ImageCreateMode"] = request.imageCreateMode;
    }

    if (!$dara.isNull(request.imageName)) {
      body["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.language)) {
      body["Language"] = request.language;
    }

    if (!$dara.isNull(request.nodeInstanceType)) {
      body["NodeInstanceType"] = request.nodeInstanceType;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.packageType)) {
      body["PackageType"] = request.packageType;
    }

    if (!$dara.isNull(request.parentImageId)) {
      body["ParentImageId"] = request.parentImageId;
    }

    if (!$dara.isNull(request.performanceType)) {
      body["PerformanceType"] = request.performanceType;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.propertyMapShrink)) {
      body["PropertyMap"] = request.propertyMapShrink;
    }

    if (!$dara.isNull(request.resourceList)) {
      body["ResourceList"] = request.resourceList;
    }

    if (!$dara.isNull(request.runMode)) {
      body["RunMode"] = request.runMode;
    }

    if (!$dara.isNull(request.sourceRegion)) {
      body["SourceRegion"] = request.sourceRegion;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      body["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.vSwitchIdList)) {
      body["VSwitchIdList"] = request.vSwitchIdList;
    }

    if (!$dara.isNull(request.versionName)) {
      body["VersionName"] = request.versionName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BuilderImageByParent",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BuilderImageByParentResponse>(await this.callApi(params, req, runtime), new $_model.BuilderImageByParentResponse({}));
  }

  /**
   * Creates a custom image based on an existing image and starts an image creation task.
   * 
   * @remarks
   * Before you call this operation, make sure that the parent image is available and an available image distribution record exists in the creation region.
   * 1. Call ListImage to obtain the parent image ID.
   * 2. Specify the creation mode, cloud disk capacity, and resource type, and then call this operation.
   * 3. Save the returned ImageId, VersionId, and TaskId.
   * 4. Call GetTask to query the creation progress. **A successful request does not indicate that the image creation is complete.**
   * 
   * @param request - BuilderImageByParentRequest
   * @returns BuilderImageByParentResponse
   */
  async builderImageByParent(request: $_model.BuilderImageByParentRequest): Promise<$_model.BuilderImageByParentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.builderImageByParentWithOptions(request, runtime);
  }

  /**
   * Clears the memory of a specified agent instance.
   * 
   * @remarks
   * Call `ListAgentInstanceMemory` to query the target instance ID and the associated user. **Verify the instance and user before clearing the memory.**
   * 
   * @param request - ClearAgentInstanceMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ClearAgentInstanceMemoryResponse
   */
  async clearAgentInstanceMemoryWithOptions(request: $_model.ClearAgentInstanceMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ClearAgentInstanceMemoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentInstanceId)) {
      body["AgentInstanceId"] = request.agentInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ClearAgentInstanceMemory",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ClearAgentInstanceMemoryResponse>(await this.callApi(params, req, runtime), new $_model.ClearAgentInstanceMemoryResponse({}));
  }

  /**
   * Clears the memory of a specified agent instance.
   * 
   * @remarks
   * Call `ListAgentInstanceMemory` to query the target instance ID and the associated user. **Verify the instance and user before clearing the memory.**
   * 
   * @param request - ClearAgentInstanceMemoryRequest
   * @returns ClearAgentInstanceMemoryResponse
   */
  async clearAgentInstanceMemory(request: $_model.ClearAgentInstanceMemoryRequest): Promise<$_model.ClearAgentInstanceMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.clearAgentInstanceMemoryWithOptions(request, runtime);
  }

  /**
   * Configures the model group for a resource group.
   * 
   * @remarks
   * You can assign a model group to the resource group to which agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent in the WUYING Agent Management Center belong. The assigned model group serves as the inference engine for agents in the resource group to execute tasks.
   * If an agent runtime is configured with a model group and its resource group is also configured with a model group, the model group bound to the resource group takes effect. That is, the resource group settings take precedence over the agent runtime settings.
   * **Before you begin**
   * - The ResourceGroupId parameter in this operation specifically refers to the WUYING Enterprise Edition resource group ID, which starts with rg-. This resource group is managed by the WUYING Enterprise Edition control service and must be created before you deploy agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent. You do not need to and cannot create it by using the API of this service. Although the account-level resource group ID in Alibaba Cloud Resource Manager also starts with rg-, it does not belong to WUYING resource groups and cannot be passed as this parameter.
   * - Before you call this operation, obtain an existing WUYING resource group ID by using one of the following methods:
   *   - Call the DescribeResourceGroups operation of WUYING Cloud Desktop eds-user (API version 2021-03-08). The ResourceGroup[].ResourceGroupId field in the response is the resource group ID required for this parameter. You can set the ResourceClassification request parameter to DesktopAgent and filter agent resource groups by AgentType (JVSClaw or HermesAgent). The AliyunResourceGroupId field in the response is the resource group ID of Alibaba Cloud Resource Manager and cannot be used in this operation.
   *   - Call the GetRuntimeModelConfig operation of this service. The Data.ResourceGroupId field in the response is the WUYING resource group ID to which the specified agent runtime currently belongs. If the runtime does not belong to any resource group, this field is null.
   *   - When you call the ListDesktopAgentRuntime operation of this service, you can use the ResourceGroupId request parameter to filter agent runtimes by resource group to confirm which runtimes are included in a specific resource group.
   * - The ListModelTemplateResourceGroup operation returns only the resource groups that have been authorized for a specified model group. It cannot be used to discover resource groups that have not been authorized for any model group.
   * Make sure that you are fully familiar with the operations and usage of the WUYING Agent Management Center before you use this operation.
   * 
   * @param request - ConfigResourceGroupModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigResourceGroupModelTemplateResponse
   */
  async configResourceGroupModelTemplateWithOptions(request: $_model.ConfigResourceGroupModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigResourceGroupModelTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      body["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigResourceGroupModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigResourceGroupModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ConfigResourceGroupModelTemplateResponse({}));
  }

  /**
   * Configures the model group for a resource group.
   * 
   * @remarks
   * You can assign a model group to the resource group to which agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent in the WUYING Agent Management Center belong. The assigned model group serves as the inference engine for agents in the resource group to execute tasks.
   * If an agent runtime is configured with a model group and its resource group is also configured with a model group, the model group bound to the resource group takes effect. That is, the resource group settings take precedence over the agent runtime settings.
   * **Before you begin**
   * - The ResourceGroupId parameter in this operation specifically refers to the WUYING Enterprise Edition resource group ID, which starts with rg-. This resource group is managed by the WUYING Enterprise Edition control service and must be created before you deploy agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent. You do not need to and cannot create it by using the API of this service. Although the account-level resource group ID in Alibaba Cloud Resource Manager also starts with rg-, it does not belong to WUYING resource groups and cannot be passed as this parameter.
   * - Before you call this operation, obtain an existing WUYING resource group ID by using one of the following methods:
   *   - Call the DescribeResourceGroups operation of WUYING Cloud Desktop eds-user (API version 2021-03-08). The ResourceGroup[].ResourceGroupId field in the response is the resource group ID required for this parameter. You can set the ResourceClassification request parameter to DesktopAgent and filter agent resource groups by AgentType (JVSClaw or HermesAgent). The AliyunResourceGroupId field in the response is the resource group ID of Alibaba Cloud Resource Manager and cannot be used in this operation.
   *   - Call the GetRuntimeModelConfig operation of this service. The Data.ResourceGroupId field in the response is the WUYING resource group ID to which the specified agent runtime currently belongs. If the runtime does not belong to any resource group, this field is null.
   *   - When you call the ListDesktopAgentRuntime operation of this service, you can use the ResourceGroupId request parameter to filter agent runtimes by resource group to confirm which runtimes are included in a specific resource group.
   * - The ListModelTemplateResourceGroup operation returns only the resource groups that have been authorized for a specified model group. It cannot be used to discover resource groups that have not been authorized for any model group.
   * Make sure that you are fully familiar with the operations and usage of the WUYING Agent Management Center before you use this operation.
   * 
   * @param request - ConfigResourceGroupModelTemplateRequest
   * @returns ConfigResourceGroupModelTemplateResponse
   */
  async configResourceGroupModelTemplate(request: $_model.ConfigResourceGroupModelTemplateRequest): Promise<$_model.ConfigResourceGroupModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configResourceGroupModelTemplateWithOptions(request, runtime);
  }

  /**
   * Configures third-party channels for agent runtimes.
   * 
   * @remarks
   * You can configure third-party channels for agent runtime resources such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center. These channels serve as extended agent communication methods in addition to the AgentIM channel.
   * Before you call this operation, make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - ConfigRuntimeChannelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigRuntimeChannelResponse
   */
  async configRuntimeChannelWithOptions(request: $_model.ConfigRuntimeChannelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigRuntimeChannelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentPlatform)) {
      body["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      body["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.code)) {
      body["Code"] = request.code;
    }

    if (!$dara.isNull(request.config)) {
      body["Config"] = request.config;
    }

    if (!$dara.isNull(request.configMode)) {
      body["ConfigMode"] = request.configMode;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.runtimeIds)) {
      body["RuntimeIds"] = request.runtimeIds;
    }

    if (!$dara.isNull(request.runtimeType)) {
      body["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigRuntimeChannel",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigRuntimeChannelResponse>(await this.callApi(params, req, runtime), new $_model.ConfigRuntimeChannelResponse({}));
  }

  /**
   * Configures third-party channels for agent runtimes.
   * 
   * @remarks
   * You can configure third-party channels for agent runtime resources such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center. These channels serve as extended agent communication methods in addition to the AgentIM channel.
   * Before you call this operation, make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - ConfigRuntimeChannelRequest
   * @returns ConfigRuntimeChannelResponse
   */
  async configRuntimeChannel(request: $_model.ConfigRuntimeChannelRequest): Promise<$_model.ConfigRuntimeChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configRuntimeChannelWithOptions(request, runtime);
  }

  /**
   * Configures the model group for agent runtime resources.
   * 
   * @remarks
   * You can authorize model groups for agent runtime resources such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center to serve as inference engines for agent task execution.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - ConfigRuntimeModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigRuntimeModelTemplateResponse
   */
  async configRuntimeModelTemplateWithOptions(request: $_model.ConfigRuntimeModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigRuntimeModelTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      body["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.runtimeIds)) {
      body["RuntimeIds"] = request.runtimeIds;
    }

    if (!$dara.isNull(request.runtimeType)) {
      body["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigRuntimeModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigRuntimeModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ConfigRuntimeModelTemplateResponse({}));
  }

  /**
   * Configures the model group for agent runtime resources.
   * 
   * @remarks
   * You can authorize model groups for agent runtime resources such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center to serve as inference engines for agent task execution.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - ConfigRuntimeModelTemplateRequest
   * @returns ConfigRuntimeModelTemplateResponse
   */
  async configRuntimeModelTemplate(request: $_model.ConfigRuntimeModelTemplateRequest): Promise<$_model.ConfigRuntimeModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configRuntimeModelTemplateWithOptions(request, runtime);
  }

  /**
   * Creates an application and binds the application to a specified image version.
   * 
   * @remarks
   * Only custom images and community images manageable by the current account are supported. If VersionId is omitted, the current active version of the image is used. If specified, it must belong to the image corresponding to ImageId.
   * Call ListImage first to select an image. After creation, save the returned AppId, AppVersionId, ImageId, and VersionId. To dissociate the application, call UnbindApp.
   * 
   * @param request - CreateAndBindAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAndBindAppResponse
   */
  async createAndBindAppWithOptions(request: $_model.CreateAndBindAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAndBindAppResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appIconUrl)) {
      body["AppIconUrl"] = request.appIconUrl;
    }

    if (!$dara.isNull(request.appName)) {
      body["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.originAppType)) {
      body["OriginAppType"] = request.originAppType;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    if (!$dara.isNull(request.urlSuffix)) {
      body["UrlSuffix"] = request.urlSuffix;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAndBindApp",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAndBindAppResponse>(await this.callApi(params, req, runtime), new $_model.CreateAndBindAppResponse({}));
  }

  /**
   * Creates an application and binds the application to a specified image version.
   * 
   * @remarks
   * Only custom images and community images manageable by the current account are supported. If VersionId is omitted, the current active version of the image is used. If specified, it must belong to the image corresponding to ImageId.
   * Call ListImage first to select an image. After creation, save the returned AppId, AppVersionId, ImageId, and VersionId. To dissociate the application, call UnbindApp.
   * 
   * @param request - CreateAndBindAppRequest
   * @returns CreateAndBindAppResponse
   */
  async createAndBindApp(request: $_model.CreateAndBindAppRequest): Promise<$_model.CreateAndBindAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAndBindAppWithOptions(request, runtime);
  }

  /**
   * Creates a delivery group.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the [billing and pricing](https://help.aliyun.com/document_detail/426039.html) of WUYING CloudApp.
   * A delivery group is a logical grouping for delivering cloud applications to end users. It includes the underlying cloud application resources, images that contain cloud applications, resource management policies, and user allocation settings. For details, see [Publish a delivery group](https://help.aliyun.com/document_detail/426046.html).
   * 
   * @param tmpReq - CreateAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAppInstanceGroupResponse
   */
  async createAppInstanceGroupWithOptions(tmpReq: $_model.CreateAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAppInstanceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAppInstanceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.network)) {
      request.networkShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.network, "Network", "json");
    }

    if (!$dara.isNull(tmpReq.nodePool)) {
      request.nodePoolShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodePool, "NodePool", "json");
    }

    if (!$dara.isNull(tmpReq.runtimePolicy)) {
      request.runtimePolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.runtimePolicy, "RuntimePolicy", "json");
    }

    if (!$dara.isNull(tmpReq.securityPolicy)) {
      request.securityPolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.securityPolicy, "SecurityPolicy", "json");
    }

    if (!$dara.isNull(tmpReq.storagePolicy)) {
      request.storagePolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.storagePolicy, "StoragePolicy", "json");
    }

    if (!$dara.isNull(tmpReq.userDefinePolicy)) {
      request.userDefinePolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userDefinePolicy, "UserDefinePolicy", "json");
    }

    if (!$dara.isNull(tmpReq.userInfo)) {
      request.userInfoShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userInfo, "UserInfo", "json");
    }

    if (!$dara.isNull(tmpReq.videoPolicy)) {
      request.videoPolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.videoPolicy, "VideoPolicy", "json");
    }

    let query = { };
    if (!$dara.isNull(request.userDefinePolicyShrink)) {
      query["UserDefinePolicy"] = request.userDefinePolicyShrink;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appCenterImageId)) {
      body["AppCenterImageId"] = request.appCenterImageId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      body["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.appPackageType)) {
      body["AppPackageType"] = request.appPackageType;
    }

    if (!$dara.isNull(request.appPolicyId)) {
      body["AppPolicyId"] = request.appPolicyId;
    }

    if (!$dara.isNull(request.authMode)) {
      body["AuthMode"] = request.authMode;
    }

    if (!$dara.isNull(request.autoPay)) {
      body["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.chargeResourceMode)) {
      body["ChargeResourceMode"] = request.chargeResourceMode;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.clusterId)) {
      body["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.networkShrink)) {
      body["Network"] = request.networkShrink;
    }

    if (!$dara.isNull(request.nodePoolShrink)) {
      body["NodePool"] = request.nodePoolShrink;
    }

    if (!$dara.isNull(request.period)) {
      body["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      body["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.preOpenAppId)) {
      body["PreOpenAppId"] = request.preOpenAppId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.promotionId)) {
      body["PromotionId"] = request.promotionId;
    }

    if (!$dara.isNull(request.runtimePolicyShrink)) {
      body["RuntimePolicy"] = request.runtimePolicyShrink;
    }

    if (!$dara.isNull(request.securityPolicyShrink)) {
      body["SecurityPolicy"] = request.securityPolicyShrink;
    }

    if (!$dara.isNull(request.sessionTimeout)) {
      body["SessionTimeout"] = request.sessionTimeout;
    }

    if (!$dara.isNull(request.storagePolicyShrink)) {
      body["StoragePolicy"] = request.storagePolicyShrink;
    }

    if (!$dara.isNull(request.subPayType)) {
      body["SubPayType"] = request.subPayType;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      body["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.userInfoShrink)) {
      body["UserInfo"] = request.userInfoShrink;
    }

    if (!$dara.isNull(request.users)) {
      body["Users"] = request.users;
    }

    if (!$dara.isNull(request.videoPolicyShrink)) {
      body["VideoPolicy"] = request.videoPolicyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateAppInstanceGroupResponse({}));
  }

  /**
   * Creates a delivery group.
   * 
   * @remarks
   * Before you call this operation, make sure that you fully understand the [billing and pricing](https://help.aliyun.com/document_detail/426039.html) of WUYING CloudApp.
   * A delivery group is a logical grouping for delivering cloud applications to end users. It includes the underlying cloud application resources, images that contain cloud applications, resource management policies, and user allocation settings. For details, see [Publish a delivery group](https://help.aliyun.com/document_detail/426046.html).
   * 
   * @param request - CreateAppInstanceGroupRequest
   * @returns CreateAppInstanceGroupResponse
   */
  async createAppInstanceGroup(request: $_model.CreateAppInstanceGroupRequest): Promise<$_model.CreateAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Creates a cloud browser group billed by monthly active users (MAU).
   * 
   * @remarks
   * ## Prerequisites
   * - Prepare an available office network, image, and specifications in the target business region, and ensure that the account has the corresponding browser configurations and resource quotas.
   * - Specify CloudBrowserName and BizRegionId. You must set OsType to Windows.
   * - The authorized users must be created in advance and match the account type. The authorized user groups must belong to the current account and match the account type of the office network.
   * - **Users and UserGroupIds cannot be specified at the same time.**
   * ## MAU billing parameters
   * - Set ChargeType to PostPaid.
   * - **You must explicitly set SubPayType to mau. Omitting this parameter does not enable MAU billing.**
   * - Set ChargeResourceMode to AppInstance.
   * - You do not need to specify Period, PeriodUnit, AppPackageType, AutoPay, AutoRenew, or NodePool.
   * ## Post-call processing
   * **A successful API response does not indicate that the browser resources are ready.** After creation, query the status of the browser group and use it only after confirming that it is connectable.
   * This operation creates a new cloud browser group. You do not need to create a delivery group in advance.
   * ## Example descriptions
   * Field examples are provided only to demonstrate data formats. They do not indicate that the parameter is required or supported in the current invoke scenario, nor do they represent default values or upper limits.
   * **For parameters and sub-fields annotated as "You do not need to specify" or "Not supported" in the metric descriptions, omit them when you invoke this operation, even if example values are listed.** Do not include these examples in your request, and do not pass the hyphen (-) character. For parameters that are supported in the current scenario, replace the resource identity with the actual values under the current account.
   * 
   * @param tmpReq - CreateBrowserInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBrowserInstanceGroupResponse
   */
  async createBrowserInstanceGroupWithOptions(tmpReq: $_model.CreateBrowserInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBrowserInstanceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.CreateBrowserInstanceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.browserConfig)) {
      request.browserConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.browserConfig, "BrowserConfig", "json");
    }

    if (!$dara.isNull(tmpReq.network)) {
      request.networkShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.network, "Network", "json");
    }

    if (!$dara.isNull(tmpReq.nodePool)) {
      request.nodePoolShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodePool, "NodePool", "json");
    }

    if (!$dara.isNull(tmpReq.policy)) {
      request.policyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.policy, "Policy", "json");
    }

    if (!$dara.isNull(tmpReq.securityPolicy)) {
      request.securityPolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.securityPolicy, "SecurityPolicy", "json");
    }

    if (!$dara.isNull(tmpReq.storagePolicy)) {
      request.storagePolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.storagePolicy, "StoragePolicy", "json");
    }

    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "Tag", "json");
    }

    if (!$dara.isNull(tmpReq.timers)) {
      request.timersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.timers, "Timers", "json");
    }

    if (!$dara.isNull(tmpReq.userInfo)) {
      request.userInfoShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userInfo, "UserInfo", "json");
    }

    if (!$dara.isNull(tmpReq.users)) {
      request.usersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.users, "Users", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appPackageType)) {
      body["AppPackageType"] = request.appPackageType;
    }

    if (!$dara.isNull(request.authNotificationEnabled)) {
      body["AuthNotificationEnabled"] = request.authNotificationEnabled;
    }

    if (!$dara.isNull(request.autoPay)) {
      body["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.browserConfigShrink)) {
      body["BrowserConfig"] = request.browserConfigShrink;
    }

    if (!$dara.isNull(request.chargeResourceMode)) {
      body["ChargeResourceMode"] = request.chargeResourceMode;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.cloudBrowserName)) {
      body["CloudBrowserName"] = request.cloudBrowserName;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.maxAmount)) {
      body["MaxAmount"] = request.maxAmount;
    }

    if (!$dara.isNull(request.networkShrink)) {
      body["Network"] = request.networkShrink;
    }

    if (!$dara.isNull(request.nodePoolShrink)) {
      body["NodePool"] = request.nodePoolShrink;
    }

    if (!$dara.isNull(request.osType)) {
      body["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.period)) {
      body["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      body["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.policyShrink)) {
      body["Policy"] = request.policyShrink;
    }

    if (!$dara.isNull(request.promotionId)) {
      body["PromotionId"] = request.promotionId;
    }

    if (!$dara.isNull(request.securityPolicyShrink)) {
      body["SecurityPolicy"] = request.securityPolicyShrink;
    }

    if (!$dara.isNull(request.storagePolicyShrink)) {
      body["StoragePolicy"] = request.storagePolicyShrink;
    }

    if (!$dara.isNull(request.subPayType)) {
      body["SubPayType"] = request.subPayType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      body["Tag"] = request.tagShrink;
    }

    if (!$dara.isNull(request.timersShrink)) {
      body["Timers"] = request.timersShrink;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      body["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.userInfoShrink)) {
      body["UserInfo"] = request.userInfoShrink;
    }

    if (!$dara.isNull(request.usersShrink)) {
      body["Users"] = request.usersShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBrowserInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBrowserInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateBrowserInstanceGroupResponse({}));
  }

  /**
   * Creates a cloud browser group billed by monthly active users (MAU).
   * 
   * @remarks
   * ## Prerequisites
   * - Prepare an available office network, image, and specifications in the target business region, and ensure that the account has the corresponding browser configurations and resource quotas.
   * - Specify CloudBrowserName and BizRegionId. You must set OsType to Windows.
   * - The authorized users must be created in advance and match the account type. The authorized user groups must belong to the current account and match the account type of the office network.
   * - **Users and UserGroupIds cannot be specified at the same time.**
   * ## MAU billing parameters
   * - Set ChargeType to PostPaid.
   * - **You must explicitly set SubPayType to mau. Omitting this parameter does not enable MAU billing.**
   * - Set ChargeResourceMode to AppInstance.
   * - You do not need to specify Period, PeriodUnit, AppPackageType, AutoPay, AutoRenew, or NodePool.
   * ## Post-call processing
   * **A successful API response does not indicate that the browser resources are ready.** After creation, query the status of the browser group and use it only after confirming that it is connectable.
   * This operation creates a new cloud browser group. You do not need to create a delivery group in advance.
   * ## Example descriptions
   * Field examples are provided only to demonstrate data formats. They do not indicate that the parameter is required or supported in the current invoke scenario, nor do they represent default values or upper limits.
   * **For parameters and sub-fields annotated as "You do not need to specify" or "Not supported" in the metric descriptions, omit them when you invoke this operation, even if example values are listed.** Do not include these examples in your request, and do not pass the hyphen (-) character. For parameters that are supported in the current scenario, replace the resource identity with the actual values under the current account.
   * 
   * @param request - CreateBrowserInstanceGroupRequest
   * @returns CreateBrowserInstanceGroupResponse
   */
  async createBrowserInstanceGroup(request: $_model.CreateBrowserInstanceGroupRequest): Promise<$_model.CreateBrowserInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBrowserInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Creates an asynchronous export task to export the WUYING server list, user usage report, cloud browser bookmarks, or URL whitelist.
   * 
   * @remarks
   * This operation creates an export task and returns the task ID and initial status. The exported file is not returned synchronously.
   * After the task is created, save TaskId and call DescribeExportTasks to query the task status and progress. The recommended polling interval is 5 to 10 seconds. When the status is FINISHED, use the DownloadUrl in the latest query result to download the XLSX file. When the status is FAILED, check ErrorMsg and stop polling.
   * The task is valid for 24 hours after creation. The download URL has an independent signature validity period of up to 1 hour, which does not exceed the remaining validity period of the task. Query the latest URL before downloading. You cannot obtain a valid download URL after the task expires.
   * The WUYING server list export only accepts the filter fields listed in QueryParamJson. Pagination is controlled by the server. A single task can export up to 100,000 records. The cloud browser bookmarks and URL whitelist exports export the complete list of the target delivery group. This is not affected by the list search terms or the current page. The ownership and product type of the delivery group are verified before execution. Data is read in pages during execution, and no consistent snapshot is provided. A successful creation does not guarantee that subsequent verification, query, or file generation will succeed.
   * 
   * @param request - CreateExportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExportTaskResponse
   */
  async createExportTaskWithOptions(request: $_model.CreateExportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExportTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.exportFields)) {
      body["ExportFields"] = request.exportFields;
    }

    if (!$dara.isNull(request.queryParamJson)) {
      body["QueryParamJson"] = request.queryParamJson;
    }

    if (!$dara.isNull(request.taskType)) {
      body["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExportTask",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExportTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateExportTaskResponse({}));
  }

  /**
   * Creates an asynchronous export task to export the WUYING server list, user usage report, cloud browser bookmarks, or URL whitelist.
   * 
   * @remarks
   * This operation creates an export task and returns the task ID and initial status. The exported file is not returned synchronously.
   * After the task is created, save TaskId and call DescribeExportTasks to query the task status and progress. The recommended polling interval is 5 to 10 seconds. When the status is FINISHED, use the DownloadUrl in the latest query result to download the XLSX file. When the status is FAILED, check ErrorMsg and stop polling.
   * The task is valid for 24 hours after creation. The download URL has an independent signature validity period of up to 1 hour, which does not exceed the remaining validity period of the task. Query the latest URL before downloading. You cannot obtain a valid download URL after the task expires.
   * The WUYING server list export only accepts the filter fields listed in QueryParamJson. Pagination is controlled by the server. A single task can export up to 100,000 records. The cloud browser bookmarks and URL whitelist exports export the complete list of the target delivery group. This is not affected by the list search terms or the current page. The ownership and product type of the delivery group are verified before execution. Data is read in pages during execution, and no consistent snapshot is provided. A successful creation does not guarantee that subsequent verification, query, or file generation will succeed.
   * 
   * @param request - CreateExportTaskRequest
   * @returns CreateExportTaskResponse
   */
  async createExportTask(request: $_model.CreateExportTaskRequest): Promise<$_model.CreateExportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createExportTaskWithOptions(request, runtime);
  }

  /**
   * Creates a custom image from a deployed WUYING instance to quickly create more WUYING instances with the same configurations and avoid repeated environment configurations.
   * 
   * @param request - CreateImageByInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageByInstanceResponse
   */
  async createImageByInstanceWithOptions(request: $_model.CreateImageByInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageByInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.tagList)) {
      query["TagList"] = request.tagList;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoCleanUserdata)) {
      body["AutoCleanUserdata"] = request.autoCleanUserdata;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.copyProfile)) {
      body["CopyProfile"] = request.copyProfile;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.diskType)) {
      body["DiskType"] = request.diskType;
    }

    if (!$dara.isNull(request.imageName)) {
      body["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceType)) {
      body["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.subInstanceId)) {
      body["SubInstanceId"] = request.subInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageByInstance",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageByInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageByInstanceResponse({}));
  }

  /**
   * Creates a custom image from a deployed WUYING instance to quickly create more WUYING instances with the same configurations and avoid repeated environment configurations.
   * 
   * @param request - CreateImageByInstanceRequest
   * @returns CreateImageByInstanceResponse
   */
  async createImageByInstance(request: $_model.CreateImageByInstanceRequest): Promise<$_model.CreateImageByInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageByInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a new image by debugging a delivery group.
   * 
   * @param request - CreateImageFromAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateImageFromAppInstanceGroupResponse
   */
  async createImageFromAppInstanceGroupWithOptions(request: $_model.CreateImageFromAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateImageFromAppInstanceGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appCenterImageName)) {
      body["AppCenterImageName"] = request.appCenterImageName;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateImageFromAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateImageFromAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateImageFromAppInstanceGroupResponse({}));
  }

  /**
   * Creates a new image by debugging a delivery group.
   * 
   * @param request - CreateImageFromAppInstanceGroupRequest
   * @returns CreateImageFromAppInstanceGroupResponse
   */
  async createImageFromAppInstanceGroup(request: $_model.CreateImageFromAppInstanceGroupRequest): Promise<$_model.CreateImageFromAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createImageFromAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Creates a model creation provider template.
   * 
   * @remarks
   * You can create a model creation provider template under the model templates in the Wuying Agent Management Center to configure the connection information and keys for model services (such as Alibaba Cloud Bailian, Token Plan, and Moonshot) that agents can invoke. The created model provider template is automatically associated with the specified model template. Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you use this operation.
   * 
   * @param request - CreateModelProviderTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateModelProviderTemplateResponse
   */
  async createModelProviderTemplateWithOptions(request: $_model.CreateModelProviderTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateModelProviderTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableWuyingProxy)) {
      query["EnableWuyingProxy"] = request.enableWuyingProxy;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.providerName)) {
      query["ProviderName"] = request.providerName;
    }

    if (!$dara.isNull(request.providerType)) {
      query["ProviderType"] = request.providerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateModelProviderTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateModelProviderTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateModelProviderTemplateResponse({}));
  }

  /**
   * Creates a model creation provider template.
   * 
   * @remarks
   * You can create a model creation provider template under the model templates in the Wuying Agent Management Center to configure the connection information and keys for model services (such as Alibaba Cloud Bailian, Token Plan, and Moonshot) that agents can invoke. The created model provider template is automatically associated with the specified model template. Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you use this operation.
   * 
   * @param request - CreateModelProviderTemplateRequest
   * @returns CreateModelProviderTemplateResponse
   */
  async createModelProviderTemplate(request: $_model.CreateModelProviderTemplateRequest): Promise<$_model.CreateModelProviderTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createModelProviderTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a template for model creation.
   * 
   * @remarks
   * You can create a model creation group in the Wuying Agent Management Center to manage the model service providers and model scopes that can be invoked by agents. After creation, you can attach the model creation group to a cloud computer as the inference engine configuration for agents to execute nodes. Ensure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this API operation.
   * 
   * @param request - CreateModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateModelTemplateResponse
   */
  async createModelTemplateWithOptions(request: $_model.CreateModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateModelTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.refScope)) {
      query["RefScope"] = request.refScope;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateModelTemplateResponse({}));
  }

  /**
   * Creates a template for model creation.
   * 
   * @remarks
   * You can create a model creation group in the Wuying Agent Management Center to manage the model service providers and model scopes that can be invoked by agents. After creation, you can attach the model creation group to a cloud computer as the inference engine configuration for agents to execute nodes. Ensure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this API operation.
   * 
   * @param request - CreateModelTemplateRequest
   * @returns CreateModelTemplateResponse
   */
  async createModelTemplate(request: $_model.CreateModelTemplateRequest): Promise<$_model.CreateModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createModelTemplateWithOptions(request, runtime);
  }

  /**
   * Creates one or more workstations.
   * 
   * @remarks
   * Creates one or more workstations.
   * ### Before you begin
   * 1. Determine the region for the workstation and specify BizRegionId. You can call [ListZones](~~ListZones~~) to query the zones in the region. This operation does not return the office network ID.
   * 2. Call [ListImage](~~ListImage~~) to query the images applicable to the target workstation and obtain the ImageId.
   * 3. Call [ListNodeInstanceType](~~ListNodeInstanceType~~) to query the workstation specifications available for purchase in the target region, obtain the ServerInstanceType, and confirm that the specification supports the selected billing method.
   * 4. To specify an office network, specify an available OfficeSiteId for the current account in the target region. If this parameter is not specified, the service attempts to reuse or create a default office network. Prepare a workstation logon password Password that meets the requirements. The image ID, specification, and office network ID cannot be used interchangeably.
   * ### Billing parameters
   * - To use the subscription billing method, set ChargeType to PrePaid and specify both Period and PeriodUnit. Set SubPayType to prePaid. If SubPayType is not specified, the system selects the corresponding value based on the billing type.
   * - The combination of Period and PeriodUnit indicates the subscription duration. For example, 1 and Month indicate a subscription duration of one month. The available subscription periods must comply with the sales rules of the target workstation specification.
   * ### Creation results and subsequent operations
   * **A returned workstation ID does not indicate that the resource has been created.** If AutoPay is set to false and the order has not been paid, the returned WuyingServerIdList contains the workstation IDs pre-allocated for this order, and the actual workstations have not been created. Pay the order corresponding to OrderId first, and then call [ListWuyingServer](~~ListWuyingServer~~) to query the resources and their status. Do not use the IDs to perform deletion or other resource operations before the resources are actually created.
   * To associate the workstation with a virtual node pool, you must prepare an existing VirtualNodePoolId under the current account. This operation only associates the workstation with an existing node pool and does not create a virtual node pool.
   * 
   * @param tmpReq - CreateWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWuyingServerResponse
   */
  async createWuyingServerWithOptions(tmpReq: $_model.CreateWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWuyingServerResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWuyingServerShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.modelConfig)) {
      request.modelConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelConfig, "ModelConfig", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.amount)) {
      body["Amount"] = request.amount;
    }

    if (!$dara.isNull(request.autoPay)) {
      body["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.bandwidth)) {
      body["Bandwidth"] = request.bandwidth;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataDisk)) {
      bodyFlat["DataDisk"] = request.dataDisk;
    }

    if (!$dara.isNull(request.erdmaEnabled)) {
      body["ErdmaEnabled"] = request.erdmaEnabled;
    }

    if (!$dara.isNull(request.gpuDriverVersion)) {
      body["GpuDriverVersion"] = request.gpuDriverVersion;
    }

    if (!$dara.isNull(request.hostName)) {
      body["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.idempotenceToken)) {
      body["IdempotenceToken"] = request.idempotenceToken;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.maxPrice)) {
      body["MaxPrice"] = request.maxPrice;
    }

    if (!$dara.isNull(request.modelConfigShrink)) {
      body["ModelConfig"] = request.modelConfigShrink;
    }

    if (!$dara.isNull(request.networkStrategyType)) {
      body["NetworkStrategyType"] = request.networkStrategyType;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.password)) {
      body["Password"] = request.password;
    }

    if (!$dara.isNull(request.period)) {
      body["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      body["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.promotionId)) {
      body["PromotionId"] = request.promotionId;
    }

    if (!$dara.isNull(request.savingPlanId)) {
      body["SavingPlanId"] = request.savingPlanId;
    }

    if (!$dara.isNull(request.serverInstanceType)) {
      body["ServerInstanceType"] = request.serverInstanceType;
    }

    if (!$dara.isNull(request.serverPortRange)) {
      body["ServerPortRange"] = request.serverPortRange;
    }

    if (!$dara.isNull(request.subPayType)) {
      body["SubPayType"] = request.subPayType;
    }

    if (!$dara.isNull(request.systemDiskCategory)) {
      body["SystemDiskCategory"] = request.systemDiskCategory;
    }

    if (!$dara.isNull(request.systemDiskPerformanceLevel)) {
      body["SystemDiskPerformanceLevel"] = request.systemDiskPerformanceLevel;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      body["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.vSwitchIds)) {
      body["VSwitchIds"] = request.vSwitchIds;
    }

    if (!$dara.isNull(request.virtualNodePoolId)) {
      body["VirtualNodePoolId"] = request.virtualNodePoolId;
    }

    if (!$dara.isNull(request.wuyingServerName)) {
      body["WuyingServerName"] = request.wuyingServerName;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.CreateWuyingServerResponse({}));
  }

  /**
   * Creates one or more workstations.
   * 
   * @remarks
   * Creates one or more workstations.
   * ### Before you begin
   * 1. Determine the region for the workstation and specify BizRegionId. You can call [ListZones](~~ListZones~~) to query the zones in the region. This operation does not return the office network ID.
   * 2. Call [ListImage](~~ListImage~~) to query the images applicable to the target workstation and obtain the ImageId.
   * 3. Call [ListNodeInstanceType](~~ListNodeInstanceType~~) to query the workstation specifications available for purchase in the target region, obtain the ServerInstanceType, and confirm that the specification supports the selected billing method.
   * 4. To specify an office network, specify an available OfficeSiteId for the current account in the target region. If this parameter is not specified, the service attempts to reuse or create a default office network. Prepare a workstation logon password Password that meets the requirements. The image ID, specification, and office network ID cannot be used interchangeably.
   * ### Billing parameters
   * - To use the subscription billing method, set ChargeType to PrePaid and specify both Period and PeriodUnit. Set SubPayType to prePaid. If SubPayType is not specified, the system selects the corresponding value based on the billing type.
   * - The combination of Period and PeriodUnit indicates the subscription duration. For example, 1 and Month indicate a subscription duration of one month. The available subscription periods must comply with the sales rules of the target workstation specification.
   * ### Creation results and subsequent operations
   * **A returned workstation ID does not indicate that the resource has been created.** If AutoPay is set to false and the order has not been paid, the returned WuyingServerIdList contains the workstation IDs pre-allocated for this order, and the actual workstations have not been created. Pay the order corresponding to OrderId first, and then call [ListWuyingServer](~~ListWuyingServer~~) to query the resources and their status. Do not use the IDs to perform deletion or other resource operations before the resources are actually created.
   * To associate the workstation with a virtual node pool, you must prepare an existing VirtualNodePoolId under the current account. This operation only associates the workstation with an existing node pool and does not create a virtual node pool.
   * 
   * @param request - CreateWuyingServerRequest
   * @returns CreateWuyingServerResponse
   */
  async createWuyingServer(request: $_model.CreateWuyingServerRequest): Promise<$_model.CreateWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWuyingServerWithOptions(request, runtime);
  }

  /**
   * Deletes a specified application adaptation or dissociates the adaptation from a specified image version.
   * 
   * @remarks
   * *Confirm the deletion scope first.**
   * - If both ImageId and VersionId are specified: only dissociates the adaptation from the specified image version.
   * - If ImageId and VersionId are not both specified: initiates the adaptation deletion process. The adaptation cannot be deleted if it is still referenced by multiple images. If the application has other adaptations, it cannot be deleted together with the application.
   * **AdaptorId, AppVersionId, and AppId must be provided at the same time and correspond to the same application adaptation.** Verify these identifiers through the application and image query results first.
   * 
   * @param request - DeleteAdaptorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAdaptorResponse
   */
  async deleteAdaptorWithOptions(request: $_model.DeleteAdaptorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAdaptorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.adaptorId)) {
      body["AdaptorId"] = request.adaptorId;
    }

    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appVersionId)) {
      body["AppVersionId"] = request.appVersionId;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAdaptor",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAdaptorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAdaptorResponse({}));
  }

  /**
   * Deletes a specified application adaptation or dissociates the adaptation from a specified image version.
   * 
   * @remarks
   * *Confirm the deletion scope first.**
   * - If both ImageId and VersionId are specified: only dissociates the adaptation from the specified image version.
   * - If ImageId and VersionId are not both specified: initiates the adaptation deletion process. The adaptation cannot be deleted if it is still referenced by multiple images. If the application has other adaptations, it cannot be deleted together with the application.
   * **AdaptorId, AppVersionId, and AppId must be provided at the same time and correspond to the same application adaptation.** Verify these identifiers through the application and image query results first.
   * 
   * @param request - DeleteAdaptorRequest
   * @returns DeleteAdaptorResponse
   */
  async deleteAdaptor(request: $_model.DeleteAdaptorRequest): Promise<$_model.DeleteAdaptorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAdaptorWithOptions(request, runtime);
  }

  /**
   * Deletes a specified application version. If the version ID is omitted, deletes the entire application and its adapters.
   * 
   * @remarks
   * *You must disassociate all images from the target application or version before deletion.**
   * 1. Call ListApp to obtain the AppId and confirm whether the application can be deleted.
   * 2. Use UnbindApp or DeleteAdaptor to disassociate the related images.
   * 3. Specify AppVersionId to delete a single application version, or omit this parameter to delete the entire application.
   * After an application version is deleted, if the application has no other valid adapters, the application record is also deleted.
   * 
   * @param request - DeleteAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAppResponse
   */
  async deleteAppWithOptions(request: $_model.DeleteAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAppResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appVersionId)) {
      body["AppVersionId"] = request.appVersionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApp",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAppResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAppResponse({}));
  }

  /**
   * Deletes a specified application version. If the version ID is omitted, deletes the entire application and its adapters.
   * 
   * @remarks
   * *You must disassociate all images from the target application or version before deletion.**
   * 1. Call ListApp to obtain the AppId and confirm whether the application can be deleted.
   * 2. Use UnbindApp or DeleteAdaptor to disassociate the related images.
   * 3. Specify AppVersionId to delete a single application version, or omit this parameter to delete the entire application.
   * After an application version is deleted, if the application has no other valid adapters, the application record is also deleted.
   * 
   * @param request - DeleteAppRequest
   * @returns DeleteAppResponse
   */
  async deleteApp(request: $_model.DeleteAppRequest): Promise<$_model.DeleteAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAppWithOptions(request, runtime);
  }

  /**
   * Deletes a resource-based pay-as-you-go delivery group.
   * 
   * @remarks
   * > This operation does not support deleting delivery groups that use subscription resources.
   * 
   * @param request - DeleteAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAppInstanceGroupResponse
   */
  async deleteAppInstanceGroupWithOptions(request: $_model.DeleteAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAppInstanceGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAppInstanceGroupResponse({}));
  }

  /**
   * Deletes a resource-based pay-as-you-go delivery group.
   * 
   * @remarks
   * > This operation does not support deleting delivery groups that use subscription resources.
   * 
   * @param request - DeleteAppInstanceGroupRequest
   * @returns DeleteAppInstanceGroupResponse
   */
  async deleteAppInstanceGroup(request: $_model.DeleteAppInstanceGroupRequest): Promise<$_model.DeleteAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a specified application instance.
   * 
   * @remarks
   * Only instances in the initializing or idle state can be deleted. This API operation is available only to specific customers.
   * 
   * @param request - DeleteAppInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAppInstancesResponse
   */
  async deleteAppInstancesWithOptions(request: $_model.DeleteAppInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAppInstancesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceIds)) {
      body["AppInstanceIds"] = request.appInstanceIds;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAppInstances",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAppInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAppInstancesResponse({}));
  }

  /**
   * Deletes a specified application instance.
   * 
   * @remarks
   * Only instances in the initializing or idle state can be deleted. This API operation is available only to specific customers.
   * 
   * @param request - DeleteAppInstancesRequest
   * @returns DeleteAppInstancesResponse
   */
  async deleteAppInstances(request: $_model.DeleteAppInstancesRequest): Promise<$_model.DeleteAppInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAppInstancesWithOptions(request, runtime);
  }

  /**
   * Deletes a custom WUYING image.
   * 
   * @remarks
   * - You can only delete custom images that you own.
   * - For images used in the WUYING Cloud Computer Pool, WUYING Cloud App, and WUYING Workstation product lines, ensure that no WUYING instances are using the image before you delete it.
   * - If a WUYING cloud desktop template references the image, the template is also deleted when you delete the image.
   * - If the image is available in multiple regions, deleting the image removes it from all regions.
   * 
   * @param request - DeleteImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteImageResponse
   */
  async deleteImageWithOptions(request: $_model.DeleteImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteImageResponse>(await this.callApi(params, req, runtime), new $_model.DeleteImageResponse({}));
  }

  /**
   * Deletes a custom WUYING image.
   * 
   * @remarks
   * - You can only delete custom images that you own.
   * - For images used in the WUYING Cloud Computer Pool, WUYING Cloud App, and WUYING Workstation product lines, ensure that no WUYING instances are using the image before you delete it.
   * - If a WUYING cloud desktop template references the image, the template is also deleted when you delete the image.
   * - If the image is available in multiple regions, deleting the image removes it from all regions.
   * 
   * @param request - DeleteImageRequest
   * @returns DeleteImageResponse
   */
  async deleteImage(request: $_model.DeleteImageRequest): Promise<$_model.DeleteImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteImageWithOptions(request, runtime);
  }

  /**
   * Deletes a large language model (LLM) template.
   * 
   * @remarks
   * Deletes a created model template under a model provider template. After the deletion succeeds, the system triggers a configuration refresh for the associated model groups.
   * ### Before you begin
   * **The model to be deleted cannot be the default model of any associated model group.** If the Settings still specify it as the default model, the attempt to invoke the operation failed and `LlmTemplate.IsDefaultModel` is returned.
   * For model groups that allow modifying the default model, follow these steps:
   * 1. Confirm the `ProviderTemplateId` to which the model to be deleted belongs, and the `ModelTemplateId` of the model group that sets it as the default model.
   * 2. You can invoke [BatchCreateLlmTemplates](~~BatchCreateLlmTemplates~~) to create another active model under the same provider template, and set the `IsDefaultModel` parameter of the new model to `true`. Specify the model group for which you want to switch the default model by using the `ModelTemplateId` parameter.
   * 3. Confirm that you switch the default model for all relevant model groups, and then invoke this operation by using the `LlmTemplateId` of the original model. If you switch the default model for only one group, it does not remove the restriction on the original default model imposed by other groups.
   * When you invoke `BatchCreateLlmTemplates`, if the model group Settings do not yet specify a default model and you do not explicitly specify one in the current request, the service sets the first model in the list as the default model. Therefore, when you create only one model for the first time, the model may still become the default model even if you pass `IsDefaultModel=false`, and it cannot be directly deleted. The default model for the `Common` model group is fixed and cannot be modified by using the preceding method.
   * Models that are under system administration and cannot be modified, as well as models that are not available to customers, cannot be deleted when you invoke this operation. Even if a model is not the default model, it does not necessarily mean that it can be deleted.
   * 
   * @param request - DeleteLlmTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLlmTemplateResponse
   */
  async deleteLlmTemplateWithOptions(request: $_model.DeleteLlmTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLlmTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.llmTemplateId)) {
      query["LlmTemplateId"] = request.llmTemplateId;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLlmTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLlmTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLlmTemplateResponse({}));
  }

  /**
   * Deletes a large language model (LLM) template.
   * 
   * @remarks
   * Deletes a created model template under a model provider template. After the deletion succeeds, the system triggers a configuration refresh for the associated model groups.
   * ### Before you begin
   * **The model to be deleted cannot be the default model of any associated model group.** If the Settings still specify it as the default model, the attempt to invoke the operation failed and `LlmTemplate.IsDefaultModel` is returned.
   * For model groups that allow modifying the default model, follow these steps:
   * 1. Confirm the `ProviderTemplateId` to which the model to be deleted belongs, and the `ModelTemplateId` of the model group that sets it as the default model.
   * 2. You can invoke [BatchCreateLlmTemplates](~~BatchCreateLlmTemplates~~) to create another active model under the same provider template, and set the `IsDefaultModel` parameter of the new model to `true`. Specify the model group for which you want to switch the default model by using the `ModelTemplateId` parameter.
   * 3. Confirm that you switch the default model for all relevant model groups, and then invoke this operation by using the `LlmTemplateId` of the original model. If you switch the default model for only one group, it does not remove the restriction on the original default model imposed by other groups.
   * When you invoke `BatchCreateLlmTemplates`, if the model group Settings do not yet specify a default model and you do not explicitly specify one in the current request, the service sets the first model in the list as the default model. Therefore, when you create only one model for the first time, the model may still become the default model even if you pass `IsDefaultModel=false`, and it cannot be directly deleted. The default model for the `Common` model group is fixed and cannot be modified by using the preceding method.
   * Models that are under system administration and cannot be modified, as well as models that are not available to customers, cannot be deleted when you invoke this operation. Even if a model is not the default model, it does not necessarily mean that it can be deleted.
   * 
   * @param request - DeleteLlmTemplateRequest
   * @returns DeleteLlmTemplateResponse
   */
  async deleteLlmTemplate(request: $_model.DeleteLlmTemplateRequest): Promise<$_model.DeleteLlmTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteLlmTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a model provider template.
   * 
   * @remarks
   * You can delete a created model provider template under Model Templates in the Wuying Agent Management Center. Before deletion, ensure that the model provider is not the provider of the default model and is not a system preset provider (such as the Wuying credit package). After deletion, the associated models and key configurations are also cleared.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - DeleteModelProviderTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteModelProviderTemplateResponse
   */
  async deleteModelProviderTemplateWithOptions(request: $_model.DeleteModelProviderTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteModelProviderTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteModelProviderTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteModelProviderTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteModelProviderTemplateResponse({}));
  }

  /**
   * Deletes a model provider template.
   * 
   * @remarks
   * You can delete a created model provider template under Model Templates in the Wuying Agent Management Center. Before deletion, ensure that the model provider is not the provider of the default model and is not a system preset provider (such as the Wuying credit package). After deletion, the associated models and key configurations are also cleared.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - DeleteModelProviderTemplateRequest
   * @returns DeleteModelProviderTemplateResponse
   */
  async deleteModelProviderTemplate(request: $_model.DeleteModelProviderTemplateRequest): Promise<$_model.DeleteModelProviderTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteModelProviderTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a model template.
   * 
   * @remarks
   * You can delete a model group created in the Wuying Agent Management Center. Before deletion, make sure that the template is not authorized for any resources. Otherwise, the deletion fails. After the model group is deleted, the model service providers and models in the model group are also deleted. Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this API operation.
   * 
   * @param request - DeleteModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteModelTemplateResponse
   */
  async deleteModelTemplateWithOptions(request: $_model.DeleteModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteModelTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteModelTemplateResponse({}));
  }

  /**
   * Deletes a model template.
   * 
   * @remarks
   * You can delete a model group created in the Wuying Agent Management Center. Before deletion, make sure that the template is not authorized for any resources. Otherwise, the deletion fails. After the model group is deleted, the model service providers and models in the model group are also deleted. Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this API operation.
   * 
   * @param request - DeleteModelTemplateRequest
   * @returns DeleteModelTemplateResponse
   */
  async deleteModelTemplate(request: $_model.DeleteModelTemplateRequest): Promise<$_model.DeleteModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteModelTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a workstation.
   * 
   * @remarks
   * Deletes a workstation.
   * 
   * @param request - DeleteWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWuyingServerResponse
   */
  async deleteWuyingServerWithOptions(request: $_model.DeleteWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWuyingServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWuyingServerResponse({}));
  }

  /**
   * Deletes a workstation.
   * 
   * @remarks
   * Deletes a workstation.
   * 
   * @param request - DeleteWuyingServerRequest
   * @returns DeleteWuyingServerResponse
   */
  async deleteWuyingServer(request: $_model.DeleteWuyingServerRequest): Promise<$_model.DeleteWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteWuyingServerWithOptions(request, runtime);
  }

  /**
   * Configures operation log delivery for specified products and writes the logs to a Simple Log Service (SLS) project and Logstore of the current account.
   * 
   * @remarks
   * ## Before you begin
   * - Specify the region where SLS is deployed and at least one product delivery scope.
   * - Specify either `ProjectName` or `ExistedProjectName`. If you use an existing project, make sure that it belongs to the current account and is located in the specified region.
   * - Only one enabled delivery configuration can exist for the same account and product type. Before you call this operation, you can call `DescribeSlsDeliveryConfig` to query existing configurations. If an enabled configuration already exists, calling this operation again returns `SlsDeliveryAlreadyExists`.
   * ## Configuration management
   * - This operation is used to configure delivery, not to query logs.
   * - To pause delivery, call `StopDeliveryConfig`. Stopping delivery does not delete the delivery configuration.
   * - To reconfigure the delivery destination or rebuild the configuration, query and delete the corresponding old configuration by calling `DeleteDeliveryConfig` before you call this operation. Deleting a delivery configuration does not delete the SLS project or Logstore.
   * - Do not treat repeated calls for an existing configuration as update or resume operations. After the call, you can call `DescribeSlsDeliveryConfig` to confirm the configuration status.
   * 
   * @param request - DeliverToUserSlsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeliverToUserSlsResponse
   */
  async deliverToUserSlsWithOptions(request: $_model.DeliverToUserSlsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeliverToUserSlsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deliveryScopes)) {
      bodyFlat["DeliveryScopes"] = request.deliveryScopes;
    }

    if (!$dara.isNull(request.existedProjectName)) {
      body["ExistedProjectName"] = request.existedProjectName;
    }

    if (!$dara.isNull(request.logStoreName)) {
      body["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.projectName)) {
      body["ProjectName"] = request.projectName;
    }

    if (!$dara.isNull(request.slsRegionId)) {
      body["SlsRegionId"] = request.slsRegionId;
    }

    if (!$dara.isNull(request.ttl)) {
      body["Ttl"] = request.ttl;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeliverToUserSls",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeliverToUserSlsResponse>(await this.callApi(params, req, runtime), new $_model.DeliverToUserSlsResponse({}));
  }

  /**
   * Configures operation log delivery for specified products and writes the logs to a Simple Log Service (SLS) project and Logstore of the current account.
   * 
   * @remarks
   * ## Before you begin
   * - Specify the region where SLS is deployed and at least one product delivery scope.
   * - Specify either `ProjectName` or `ExistedProjectName`. If you use an existing project, make sure that it belongs to the current account and is located in the specified region.
   * - Only one enabled delivery configuration can exist for the same account and product type. Before you call this operation, you can call `DescribeSlsDeliveryConfig` to query existing configurations. If an enabled configuration already exists, calling this operation again returns `SlsDeliveryAlreadyExists`.
   * ## Configuration management
   * - This operation is used to configure delivery, not to query logs.
   * - To pause delivery, call `StopDeliveryConfig`. Stopping delivery does not delete the delivery configuration.
   * - To reconfigure the delivery destination or rebuild the configuration, query and delete the corresponding old configuration by calling `DeleteDeliveryConfig` before you call this operation. Deleting a delivery configuration does not delete the SLS project or Logstore.
   * - Do not treat repeated calls for an existing configuration as update or resume operations. After the call, you can call `DescribeSlsDeliveryConfig` to confirm the configuration status.
   * 
   * @param request - DeliverToUserSlsRequest
   * @returns DeliverToUserSlsResponse
   */
  async deliverToUserSls(request: $_model.DeliverToUserSlsRequest): Promise<$_model.DeliverToUserSlsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deliverToUserSlsWithOptions(request, runtime);
  }

  /**
   * Queries the resource and session events of the current account within the last 30 days by using paging.
   * 
   * @remarks
   * Queries the resource and session events of the current account. Both `StartTime` and `EndTime` must be specified, and the time range is inclusive. The service only retrieves logs from 30 days before the call time to the current time, so events outside this window are not returned. If multiple filter parameters are specified, the intersection of the conditions is applied. The results are returned in descending order of the event log time. To use page number-based pagination, specify `PageSize` and `PageNumber`. The current version does not use `MaxResults` and `NextToken`.
   * 
   * @param request - DescribeEventsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEventsResponse
   */
  async describeEventsWithOptions(request: $_model.DescribeEventsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEventsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      body["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.appInstanceId)) {
      body["AppInstanceId"] = request.appInstanceId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.eventId)) {
      body["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.eventType)) {
      body["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.memberEniIp)) {
      body["MemberEniIp"] = request.memberEniIp;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEvents",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEventsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEventsResponse({}));
  }

  /**
   * Queries the resource and session events of the current account within the last 30 days by using paging.
   * 
   * @remarks
   * Queries the resource and session events of the current account. Both `StartTime` and `EndTime` must be specified, and the time range is inclusive. The service only retrieves logs from 30 days before the call time to the current time, so events outside this window are not returned. If multiple filter parameters are specified, the intersection of the conditions is applied. The results are returned in descending order of the event log time. To use page number-based pagination, specify `PageSize` and `PageNumber`. The current version does not use `MaxResults` and `NextToken`.
   * 
   * @param request - DescribeEventsRequest
   * @returns DescribeEventsResponse
   */
  async describeEvents(request: $_model.DescribeEventsRequest): Promise<$_model.DescribeEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEventsWithOptions(request, runtime);
  }

  /**
   * Queries the execution status, progress, and download URLs of export tasks by page.
   * 
   * @remarks
   * Calls this operation to query the export tasks under the current Alibaba Cloud account by page to obtain the task status, execution progress, export file names, and download URLs. Export tasks are created by CreateExportTask. This operation only reads task information and does not create, modify, or retry tasks.
   * The query results are returned in descending order of task creation time, with the most recently created tasks listed first. Only tasks in the INIT, RUNNING, FINISHED, and FAILED states are returned. Tasks marked as EXPIRED are not included in the results.
   * When polling a single task by TaskId, set PageNumber to 1 and PageSize to 1, set the polling interval to 5 to 10 seconds, and stop polling after the task enters the FINISHED or FAILED state.
   * A task is valid for 24 hours after creation and is marked as expired by a background task after 25 hours. Therefore, within the 24- to 25-hour window, a FINISHED task may still be queried, but its DownloadUrl is empty. After a task is marked as expired, the query result is an empty array.
   * If the query result is an empty array, it may be because there are no visible tasks under the current account, the task type does not match, the page number is out of bounds, or the tasks have expired. This operation always returns an array structure and does not return an error when the query result is empty.
   * The DownloadUrl is an OSS pre-signed URL. The default maximum validity period is 1 hour and does not exceed the remaining validity period of the task. The server automatically refreshes the URL when it is about to expire. Use the URL returned by the most recent query for downloading and do not cache the initially returned URL for a long time.
   * 
   * @param request - DescribeExportTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExportTasksResponse
   */
  async describeExportTasksWithOptions(request: $_model.DescribeExportTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExportTasksResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskType)) {
      body["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExportTasks",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExportTasksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExportTasksResponse({}));
  }

  /**
   * Queries the execution status, progress, and download URLs of export tasks by page.
   * 
   * @remarks
   * Calls this operation to query the export tasks under the current Alibaba Cloud account by page to obtain the task status, execution progress, export file names, and download URLs. Export tasks are created by CreateExportTask. This operation only reads task information and does not create, modify, or retry tasks.
   * The query results are returned in descending order of task creation time, with the most recently created tasks listed first. Only tasks in the INIT, RUNNING, FINISHED, and FAILED states are returned. Tasks marked as EXPIRED are not included in the results.
   * When polling a single task by TaskId, set PageNumber to 1 and PageSize to 1, set the polling interval to 5 to 10 seconds, and stop polling after the task enters the FINISHED or FAILED state.
   * A task is valid for 24 hours after creation and is marked as expired by a background task after 25 hours. Therefore, within the 24- to 25-hour window, a FINISHED task may still be queried, but its DownloadUrl is empty. After a task is marked as expired, the query result is an empty array.
   * If the query result is an empty array, it may be because there are no visible tasks under the current account, the task type does not match, the page number is out of bounds, or the tasks have expired. This operation always returns an array structure and does not return an error when the query result is empty.
   * The DownloadUrl is an OSS pre-signed URL. The default maximum validity period is 1 hour and does not exceed the remaining validity period of the task. The server automatically refreshes the URL when it is about to expire. Use the URL returned by the most recent query for downloading and do not cache the initially returned URL for a long time.
   * 
   * @param request - DescribeExportTasksRequest
   * @returns DescribeExportTasksResponse
   */
  async describeExportTasks(request: $_model.DescribeExportTasksRequest): Promise<$_model.DescribeExportTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExportTasksWithOptions(request, runtime);
  }

  /**
   * Queries the list of Alibaba Cloud accounts with which the current image is shared.
   * 
   * @param request - DescribeShareImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeShareImageResponse
   */
  async describeShareImageWithOptions(request: $_model.DescribeShareImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeShareImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeShareImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeShareImageResponse>(await this.callApi(params, req, runtime), new $_model.DescribeShareImageResponse({}));
  }

  /**
   * Queries the list of Alibaba Cloud accounts with which the current image is shared.
   * 
   * @param request - DescribeShareImageRequest
   * @returns DescribeShareImageResponse
   */
  async describeShareImage(request: $_model.DescribeShareImageRequest): Promise<$_model.DescribeShareImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeShareImageWithOptions(request, runtime);
  }

  /**
   * Queries the Simple Log Service (SLS) delivery configurations of the current account.
   * 
   * @remarks
   * ## Query description
   * - Queries existing delivery configurations under the current account without creating or modifying configurations.
   * - You can filter by SLS region, project name, Logstore name, and product type. If multiple conditions are specified, they take effect together.
   * - If no filter conditions are specified, all delivery configurations under the current account are queried. If no configurations match, an empty list is returned.
   * - The returned results are displayed hierarchically by project, Logstore, and delivery scope.
   * ## Example description
   * The examples of names and retention periods are used to demonstrate the format. Refer to the actual configurations. The retention period examples do not represent default values or upper limits.
   * 
   * @param request - DescribeSlsDeliveryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSlsDeliveryConfigResponse
   */
  async describeSlsDeliveryConfigWithOptions(request: $_model.DescribeSlsDeliveryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSlsDeliveryConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.logStoreName)) {
      query["LogStoreName"] = request.logStoreName;
    }

    if (!$dara.isNull(request.projectName)) {
      query["ProjectName"] = request.projectName;
    }

    if (!$dara.isNull(request.slsRegionId)) {
      query["SlsRegionId"] = request.slsRegionId;
    }

    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deliveryScopes)) {
      bodyFlat["DeliveryScopes"] = request.deliveryScopes;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSlsDeliveryConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSlsDeliveryConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSlsDeliveryConfigResponse({}));
  }

  /**
   * Queries the Simple Log Service (SLS) delivery configurations of the current account.
   * 
   * @remarks
   * ## Query description
   * - Queries existing delivery configurations under the current account without creating or modifying configurations.
   * - You can filter by SLS region, project name, Logstore name, and product type. If multiple conditions are specified, they take effect together.
   * - If no filter conditions are specified, all delivery configurations under the current account are queried. If no configurations match, an empty list is returned.
   * - The returned results are displayed hierarchically by project, Logstore, and delivery scope.
   * ## Example description
   * The examples of names and retention periods are used to demonstrate the format. Refer to the actual configurations. The retention period examples do not represent default values or upper limits.
   * 
   * @param request - DescribeSlsDeliveryConfigRequest
   * @returns DescribeSlsDeliveryConfigResponse
   */
  async describeSlsDeliveryConfig(request: $_model.DescribeSlsDeliveryConfigRequest): Promise<$_model.DescribeSlsDeliveryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSlsDeliveryConfigWithOptions(request, runtime);
  }

  /**
   * Queries the system default path rules, or the user profile roaming rules for a specified app instance group or app instance group set.
   * 
   * @remarks
   * When querying a specified target, specify either the app instance group ID or the app instance group set ID. When querying a set, the rules of the primary app instance group are returned. You can use the query results as a reference for modifying rules, and then call SetUserProfilePathRules to submit the complete rule list.
   * 
   * @param request - DescribeUserProfilePathRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserProfilePathRulesResponse
   */
  async describeUserProfilePathRulesWithOptions(request: $_model.DescribeUserProfilePathRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserProfilePathRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      body["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.ruleType)) {
      body["RuleType"] = request.ruleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserProfilePathRules",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserProfilePathRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserProfilePathRulesResponse({}));
  }

  /**
   * Queries the system default path rules, or the user profile roaming rules for a specified app instance group or app instance group set.
   * 
   * @remarks
   * When querying a specified target, specify either the app instance group ID or the app instance group set ID. When querying a set, the rules of the primary app instance group are returned. You can use the query results as a reference for modifying rules, and then call SetUserProfilePathRules to submit the complete rule list.
   * 
   * @param request - DescribeUserProfilePathRulesRequest
   * @returns DescribeUserProfilePathRulesResponse
   */
  async describeUserProfilePathRules(request: $_model.DescribeUserProfilePathRulesRequest): Promise<$_model.DescribeUserProfilePathRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserProfilePathRulesWithOptions(request, runtime);
  }

  /**
   * Queries the details of a development host.
   * 
   * @param request - DescribeWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeWuyingServerResponse
   */
  async describeWuyingServerWithOptions(request: $_model.DescribeWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeWuyingServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.DescribeWuyingServerResponse({}));
  }

  /**
   * Queries the details of a development host.
   * 
   * @param request - DescribeWuyingServerRequest
   * @returns DescribeWuyingServerResponse
   */
  async describeWuyingServer(request: $_model.DescribeWuyingServerRequest): Promise<$_model.DescribeWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeWuyingServerWithOptions(request, runtime);
  }

  /**
   * Queries the elastic IP address (EIP) information of a Wuying workstation.
   * 
   * @param request - DescribeWuyingServerEipInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeWuyingServerEipInfoResponse
   */
  async describeWuyingServerEipInfoWithOptions(request: $_model.DescribeWuyingServerEipInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeWuyingServerEipInfoResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isp)) {
      body["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeWuyingServerEipInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeWuyingServerEipInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeWuyingServerEipInfoResponse({}));
  }

  /**
   * Queries the elastic IP address (EIP) information of a Wuying workstation.
   * 
   * @param request - DescribeWuyingServerEipInfoRequest
   * @returns DescribeWuyingServerEipInfoResponse
   */
  async describeWuyingServerEipInfo(request: $_model.DescribeWuyingServerEipInfoRequest): Promise<$_model.DescribeWuyingServerEipInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeWuyingServerEipInfoWithOptions(request, runtime);
  }

  /**
   * Confirms the successful verification of an image or application build.
   * 
   * @param request - FinishValidateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FinishValidateResponse
   */
  async finishValidateWithOptions(request: $_model.FinishValidateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FinishValidateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appVersionId)) {
      body["AppVersionId"] = request.appVersionId;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FinishValidate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FinishValidateResponse>(await this.callApi(params, req, runtime), new $_model.FinishValidateResponse({}));
  }

  /**
   * Confirms the successful verification of an image or application build.
   * 
   * @param request - FinishValidateRequest
   * @returns FinishValidateResponse
   */
  async finishValidate(request: $_model.FinishValidateRequest): Promise<$_model.FinishValidateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.finishValidateWithOptions(request, runtime);
  }

  /**
   * Queries the statistics of runtimes of a specified type under the current Alibaba Cloud account, grouped by agent platform and agent provider. The statistics include the total number of runtimes, the number of runtimes without a configured model, the number of runtimes without a configured channel, the number of risky runtimes, and the number of expired runtimes.
   * 
   * @param request - GetAgentRuntimeStatisticRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentRuntimeStatisticResponse
   */
  async getAgentRuntimeStatisticWithOptions(request: $_model.GetAgentRuntimeStatisticRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentRuntimeStatisticResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.runtimeType)) {
      query["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentRuntimeStatistic",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentRuntimeStatisticResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentRuntimeStatisticResponse({}));
  }

  /**
   * Queries the statistics of runtimes of a specified type under the current Alibaba Cloud account, grouped by agent platform and agent provider. The statistics include the total number of runtimes, the number of runtimes without a configured model, the number of runtimes without a configured channel, the number of risky runtimes, and the number of expired runtimes.
   * 
   * @param request - GetAgentRuntimeStatisticRequest
   * @returns GetAgentRuntimeStatisticResponse
   */
  async getAgentRuntimeStatistic(request: $_model.GetAgentRuntimeStatisticRequest): Promise<$_model.GetAgentRuntimeStatisticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgentRuntimeStatisticWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified delivery group.
   * 
   * @param request - GetAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAppInstanceGroupResponse
   */
  async getAppInstanceGroupWithOptions(request: $_model.GetAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAppInstanceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetAppInstanceGroupResponse({}));
  }

  /**
   * Queries the details of a specified delivery group.
   * 
   * @param request - GetAppInstanceGroupRequest
   * @returns GetAppInstanceGroupResponse
   */
  async getAppInstanceGroup(request: $_model.GetAppInstanceGroupRequest): Promise<$_model.GetAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Retrieves the connection authorization code and required resource information for an existing image or application creation task.
   * 
   * @remarks
   * Before calling this operation, you must create a task, and the creation or validation resources corresponding to the task must be available.
   * 1. Obtain the TaskId and actual TaskType from the response of the task creation operation or GetTask.
   * 2. Specify ResourceType to obtain the connection information for the creation or validation environment.
   * 3. Use the returned authorization code together with the user, resource group, and application identifiers in the same response for connection.
   * The authorization code is a sensitive connection credential. Do not record it in public documents or logs. When specifying AppId, you must also specify the matching AppVersionId.
   * 
   * @param request - GetAuthCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAuthCodeResponse
   */
  async getAuthCodeWithOptions(request: $_model.GetAuthCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAuthCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appVersionId)) {
      body["AppVersionId"] = request.appVersionId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskType)) {
      body["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAuthCode",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAuthCodeResponse>(await this.callApi(params, req, runtime), new $_model.GetAuthCodeResponse({}));
  }

  /**
   * Retrieves the connection authorization code and required resource information for an existing image or application creation task.
   * 
   * @remarks
   * Before calling this operation, you must create a task, and the creation or validation resources corresponding to the task must be available.
   * 1. Obtain the TaskId and actual TaskType from the response of the task creation operation or GetTask.
   * 2. Specify ResourceType to obtain the connection information for the creation or validation environment.
   * 3. Use the returned authorization code together with the user, resource group, and application identifiers in the same response for connection.
   * The authorization code is a sensitive connection credential. Do not record it in public documents or logs. When specifying AppId, you must also specify the matching AppVersionId.
   * 
   * @param request - GetAuthCodeRequest
   * @returns GetAuthCodeResponse
   */
  async getAuthCode(request: $_model.GetAuthCodeRequest): Promise<$_model.GetAuthCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAuthCodeWithOptions(request, runtime);
  }

  /**
   * Queries the configuration, status, and authorization statistics of a specified cloud browser group.
   * 
   * @remarks
   * This topic describes the query usage for the monthly active user (MAU) billing scenario.
   * ## Before you begin
   * Obtain the ID of the cloud browser group within the current account. You can call the ListBrowserInstanceGroup operation to obtain the ID.
   * ## Response content
   * Returns the current configuration, status, and authorization statistics of the browser group. The bookmark and website access lists in the details return up to 20 entries each. To query the complete lists, call the ListBrowserBookmarks and ListBrowserRestrictedURLs operations, respectively.
   * ## What to do next
   * This operation only queries configurations and does not modify resources. After reading the returned status, perform connection or management operations that match the status.
   * ## Example description
   * In the examples, a hyphen (-) indicates that the field is not applicable to the current scenario or is not returned. It is not an actual string returned by the operation. The examples of common resource IDs are masked. Use the actual query results.
   * 
   * @param request - GetBrowserInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBrowserInstanceGroupResponse
   */
  async getBrowserInstanceGroupWithOptions(request: $_model.GetBrowserInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetBrowserInstanceGroupResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBrowserInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBrowserInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetBrowserInstanceGroupResponse({}));
  }

  /**
   * Queries the configuration, status, and authorization statistics of a specified cloud browser group.
   * 
   * @remarks
   * This topic describes the query usage for the monthly active user (MAU) billing scenario.
   * ## Before you begin
   * Obtain the ID of the cloud browser group within the current account. You can call the ListBrowserInstanceGroup operation to obtain the ID.
   * ## Response content
   * Returns the current configuration, status, and authorization statistics of the browser group. The bookmark and website access lists in the details return up to 20 entries each. To query the complete lists, call the ListBrowserBookmarks and ListBrowserRestrictedURLs operations, respectively.
   * ## What to do next
   * This operation only queries configurations and does not modify resources. After reading the returned status, perform connection or management operations that match the status.
   * ## Example description
   * In the examples, a hyphen (-) indicates that the field is not applicable to the current scenario or is not returned. It is not an actual string returned by the operation. The examples of common resource IDs are masked. Use the actual query results.
   * 
   * @param request - GetBrowserInstanceGroupRequest
   * @returns GetBrowserInstanceGroupResponse
   */
  async getBrowserInstanceGroup(request: $_model.GetBrowserInstanceGroupRequest): Promise<$_model.GetBrowserInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBrowserInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Retrieves the connection credentials for a cloud application.
   * 
   * @remarks
   * Call protocol description: operation_type: polling, required_steps: 1.
   * This API operation may require multiple calls (at least one) to finally obtain the connection credentials.
   * The first call assigns an application instance to the specified convenience user and starts the application. If a ticket is returned, it indicates that the result is obtained synchronously. If a startup task ID (TaskId) is returned, subsequent calls are required.
   * For subsequent calls, you must pass the TaskId parameter in the request parameters to query whether the task is completed. When the returned task status (TaskStatus) is Finished, the connection credentials (Ticket) are returned at the same time.
   * > Prerequisites
   * > - Before you call this operation, make sure that a delivery group is created and authorized for the user:
   * > - 1. The API operation used to create a delivery group is CreateAppInstanceGroup. For more information about the parameters, see the documentation for the corresponding API operation.
   * > - 2. You can call the ListAppInstanceGroup API operation to query the list of delivery groups. If the corresponding delivery group is not found, check whether the delivery group is created or whether the authentication credentials used belong to the correct tenant.
   * > - 3. The API operation used to authorize a delivery group for a user is AuthorizeInstanceGroup. For more information about the parameters, see the documentation for the corresponding API operation.
   * 
   * @param request - GetConnectionTicketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConnectionTicketResponse
   */
  async getConnectionTicketWithOptions(request: $_model.GetConnectionTicketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetConnectionTicketResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessType)) {
      body["AccessType"] = request.accessType;
    }

    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appInstanceGroupIdList)) {
      body["AppInstanceGroupIdList"] = request.appInstanceGroupIdList;
    }

    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      body["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.appInstanceId)) {
      body["AppInstanceId"] = request.appInstanceId;
    }

    if (!$dara.isNull(request.appInstancePersistentId)) {
      body["AppInstancePersistentId"] = request.appInstancePersistentId;
    }

    if (!$dara.isNull(request.appPolicyId)) {
      body["AppPolicyId"] = request.appPolicyId;
    }

    if (!$dara.isNull(request.appStartParam)) {
      body["AppStartParam"] = request.appStartParam;
    }

    if (!$dara.isNull(request.appVersion)) {
      body["AppVersion"] = request.appVersion;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.environmentConfig)) {
      body["EnvironmentConfig"] = request.environmentConfig;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConnectionTicket",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConnectionTicketResponse>(await this.callApi(params, req, runtime), new $_model.GetConnectionTicketResponse({}));
  }

  /**
   * Retrieves the connection credentials for a cloud application.
   * 
   * @remarks
   * Call protocol description: operation_type: polling, required_steps: 1.
   * This API operation may require multiple calls (at least one) to finally obtain the connection credentials.
   * The first call assigns an application instance to the specified convenience user and starts the application. If a ticket is returned, it indicates that the result is obtained synchronously. If a startup task ID (TaskId) is returned, subsequent calls are required.
   * For subsequent calls, you must pass the TaskId parameter in the request parameters to query whether the task is completed. When the returned task status (TaskStatus) is Finished, the connection credentials (Ticket) are returned at the same time.
   * > Prerequisites
   * > - Before you call this operation, make sure that a delivery group is created and authorized for the user:
   * > - 1. The API operation used to create a delivery group is CreateAppInstanceGroup. For more information about the parameters, see the documentation for the corresponding API operation.
   * > - 2. You can call the ListAppInstanceGroup API operation to query the list of delivery groups. If the corresponding delivery group is not found, check whether the delivery group is created or whether the authentication credentials used belong to the correct tenant.
   * > - 3. The API operation used to authorize a delivery group for a user is AuthorizeInstanceGroup. For more information about the parameters, see the documentation for the corresponding API operation.
   * 
   * @param request - GetConnectionTicketRequest
   * @returns GetConnectionTicketResponse
   */
  async getConnectionTicket(request: $_model.GetConnectionTicketRequest): Promise<$_model.GetConnectionTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getConnectionTicketWithOptions(request, runtime);
  }

  /**
   * Retrieves the information about a debug application instance.
   * 
   * @param request - GetDebugAppInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDebugAppInstanceResponse
   */
  async getDebugAppInstanceWithOptions(request: $_model.GetDebugAppInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDebugAppInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDebugAppInstance",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDebugAppInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetDebugAppInstanceResponse({}));
  }

  /**
   * Retrieves the information about a debug application instance.
   * 
   * @param request - GetDebugAppInstanceRequest
   * @returns GetDebugAppInstanceResponse
   */
  async getDebugAppInstance(request: $_model.GetDebugAppInstanceRequest): Promise<$_model.GetDebugAppInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDebugAppInstanceWithOptions(request, runtime);
  }

  /**
   * Queries the effective versions of an image in various regions, along with its applications, distribution configurations, and tags.
   * 
   * @remarks
   * Queries the effective versions of an image in various regions by ImageId. If a image version is configured in the same region, the image version is returned first. You can specify BizRegionId to limit the query to a specific region. The returned results are also constrained by the product type and the regions visible to the account. To query the details of a specific version, call GetImageById.
   * 
   * @param request - GetEffectiveImageByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEffectiveImageByIdResponse
   */
  async getEffectiveImageByIdWithOptions(request: $_model.GetEffectiveImageByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetEffectiveImageByIdResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.contentLocale)) {
      body["ContentLocale"] = request.contentLocale;
    }

    if (!$dara.isNull(request.ignoreFilter)) {
      body["IgnoreFilter"] = request.ignoreFilter;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageType)) {
      body["ImageType"] = request.imageType;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.showHidden)) {
      body["ShowHidden"] = request.showHidden;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEffectiveImageById",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEffectiveImageByIdResponse>(await this.callApi(params, req, runtime), new $_model.GetEffectiveImageByIdResponse({}));
  }

  /**
   * Queries the effective versions of an image in various regions, along with its applications, distribution configurations, and tags.
   * 
   * @remarks
   * Queries the effective versions of an image in various regions by ImageId. If a image version is configured in the same region, the image version is returned first. You can specify BizRegionId to limit the query to a specific region. The returned results are also constrained by the product type and the regions visible to the account. To query the details of a specific version, call GetImageById.
   * 
   * @param request - GetEffectiveImageByIdRequest
   * @returns GetEffectiveImageByIdResponse
   */
  async getEffectiveImageById(request: $_model.GetEffectiveImageByIdRequest): Promise<$_model.GetEffectiveImageByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getEffectiveImageByIdWithOptions(request, runtime);
  }

  /**
   * Retrieves file upload information.
   * 
   * @remarks
   * Visitor information is entered by visitors on the lead capture page when executing a cloud flow. Therefore, using cloud applications does not generate visitor information.
   * 
   * @param request - GetFileUploadInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFileUploadInfoResponse
   */
  async getFileUploadInfoWithOptions(request: $_model.GetFileUploadInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFileUploadInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFileUploadInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFileUploadInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetFileUploadInfoResponse({}));
  }

  /**
   * Retrieves file upload information.
   * 
   * @remarks
   * Visitor information is entered by visitors on the lead capture page when executing a cloud flow. Therefore, using cloud applications does not generate visitor information.
   * 
   * @param request - GetFileUploadInfoRequest
   * @returns GetFileUploadInfoResponse
   */
  async getFileUploadInfo(request: $_model.GetFileUploadInfoRequest): Promise<$_model.GetFileUploadInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFileUploadInfoWithOptions(request, runtime);
  }

  /**
   * Queries the image details, adapted applications, and region distribution information based on the image ID or version ID.
   * 
   * @remarks
   * You must specify at least one of ImageId and VersionId. If only ImageId is specified, the online version is queried. If VersionId is specified, the specified version is queried. If both parameters are specified, VersionId must belong to the specified image. To query the effective version in each region, call GetEffectiveImageById.
   * 
   * @param request - GetImageByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageByIdResponse
   */
  async getImageByIdWithOptions(request: $_model.GetImageByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageByIdResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.ignoreFilter)) {
      body["IgnoreFilter"] = request.ignoreFilter;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.showHidden)) {
      body["ShowHidden"] = request.showHidden;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImageById",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageByIdResponse>(await this.callApi(params, req, runtime), new $_model.GetImageByIdResponse({}));
  }

  /**
   * Queries the image details, adapted applications, and region distribution information based on the image ID or version ID.
   * 
   * @remarks
   * You must specify at least one of ImageId and VersionId. If only ImageId is specified, the online version is queried. If VersionId is specified, the specified version is queried. If both parameters are specified, VersionId must belong to the specified image. To query the effective version in each region, call GetEffectiveImageById.
   * 
   * @param request - GetImageByIdRequest
   * @returns GetImageByIdResponse
   */
  async getImageById(request: $_model.GetImageByIdRequest): Promise<$_model.GetImageByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getImageByIdWithOptions(request, runtime);
  }

  /**
   * Queries the distribution regions, distribution status, and progress of an image version.
   * 
   * @remarks
   * Queries the region distribution status of an image by ImageId. If VersionId is not specified, the online version is queried. If VersionId is specified, the specified version is queried. Returns the non-deleted region distribution records and the list of corresponding region IDs.
   * 
   * @param request - GetImageDistributeInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetImageDistributeInfoResponse
   */
  async getImageDistributeInfoWithOptions(request: $_model.GetImageDistributeInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetImageDistributeInfoResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetImageDistributeInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetImageDistributeInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetImageDistributeInfoResponse({}));
  }

  /**
   * Queries the distribution regions, distribution status, and progress of an image version.
   * 
   * @remarks
   * Queries the region distribution status of an image by ImageId. If VersionId is not specified, the online version is queried. If VersionId is specified, the specified version is queried. Returns the non-deleted region distribution records and the list of corresponding region IDs.
   * 
   * @param request - GetImageDistributeInfoRequest
   * @returns GetImageDistributeInfoResponse
   */
  async getImageDistributeInfo(request: $_model.GetImageDistributeInfoRequest): Promise<$_model.GetImageDistributeInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getImageDistributeInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of a model provider template.
   * 
   * @remarks
   * You can query the details of a specified model provider template in the Wuying Agent Management Center, including the provider name, description, and connection configuration list.
   * Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - GetModelProviderTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetModelProviderTemplateResponse
   */
  async getModelProviderTemplateWithOptions(request: $_model.GetModelProviderTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetModelProviderTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetModelProviderTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetModelProviderTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetModelProviderTemplateResponse({}));
  }

  /**
   * Queries the details of a model provider template.
   * 
   * @remarks
   * You can query the details of a specified model provider template in the Wuying Agent Management Center, including the provider name, description, and connection configuration list.
   * Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - GetModelProviderTemplateRequest
   * @returns GetModelProviderTemplateResponse
   */
  async getModelProviderTemplate(request: $_model.GetModelProviderTemplateRequest): Promise<$_model.GetModelProviderTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getModelProviderTemplateWithOptions(request, runtime);
  }

  /**
   * Retrieves the authentication credentials, access endpoints, and topic list required for a client to establish an MQTT connection.
   * 
   * @remarks
   * Call this operation to retrieve the credentials and connection information required for a client to establish an MQTT connection.
   * 1. Use `MqttUsername` and `MqttPassword` as the username and password when connecting the MQTT client.
   * 2. Use `MqttEndpoint` as the connection endpoint. If the client meets the required VPC network access conditions, you can use `MqttVPCEndpoint`. `MqttInstanceId` is used for token authentication, and `MqttGroupId` is used to concatenate the MQTT ClientId.
   * 3. Distinguish between publish and subscribe topics based on the `topic`, `type`, and `permission` fields of each item in `TopicList`. `W` indicates publish permission, and `R` indicates subscribe permission.
   * 4. `ExpireTimeStamp` is the UNIX timestamp in milliseconds when the password expires. Credentials may be reused. Retrieve new credentials based on the expiration time returned in the response.
   * The device identity and request IDs in the documentation are demo data. The domain name uses the `example.com` sample domain. Credentials and instance identity are sample or desensitized values. These examples cannot be used directly for actual connections.
   * 
   * @param tmpReq - GetMqttTicketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMqttTicketResponse
   */
  async getMqttTicketWithOptions(tmpReq: $_model.GetMqttTicketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMqttTicketResponse> {
    tmpReq.validate();
    let request = new $_model.GetMqttTicketShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.properties)) {
      request.propertiesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.properties, "Properties", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientOS)) {
      body["ClientOS"] = request.clientOS;
    }

    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.clientVersion)) {
      body["ClientVersion"] = request.clientVersion;
    }

    if (!$dara.isNull(request.propertiesShrink)) {
      body["Properties"] = request.propertiesShrink;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMqttTicket",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMqttTicketResponse>(await this.callApi(params, req, runtime), new $_model.GetMqttTicketResponse({}));
  }

  /**
   * Retrieves the authentication credentials, access endpoints, and topic list required for a client to establish an MQTT connection.
   * 
   * @remarks
   * Call this operation to retrieve the credentials and connection information required for a client to establish an MQTT connection.
   * 1. Use `MqttUsername` and `MqttPassword` as the username and password when connecting the MQTT client.
   * 2. Use `MqttEndpoint` as the connection endpoint. If the client meets the required VPC network access conditions, you can use `MqttVPCEndpoint`. `MqttInstanceId` is used for token authentication, and `MqttGroupId` is used to concatenate the MQTT ClientId.
   * 3. Distinguish between publish and subscribe topics based on the `topic`, `type`, and `permission` fields of each item in `TopicList`. `W` indicates publish permission, and `R` indicates subscribe permission.
   * 4. `ExpireTimeStamp` is the UNIX timestamp in milliseconds when the password expires. Credentials may be reused. Retrieve new credentials based on the expiration time returned in the response.
   * The device identity and request IDs in the documentation are demo data. The domain name uses the `example.com` sample domain. Credentials and instance identity are sample or desensitized values. These examples cannot be used directly for actual connections.
   * 
   * @param request - GetMqttTicketRequest
   * @returns GetMqttTicketResponse
   */
  async getMqttTicket(request: $_model.GetMqttTicketRequest): Promise<$_model.GetMqttTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMqttTicketWithOptions(request, runtime);
  }

  /**
   * Queries the details of an over-the-air update task, including upgradable versions and release notes.
   * 
   * @param request - GetOtaTaskByTaskIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOtaTaskByTaskIdResponse
   */
  async getOtaTaskByTaskIdWithOptions(request: $_model.GetOtaTaskByTaskIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOtaTaskByTaskIdResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOtaTaskByTaskId",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOtaTaskByTaskIdResponse>(await this.callApi(params, req, runtime), new $_model.GetOtaTaskByTaskIdResponse({}));
  }

  /**
   * Queries the details of an over-the-air update task, including upgradable versions and release notes.
   * 
   * @param request - GetOtaTaskByTaskIdRequest
   * @returns GetOtaTaskByTaskIdResponse
   */
  async getOtaTaskByTaskId(request: $_model.GetOtaTaskByTaskIdRequest): Promise<$_model.GetOtaTaskByTaskIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOtaTaskByTaskIdWithOptions(request, runtime);
  }

  /**
   * Queries the model settings of resource groups.
   * 
   * @param request - GetResourceGroupAgentModelSettingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceGroupAgentModelSettingsResponse
   */
  async getResourceGroupAgentModelSettingsWithOptions(request: $_model.GetResourceGroupAgentModelSettingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceGroupAgentModelSettingsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.resourceGroupIds)) {
      query["ResourceGroupIds"] = request.resourceGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceGroupAgentModelSettings",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceGroupAgentModelSettingsResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceGroupAgentModelSettingsResponse({}));
  }

  /**
   * Queries the model settings of resource groups.
   * 
   * @param request - GetResourceGroupAgentModelSettingsRequest
   * @returns GetResourceGroupAgentModelSettingsResponse
   */
  async getResourceGroupAgentModelSettings(request: $_model.GetResourceGroupAgentModelSettingsRequest): Promise<$_model.GetResourceGroupAgentModelSettingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourceGroupAgentModelSettingsWithOptions(request, runtime);
  }

  /**
   * Queries the price and discount information required to scale out a subscription delivery group to a specified total number of nodes.
   * 
   * @remarks
   * This operation queries the resource scale-out price for an existing delivery group. A successful call returns only a quote and does not create an order or add nodes.
   * **Before you call this operation, verify the following conditions:**
   * - The delivery group belongs to the current account and is located in a supported region in the Chinese mainland.
   * - The product type is WUYING Cloud App or Cloud Browser, and the billing method is subscription and purchased by node. This operation does not apply to browser groups that use the pay-as-you-go billing method or are billed by monthly active users (MAU).
   * - The order status of the delivery group is normal, a resource node pool is associated, and no paid but ineffective renewal or scale-in orders exist.
   * - The target total number of nodes is greater than the current number of purchased nodes and does not exceed the node quota for the account in the corresponding region, product, and billing method.
   * **Parameter relationships:**
   * - ProductType, AppInstanceGroupId, and Amount are all required parameters and must be specified at the same time.
   * - ProductType must match the product corresponding to AppInstanceGroupId.
   * - **Amount is the total number of nodes after the scale-out, not the number of nodes added in this operation.** The region, node specifications, and billing method are determined by the existing delivery group and do not need to be passed separately.
   * **Call sequence:**
   * 1. Confirm the target delivery group and the current number of purchased nodes. For cloud app Common scenarios, you can first invoke [ListAppInstanceGroup](https://api.aliyun.com/document/appstream-center/2021-09-01/ListAppInstanceGroup) to obtain the identity, and then invoke [GetAppInstanceGroup](https://api.aliyun.com/document/appstream-center/2021-09-01/GetAppInstanceGroup) to query the configuration and NodePool.NodeAmount.
   * 2. Invoke this operation with the same product type, delivery group identity, and target total number of nodes to read the price, coupons, and price calculation rules.
   * 3. After confirming the quote, if you need to execute the scale-out, you can invoke [ModifyNodePoolAmount](https://api.aliyun.com/document/appstream-center/2021-09-01/ModifyNodePoolAmount) and fill in the target total number in NodePool.NodeAmount as required by the operation. **A successful price inquiry does not mean that an order has been created or the scale-out has been completed.**
   * **Example scenario:**
   * If a cloud app delivery group currently has 1 purchased subscription node and the target is to scale out to 2 nodes, set ProductType to CloudApp, AppInstanceGroupId to the ID of the delivery group, and Amount to 2. Replace the masked resource ID with the actual value under the current account. The example quantity does not represent a default value or quota limit. The price example only illustrates the relationship between the original price, discount amount, and discounted price, and does not represent the fixed selling price of the specification.
   * 
   * @param request - GetResourceModifyPriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceModifyPriceResponse
   */
  async getResourceModifyPriceWithOptions(request: $_model.GetResourceModifyPriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceModifyPriceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.amount)) {
      query["Amount"] = request.amount;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceModifyPrice",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceModifyPriceResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceModifyPriceResponse({}));
  }

  /**
   * Queries the price and discount information required to scale out a subscription delivery group to a specified total number of nodes.
   * 
   * @remarks
   * This operation queries the resource scale-out price for an existing delivery group. A successful call returns only a quote and does not create an order or add nodes.
   * **Before you call this operation, verify the following conditions:**
   * - The delivery group belongs to the current account and is located in a supported region in the Chinese mainland.
   * - The product type is WUYING Cloud App or Cloud Browser, and the billing method is subscription and purchased by node. This operation does not apply to browser groups that use the pay-as-you-go billing method or are billed by monthly active users (MAU).
   * - The order status of the delivery group is normal, a resource node pool is associated, and no paid but ineffective renewal or scale-in orders exist.
   * - The target total number of nodes is greater than the current number of purchased nodes and does not exceed the node quota for the account in the corresponding region, product, and billing method.
   * **Parameter relationships:**
   * - ProductType, AppInstanceGroupId, and Amount are all required parameters and must be specified at the same time.
   * - ProductType must match the product corresponding to AppInstanceGroupId.
   * - **Amount is the total number of nodes after the scale-out, not the number of nodes added in this operation.** The region, node specifications, and billing method are determined by the existing delivery group and do not need to be passed separately.
   * **Call sequence:**
   * 1. Confirm the target delivery group and the current number of purchased nodes. For cloud app Common scenarios, you can first invoke [ListAppInstanceGroup](https://api.aliyun.com/document/appstream-center/2021-09-01/ListAppInstanceGroup) to obtain the identity, and then invoke [GetAppInstanceGroup](https://api.aliyun.com/document/appstream-center/2021-09-01/GetAppInstanceGroup) to query the configuration and NodePool.NodeAmount.
   * 2. Invoke this operation with the same product type, delivery group identity, and target total number of nodes to read the price, coupons, and price calculation rules.
   * 3. After confirming the quote, if you need to execute the scale-out, you can invoke [ModifyNodePoolAmount](https://api.aliyun.com/document/appstream-center/2021-09-01/ModifyNodePoolAmount) and fill in the target total number in NodePool.NodeAmount as required by the operation. **A successful price inquiry does not mean that an order has been created or the scale-out has been completed.**
   * **Example scenario:**
   * If a cloud app delivery group currently has 1 purchased subscription node and the target is to scale out to 2 nodes, set ProductType to CloudApp, AppInstanceGroupId to the ID of the delivery group, and Amount to 2. Replace the masked resource ID with the actual value under the current account. The example quantity does not represent a default value or quota limit. The price example only illustrates the relationship between the original price, discount amount, and discounted price, and does not represent the fixed selling price of the specification.
   * 
   * @param request - GetResourceModifyPriceRequest
   * @returns GetResourceModifyPriceResponse
   */
  async getResourceModifyPrice(request: $_model.GetResourceModifyPriceRequest): Promise<$_model.GetResourceModifyPriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourceModifyPriceWithOptions(request, runtime);
  }

  /**
   * Queries the price information of a resource.
   * 
   * @param request - GetResourcePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourcePriceResponse
   */
  async getResourcePriceWithOptions(request: $_model.GetResourcePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourcePriceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.amount)) {
      query["Amount"] = request.amount;
    }

    if (!$dara.isNull(request.appInstanceType)) {
      query["AppInstanceType"] = request.appInstanceType;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.nodeInstanceType)) {
      query["NodeInstanceType"] = request.nodeInstanceType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourcePrice",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourcePriceResponse>(await this.callApi(params, req, runtime), new $_model.GetResourcePriceResponse({}));
  }

  /**
   * Queries the price information of a resource.
   * 
   * @param request - GetResourcePriceRequest
   * @returns GetResourcePriceResponse
   */
  async getResourcePrice(request: $_model.GetResourcePriceRequest): Promise<$_model.GetResourcePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourcePriceWithOptions(request, runtime);
  }

  /**
   * Queries the maximum quantity quota applicable to the current account for a specified product, resource type, business region, and billing method.
   * 
   * @remarks
   * This operation queries the maximum quantity quota. It does not query the used quota, remaining quota, or real-time resource inventory.
   * **Parameter relationships:**
   * - `ResourceType` and `ProductType` are required.
   * - `BizRegionId` and `ChargeType` are optional query conditions and can be specified at the same time. They must be consistent with subsequent purchase or authorization operations.
   * - If the region or billing method is omitted, the general quota for the corresponding dimension is queried. The quotas of different regions or billing methods are not added together.
   * - If multiple quotas apply at the same time, the larger limit is returned.
   * **Call sequence:**
   * 1. Select the resource type, product, business region, and billing method of the payer based on subsequent business needs.
   * 2. Invoke this operation to read `Data`. Query `AppInstanceGroup` before creating a delivery group, query `AppAuthUser` before authorizing an authorized user, and query `PoolNodeAmount` before purchasing or scaling out nodes.
   * 3. Query the current usage in combination with resources, and then verify the current operation through subsequent creation, authorization, or scale-out operations. **This query does not reserve quotas or guarantee the success of subsequent purchases.**
   * `Data=2147483647` indicates that no smaller quota limit is obtained in this query. It does not mean that the physical inventory is unlimited.
   * 
   * @param request - GetResourceQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceQuotaResponse
   */
  async getResourceQuotaWithOptions(request: $_model.GetResourceQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceQuotaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceQuota",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceQuotaResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceQuotaResponse({}));
  }

  /**
   * Queries the maximum quantity quota applicable to the current account for a specified product, resource type, business region, and billing method.
   * 
   * @remarks
   * This operation queries the maximum quantity quota. It does not query the used quota, remaining quota, or real-time resource inventory.
   * **Parameter relationships:**
   * - `ResourceType` and `ProductType` are required.
   * - `BizRegionId` and `ChargeType` are optional query conditions and can be specified at the same time. They must be consistent with subsequent purchase or authorization operations.
   * - If the region or billing method is omitted, the general quota for the corresponding dimension is queried. The quotas of different regions or billing methods are not added together.
   * - If multiple quotas apply at the same time, the larger limit is returned.
   * **Call sequence:**
   * 1. Select the resource type, product, business region, and billing method of the payer based on subsequent business needs.
   * 2. Invoke this operation to read `Data`. Query `AppInstanceGroup` before creating a delivery group, query `AppAuthUser` before authorizing an authorized user, and query `PoolNodeAmount` before purchasing or scaling out nodes.
   * 3. Query the current usage in combination with resources, and then verify the current operation through subsequent creation, authorization, or scale-out operations. **This query does not reserve quotas or guarantee the success of subsequent purchases.**
   * `Data=2147483647` indicates that no smaller quota limit is obtained in this query. It does not mean that the physical inventory is unlimited.
   * 
   * @param request - GetResourceQuotaRequest
   * @returns GetResourceQuotaResponse
   */
  async getResourceQuota(request: $_model.GetResourceQuotaRequest): Promise<$_model.GetResourceQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourceQuotaWithOptions(request, runtime);
  }

  /**
   * Queries the renewal price of WUYING cloud application resources.
   * 
   * @param request - GetResourceRenewPriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetResourceRenewPriceResponse
   */
  async getResourceRenewPriceWithOptions(request: $_model.GetResourceRenewPriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetResourceRenewPriceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetResourceRenewPrice",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetResourceRenewPriceResponse>(await this.callApi(params, req, runtime), new $_model.GetResourceRenewPriceResponse({}));
  }

  /**
   * Queries the renewal price of WUYING cloud application resources.
   * 
   * @param request - GetResourceRenewPriceRequest
   * @returns GetResourceRenewPriceResponse
   */
  async getResourceRenewPrice(request: $_model.GetResourceRenewPriceRequest): Promise<$_model.GetResourceRenewPriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getResourceRenewPriceWithOptions(request, runtime);
  }

  /**
   * Queries the third-party channel configurations for agent runtimes.
   * 
   * @remarks
   * You can query the third-party channel configuration status for agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center.
   * Before calling this operation, make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - GetRuntimeChannelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRuntimeChannelResponse
   */
  async getRuntimeChannelWithOptions(request: $_model.GetRuntimeChannelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRuntimeChannelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.includeRiskInfo)) {
      query["IncludeRiskInfo"] = request.includeRiskInfo;
    }

    if (!$dara.isNull(request.runtimeId)) {
      query["RuntimeId"] = request.runtimeId;
    }

    if (!$dara.isNull(request.runtimeType)) {
      query["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRuntimeChannel",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRuntimeChannelResponse>(await this.callApi(params, req, runtime), new $_model.GetRuntimeChannelResponse({}));
  }

  /**
   * Queries the third-party channel configurations for agent runtimes.
   * 
   * @remarks
   * You can query the third-party channel configuration status for agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center.
   * Before calling this operation, make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - GetRuntimeChannelRequest
   * @returns GetRuntimeChannelResponse
   */
  async getRuntimeChannel(request: $_model.GetRuntimeChannelRequest): Promise<$_model.GetRuntimeChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRuntimeChannelWithOptions(request, runtime);
  }

  /**
   * Queries the details of the QR code configuration process for a specific channel on a specified runtime, including the process status, QR code content, and the URL of the QR code configuration page.
   * 
   * @param request - GetRuntimeChannelQrCodeDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRuntimeChannelQrCodeDetailResponse
   */
  async getRuntimeChannelQrCodeDetailWithOptions(request: $_model.GetRuntimeChannelQrCodeDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRuntimeChannelQrCodeDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.code)) {
      query["Code"] = request.code;
    }

    if (!$dara.isNull(request.runtimeId)) {
      query["RuntimeId"] = request.runtimeId;
    }

    if (!$dara.isNull(request.runtimeType)) {
      query["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRuntimeChannelQrCodeDetail",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRuntimeChannelQrCodeDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetRuntimeChannelQrCodeDetailResponse({}));
  }

  /**
   * Queries the details of the QR code configuration process for a specific channel on a specified runtime, including the process status, QR code content, and the URL of the QR code configuration page.
   * 
   * @param request - GetRuntimeChannelQrCodeDetailRequest
   * @returns GetRuntimeChannelQrCodeDetailResponse
   */
  async getRuntimeChannelQrCodeDetail(request: $_model.GetRuntimeChannelQrCodeDetailRequest): Promise<$_model.GetRuntimeChannelQrCodeDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRuntimeChannelQrCodeDetailWithOptions(request, runtime);
  }

  /**
   * Queries the model configuration details of a cloud desktop.
   * 
   * @remarks
   * You can query the details of the model configuration currently bound to a specified cloud desktop in the Wuying Agent Management Center, including the model group, model provider list, and associated model information. When the risk information mode is enabled, you can also identify discrepancies between the end user\\"s actual configuration and the configuration delivered by the administrator.
   * 
   * @param request - GetRuntimeModelConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRuntimeModelConfigResponse
   */
  async getRuntimeModelConfigWithOptions(request: $_model.GetRuntimeModelConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRuntimeModelConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.includeRiskInfo)) {
      query["IncludeRiskInfo"] = request.includeRiskInfo;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.runtimeId)) {
      query["RuntimeId"] = request.runtimeId;
    }

    if (!$dara.isNull(request.runtimeType)) {
      query["RuntimeType"] = request.runtimeType;
    }

    if (!$dara.isNull(request.smartModel)) {
      query["SmartModel"] = request.smartModel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRuntimeModelConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRuntimeModelConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetRuntimeModelConfigResponse({}));
  }

  /**
   * Queries the model configuration details of a cloud desktop.
   * 
   * @remarks
   * You can query the details of the model configuration currently bound to a specified cloud desktop in the Wuying Agent Management Center, including the model group, model provider list, and associated model information. When the risk information mode is enabled, you can also identify discrepancies between the end user\\"s actual configuration and the configuration delivered by the administrator.
   * 
   * @param request - GetRuntimeModelConfigRequest
   * @returns GetRuntimeModelConfigResponse
   */
  async getRuntimeModelConfig(request: $_model.GetRuntimeModelConfigRequest): Promise<$_model.GetRuntimeModelConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRuntimeModelConfigWithOptions(request, runtime);
  }

  /**
   * Queries the details of a task by task ID, or by resource information and task category.
   * 
   * @remarks
   * Supports two query methods:
   * - **By task ID**: Pass TaskId. This method takes precedence over resource information queries.
   * - **By resource**: Omit TaskId, and pass EntityId, EntityType, and TaskCategory. You can use EntityVersionId to specify the resource version.
   * The API returns the current task status and recorded step information. Determine the overall task result based on Status. The success of a single step does not mean the entire task is successful. You can call ListTaskStep to query the names and categories of image creation and application adaptation steps.
   * 
   * @param request - GetTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTaskResponse
   */
  async getTaskWithOptions(request: $_model.GetTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.entityId)) {
      body["EntityId"] = request.entityId;
    }

    if (!$dara.isNull(request.entityType)) {
      body["EntityType"] = request.entityType;
    }

    if (!$dara.isNull(request.entityVersionId)) {
      body["EntityVersionId"] = request.entityVersionId;
    }

    if (!$dara.isNull(request.taskCategory)) {
      body["TaskCategory"] = request.taskCategory;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskType)) {
      body["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTask",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetTaskResponse({}));
  }

  /**
   * Queries the details of a task by task ID, or by resource information and task category.
   * 
   * @remarks
   * Supports two query methods:
   * - **By task ID**: Pass TaskId. This method takes precedence over resource information queries.
   * - **By resource**: Omit TaskId, and pass EntityId, EntityType, and TaskCategory. You can use EntityVersionId to specify the resource version.
   * The API returns the current task status and recorded step information. Determine the overall task result based on Status. The success of a single step does not mean the entire task is successful. You can call ListTaskStep to query the names and categories of image creation and application adaptation steps.
   * 
   * @param request - GetTaskRequest
   * @returns GetTaskResponse
   */
  async getTask(request: $_model.GetTaskRequest): Promise<$_model.GetTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTaskWithOptions(request, runtime);
  }

  /**
   * Queries the tenant-level memory configurations of the current account by agent provider, business platform, and business type.
   * 
   * @remarks
   * Specify the agent provider, business platform, and business type corresponding to the configuration. After modification, you can use the same combination to query whether the configuration has been updated.
   * 
   * @param request - GetTenantMemoryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTenantMemoryConfigResponse
   */
  async getTenantMemoryConfigWithOptions(request: $_model.GetTenantMemoryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTenantMemoryConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentInstanceId)) {
      body["AgentInstanceId"] = request.agentInstanceId;
    }

    if (!$dara.isNull(request.agentPlatform)) {
      body["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      body["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTenantMemoryConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTenantMemoryConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetTenantMemoryConfigResponse({}));
  }

  /**
   * Queries the tenant-level memory configurations of the current account by agent provider, business platform, and business type.
   * 
   * @remarks
   * Specify the agent provider, business platform, and business type corresponding to the configuration. After modification, you can use the same combination to query whether the configuration has been updated.
   * 
   * @param request - GetTenantMemoryConfigRequest
   * @returns GetTenantMemoryConfigResponse
   */
  async getTenantMemoryConfig(request: $_model.GetTenantMemoryConfigRequest): Promise<$_model.GetTenantMemoryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTenantMemoryConfigWithOptions(request, runtime);
  }

  /**
   * Retrieves the OSS endpoint, directory, and STS temporary credentials required to upload image task files.
   * 
   * @remarks
   * FileType currently supports only TASK. Use the returned OSS endpoint, bucket, file directory, and temporary credentials to upload files. After the file is uploaded, you can pass the complete OSS object path to ImportImage. Expiration is not supported.
   * 
   * @param request - GetUploadInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUploadInfoResponse
   */
  async getUploadInfoWithOptions(request: $_model.GetUploadInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUploadInfoResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.fileType)) {
      body["FileType"] = request.fileType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUploadInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUploadInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetUploadInfoResponse({}));
  }

  /**
   * Retrieves the OSS endpoint, directory, and STS temporary credentials required to upload image task files.
   * 
   * @remarks
   * FileType currently supports only TASK. Use the returned OSS endpoint, bucket, file directory, and temporary credentials to upload files. After the file is uploaded, you can pass the complete OSS object path to ImportImage. Expiration is not supported.
   * 
   * @param request - GetUploadInfoRequest
   * @returns GetUploadInfoResponse
   */
  async getUploadInfo(request: $_model.GetUploadInfoRequest): Promise<$_model.GetUploadInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUploadInfoWithOptions(request, runtime);
  }

  /**
   * Imports an image file from Object Storage Service (OSS) as a custom image for Cloud Desktop and returns the image ID and version ID.
   * 
   * @remarks
   * Currently, only ProductType=CloudDesktop is supported. Upload the image file first, and then pass its OSS object path to initiate the import. You can call GetUploadInfo to obtain upload credentials. After the API returns the image and version IDs, you can call GetImageById or GetImageDistributeInfo to query the creation and distribution status. A successful response indicates that the import request has been accepted, not that the image is already available.
   * 
   * @param request - ImportImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportImageResponse
   */
  async importImageWithOptions(request: $_model.ImportImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.bootMode)) {
      body["BootMode"] = request.bootMode;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableSecurityCheck)) {
      body["EnableSecurityCheck"] = request.enableSecurityCheck;
    }

    if (!$dara.isNull(request.gpuCategory)) {
      body["GpuCategory"] = request.gpuCategory;
    }

    if (!$dara.isNull(request.gpuDriverType)) {
      body["GpuDriverType"] = request.gpuDriverType;
    }

    if (!$dara.isNull(request.imageName)) {
      body["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.licenseType)) {
      body["LicenseType"] = request.licenseType;
    }

    if (!$dara.isNull(request.osType)) {
      body["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.ossObjectPath)) {
      body["OssObjectPath"] = request.ossObjectPath;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.protocolType)) {
      body["ProtocolType"] = request.protocolType;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      body["SystemDiskSize"] = request.systemDiskSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportImageResponse>(await this.callApi(params, req, runtime), new $_model.ImportImageResponse({}));
  }

  /**
   * Imports an image file from Object Storage Service (OSS) as a custom image for Cloud Desktop and returns the image ID and version ID.
   * 
   * @remarks
   * Currently, only ProductType=CloudDesktop is supported. Upload the image file first, and then pass its OSS object path to initiate the import. You can call GetUploadInfo to obtain upload credentials. After the API returns the image and version IDs, you can call GetImageById or GetImageDistributeInfo to query the creation and distribution status. A successful response indicates that the import request has been accepted, not that the image is already available.
   * 
   * @param request - ImportImageRequest
   * @returns ImportImageResponse
   */
  async importImage(request: $_model.ImportImageRequest): Promise<$_model.ImportImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importImageWithOptions(request, runtime);
  }

  /**
   * Queries the memory configurations, memory statistics, and backup summaries of agent instances for the current account in a paged manner.
   * 
   * @remarks
   * Filter by Agent provider, business platform, business type, end user, and instance memory switch as needed. Retain the filter conditions and increment the page number when navigating to the next page.
   * 
   * @param request - ListAgentInstanceMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentInstanceMemoryResponse
   */
  async listAgentInstanceMemoryWithOptions(request: $_model.ListAgentInstanceMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentInstanceMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.endUserIds)) {
      query["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.excludedEndUserIds)) {
      query["ExcludedEndUserIds"] = request.excludedEndUserIds;
    }

    if (!$dara.isNull(request.memoryStatuses)) {
      query["MemoryStatuses"] = request.memoryStatuses;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchKeyword)) {
      query["SearchKeyword"] = request.searchKeyword;
    }

    if (!$dara.isNull(request.searchType)) {
      query["SearchType"] = request.searchType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentInstanceMemory",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentInstanceMemoryResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentInstanceMemoryResponse({}));
  }

  /**
   * Queries the memory configurations, memory statistics, and backup summaries of agent instances for the current account in a paged manner.
   * 
   * @remarks
   * Filter by Agent provider, business platform, business type, end user, and instance memory switch as needed. Retain the filter conditions and increment the page number when navigating to the next page.
   * 
   * @param request - ListAgentInstanceMemoryRequest
   * @returns ListAgentInstanceMemoryResponse
   */
  async listAgentInstanceMemory(request: $_model.ListAgentInstanceMemoryRequest): Promise<$_model.ListAgentInstanceMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgentInstanceMemoryWithOptions(request, runtime);
  }

  /**
   * Queries a deduplicated list of version numbers of undeleted agent instances under a specified tenant, aggregated by agent provider and optionally filtered by agent platform. The results are returned in ascending order of version numbers.
   * 
   * @param request - ListAgentInstanceVersionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentInstanceVersionsResponse
   */
  async listAgentInstanceVersionsWithOptions(request: $_model.ListAgentInstanceVersionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentInstanceVersionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgentInstanceVersions",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentInstanceVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentInstanceVersionsResponse({}));
  }

  /**
   * Queries a deduplicated list of version numbers of undeleted agent instances under a specified tenant, aggregated by agent provider and optionally filtered by agent platform. The results are returned in ascending order of version numbers.
   * 
   * @param request - ListAgentInstanceVersionsRequest
   * @returns ListAgentInstanceVersionsResponse
   */
  async listAgentInstanceVersions(request: $_model.ListAgentInstanceVersionsRequest): Promise<$_model.ListAgentInstanceVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgentInstanceVersionsWithOptions(request, runtime);
  }

  /**
   * Queries valid applications of the current account by using paging based on conditions such as the application ID, name, type, and associated product.
   * 
   * @remarks
   * When multiple filter conditions are specified, they take effect together. AppName supports contains matching. If a single-value filter and the corresponding list filter are specified at the same time, the intersection is used. To avoid empty results, specify only one of them.
   * If PageSize is omitted, the default value is 10. We recommend that you start from page 1 and query page by page until the number of retrieved records reaches the value of Count. Before you delete an application, check the Deletable field.
   * 
   * @param tmpReq - ListAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppResponse
   */
  async listAppWithOptions(tmpReq: $_model.ListAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppResponse> {
    tmpReq.validate();
    let request = new $_model.ListAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.bizTypeList)) {
      request.bizTypeListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.bizTypeList, "BizTypeList", "json");
    }

    if (!$dara.isNull(tmpReq.productTypeList)) {
      request.productTypeListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.productTypeList, "ProductTypeList", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appName)) {
      body["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.appType)) {
      body["AppType"] = request.appType;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.bizTypeListShrink)) {
      body["BizTypeList"] = request.bizTypeListShrink;
    }

    if (!$dara.isNull(request.originAppType)) {
      body["OriginAppType"] = request.originAppType;
    }

    if (!$dara.isNull(request.osType)) {
      body["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.productTypeListShrink)) {
      body["ProductTypeList"] = request.productTypeListShrink;
    }

    if (!$dara.isNull(request.subAppType)) {
      body["SubAppType"] = request.subAppType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApp",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppResponse>(await this.callApi(params, req, runtime), new $_model.ListAppResponse({}));
  }

  /**
   * Queries valid applications of the current account by using paging based on conditions such as the application ID, name, type, and associated product.
   * 
   * @remarks
   * When multiple filter conditions are specified, they take effect together. AppName supports contains matching. If a single-value filter and the corresponding list filter are specified at the same time, the intersection is used. To avoid empty results, specify only one of them.
   * If PageSize is omitted, the default value is 10. We recommend that you start from page 1 and query page by page until the number of retrieved records reaches the value of Count. Before you delete an application, check the Deletable field.
   * 
   * @param request - ListAppRequest
   * @returns ListAppResponse
   */
  async listApp(request: $_model.ListAppRequest): Promise<$_model.ListAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAppWithOptions(request, runtime);
  }

  /**
   * Queries the details of multiple app instance groups that meet the specified conditions.
   * 
   * @param request - ListAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppInstanceGroupResponse
   */
  async listAppInstanceGroupWithOptions(request: $_model.ListAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppInstanceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appCenterImageId)) {
      query["AppCenterImageId"] = request.appCenterImageId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      query["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.nodeInstanceType)) {
      query["NodeInstanceType"] = request.nodeInstanceType;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      query["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.excludedUserGroupIds)) {
      body["ExcludedUserGroupIds"] = request.excludedUserGroupIds;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      body["UserGroupIds"] = request.userGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ListAppInstanceGroupResponse({}));
  }

  /**
   * Queries the details of multiple app instance groups that meet the specified conditions.
   * 
   * @param request - ListAppInstanceGroupRequest
   * @returns ListAppInstanceGroupResponse
   */
  async listAppInstanceGroup(request: $_model.ListAppInstanceGroupRequest): Promise<$_model.ListAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the available session specifications for the current account based on the product, region, operating system, and specification conditions, returning results through paging.
   * 
   * @remarks
   * This operation is used to select session specifications and does not create resources. The returned scope is affected by the available specifications and business region of the account. An empty result does not indicate a request failure.
   * **Filtering and pagination:**
   * - `ProductType` is required. Explicitly specify `BizRegionId`, `PageNumber`, and `PageSize`.
   * - If `BizRegionId` is not provided, the region of the current request is used. You can call [ListRegions](https://api.aliyun.com/document/appstream-center/2021-09-01/ListRegions) to obtain the business region.
   * - You can specify both `AppInstanceType` and `AppInstanceTypeList`. In this case, only the specifications that meet both conditions are returned. No priority override exists. The list can contain up to 100 items.
   * - The specification family, CPU, memory, GPU memory, operating system, and category conditions are filtered by intersection. The union is not automatically applied.
   * - Pass `PageNumber` starting from 1. Use `TotalCount`, `PageSize`, and `PageNumber` to continue pagination until all matching results are read.
   * **Inventory and subsequent calls:**
   * - Inventory is queried only when `QueryInventory=true`. If inventory information is not obtained, you cannot determine that the inventory is 0.
   * - The inventory is the current query result and does not represent a successful reservation.
   * - After obtaining `AppInstanceType`, you can query the price based on the session specification parameter requirements of [GetResourcePrice](https://api.aliyun.com/document/appstream-center/2021-09-01/GetResourcePrice).
   * - The current query does not use `AppCenterImageId` to filter specifications. Do not use this parameter to determine the compatibility between images and specifications.
   * Field examples are used to demonstrate how to fill in the fields. The existence of example specifications in the selected region or account is not guaranteed. The GPU count field does not currently provide values. Use the GPU memory field to understand the specifications.
   * 
   * @param request - ListAppInstanceTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppInstanceTypeResponse
   */
  async listAppInstanceTypeWithOptions(request: $_model.ListAppInstanceTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppInstanceTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appCenterImageId)) {
      query["AppCenterImageId"] = request.appCenterImageId;
    }

    if (!$dara.isNull(request.appInstanceType)) {
      query["AppInstanceType"] = request.appInstanceType;
    }

    if (!$dara.isNull(request.appInstanceTypeFamily)) {
      query["AppInstanceTypeFamily"] = request.appInstanceTypeFamily;
    }

    if (!$dara.isNull(request.appInstanceTypeList)) {
      query["AppInstanceTypeList"] = request.appInstanceTypeList;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.cpu)) {
      query["Cpu"] = request.cpu;
    }

    if (!$dara.isNull(request.gpuMemory)) {
      query["GpuMemory"] = request.gpuMemory;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.memory)) {
      query["Memory"] = request.memory;
    }

    if (!$dara.isNull(request.osType)) {
      query["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.queryInventory)) {
      query["QueryInventory"] = request.queryInventory;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAppInstanceType",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppInstanceTypeResponse>(await this.callApi(params, req, runtime), new $_model.ListAppInstanceTypeResponse({}));
  }

  /**
   * Performs a paged query on the available session specifications for the current account based on the product, region, operating system, and specification conditions, returning results through paging.
   * 
   * @remarks
   * This operation is used to select session specifications and does not create resources. The returned scope is affected by the available specifications and business region of the account. An empty result does not indicate a request failure.
   * **Filtering and pagination:**
   * - `ProductType` is required. Explicitly specify `BizRegionId`, `PageNumber`, and `PageSize`.
   * - If `BizRegionId` is not provided, the region of the current request is used. You can call [ListRegions](https://api.aliyun.com/document/appstream-center/2021-09-01/ListRegions) to obtain the business region.
   * - You can specify both `AppInstanceType` and `AppInstanceTypeList`. In this case, only the specifications that meet both conditions are returned. No priority override exists. The list can contain up to 100 items.
   * - The specification family, CPU, memory, GPU memory, operating system, and category conditions are filtered by intersection. The union is not automatically applied.
   * - Pass `PageNumber` starting from 1. Use `TotalCount`, `PageSize`, and `PageNumber` to continue pagination until all matching results are read.
   * **Inventory and subsequent calls:**
   * - Inventory is queried only when `QueryInventory=true`. If inventory information is not obtained, you cannot determine that the inventory is 0.
   * - The inventory is the current query result and does not represent a successful reservation.
   * - After obtaining `AppInstanceType`, you can query the price based on the session specification parameter requirements of [GetResourcePrice](https://api.aliyun.com/document/appstream-center/2021-09-01/GetResourcePrice).
   * - The current query does not use `AppCenterImageId` to filter specifications. Do not use this parameter to determine the compatibility between images and specifications.
   * Field examples are used to demonstrate how to fill in the fields. The existence of example specifications in the selected region or account is not guaranteed. The GPU count field does not currently provide values. Use the GPU memory field to understand the specifications.
   * 
   * @param request - ListAppInstanceTypeRequest
   * @returns ListAppInstanceTypeResponse
   */
  async listAppInstanceType(request: $_model.ListAppInstanceTypeRequest): Promise<$_model.ListAppInstanceTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAppInstanceTypeWithOptions(request, runtime);
  }

  /**
   * Queries the details of session instances in a delivery group, including instance IDs, instance statuses, creation time, update time, session statuses, and public IP addresses of primary network interface controllers (NICs).
   * 
   * @param request - ListAppInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppInstancesResponse
   */
  async listAppInstancesWithOptions(request: $_model.ListAppInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceId)) {
      query["AppInstanceId"] = request.appInstanceId;
    }

    if (!$dara.isNull(request.includeDeleted)) {
      query["IncludeDeleted"] = request.includeDeleted;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.userIdList)) {
      query["UserIdList"] = request.userIdList;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceIdList)) {
      body["AppInstanceIdList"] = request.appInstanceIdList;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAppInstances",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListAppInstancesResponse({}));
  }

  /**
   * Queries the details of session instances in a delivery group, including instance IDs, instance statuses, creation time, update time, session statuses, and public IP addresses of primary network interface controllers (NICs).
   * 
   * @param request - ListAppInstancesRequest
   * @returns ListAppInstancesResponse
   */
  async listAppInstances(request: $_model.ListAppInstancesRequest): Promise<$_model.ListAppInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAppInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the deployed applications in the image used by a specified delivery group with paging and returns the number of users with per-application authorization for each application.
   * 
   * @remarks
   * ## Operation description
   * This operation returns the list of deployed applications in the application image used by a specified delivery group, including the application ID, name, version, icon, and the number of users currently **authorized by application** for each application (AuthorizedUserCount).
   * The returned AppId is the input for per-application authorization: when you call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation to add or remove authorized users for a specified application in a delivery group, pass in the AppId returned by this operation.
   * ## Before you begin
   * - The delivery group is created, and **ProductType matches the product type of the delivery group**. If the delivery group does not exist or the product type does not match, the error code `InvalidAppInstanceGroup.NotFound` is returned.
   * ## Parameter description
   * - **AppInstanceGroupId is required**. This parameter is marked as optional in the parameter table, but the error code `InvalidParameter.AppInstanceGroupId` is returned if it is not specified.
   * - PageNumber starts from 1. Valid values of PageSize: 1 to 100. If the values are invalid, the error codes `InvalidParameter.PageNumber` and `InvalidParameter.PageSize` are returned respectively.
   * - If no applications are deployed in the delivery group image, the operation returns normally: Apps is an empty list and TotalCount is 0.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the delivery group ID (AppInstanceGroupId).
   * 2. Call this operation to obtain the list of deployed applications in the delivery group and the AppId of each application.
   * 3. To authorize by application, call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation with the returned AppId.
   * 
   * @param request - ListAppsByAppInstanceGroupIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppsByAppInstanceGroupIdResponse
   */
  async listAppsByAppInstanceGroupIdWithOptions(request: $_model.ListAppsByAppInstanceGroupIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppsByAppInstanceGroupIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAppsByAppInstanceGroupId",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppsByAppInstanceGroupIdResponse>(await this.callApi(params, req, runtime), new $_model.ListAppsByAppInstanceGroupIdResponse({}));
  }

  /**
   * Queries the deployed applications in the image used by a specified delivery group with paging and returns the number of users with per-application authorization for each application.
   * 
   * @remarks
   * ## Operation description
   * This operation returns the list of deployed applications in the application image used by a specified delivery group, including the application ID, name, version, icon, and the number of users currently **authorized by application** for each application (AuthorizedUserCount).
   * The returned AppId is the input for per-application authorization: when you call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation to add or remove authorized users for a specified application in a delivery group, pass in the AppId returned by this operation.
   * ## Before you begin
   * - The delivery group is created, and **ProductType matches the product type of the delivery group**. If the delivery group does not exist or the product type does not match, the error code `InvalidAppInstanceGroup.NotFound` is returned.
   * ## Parameter description
   * - **AppInstanceGroupId is required**. This parameter is marked as optional in the parameter table, but the error code `InvalidParameter.AppInstanceGroupId` is returned if it is not specified.
   * - PageNumber starts from 1. Valid values of PageSize: 1 to 100. If the values are invalid, the error codes `InvalidParameter.PageNumber` and `InvalidParameter.PageSize` are returned respectively.
   * - If no applications are deployed in the delivery group image, the operation returns normally: Apps is an empty list and TotalCount is 0.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the delivery group ID (AppInstanceGroupId).
   * 2. Call this operation to obtain the list of deployed applications in the delivery group and the AppId of each application.
   * 3. To authorize by application, call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation with the returned AppId.
   * 
   * @param request - ListAppsByAppInstanceGroupIdRequest
   * @returns ListAppsByAppInstanceGroupIdResponse
   */
  async listAppsByAppInstanceGroupId(request: $_model.ListAppsByAppInstanceGroupIdRequest): Promise<$_model.ListAppsByAppInstanceGroupIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAppsByAppInstanceGroupIdWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the app instance groups for which a specified user has obtained access permissions through app instance group-level authorization, and supports fuzzy filtering by app instance group ID, app instance group name, application ID, and application name.
   * 
   * @remarks
   * ## Operation description
   * This operation queries the list of app instance groups to which a specified user (EndUserId) has been granted **app instance group-level authorization**. It returns the basic information of each app instance group (such as ID, name, status, region, creation time, and expiration time) and the list of applications deployed in the app instance group.
   * Scope of returned results:
   * - Only app instance groups that are authorized to the user as a whole through the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation are returned. Records authorized for individual applications through the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation are not included.
   * - Only app instance groups whose product type matches ProductType and that are not deleted are returned. If no applications are deployed in the app instance group image, the app instance group is not returned.
   * - The results are sorted in descending order based on the update time of the authorization records. The most recently authorized or modified app instance groups are ranked first.
   * ## Before you begin
   * - The [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation is called to authorize the app instance group to the user.
   * ## Parameter description
   * - **ProductType and EndUserId are required**. If ProductType is not specified, the error code `InvalidParameter.ProductType` is returned. If EndUserId is not specified, the error code `InvalidParameter.UserId` is returned.
   * - EndUserId uses **exact match** based on the username. AppInstanceGroupId, AppInstanceGroupName, AppId, and AppName use **fuzzy match** (a hit occurs if the string is contained). If multiple filter conditions are specified, all conditions must be met.
   * - PageNumber starts from 1. Valid values for PageSize: 1 to 100.
   * - If the user does not have any app instance groups with authorization that meet the conditional requirements, the operation returns a normal response: AppInstanceGroupModels is an empty list and TotalCount is 0.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID, and then call the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation to authorize the app instance group to the user.
   * 2. Call this operation to query the app instance groups authorized for the user and the applications deployed in the app instance groups.
   * 3. To obtain the application connection ticket for the user, call the [GetConnectionTicket](~~GetConnectionTicket~~) operation based on the returned AppInstanceGroupId and the AppId in Apps.
   * 
   * @param request - ListAuthorizedAppInstanceGroupByUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedAppInstanceGroupByUserResponse
   */
  async listAuthorizedAppInstanceGroupByUserWithOptions(request: $_model.ListAuthorizedAppInstanceGroupByUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedAppInstanceGroupByUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      query["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      query["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedAppInstanceGroupByUser",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedAppInstanceGroupByUserResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedAppInstanceGroupByUserResponse({}));
  }

  /**
   * Performs a paging query on the app instance groups for which a specified user has obtained access permissions through app instance group-level authorization, and supports fuzzy filtering by app instance group ID, app instance group name, application ID, and application name.
   * 
   * @remarks
   * ## Operation description
   * This operation queries the list of app instance groups to which a specified user (EndUserId) has been granted **app instance group-level authorization**. It returns the basic information of each app instance group (such as ID, name, status, region, creation time, and expiration time) and the list of applications deployed in the app instance group.
   * Scope of returned results:
   * - Only app instance groups that are authorized to the user as a whole through the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation are returned. Records authorized for individual applications through the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation are not included.
   * - Only app instance groups whose product type matches ProductType and that are not deleted are returned. If no applications are deployed in the app instance group image, the app instance group is not returned.
   * - The results are sorted in descending order based on the update time of the authorization records. The most recently authorized or modified app instance groups are ranked first.
   * ## Before you begin
   * - The [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation is called to authorize the app instance group to the user.
   * ## Parameter description
   * - **ProductType and EndUserId are required**. If ProductType is not specified, the error code `InvalidParameter.ProductType` is returned. If EndUserId is not specified, the error code `InvalidParameter.UserId` is returned.
   * - EndUserId uses **exact match** based on the username. AppInstanceGroupId, AppInstanceGroupName, AppId, and AppName use **fuzzy match** (a hit occurs if the string is contained). If multiple filter conditions are specified, all conditions must be met.
   * - PageNumber starts from 1. Valid values for PageSize: 1 to 100.
   * - If the user does not have any app instance groups with authorization that meet the conditional requirements, the operation returns a normal response: AppInstanceGroupModels is an empty list and TotalCount is 0.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID, and then call the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation to authorize the app instance group to the user.
   * 2. Call this operation to query the app instance groups authorized for the user and the applications deployed in the app instance groups.
   * 3. To obtain the application connection ticket for the user, call the [GetConnectionTicket](~~GetConnectionTicket~~) operation based on the returned AppInstanceGroupId and the AppId in Apps.
   * 
   * @param request - ListAuthorizedAppInstanceGroupByUserRequest
   * @returns ListAuthorizedAppInstanceGroupByUserResponse
   */
  async listAuthorizedAppInstanceGroupByUser(request: $_model.ListAuthorizedAppInstanceGroupByUserRequest): Promise<$_model.ListAuthorizedAppInstanceGroupByUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAuthorizedAppInstanceGroupByUserWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve the applications for which a specified user has obtained access permissions through application authorization, and supports fuzzy filtering by app instance group ID, app instance group name, application ID, or application name.
   * 
   * @remarks
   * ## Operation description
   * This operation queries the applications authorized for a specified user at the application level. **It returns only the records of applications authorized for the user at the application level** (for example, authorization completed by calling the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation). Authorization granted for an entire app instance group by calling the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation is not included in the response.
   * The response is deduplicated by the combination of app instance group and application. Each record corresponds to an application within an app instance group.
   * ## Before you begin
   * - The user exists in the current account. If the user does not exist, the error code User.NotFound is returned. You can call the [DescribeUsers](https://help.aliyun.com/document_detail/436936.html) operation to obtain the username.
   * - The app instance group to which the application belongs has been created, and the application has been authorized for the user at the application level. If no application-level authorization has been performed, an empty application list is returned.
   * ## Metric description
   * - **EndUserId and ProductType are required.** Set ProductType to CloudApp, which indicates WUYING Cloud App.
   * - AppInstanceGroupId, AppId, AppInstanceGroupName, and AppName are optional filter conditions. Fuzzy match is used for all these parameters, and they can be used in any combination. If all of them are omitted, all application-level authorization records for the user are returned.
   * - Use PageNumber and PageSize for paging. PageNumber starts from 1, and the valid values for PageSize range from 1 to 100. You can determine whether to continue the query based on the returned TotalCount.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](https://help.aliyun.com/document_detail/428506.html) or [GetAppInstanceGroup](https://help.aliyun.com/document_detail/600836.html) operation to obtain the app instance group ID (AppInstanceGroupId) and the application IDs (AppId in the Apps list) of the applications deployed in the app instance group.
   * 2. Call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation to authorize the applications for the target user.
   * 3. Call this operation to query the applications authorized for the user.
   * 
   * @param request - ListAuthorizedAppsByUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedAppsByUserResponse
   */
  async listAuthorizedAppsByUserWithOptions(request: $_model.ListAuthorizedAppsByUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedAppsByUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      query["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedAppsByUser",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedAppsByUserResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedAppsByUserResponse({}));
  }

  /**
   * Performs a paging query to retrieve the applications for which a specified user has obtained access permissions through application authorization, and supports fuzzy filtering by app instance group ID, app instance group name, application ID, or application name.
   * 
   * @remarks
   * ## Operation description
   * This operation queries the applications authorized for a specified user at the application level. **It returns only the records of applications authorized for the user at the application level** (for example, authorization completed by calling the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation). Authorization granted for an entire app instance group by calling the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation is not included in the response.
   * The response is deduplicated by the combination of app instance group and application. Each record corresponds to an application within an app instance group.
   * ## Before you begin
   * - The user exists in the current account. If the user does not exist, the error code User.NotFound is returned. You can call the [DescribeUsers](https://help.aliyun.com/document_detail/436936.html) operation to obtain the username.
   * - The app instance group to which the application belongs has been created, and the application has been authorized for the user at the application level. If no application-level authorization has been performed, an empty application list is returned.
   * ## Metric description
   * - **EndUserId and ProductType are required.** Set ProductType to CloudApp, which indicates WUYING Cloud App.
   * - AppInstanceGroupId, AppId, AppInstanceGroupName, and AppName are optional filter conditions. Fuzzy match is used for all these parameters, and they can be used in any combination. If all of them are omitted, all application-level authorization records for the user are returned.
   * - Use PageNumber and PageSize for paging. PageNumber starts from 1, and the valid values for PageSize range from 1 to 100. You can determine whether to continue the query based on the returned TotalCount.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](https://help.aliyun.com/document_detail/428506.html) or [GetAppInstanceGroup](https://help.aliyun.com/document_detail/600836.html) operation to obtain the app instance group ID (AppInstanceGroupId) and the application IDs (AppId in the Apps list) of the applications deployed in the app instance group.
   * 2. Call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation to authorize the applications for the target user.
   * 3. Call this operation to query the applications authorized for the user.
   * 
   * @param request - ListAuthorizedAppsByUserRequest
   * @returns ListAuthorizedAppsByUserResponse
   */
  async listAuthorizedAppsByUser(request: $_model.ListAuthorizedAppsByUserRequest): Promise<$_model.ListAuthorizedAppsByUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAuthorizedAppsByUserWithOptions(request, runtime);
  }

  /**
   * Queries the user groups authorized for an app instance group.
   * 
   * @param request - ListAuthorizedUserGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedUserGroupsResponse
   */
  async listAuthorizedUserGroupsWithOptions(request: $_model.ListAuthorizedUserGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedUserGroupsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      body["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupName)) {
      body["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedUserGroups",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedUserGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedUserGroupsResponse({}));
  }

  /**
   * Queries the user groups authorized for an app instance group.
   * 
   * @param request - ListAuthorizedUserGroupsRequest
   * @returns ListAuthorizedUserGroupsResponse
   */
  async listAuthorizedUserGroups(request: $_model.ListAuthorizedUserGroupsRequest): Promise<$_model.ListAuthorizedUserGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAuthorizedUserGroupsWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the authorized user list of a specified app instance group or app instance group set, and supports exact or fuzzy filtering by username.
   * 
   * @remarks
   * ## Operation description
   * This operation queries the currently authorized users of a specified app instance group (AppInstanceGroupId) or app instance group set (AppInstanceGroupSetId). It returns the username, account type, email address, phone number, and the authorization mode of the app instance group to which each user belongs.
   * - This operation returns **authorization relationships**, which does not indicate that the users are currently online or have established connections.
   * - In the Cloud Browser product, an app instance group is a cloud browser group, and the app instance group ID is the browser group ID.
   * The return scope depends on the authorization mode of the app instance group (the AuthMode response parameter):
   * - When the authorization mode is `App` (application authorization) or `AppInstanceGroup` (app instance group authorization): returns the users authorized by app instance group through the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation and the users authorized by application through the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation. If AppId is specified, only the users **specifically authorized for this application** are returned.
   * - When the authorization mode is `Session` (session authorization): returns the users who are granted persistent sessions, and lists all persistent session IDs granted to each user in AppInstancePersistentIds. If AppInstancePersistentId is specified, only the users granted this session are returned.
   * - When querying by app instance group set: returns the users authorized to the set. The AppInstanceGroupId response parameter is the primary app instance group ID of the set, and AppInstanceGroupSetId is the ID of the queried set.
   * When querying by app instance group, the results are sorted in descending order of authorization time, with the most recently authorized users listed first.
   * ## Before you begin
   * - The target app instance group or app instance group set has been created, belongs to the current account, and its product type matches ProductType. Otherwise, a resource not found error code is returned.
   * - Users have been authorized through the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) or [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation. If no users have been authorized, the operation returns a normal response with Users as an empty list and TotalCount as 0.
   * ## Parameter description
   * - **ProductType, PageNumber, and PageSize are required**. If the value of ProductType is invalid, the `ProductTypeInvalid` error code is returned.
   * - **You must specify either AppInstanceGroupId or AppInstanceGroupSetId, but not both**. If both are specified or neither is specified, the `InvalidParameter.AppInstanceGroupId/AppInstanceGroupSetId` error code is returned.
   * - **AppId and AppInstancePersistentId are not supported when querying by app instance group set**. If either is specified, the `InvalidParameter.AppId` or `InvalidParameter.AppInstancePersistentId` error code is returned.
   * - EndUserId performs **exact match** by username, and UserIdFuzzy performs **fuzzy match** by username (a hit occurs if the username contains the keyword). Both can be specified at the same time, and both conditions must be met.
   * - PageNumber starts from 1. The value range of PageSize is 1 to 100.
   * - When the authorization mode is `App` or `AppInstanceGroup`, TotalCount is the **number of authorization records** that meet the conditions. If the same user has multiple authorization records (for example, authorized for multiple applications), the user is merged into one in Users. Therefore, the number of users returned on the current page may be less than PageSize. Use TotalCount to determine whether to continue paging. When the authorization mode is `Session`, TotalCount is the number of deduplicated users.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID. For cloud browser groups, call the [ListBrowserInstanceGroup](~~ListBrowserInstanceGroup~~) operation.
   * 2. Call the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation to authorize by app instance group, or call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation to authorize by application.
   * 3. Call this operation to query the authorized users. To remove authorization, pass the returned EndUserId to the UnAuthorizeUserIds parameter of the preceding authorization operations.
   * ## Error codes
   * - `ProductTypeInvalid`: The value of ProductType is invalid.
   * - `InvalidParameter.AppInstanceGroupId/AppInstanceGroupSetId`: Both AppInstanceGroupId and AppInstanceGroupSetId are specified, or neither is specified.
   * - `InvalidParameter.AppId`: AppId is specified when querying by app instance group set.
   * - `InvalidParameter.AppInstancePersistentId`: AppInstancePersistentId is specified when querying by app instance group set.
   * - `InvalidAppInstanceGroupSpecItem.NotFound`: The app instance group does not exist, does not belong to the current account, or the product type does not match.
   * - `InvalidBrowserInstanceGroup.NotFound`: When ProductType is `CloudBrowser`, the cloud browser group does not exist, does not belong to the current account, or the product type does not match.
   * - `InvalidAppInstanceGroupSet.NotFound`: The app instance group set does not exist, does not belong to the current account, the product type does not match, or there is no available primary app instance group in the set.
   * - `InvalidAppInstanceGroupSet.ActivationFailed`: The app instance group set is not in an available state.
   * 
   * @param request - ListAuthorizedUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedUsersResponse
   */
  async listAuthorizedUsersWithOptions(request: $_model.ListAuthorizedUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endUserId)) {
      query["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.userIdFuzzy)) {
      query["UserIdFuzzy"] = request.userIdFuzzy;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      body["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.appInstancePersistentId)) {
      body["AppInstancePersistentId"] = request.appInstancePersistentId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedUsers",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedUsersResponse({}));
  }

  /**
   * Performs a paging query on the authorized user list of a specified app instance group or app instance group set, and supports exact or fuzzy filtering by username.
   * 
   * @remarks
   * ## Operation description
   * This operation queries the currently authorized users of a specified app instance group (AppInstanceGroupId) or app instance group set (AppInstanceGroupSetId). It returns the username, account type, email address, phone number, and the authorization mode of the app instance group to which each user belongs.
   * - This operation returns **authorization relationships**, which does not indicate that the users are currently online or have established connections.
   * - In the Cloud Browser product, an app instance group is a cloud browser group, and the app instance group ID is the browser group ID.
   * The return scope depends on the authorization mode of the app instance group (the AuthMode response parameter):
   * - When the authorization mode is `App` (application authorization) or `AppInstanceGroup` (app instance group authorization): returns the users authorized by app instance group through the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation and the users authorized by application through the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation. If AppId is specified, only the users **specifically authorized for this application** are returned.
   * - When the authorization mode is `Session` (session authorization): returns the users who are granted persistent sessions, and lists all persistent session IDs granted to each user in AppInstancePersistentIds. If AppInstancePersistentId is specified, only the users granted this session are returned.
   * - When querying by app instance group set: returns the users authorized to the set. The AppInstanceGroupId response parameter is the primary app instance group ID of the set, and AppInstanceGroupSetId is the ID of the queried set.
   * When querying by app instance group, the results are sorted in descending order of authorization time, with the most recently authorized users listed first.
   * ## Before you begin
   * - The target app instance group or app instance group set has been created, belongs to the current account, and its product type matches ProductType. Otherwise, a resource not found error code is returned.
   * - Users have been authorized through the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) or [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation. If no users have been authorized, the operation returns a normal response with Users as an empty list and TotalCount as 0.
   * ## Parameter description
   * - **ProductType, PageNumber, and PageSize are required**. If the value of ProductType is invalid, the `ProductTypeInvalid` error code is returned.
   * - **You must specify either AppInstanceGroupId or AppInstanceGroupSetId, but not both**. If both are specified or neither is specified, the `InvalidParameter.AppInstanceGroupId/AppInstanceGroupSetId` error code is returned.
   * - **AppId and AppInstancePersistentId are not supported when querying by app instance group set**. If either is specified, the `InvalidParameter.AppId` or `InvalidParameter.AppInstancePersistentId` error code is returned.
   * - EndUserId performs **exact match** by username, and UserIdFuzzy performs **fuzzy match** by username (a hit occurs if the username contains the keyword). Both can be specified at the same time, and both conditions must be met.
   * - PageNumber starts from 1. The value range of PageSize is 1 to 100.
   * - When the authorization mode is `App` or `AppInstanceGroup`, TotalCount is the **number of authorization records** that meet the conditions. If the same user has multiple authorization records (for example, authorized for multiple applications), the user is merged into one in Users. Therefore, the number of users returned on the current page may be less than PageSize. Use TotalCount to determine whether to continue paging. When the authorization mode is `Session`, TotalCount is the number of deduplicated users.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID. For cloud browser groups, call the [ListBrowserInstanceGroup](~~ListBrowserInstanceGroup~~) operation.
   * 2. Call the [AuthorizeInstanceGroup](~~AuthorizeInstanceGroup~~) operation to authorize by app instance group, or call the [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~) operation to authorize by application.
   * 3. Call this operation to query the authorized users. To remove authorization, pass the returned EndUserId to the UnAuthorizeUserIds parameter of the preceding authorization operations.
   * ## Error codes
   * - `ProductTypeInvalid`: The value of ProductType is invalid.
   * - `InvalidParameter.AppInstanceGroupId/AppInstanceGroupSetId`: Both AppInstanceGroupId and AppInstanceGroupSetId are specified, or neither is specified.
   * - `InvalidParameter.AppId`: AppId is specified when querying by app instance group set.
   * - `InvalidParameter.AppInstancePersistentId`: AppInstancePersistentId is specified when querying by app instance group set.
   * - `InvalidAppInstanceGroupSpecItem.NotFound`: The app instance group does not exist, does not belong to the current account, or the product type does not match.
   * - `InvalidBrowserInstanceGroup.NotFound`: When ProductType is `CloudBrowser`, the cloud browser group does not exist, does not belong to the current account, or the product type does not match.
   * - `InvalidAppInstanceGroupSet.NotFound`: The app instance group set does not exist, does not belong to the current account, the product type does not match, or there is no available primary app instance group in the set.
   * - `InvalidAppInstanceGroupSet.ActivationFailed`: The app instance group set is not in an available state.
   * 
   * @param request - ListAuthorizedUsersRequest
   * @returns ListAuthorizedUsersResponse
   */
  async listAuthorizedUsers(request: $_model.ListAuthorizedUsersRequest): Promise<$_model.ListAuthorizedUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAuthorizedUsersWithOptions(request, runtime);
  }

  /**
   * Queries the binding information between users and resources.
   * 
   * @param request - ListBindInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBindInfoResponse
   */
  async listBindInfoWithOptions(request: $_model.ListBindInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBindInfoResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appIdList)) {
      body["AppIdList"] = request.appIdList;
    }

    if (!$dara.isNull(request.appInstanceGroupIdList)) {
      body["AppInstanceGroupIdList"] = request.appInstanceGroupIdList;
    }

    if (!$dara.isNull(request.appInstanceIdList)) {
      body["AppInstanceIdList"] = request.appInstanceIdList;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.userIdList)) {
      body["UserIdList"] = request.userIdList;
    }

    if (!$dara.isNull(request.wyIdList)) {
      body["WyIdList"] = request.wyIdList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBindInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBindInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListBindInfoResponse({}));
  }

  /**
   * Queries the binding information between users and resources.
   * 
   * @param request - ListBindInfoRequest
   * @returns ListBindInfoResponse
   */
  async listBindInfo(request: $_model.ListBindInfoRequest): Promise<$_model.ListBindInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBindInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of bookmarks under a specified cloud browser group or delivery group set by using paging.
   * 
   * @param request - ListBrowserBookmarksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBrowserBookmarksResponse
   */
  async listBrowserBookmarksWithOptions(request: $_model.ListBrowserBookmarksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBrowserBookmarksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.browserInstanceGroupId)) {
      query["BrowserInstanceGroupId"] = request.browserInstanceGroupId;
    }

    if (!$dara.isNull(request.browserInstanceGroupSetId)) {
      query["BrowserInstanceGroupSetId"] = request.browserInstanceGroupSetId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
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
      action: "ListBrowserBookmarks",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBrowserBookmarksResponse>(await this.callApi(params, req, runtime), new $_model.ListBrowserBookmarksResponse({}));
  }

  /**
   * Queries the list of bookmarks under a specified cloud browser group or delivery group set by using paging.
   * 
   * @param request - ListBrowserBookmarksRequest
   * @returns ListBrowserBookmarksResponse
   */
  async listBrowserBookmarks(request: $_model.ListBrowserBookmarksRequest): Promise<$_model.ListBrowserBookmarksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBrowserBookmarksWithOptions(request, runtime);
  }

  /**
   * Queries cloud browser groups and their current status by using paging.
   * 
   * @remarks
   * This topic describes how to use queries in the monthly active user (MAU) billing scenario.
   * ## Query conditions
   * You can filter by browser group identity, name, business region, office network, set, authorized user group, and status. You can specify only one value for status filtering at a time.
   * ## Paging
   * Use `PageNumber` and `PageSize` to perform a paged query. Use the returned `TotalCount` to determine whether to query the next page.
   * ## What to do next
   * To view the detailed configuration of a single browser group, invoke `GetBrowserInstanceGroup` by using the returned identity.
   * ## Example description
   * The `-` in the examples only indicates that the current scenario does not apply or the field is not returned. It is not a character string actually returned by the API operation. Common resource identity examples are masked. Use the actual query results when you use them.
   * 
   * @param request - ListBrowserInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBrowserInstanceGroupResponse
   */
  async listBrowserInstanceGroupWithOptions(request: $_model.ListBrowserInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBrowserInstanceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      query["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.browserInstanceGroupId)) {
      query["BrowserInstanceGroupId"] = request.browserInstanceGroupId;
    }

    if (!$dara.isNull(request.browserInstanceGroupName)) {
      query["BrowserInstanceGroupName"] = request.browserInstanceGroupName;
    }

    if (!$dara.isNull(request.cloudBrowserName)) {
      query["CloudBrowserName"] = request.cloudBrowserName;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      query["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.tier)) {
      query["Tier"] = request.tier;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.excludedUserGroupIds)) {
      body["ExcludedUserGroupIds"] = request.excludedUserGroupIds;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.status)) {
      bodyFlat["Status"] = request.status;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      body["UserGroupIds"] = request.userGroupIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBrowserInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBrowserInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ListBrowserInstanceGroupResponse({}));
  }

  /**
   * Queries cloud browser groups and their current status by using paging.
   * 
   * @remarks
   * This topic describes how to use queries in the monthly active user (MAU) billing scenario.
   * ## Query conditions
   * You can filter by browser group identity, name, business region, office network, set, authorized user group, and status. You can specify only one value for status filtering at a time.
   * ## Paging
   * Use `PageNumber` and `PageSize` to perform a paged query. Use the returned `TotalCount` to determine whether to query the next page.
   * ## What to do next
   * To view the detailed configuration of a single browser group, invoke `GetBrowserInstanceGroup` by using the returned identity.
   * ## Example description
   * The `-` in the examples only indicates that the current scenario does not apply or the field is not returned. It is not a character string actually returned by the API operation. Common resource identity examples are masked. Use the actual query results when you use them.
   * 
   * @param request - ListBrowserInstanceGroupRequest
   * @returns ListBrowserInstanceGroupResponse
   */
  async listBrowserInstanceGroup(request: $_model.ListBrowserInstanceGroupRequest): Promise<$_model.ListBrowserInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBrowserInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the list of access restriction URLs configured for a specified browser delivery group or delivery group set.
   * 
   * @remarks
   * Invoke this operation to perform a paging query on the list of access restriction URLs (Restricted URLs) configured for a cloud browser delivery group or delivery group set to view the details of the URLs configured in the current access control policy.
   * You must specify either BrowserInstanceGroupId or BrowserInstanceGroupSetId, but not both. If you specify BrowserInstanceGroupId, the restricted URLs for the delivery group are queried. If you specify BrowserInstanceGroupSetId, the restricted URLs for the delivery group set are queried. Specifying both or neither returns a parameter error.
   * You can use Keyword to filter restricted URLs by using a case-insensitive include match. If this parameter is not specified, all restricted URLs are returned. Pagination is controlled by PageNumber and PageSize. Valid values for PageSize: 1 to 200. Default value: 200. Default value for PageNumber: 0. If the value is less than 1, the first page is returned. In the response, TotalCount indicates the total number of records that meet the filter conditions, and Data contains the records on the current page. If no data is found, an empty array is returned.
   * 
   * @param request - ListBrowserRestrictedURLsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBrowserRestrictedURLsResponse
   */
  async listBrowserRestrictedURLsWithOptions(request: $_model.ListBrowserRestrictedURLsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBrowserRestrictedURLsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.browserInstanceGroupId)) {
      query["BrowserInstanceGroupId"] = request.browserInstanceGroupId;
    }

    if (!$dara.isNull(request.browserInstanceGroupSetId)) {
      query["BrowserInstanceGroupSetId"] = request.browserInstanceGroupSetId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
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
      action: "ListBrowserRestrictedURLs",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBrowserRestrictedURLsResponse>(await this.callApi(params, req, runtime), new $_model.ListBrowserRestrictedURLsResponse({}));
  }

  /**
   * Performs a paging query on the list of access restriction URLs configured for a specified browser delivery group or delivery group set.
   * 
   * @remarks
   * Invoke this operation to perform a paging query on the list of access restriction URLs (Restricted URLs) configured for a cloud browser delivery group or delivery group set to view the details of the URLs configured in the current access control policy.
   * You must specify either BrowserInstanceGroupId or BrowserInstanceGroupSetId, but not both. If you specify BrowserInstanceGroupId, the restricted URLs for the delivery group are queried. If you specify BrowserInstanceGroupSetId, the restricted URLs for the delivery group set are queried. Specifying both or neither returns a parameter error.
   * You can use Keyword to filter restricted URLs by using a case-insensitive include match. If this parameter is not specified, all restricted URLs are returned. Pagination is controlled by PageNumber and PageSize. Valid values for PageSize: 1 to 200. Default value: 200. Default value for PageNumber: 0. If the value is less than 1, the first page is returned. In the response, TotalCount indicates the total number of records that meet the filter conditions, and Data contains the records on the current page. If no data is found, an empty array is returned.
   * 
   * @param request - ListBrowserRestrictedURLsRequest
   * @returns ListBrowserRestrictedURLsResponse
   */
  async listBrowserRestrictedURLs(request: $_model.ListBrowserRestrictedURLsRequest): Promise<$_model.ListBrowserRestrictedURLsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBrowserRestrictedURLsWithOptions(request, runtime);
  }

  /**
   * Queries the execution results of commands delivered by RunAppInstanceCommand in persistent sessions, including the execution status, start and end times, and command output.
   * 
   * @remarks
   * You can call this operation to query the execution results of a command invocation (InvocationId) across persistent sessions to track the command execution status and obtain the command output. The InvocationId is the command execution ID returned when you call RunAppInstanceCommand to deliver a command.
   * Currently, only WuyingServer is supported for ProductType. Specify at least one of AppInstanceGroupIds and AppInstanceGroupId. If both are specified, AppInstanceGroupIds takes precedence. If you specify AppInstanceGroupIds, you can pass up to 200 app instance group IDs, and all groups must reside in the same region. If any specified group does not exist, an error indicating that the app instance group does not exist is returned. If the groups span multiple regions, a region mismatch error is returned. If you specify only AppInstanceGroupId, the command execution results under that app instance group are queried.
   * You can use AppInstancePersistentIds to query the execution results of only specified persistent sessions. When AppInstanceGroupIds is specified, only persistent sessions belonging to these app instance groups are retained. If no matching persistent sessions are found, an empty list is returned and TotalCount is 0. For pagination, use PageNumber and PageSize. MaxResults and NextToken do not take effect in the current version.
   * 
   * @param request - ListCommandInvocationResultsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCommandInvocationResultsResponse
   */
  async listCommandInvocationResultsWithOptions(request: $_model.ListCommandInvocationResultsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCommandInvocationResultsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupIds)) {
      body["AppInstanceGroupIds"] = request.appInstanceGroupIds;
    }

    if (!$dara.isNull(request.appInstancePersistentIds)) {
      body["AppInstancePersistentIds"] = request.appInstancePersistentIds;
    }

    if (!$dara.isNull(request.invocationId)) {
      body["InvocationId"] = request.invocationId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCommandInvocationResults",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCommandInvocationResultsResponse>(await this.callApi(params, req, runtime), new $_model.ListCommandInvocationResultsResponse({}));
  }

  /**
   * Queries the execution results of commands delivered by RunAppInstanceCommand in persistent sessions, including the execution status, start and end times, and command output.
   * 
   * @remarks
   * You can call this operation to query the execution results of a command invocation (InvocationId) across persistent sessions to track the command execution status and obtain the command output. The InvocationId is the command execution ID returned when you call RunAppInstanceCommand to deliver a command.
   * Currently, only WuyingServer is supported for ProductType. Specify at least one of AppInstanceGroupIds and AppInstanceGroupId. If both are specified, AppInstanceGroupIds takes precedence. If you specify AppInstanceGroupIds, you can pass up to 200 app instance group IDs, and all groups must reside in the same region. If any specified group does not exist, an error indicating that the app instance group does not exist is returned. If the groups span multiple regions, a region mismatch error is returned. If you specify only AppInstanceGroupId, the command execution results under that app instance group are queried.
   * You can use AppInstancePersistentIds to query the execution results of only specified persistent sessions. When AppInstanceGroupIds is specified, only persistent sessions belonging to these app instance groups are retained. If no matching persistent sessions are found, an empty list is returned and TotalCount is 0. For pagination, use PageNumber and PageSize. MaxResults and NextToken do not take effect in the current version.
   * 
   * @param request - ListCommandInvocationResultsRequest
   * @returns ListCommandInvocationResultsResponse
   */
  async listCommandInvocationResults(request: $_model.ListCommandInvocationResultsRequest): Promise<$_model.ListCommandInvocationResultsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCommandInvocationResultsWithOptions(request, runtime);
  }

  /**
   * Queries a list of desktop Agent runtimes.
   * 
   * @param request - ListDesktopAgentRuntimeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDesktopAgentRuntimeResponse
   */
  async listDesktopAgentRuntimeWithOptions(request: $_model.ListDesktopAgentRuntimeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDesktopAgentRuntimeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentImOnlineStatus)) {
      query["AgentImOnlineStatus"] = request.agentImOnlineStatus;
    }

    if (!$dara.isNull(request.agentInstanceStatuses)) {
      query["AgentInstanceStatuses"] = request.agentInstanceStatuses;
    }

    if (!$dara.isNull(request.agentInstanceVersions)) {
      query["AgentInstanceVersions"] = request.agentInstanceVersions;
    }

    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentPlatformList)) {
      query["AgentPlatformList"] = request.agentPlatformList;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.agentProviderList)) {
      query["AgentProviderList"] = request.agentProviderList;
    }

    if (!$dara.isNull(request.agentTemplateIds)) {
      query["AgentTemplateIds"] = request.agentTemplateIds;
    }

    if (!$dara.isNull(request.authUsers)) {
      query["AuthUsers"] = request.authUsers;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.channelConfigure)) {
      query["ChannelConfigure"] = request.channelConfigure;
    }

    if (!$dara.isNull(request.deploymentSource)) {
      query["DeploymentSource"] = request.deploymentSource;
    }

    if (!$dara.isNull(request.desktopIds)) {
      query["DesktopIds"] = request.desktopIds;
    }

    if (!$dara.isNull(request.desktopNames)) {
      query["DesktopNames"] = request.desktopNames;
    }

    if (!$dara.isNull(request.desktopStatuses)) {
      query["DesktopStatuses"] = request.desktopStatuses;
    }

    if (!$dara.isNull(request.hasAuthUser)) {
      query["HasAuthUser"] = request.hasAuthUser;
    }

    if (!$dara.isNull(request.hasRisk)) {
      query["HasRisk"] = request.hasRisk;
    }

    if (!$dara.isNull(request.includeRiskInfo)) {
      query["IncludeRiskInfo"] = request.includeRiskInfo;
    }

    if (!$dara.isNull(request.managementStatus)) {
      query["ManagementStatus"] = request.managementStatus;
    }

    if (!$dara.isNull(request.modelConfigure)) {
      query["ModelConfigure"] = request.modelConfigure;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      query["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceIds)) {
      query["ResourceIds"] = request.resourceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDesktopAgentRuntime",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDesktopAgentRuntimeResponse>(await this.callApi(params, req, runtime), new $_model.ListDesktopAgentRuntimeResponse({}));
  }

  /**
   * Queries a list of desktop Agent runtimes.
   * 
   * @param request - ListDesktopAgentRuntimeRequest
   * @returns ListDesktopAgentRuntimeResponse
   */
  async listDesktopAgentRuntime(request: $_model.ListDesktopAgentRuntimeRequest): Promise<$_model.ListDesktopAgentRuntimeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDesktopAgentRuntimeWithOptions(request, runtime);
  }

  /**
   * Queries image information.
   * 
   * @param request - ListImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListImageResponse
   */
  async listImageWithOptions(request: $_model.ListImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.distro)) {
      query["Distro"] = request.distro;
    }

    if (!$dara.isNull(request.tagList)) {
      query["TagList"] = request.tagList;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionIdList)) {
      body["BizRegionIdList"] = request.bizRegionIdList;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.bizTypeList)) {
      body["BizTypeList"] = request.bizTypeList;
    }

    if (!$dara.isNull(request.featureList)) {
      body["FeatureList"] = request.featureList;
    }

    if (!$dara.isNull(request.fotaVersion)) {
      body["FotaVersion"] = request.fotaVersion;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      body["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.imageType)) {
      body["ImageType"] = request.imageType;
    }

    if (!$dara.isNull(request.languageType)) {
      body["LanguageType"] = request.languageType;
    }

    if (!$dara.isNull(request.osType)) {
      body["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.packageType)) {
      body["PackageType"] = request.packageType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.platformName)) {
      body["PlatformName"] = request.platformName;
    }

    if (!$dara.isNull(request.platformNameList)) {
      body["PlatformNameList"] = request.platformNameList;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.productTypeList)) {
      body["ProductTypeList"] = request.productTypeList;
    }

    if (!$dara.isNull(request.protocolType)) {
      body["ProtocolType"] = request.protocolType;
    }

    if (!$dara.isNull(request.resourceInstanceType)) {
      body["ResourceInstanceType"] = request.resourceInstanceType;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListImageResponse>(await this.callApi(params, req, runtime), new $_model.ListImageResponse({}));
  }

  /**
   * Queries image information.
   * 
   * @param request - ListImageRequest
   * @returns ListImageResponse
   */
  async listImage(request: $_model.ListImageRequest): Promise<$_model.ListImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listImageWithOptions(request, runtime);
  }

  /**
   * Performs a paged query to retrieve the basic information of images, including the image name, type, status, and version identity, with paging support.
   * 
   * @remarks
   * Supports filtering by image ID, name, status, type, package type, operating system, business line, product type, and protocol type. Multiple filter conditions take effect simultaneously, and the results are returned in descending order of image creation time. Returns the basic information and version identifiers of images. To obtain specific version and region distribution information, call ListImage.
   * 
   * @param request - ListImageBaseInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListImageBaseInfoResponse
   */
  async listImageBaseInfoWithOptions(request: $_model.ListImageBaseInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListImageBaseInfoResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      body["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.imageType)) {
      body["ImageType"] = request.imageType;
    }

    if (!$dara.isNull(request.osType)) {
      body["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.packageType)) {
      body["PackageType"] = request.packageType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.protocolType)) {
      body["ProtocolType"] = request.protocolType;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListImageBaseInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListImageBaseInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListImageBaseInfoResponse({}));
  }

  /**
   * Performs a paged query to retrieve the basic information of images, including the image name, type, status, and version identity, with paging support.
   * 
   * @remarks
   * Supports filtering by image ID, name, status, type, package type, operating system, business line, product type, and protocol type. Multiple filter conditions take effect simultaneously, and the results are returned in descending order of image creation time. Returns the basic information and version identifiers of images. To obtain specific version and region distribution information, call ListImage.
   * 
   * @param request - ListImageBaseInfoRequest
   * @returns ListImageBaseInfoResponse
   */
  async listImageBaseInfo(request: $_model.ListImageBaseInfoRequest): Promise<$_model.ListImageBaseInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listImageBaseInfoWithOptions(request, runtime);
  }

  /**
   * Queries the built-in tags supported by images.
   * 
   * @param request - ListImageTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListImageTagsResponse
   */
  async listImageTagsWithOptions(request: $_model.ListImageTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListImageTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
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
      action: "ListImageTags",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListImageTagsResponse>(await this.callApi(params, req, runtime), new $_model.ListImageTagsResponse({}));
  }

  /**
   * Queries the built-in tags supported by images.
   * 
   * @param request - ListImageTagsRequest
   * @returns ListImageTagsResponse
   */
  async listImageTags(request: $_model.ListImageTagsRequest): Promise<$_model.ListImageTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listImageTagsWithOptions(request, runtime);
  }

  /**
   * Queries the list of LLM templates.
   * 
   * @remarks
   * You can use paging to perform a paged query to retrieve the model template list under a model provider template in the Wuying Agent Management Center. You can filter the results by model group ID, model provider template ID, model template ID, and model encoding. When you query by the model group dimension, the default model is automatically pinned to the top.
   * Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param tmpReq - ListLlmTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLlmTemplatesResponse
   */
  async listLlmTemplatesWithOptions(tmpReq: $_model.ListLlmTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListLlmTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListLlmTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.llmTemplateIds)) {
      request.llmTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.llmTemplateIds, "LlmTemplateIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.llmCode)) {
      query["LlmCode"] = request.llmCode;
    }

    if (!$dara.isNull(request.llmTemplateIdsShrink)) {
      query["LlmTemplateIds"] = request.llmTemplateIdsShrink;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    if (!$dara.isNull(request.smartModel)) {
      query["SmartModel"] = request.smartModel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLlmTemplates",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLlmTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListLlmTemplatesResponse({}));
  }

  /**
   * Queries the list of LLM templates.
   * 
   * @remarks
   * You can use paging to perform a paged query to retrieve the model template list under a model provider template in the Wuying Agent Management Center. You can filter the results by model group ID, model provider template ID, model template ID, and model encoding. When you query by the model group dimension, the default model is automatically pinned to the top.
   * Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - ListLlmTemplatesRequest
   * @returns ListLlmTemplatesResponse
   */
  async listLlmTemplates(request: $_model.ListLlmTemplatesRequest): Promise<$_model.ListLlmTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listLlmTemplatesWithOptions(request, runtime);
  }

  /**
   * Queries a list of model provider endpoints.
   * 
   * @param request - ListModelProviderEndpointsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelProviderEndpointsResponse
   */
  async listModelProviderEndpointsWithOptions(request: $_model.ListModelProviderEndpointsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelProviderEndpointsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.providerName)) {
      query["ProviderName"] = request.providerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelProviderEndpoints",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelProviderEndpointsResponse>(await this.callApi(params, req, runtime), new $_model.ListModelProviderEndpointsResponse({}));
  }

  /**
   * Queries a list of model provider endpoints.
   * 
   * @param request - ListModelProviderEndpointsRequest
   * @returns ListModelProviderEndpointsResponse
   */
  async listModelProviderEndpoints(request: $_model.ListModelProviderEndpointsRequest): Promise<$_model.ListModelProviderEndpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listModelProviderEndpointsWithOptions(request, runtime);
  }

  /**
   * Queries a list of available LLM model codes for a specified model provider. Supports filtering by LLM code, model brand, recommendation level, and recommendation status, and returns model information such as the model name, description, release time, features, inference modality, pricing, credit multiplier, and risk type.
   * 
   * @param request - ListModelProviderLlmCodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelProviderLlmCodesResponse
   */
  async listModelProviderLlmCodesWithOptions(request: $_model.ListModelProviderLlmCodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelProviderLlmCodesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.capabilities)) {
      query["Capabilities"] = request.capabilities;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.llmCode)) {
      query["LlmCode"] = request.llmCode;
    }

    if (!$dara.isNull(request.modelBrands)) {
      query["ModelBrands"] = request.modelBrands;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.providerName)) {
      query["ProviderName"] = request.providerName;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    if (!$dara.isNull(request.recommended)) {
      query["Recommended"] = request.recommended;
    }

    if (!$dara.isNull(request.recommendedLevels)) {
      query["RecommendedLevels"] = request.recommendedLevels;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelProviderLlmCodes",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelProviderLlmCodesResponse>(await this.callApi(params, req, runtime), new $_model.ListModelProviderLlmCodesResponse({}));
  }

  /**
   * Queries a list of available LLM model codes for a specified model provider. Supports filtering by LLM code, model brand, recommendation level, and recommendation status, and returns model information such as the model name, description, release time, features, inference modality, pricing, credit multiplier, and risk type.
   * 
   * @param request - ListModelProviderLlmCodesRequest
   * @returns ListModelProviderLlmCodesResponse
   */
  async listModelProviderLlmCodes(request: $_model.ListModelProviderLlmCodesRequest): Promise<$_model.ListModelProviderLlmCodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listModelProviderLlmCodesWithOptions(request, runtime);
  }

  /**
   * Queries model provider templates.
   * 
   * @remarks
   * You can perform a paged query for the list of model provider templates under a specified model group in the Wuying Agent Management Center. The paging feature supports filtering by provider name, model group ID, and provider template ID.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param tmpReq - ListModelProviderTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelProviderTemplatesResponse
   */
  async listModelProviderTemplatesWithOptions(tmpReq: $_model.ListModelProviderTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelProviderTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListModelProviderTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.providerTemplateIds)) {
      request.providerTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.providerTemplateIds, "ProviderTemplateIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.providerName)) {
      query["ProviderName"] = request.providerName;
    }

    if (!$dara.isNull(request.providerTemplateIdsShrink)) {
      query["ProviderTemplateIds"] = request.providerTemplateIdsShrink;
    }

    if (!$dara.isNull(request.providerTypes)) {
      query["ProviderTypes"] = request.providerTypes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelProviderTemplates",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelProviderTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListModelProviderTemplatesResponse({}));
  }

  /**
   * Queries model provider templates.
   * 
   * @remarks
   * You can perform a paged query for the list of model provider templates under a specified model group in the Wuying Agent Management Center. The paging feature supports filtering by provider name, model group ID, and provider template ID.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - ListModelProviderTemplatesRequest
   * @returns ListModelProviderTemplatesResponse
   */
  async listModelProviderTemplates(request: $_model.ListModelProviderTemplatesRequest): Promise<$_model.ListModelProviderTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listModelProviderTemplatesWithOptions(request, runtime);
  }

  /**
   * Queries the available third-party model providers based on the routing scenario. You can use the returned provider code to call ListModelsForRouting and query candidate models for the provider.
   * 
   * @param request - ListModelProvidersForRoutingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelProvidersForRoutingResponse
   */
  async listModelProvidersForRoutingWithOptions(request: $_model.ListModelProvidersForRoutingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelProvidersForRoutingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.routingScene)) {
      query["RoutingScene"] = request.routingScene;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelProvidersForRouting",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelProvidersForRoutingResponse>(await this.callApi(params, req, runtime), new $_model.ListModelProvidersForRoutingResponse({}));
  }

  /**
   * Queries the available third-party model providers based on the routing scenario. You can use the returned provider code to call ListModelsForRouting and query candidate models for the provider.
   * 
   * @param request - ListModelProvidersForRoutingRequest
   * @returns ListModelProvidersForRoutingResponse
   */
  async listModelProvidersForRouting(request: $_model.ListModelProvidersForRoutingRequest): Promise<$_model.ListModelProvidersForRoutingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listModelProvidersForRoutingWithOptions(request, runtime);
  }

  /**
   * Queries the list of resource groups associated with a model group.
   * 
   * @remarks
   * You can call this operation to query the list of resource groups authorized by a model group in the WUYING Agent Management Center.
   * Before using this operation, make sure that you are familiar with the operations and usage of the WUYING Agent Management Center.
   * 
   * @param request - ListModelTemplateResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelTemplateResourceGroupResponse
   */
  async listModelTemplateResourceGroupWithOptions(request: $_model.ListModelTemplateResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelTemplateResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupIds)) {
      query["ResourceGroupIds"] = request.resourceGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelTemplateResourceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelTemplateResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ListModelTemplateResourceGroupResponse({}));
  }

  /**
   * Queries the list of resource groups associated with a model group.
   * 
   * @remarks
   * You can call this operation to query the list of resource groups authorized by a model group in the WUYING Agent Management Center.
   * Before using this operation, make sure that you are familiar with the operations and usage of the WUYING Agent Management Center.
   * 
   * @param request - ListModelTemplateResourceGroupRequest
   * @returns ListModelTemplateResourceGroupResponse
   */
  async listModelTemplateResourceGroup(request: $_model.ListModelTemplateResourceGroupRequest): Promise<$_model.ListModelTemplateResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listModelTemplateResourceGroupWithOptions(request, runtime);
  }

  /**
   * Queries the list of model templates.
   * 
   * @remarks
   * You can use paging to query the list of created model groups in the Wuying Agent Management Center. You can filter the results by conditions such as the agent provider, agent platform, template group ID, and whether a model is configured.
   * Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param tmpReq - ListModelTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListModelTemplatesResponse
   */
  async listModelTemplatesWithOptions(tmpReq: $_model.ListModelTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListModelTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListModelTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.modelTemplateIdList)) {
      request.modelTemplateIdListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelTemplateIdList, "ModelTemplateIdList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentPlatform)) {
      query["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentPlatformList)) {
      query["AgentPlatformList"] = request.agentPlatformList;
    }

    if (!$dara.isNull(request.agentProvider)) {
      query["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.agentProviderList)) {
      query["AgentProviderList"] = request.agentProviderList;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.hasModel)) {
      query["HasModel"] = request.hasModel;
    }

    if (!$dara.isNull(request.includeSystemDefaultGroup)) {
      query["IncludeSystemDefaultGroup"] = request.includeSystemDefaultGroup;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.modelTemplateIdListShrink)) {
      query["ModelTemplateIdList"] = request.modelTemplateIdListShrink;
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

    if (!$dara.isNull(request.refScope)) {
      query["RefScope"] = request.refScope;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListModelTemplates",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListModelTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListModelTemplatesResponse({}));
  }

  /**
   * Queries the list of model templates.
   * 
   * @remarks
   * You can use paging to query the list of created model groups in the Wuying Agent Management Center. You can filter the results by conditions such as the agent provider, agent platform, template group ID, and whether a model is configured.
   * Make sure that you are fully familiar with the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - ListModelTemplatesRequest
   * @returns ListModelTemplatesResponse
   */
  async listModelTemplates(request: $_model.ListModelTemplatesRequest): Promise<$_model.ListModelTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listModelTemplatesWithOptions(request, runtime);
  }

  /**
   * Queries the available resource specifications for purchase when creating a delivery group.
   * 
   * @param request - ListNodeInstanceTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNodeInstanceTypeResponse
   */
  async listNodeInstanceTypeWithOptions(request: $_model.ListNodeInstanceTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNodeInstanceTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.cpu)) {
      query["Cpu"] = request.cpu;
    }

    if (!$dara.isNull(request.gpu)) {
      query["Gpu"] = request.gpu;
    }

    if (!$dara.isNull(request.gpuMemory)) {
      query["GpuMemory"] = request.gpuMemory;
    }

    if (!$dara.isNull(request.gpuSpec)) {
      query["GpuSpec"] = request.gpuSpec;
    }

    if (!$dara.isNull(request.instanceTypeForModify)) {
      query["InstanceTypeForModify"] = request.instanceTypeForModify;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.memory)) {
      query["Memory"] = request.memory;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.nodeInstanceType)) {
      query["NodeInstanceType"] = request.nodeInstanceType;
    }

    if (!$dara.isNull(request.nodeInstanceTypeFamily)) {
      query["NodeInstanceTypeFamily"] = request.nodeInstanceTypeFamily;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.orderType)) {
      query["OrderType"] = request.orderType;
    }

    if (!$dara.isNull(request.osType)) {
      query["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.sortType)) {
      query["SortType"] = request.sortType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNodeInstanceType",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNodeInstanceTypeResponse>(await this.callApi(params, req, runtime), new $_model.ListNodeInstanceTypeResponse({}));
  }

  /**
   * Queries the available resource specifications for purchase when creating a delivery group.
   * 
   * @param request - ListNodeInstanceTypeRequest
   * @returns ListNodeInstanceTypeResponse
   */
  async listNodeInstanceType(request: $_model.ListNodeInstanceTypeRequest): Promise<$_model.ListNodeInstanceTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNodeInstanceTypeWithOptions(request, runtime);
  }

  /**
   * Queries the list of resource nodes.
   * 
   * @param request - ListNodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNodesResponse
   */
  async listNodesWithOptions(request: $_model.ListNodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNodesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNodes",
      version: "2021-09-01",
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
   * Queries the list of resource nodes.
   * 
   * @param request - ListNodesRequest
   * @returns ListNodesResponse
   */
  async listNodes(request: $_model.ListNodesRequest): Promise<$_model.ListNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNodesWithOptions(request, runtime);
  }

  /**
   * Queries the history of over-the-air updates.
   * 
   * @param request - ListOtaTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOtaTaskResponse
   */
  async listOtaTaskWithOptions(request: $_model.ListOtaTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOtaTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.otaType)) {
      body["OtaType"] = request.otaType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOtaTask",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOtaTaskResponse>(await this.callApi(params, req, runtime), new $_model.ListOtaTaskResponse({}));
  }

  /**
   * Queries the history of over-the-air updates.
   * 
   * @param request - ListOtaTaskRequest
   * @returns ListOtaTaskResponse
   */
  async listOtaTask(request: $_model.ListOtaTaskRequest): Promise<$_model.ListOtaTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOtaTaskWithOptions(request, runtime);
  }

  /**
   * Queries the list of persistent session application instances in a delivery group.
   * 
   * @param request - ListPersistentAppInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPersistentAppInstancesResponse
   */
  async listPersistentAppInstancesWithOptions(request: $_model.ListPersistentAppInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPersistentAppInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstancePersistentIds)) {
      query["AppInstancePersistentIds"] = request.appInstancePersistentIds;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPersistentAppInstances",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPersistentAppInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListPersistentAppInstancesResponse({}));
  }

  /**
   * Queries the list of persistent session application instances in a delivery group.
   * 
   * @param request - ListPersistentAppInstancesRequest
   * @returns ListPersistentAppInstancesResponse
   */
  async listPersistentAppInstances(request: $_model.ListPersistentAppInstancesRequest): Promise<$_model.ListPersistentAppInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPersistentAppInstancesWithOptions(request, runtime);
  }

  /**
   * Queries published delivery groups and their application information for a specified product type under the current Alibaba Cloud account by page, and supports filtering by delivery group, application, and user authorization status.
   * 
   * @remarks
   * ## Prerequisites
   * When you call this operation as a RAM user or by using STS credentials, you must have the appstreaming:ListPublishedAppInstanceGroup permission.
   * Only delivery groups that are in the published state and have deployed applications in their images are included in the query results. This operation only queries information. It does not create delivery groups, assign users, or grant application access permissions.
   * ## Query and pagination
   * - **You must explicitly specify ProductType, PageNumber, and PageSize.** The page number starts from 1, and the number of entries per page ranges from 1 to 100.
   * - AppInstanceGroupId, AppInstanceGroupName, AppId, and AppName all support fuzzy match. You can specify them individually or in combination. If multiple conditions are specified, all conditions must be met. If both AppId and AppName are specified, they must be met by the same application.
   * - If an optional filter parameter is not specified or an empty string is specified, the condition is not used for filtering. The query results are sorted in descending order of the delivery group creation time. A delivery group is not returned multiple times even if it contains multiple matched applications.
   * - ExcludeUserId is used to exclude delivery groups for which all applications have been directly authorized to a specified user. It cannot be used to determine whether the user has no access permissions at all.
   * - AppId and AppName only filter delivery groups and **do not limit the returned Apps list to the matched applications**.
   * ## Call sequence
   * 1. Initiate a query with PageNumber=1 and the required PageSize. For Wuying Cloud App scenarios, set ProductType=CloudApp.
   * 2. Read AppInstanceGroupModels. To retrieve the next page, keep the product type and filter conditions unchanged and increment PageNumber. If no delivery groups match the conditions, the total count is 0 and the list is empty. If the page number exceeds the range of the current results, the list may also be empty, but the total count still indicates the total number of all matched delivery groups.
   * 3. To obtain the details of a single delivery group, pass the complete AppInstanceGroupId returned and the same ProductType to [GetAppInstanceGroup](~~GetAppInstanceGroup~~).
   * The desensitized identity in the examples is used to demonstrate the format. Replace it with your actual identity when you call the operation.
   * 
   * @param request - ListPublishedAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPublishedAppInstanceGroupResponse
   */
  async listPublishedAppInstanceGroupWithOptions(request: $_model.ListPublishedAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPublishedAppInstanceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      query["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.excludeUserId)) {
      query["ExcludeUserId"] = request.excludeUserId;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      query["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPublishedAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPublishedAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ListPublishedAppInstanceGroupResponse({}));
  }

  /**
   * Queries published delivery groups and their application information for a specified product type under the current Alibaba Cloud account by page, and supports filtering by delivery group, application, and user authorization status.
   * 
   * @remarks
   * ## Prerequisites
   * When you call this operation as a RAM user or by using STS credentials, you must have the appstreaming:ListPublishedAppInstanceGroup permission.
   * Only delivery groups that are in the published state and have deployed applications in their images are included in the query results. This operation only queries information. It does not create delivery groups, assign users, or grant application access permissions.
   * ## Query and pagination
   * - **You must explicitly specify ProductType, PageNumber, and PageSize.** The page number starts from 1, and the number of entries per page ranges from 1 to 100.
   * - AppInstanceGroupId, AppInstanceGroupName, AppId, and AppName all support fuzzy match. You can specify them individually or in combination. If multiple conditions are specified, all conditions must be met. If both AppId and AppName are specified, they must be met by the same application.
   * - If an optional filter parameter is not specified or an empty string is specified, the condition is not used for filtering. The query results are sorted in descending order of the delivery group creation time. A delivery group is not returned multiple times even if it contains multiple matched applications.
   * - ExcludeUserId is used to exclude delivery groups for which all applications have been directly authorized to a specified user. It cannot be used to determine whether the user has no access permissions at all.
   * - AppId and AppName only filter delivery groups and **do not limit the returned Apps list to the matched applications**.
   * ## Call sequence
   * 1. Initiate a query with PageNumber=1 and the required PageSize. For Wuying Cloud App scenarios, set ProductType=CloudApp.
   * 2. Read AppInstanceGroupModels. To retrieve the next page, keep the product type and filter conditions unchanged and increment PageNumber. If no delivery groups match the conditions, the total count is 0 and the list is empty. If the page number exceeds the range of the current results, the list may also be empty, but the total count still indicates the total number of all matched delivery groups.
   * 3. To obtain the details of a single delivery group, pass the complete AppInstanceGroupId returned and the same ProductType to [GetAppInstanceGroup](~~GetAppInstanceGroup~~).
   * The desensitized identity in the examples is used to demonstrate the format. Replace it with your actual identity when you call the operation.
   * 
   * @param request - ListPublishedAppInstanceGroupRequest
   * @returns ListPublishedAppInstanceGroupResponse
   */
  async listPublishedAppInstanceGroup(request: $_model.ListPublishedAppInstanceGroupRequest): Promise<$_model.ListPublishedAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPublishedAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on applications deployed in published delivery groups of a specified product type under the current Alibaba Cloud account. Returns each application along with its delivery group and the number of users granted authorization for the application. Supports filtering by delivery group, application, and user authorization status.
   * 
   * @remarks
   * ## Prerequisites
   * To call this operation as a RAM user or by using STS credentials, you must have the `appstreaming:ListPublishedApps` permission.
   * Only applications deployed in the images of published delivery groups are returned in the query results. This operation only queries information. It does not create delivery groups, nor does it grant or revoke application access permissions.
   * ## Return granularity
   * Results are returned item by item based on the "delivery group + application" combination. If the same application is deployed in multiple published delivery groups, multiple records are returned. `TotalCount` also counts the number of combinations. The list is sorted in descending order of the creation time of the associated delivery groups.
   * ## Query and pagination
   * - **You must explicitly specify `ProductType`, `PageNumber`, and `PageSize`.** The page number starts from `1`, and the number of entries per page ranges from `1` to `100`. If the values are invalid, the error codes `InvalidParameter.PageNumber` and `InvalidParameter.PageSize` are returned, respectively.
   * - `AppInstanceGroupId`, `AppInstanceGroupName`, `AppId`, and `AppName` all support substring matching. You can specify them individually or in combination. If multiple conditions are specified, all conditions must be met.
   * - If an optional filter parameter is not specified or an empty string is passed, filtering is not performed based on this condition.
   * - `ExcludeUserId` is used to exclude applications that have been authorized for a specified user on a per-application basis, making it easier to filter out applications that can still be authorized for the user. **Access permissions obtained through overall delivery group authorization or user groups are not evaluated by this condition.**
   * ## Call sequence
   * 1. Initiate a query with `PageNumber=1` and the desired `PageSize`. For WUYING Cloud App scenarios, use `ProductType=CloudApp`.
   * 2. Read `Apps`. To retrieve the next page, keep the product type and filter conditions unchanged and increment `PageNumber`. If no matching results are found, `TotalCount` is `0` and `Apps` is an empty list. If the page number exceeds the result range, `Apps` may also be empty, but `TotalCount` still indicates the total number of matching records.
   * 3. When you need to grant authorization to a user for an application on a per-application basis, pass the returned `AppInstanceGroupId`, `AppId`, and the same `ProductType` to [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~). To view delivery group details, pass `AppInstanceGroupId` and `ProductType` to [GetAppInstanceGroup](~~GetAppInstanceGroup~~).
   * The masked identity in the examples is used to demonstrate the format. Replace it with your actual identity when you invoke the operation.
   * 
   * @param request - ListPublishedAppsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPublishedAppsResponse
   */
  async listPublishedAppsWithOptions(request: $_model.ListPublishedAppsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPublishedAppsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      query["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.excludeUserId)) {
      query["ExcludeUserId"] = request.excludeUserId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPublishedApps",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPublishedAppsResponse>(await this.callApi(params, req, runtime), new $_model.ListPublishedAppsResponse({}));
  }

  /**
   * Performs a paging query on applications deployed in published delivery groups of a specified product type under the current Alibaba Cloud account. Returns each application along with its delivery group and the number of users granted authorization for the application. Supports filtering by delivery group, application, and user authorization status.
   * 
   * @remarks
   * ## Prerequisites
   * To call this operation as a RAM user or by using STS credentials, you must have the `appstreaming:ListPublishedApps` permission.
   * Only applications deployed in the images of published delivery groups are returned in the query results. This operation only queries information. It does not create delivery groups, nor does it grant or revoke application access permissions.
   * ## Return granularity
   * Results are returned item by item based on the "delivery group + application" combination. If the same application is deployed in multiple published delivery groups, multiple records are returned. `TotalCount` also counts the number of combinations. The list is sorted in descending order of the creation time of the associated delivery groups.
   * ## Query and pagination
   * - **You must explicitly specify `ProductType`, `PageNumber`, and `PageSize`.** The page number starts from `1`, and the number of entries per page ranges from `1` to `100`. If the values are invalid, the error codes `InvalidParameter.PageNumber` and `InvalidParameter.PageSize` are returned, respectively.
   * - `AppInstanceGroupId`, `AppInstanceGroupName`, `AppId`, and `AppName` all support substring matching. You can specify them individually or in combination. If multiple conditions are specified, all conditions must be met.
   * - If an optional filter parameter is not specified or an empty string is passed, filtering is not performed based on this condition.
   * - `ExcludeUserId` is used to exclude applications that have been authorized for a specified user on a per-application basis, making it easier to filter out applications that can still be authorized for the user. **Access permissions obtained through overall delivery group authorization or user groups are not evaluated by this condition.**
   * ## Call sequence
   * 1. Initiate a query with `PageNumber=1` and the desired `PageSize`. For WUYING Cloud App scenarios, use `ProductType=CloudApp`.
   * 2. Read `Apps`. To retrieve the next page, keep the product type and filter conditions unchanged and increment `PageNumber`. If no matching results are found, `TotalCount` is `0` and `Apps` is an empty list. If the page number exceeds the result range, `Apps` may also be empty, but `TotalCount` still indicates the total number of matching records.
   * 3. When you need to grant authorization to a user for an application on a per-application basis, pass the returned `AppInstanceGroupId`, `AppId`, and the same `ProductType` to [AuthorizeUsersForApp](~~AuthorizeUsersForApp~~). To view delivery group details, pass `AppInstanceGroupId` and `ProductType` to [GetAppInstanceGroup](~~GetAppInstanceGroup~~).
   * The masked identity in the examples is used to demonstrate the format. Replace it with your actual identity when you invoke the operation.
   * 
   * @param request - ListPublishedAppsRequest
   * @returns ListPublishedAppsResponse
   */
  async listPublishedApps(request: $_model.ListPublishedAppsRequest): Promise<$_model.ListPublishedAppsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPublishedAppsWithOptions(request, runtime);
  }

  /**
   * Queries the list of region IDs available for image services under a specified product for the current account.
   * 
   * @remarks
   * The returned results are affected by the available region configurations of the account and the product type. If ProductType is omitted, the query is performed based on CloudApp.
   * This operation returns the regions available for image services. You cannot use this information to determine whether a specific image has been distributed to these regions. Before you create or distribute an image based on a parent image, you must also check the region information of the destination image.
   * 
   * @param request - ListRegionIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRegionIdResponse
   */
  async listRegionIdWithOptions(request: $_model.ListRegionIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRegionIdResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRegionId",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRegionIdResponse>(await this.callApi(params, req, runtime), new $_model.ListRegionIdResponse({}));
  }

  /**
   * Queries the list of region IDs available for image services under a specified product for the current account.
   * 
   * @remarks
   * The returned results are affected by the available region configurations of the account and the product type. If ProductType is omitted, the query is performed based on CloudApp.
   * This operation returns the regions available for image services. You cannot use this information to determine whether a specific image has been distributed to these regions. Before you create or distribute an image based on a parent image, you must also check the region information of the destination image.
   * 
   * @param request - ListRegionIdRequest
   * @returns ListRegionIdResponse
   */
  async listRegionId(request: $_model.ListRegionIdRequest): Promise<$_model.ListRegionIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRegionIdWithOptions(request, runtime);
  }

  /**
   * Queries the regions supported by WUYING Cloud Application.
   * 
   * @remarks
   * > The regions returned by this operation are not all available regions. For information about available regions, see [Supported regions](https://help.aliyun.com/document_detail/426036.html).
   * 
   * @param request - ListRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRegionsResponse
   */
  async listRegionsWithOptions(request: $_model.ListRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizSource)) {
      query["BizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRegions",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListRegionsResponse({}));
  }

  /**
   * Queries the regions supported by WUYING Cloud Application.
   * 
   * @remarks
   * > The regions returned by this operation are not all available regions. For information about available regions, see [Supported regions](https://help.aliyun.com/document_detail/426036.html).
   * 
   * @param request - ListRegionsRequest
   * @returns ListRegionsResponse
   */
  async listRegions(request: $_model.ListRegionsRequest): Promise<$_model.ListRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRegionsWithOptions(request, runtime);
  }

  /**
   * Queries the number of associated templates, cloud desktops, and cloud desktop pools.
   * 
   * @param request - ListRelatedResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRelatedResourceResponse
   */
  async listRelatedResourceWithOptions(request: $_model.ListRelatedResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRelatedResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRelatedResource",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRelatedResourceResponse>(await this.callApi(params, req, runtime), new $_model.ListRelatedResourceResponse({}));
  }

  /**
   * Queries the number of associated templates, cloud desktops, and cloud desktop pools.
   * 
   * @param request - ListRelatedResourceRequest
   * @returns ListRelatedResourceResponse
   */
  async listRelatedResource(request: $_model.ListRelatedResourceRequest): Promise<$_model.ListRelatedResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRelatedResourceWithOptions(request, runtime);
  }

  /**
   * Queries the tags of one or more specified cloud resources.
   * 
   * @param request - ListTagCloudResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagCloudResourcesResponse
   */
  async listTagCloudResourcesWithOptions(request: $_model.ListTagCloudResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagCloudResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceIds)) {
      body["ResourceIds"] = request.resourceIds;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.scope)) {
      body["Scope"] = request.scope;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagCloudResources",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagCloudResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagCloudResourcesResponse({}));
  }

  /**
   * Queries the tags of one or more specified cloud resources.
   * 
   * @param request - ListTagCloudResourcesRequest
   * @returns ListTagCloudResourcesResponse
   */
  async listTagCloudResources(request: $_model.ListTagCloudResourcesRequest): Promise<$_model.ListTagCloudResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagCloudResourcesWithOptions(request, runtime);
  }

  /**
   * Queries the tags bound to one or more delivery groups, or filters delivery groups that are bound to specified tags by tag keys and values.
   * 
   * @remarks
   * This operation follows the Alibaba Cloud tagging specification and is used to query tags bound to Wuying Cloud App delivery groups. You can view the tags bound to resources by resource ID, or filter resources bound to specified tags by tag keys and values.
   * ## Before you begin
   * - A delivery group is created. You can obtain the delivery group ID by calling the ListAppInstanceGroup operation.
   * - Tags are bound to the delivery group. You can bind tags by calling the TagResources operation, or bind them in the console or Tag service.
   * ## Parameter description
   * - **ResourceType is required**. Only `APPINSTANCEGROUP` (delivery group) is supported. If you specify other values, the error code `InvalidResourceType.Invalid` is returned.
   * - **You must specify at least one of ResourceId.N and Tag.N**. If neither is specified, the error code `MissingParameter.ResourceIdsOrTags` is returned.
   *   - If only ResourceId.N is specified: all tags bound to these resources are returned.
   *   - If only Tag.N is specified: all resources bound to the specified tags and their matched tags are returned.
   *   - If both are specified: only records of the specified resources bound to the specified tags are returned.
   * - Tag.N.Key is required. If it is empty, the error code `InvalidTagPolicy.KeyInvalid` is returned. Tag.N.Value is optional. If it is not specified, the value corresponding to the tag key is not limited.
   * - Multiple Tag.N parameters have an AND relationship. A resource is returned only if it is bound to all specified tags.
   * ## Response description
   * - The response returns one record for each resource and tag key-value pair. If a resource is bound to multiple tags, multiple records are returned.
   * - TotalCount indicates the number of records returned in the current request.
   * - This operation returns all matched results at once. An empty NextToken in the response indicates that no more data is available.
   * ## Procedure
   * 1. Call ListAppInstanceGroup to obtain the delivery group ID.
   * 2. Call TagResources to bind tags to the delivery group.
   * 3. Call this operation to query the binding relationships by resource ID or tag condition.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      body["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tag)) {
      bodyFlat["Tag"] = request.tag;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2021-09-01",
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
   * Queries the tags bound to one or more delivery groups, or filters delivery groups that are bound to specified tags by tag keys and values.
   * 
   * @remarks
   * This operation follows the Alibaba Cloud tagging specification and is used to query tags bound to Wuying Cloud App delivery groups. You can view the tags bound to resources by resource ID, or filter resources bound to specified tags by tag keys and values.
   * ## Before you begin
   * - A delivery group is created. You can obtain the delivery group ID by calling the ListAppInstanceGroup operation.
   * - Tags are bound to the delivery group. You can bind tags by calling the TagResources operation, or bind them in the console or Tag service.
   * ## Parameter description
   * - **ResourceType is required**. Only `APPINSTANCEGROUP` (delivery group) is supported. If you specify other values, the error code `InvalidResourceType.Invalid` is returned.
   * - **You must specify at least one of ResourceId.N and Tag.N**. If neither is specified, the error code `MissingParameter.ResourceIdsOrTags` is returned.
   *   - If only ResourceId.N is specified: all tags bound to these resources are returned.
   *   - If only Tag.N is specified: all resources bound to the specified tags and their matched tags are returned.
   *   - If both are specified: only records of the specified resources bound to the specified tags are returned.
   * - Tag.N.Key is required. If it is empty, the error code `InvalidTagPolicy.KeyInvalid` is returned. Tag.N.Value is optional. If it is not specified, the value corresponding to the tag key is not limited.
   * - Multiple Tag.N parameters have an AND relationship. A resource is returned only if it is bound to all specified tags.
   * ## Response description
   * - The response returns one record for each resource and tag key-value pair. If a resource is bound to multiple tags, multiple records are returned.
   * - TotalCount indicates the number of records returned in the current request.
   * - This operation returns all matched results at once. An empty NextToken in the response indicates that no more data is available.
   * ## Procedure
   * 1. Call ListAppInstanceGroup to obtain the delivery group ID.
   * 2. Call TagResources to bind tags to the delivery group.
   * 3. Call this operation to query the binding relationships by resource ID or tag condition.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Queries the step identifiers, step categories, and interaction methods for application adaptation or image creation tasks.
   * 
   * @remarks
   * Returns application adaptation steps when Type is set to ADAPTOR, and image creation steps when Type is set to IMAGE.
   * This operation returns step definitions, not the actual progress of a specific task. Read the step definitions first, and then display the task progress based on the current step and step status returned by GetTask. The step sets vary across different task types. Do not use the step index as the completion percentage.
   * 
   * @param request - ListTaskStepRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTaskStepResponse
   */
  async listTaskStepWithOptions(request: $_model.ListTaskStepRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTaskStepResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTaskStep",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTaskStepResponse>(await this.callApi(params, req, runtime), new $_model.ListTaskStepResponse({}));
  }

  /**
   * Queries the step identifiers, step categories, and interaction methods for application adaptation or image creation tasks.
   * 
   * @remarks
   * Returns application adaptation steps when Type is set to ADAPTOR, and image creation steps when Type is set to IMAGE.
   * This operation returns step definitions, not the actual progress of a specific task. Read the step definitions first, and then display the task progress based on the current step and step status returned by GetTask. The step sets vary across different task types. Do not use the step index as the completion percentage.
   * 
   * @param request - ListTaskStepRequest
   * @returns ListTaskStepResponse
   */
  async listTaskStep(request: $_model.ListTaskStepRequest): Promise<$_model.ListTaskStepResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTaskStepWithOptions(request, runtime);
  }

  /**
   * Queries the configuration information of an administrator account, such as whether resource expiration reminders are enabled.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantConfigResponse
   */
  async listTenantConfigWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantConfigResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantConfigResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantConfigResponse({}));
  }

  /**
   * Queries the configuration information of an administrator account, such as whether resource expiration reminders are enabled.
   * @returns ListTenantConfigResponse
   */
  async listTenantConfig(): Promise<$_model.ListTenantConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTenantConfigWithOptions(runtime);
  }

  /**
   * Queries a list of workstations.
   * 
   * @remarks
   * Retrieves the list of WUYING workstations.
   * 
   * @param request - ListWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWuyingServerResponse
   */
  async listWuyingServerWithOptions(request: $_model.ListWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListWuyingServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addVirtualNodePoolStatusList)) {
      bodyFlat["AddVirtualNodePoolStatusList"] = request.addVirtualNodePoolStatusList;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.createTimeEnd)) {
      body["CreateTimeEnd"] = request.createTimeEnd;
    }

    if (!$dara.isNull(request.createTimeStart)) {
      body["CreateTimeStart"] = request.createTimeStart;
    }

    if (!$dara.isNull(request.expiredTimeEnd)) {
      body["ExpiredTimeEnd"] = request.expiredTimeEnd;
    }

    if (!$dara.isNull(request.expiredTimeStart)) {
      body["ExpiredTimeStart"] = request.expiredTimeStart;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.modelName)) {
      body["ModelName"] = request.modelName;
    }

    if (!$dara.isNull(request.networkInterfaceIp)) {
      body["NetworkInterfaceIp"] = request.networkInterfaceIp;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.serverInstanceType)) {
      body["ServerInstanceType"] = request.serverInstanceType;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.users)) {
      bodyFlat["Users"] = request.users;
    }

    if (!$dara.isNull(request.virtualNodePoolId)) {
      body["VirtualNodePoolId"] = request.virtualNodePoolId;
    }

    if (!$dara.isNull(request.wuyingServerIdList)) {
      bodyFlat["WuyingServerIdList"] = request.wuyingServerIdList;
    }

    if (!$dara.isNull(request.wuyingServerNameOrId)) {
      body["WuyingServerNameOrId"] = request.wuyingServerNameOrId;
    }

    if (!$dara.isNull(request.zoneId)) {
      body["ZoneId"] = request.zoneId;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.ListWuyingServerResponse({}));
  }

  /**
   * Queries a list of workstations.
   * 
   * @remarks
   * Retrieves the list of WUYING workstations.
   * 
   * @param request - ListWuyingServerRequest
   * @returns ListWuyingServerResponse
   */
  async listWuyingServer(request: $_model.ListWuyingServerRequest): Promise<$_model.ListWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listWuyingServerWithOptions(request, runtime);
  }

  /**
   * Queries the Wuying workstation workload templates available for a specified virtual node pool.
   * 
   * @remarks
   * Queries the workload templates available for existing virtual node pools under the current account.
   * ### Prerequisites and invocation sequence
   * **You must provide a valid virtual node pool ID that exists under the current account. Querying templates does not require the node pool to be attached to a workstation.**
   * 1. If you already have a node pool ID, you can directly pass it as `VirtualNodePoolId` to invoke this operation.
   * 2. If a workstation is already associated with a node pool, you can also invoke [ListWuyingServer](~~ListWuyingServer~~) to obtain a non-empty `VirtualNodePoolId` from the corresponding record. This is one way to obtain the ID, but it is not a mandatory step for querying templates.
   * 3. If an empty ID is returned, do not use this value to continue querying. You must obtain a valid node pool ID under the current account before invoking this operation. Do not use a workstation ID, cluster ID, the character string `null`, or a self-constructed ID.
   * This operation does not create node pools. [CreateWuyingServer](~~CreateWuyingServer~~) only associates existing node pools and does not support automatic creation of node pools. If the node pool does not exist or does not belong to the current account, `InvalidParameter.VirtualNodePoolId` is returned.
   * ### Response
   * Returns the first 100 records sorted by template configuration order. The template content is Base64-encoded after UTF-8 encoding. You must perform Base64 decoding before use. The current version does not use `MaxResults` and `NextToken` for pagination.
   * 
   * @param request - ListWuyingServerWorkloadTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWuyingServerWorkloadTemplateResponse
   */
  async listWuyingServerWorkloadTemplateWithOptions(request: $_model.ListWuyingServerWorkloadTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListWuyingServerWorkloadTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.virtualNodePoolId)) {
      query["VirtualNodePoolId"] = request.virtualNodePoolId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWuyingServerWorkloadTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWuyingServerWorkloadTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ListWuyingServerWorkloadTemplateResponse({}));
  }

  /**
   * Queries the Wuying workstation workload templates available for a specified virtual node pool.
   * 
   * @remarks
   * Queries the workload templates available for existing virtual node pools under the current account.
   * ### Prerequisites and invocation sequence
   * **You must provide a valid virtual node pool ID that exists under the current account. Querying templates does not require the node pool to be attached to a workstation.**
   * 1. If you already have a node pool ID, you can directly pass it as `VirtualNodePoolId` to invoke this operation.
   * 2. If a workstation is already associated with a node pool, you can also invoke [ListWuyingServer](~~ListWuyingServer~~) to obtain a non-empty `VirtualNodePoolId` from the corresponding record. This is one way to obtain the ID, but it is not a mandatory step for querying templates.
   * 3. If an empty ID is returned, do not use this value to continue querying. You must obtain a valid node pool ID under the current account before invoking this operation. Do not use a workstation ID, cluster ID, the character string `null`, or a self-constructed ID.
   * This operation does not create node pools. [CreateWuyingServer](~~CreateWuyingServer~~) only associates existing node pools and does not support automatic creation of node pools. If the node pool does not exist or does not belong to the current account, `InvalidParameter.VirtualNodePoolId` is returned.
   * ### Response
   * Returns the first 100 records sorted by template configuration order. The template content is Base64-encoded after UTF-8 encoding. You must perform Base64 decoding before use. The current version does not use `MaxResults` and `NextToken` for pagination.
   * 
   * @param request - ListWuyingServerWorkloadTemplateRequest
   * @returns ListWuyingServerWorkloadTemplateResponse
   */
  async listWuyingServerWorkloadTemplate(request: $_model.ListWuyingServerWorkloadTemplateRequest): Promise<$_model.ListWuyingServerWorkloadTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listWuyingServerWorkloadTemplateWithOptions(request, runtime);
  }

  /**
   * Queries the list of available zone IDs for a specified product type and operating system type in a specified region.
   * 
   * @remarks
   * ## Usage notes
   * This operation returns a list of available zone IDs that can be selected by the current Alibaba Cloud account based on the region, product type, and operating system type. A typical use case is to confirm which zones are available before creating a resource that requires a specified vSwitch, and then select a vSwitch located in one of these zones.
   * This operation only queries information. It does not create resources or incur fees.
   * ## Before you begin
   * - When you call this operation as a RAM user or by using STS credentials, you must have the appstreaming:ListAppInstanceType permission. If you do not have the required permissions, the error code Forbidden.NoPermission is returned.
   * - **ProductType, BizRegionId, and OsType are all required.** If any of these parameters is missing, empty, or has an unrecognized value, the error code InvalidParameter.ValueInvalid is returned.
   * - BizRegionId must be a region ID supported by App Streaming. You can call [ListRegions](~~ListRegions~~) to obtain the supported region IDs.
   * ## Call sequence
   * 1. Call [ListRegions](~~ListRegions~~) to obtain the supported region IDs.
   * 2. Call this operation by using the region ID, target product type, and operating system type, and then read the returned ListZonesModel.Zones.
   * 3. When you create a resource and need to specify a vSwitch, select a vSwitch located in one of the returned zones. For example, pass the corresponding vSwitch ID when you call [CreateAppInstanceGroup](~~CreateAppInstanceGroup~~) or [CreateWuyingServer](~~CreateWuyingServer~~).
   * The returned list of available zones is determined by the available resources in the current region and may change over time. Query the list in real time before creating resources instead of caching the list for a long time.
   * 
   * @param request - ListZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListZonesResponse
   */
  async listZonesWithOptions(request: $_model.ListZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListZonesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.osType)) {
      query["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListZones",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListZonesResponse>(await this.callApi(params, req, runtime), new $_model.ListZonesResponse({}));
  }

  /**
   * Queries the list of available zone IDs for a specified product type and operating system type in a specified region.
   * 
   * @remarks
   * ## Usage notes
   * This operation returns a list of available zone IDs that can be selected by the current Alibaba Cloud account based on the region, product type, and operating system type. A typical use case is to confirm which zones are available before creating a resource that requires a specified vSwitch, and then select a vSwitch located in one of these zones.
   * This operation only queries information. It does not create resources or incur fees.
   * ## Before you begin
   * - When you call this operation as a RAM user or by using STS credentials, you must have the appstreaming:ListAppInstanceType permission. If you do not have the required permissions, the error code Forbidden.NoPermission is returned.
   * - **ProductType, BizRegionId, and OsType are all required.** If any of these parameters is missing, empty, or has an unrecognized value, the error code InvalidParameter.ValueInvalid is returned.
   * - BizRegionId must be a region ID supported by App Streaming. You can call [ListRegions](~~ListRegions~~) to obtain the supported region IDs.
   * ## Call sequence
   * 1. Call [ListRegions](~~ListRegions~~) to obtain the supported region IDs.
   * 2. Call this operation by using the region ID, target product type, and operating system type, and then read the returned ListZonesModel.Zones.
   * 3. When you create a resource and need to specify a vSwitch, select a vSwitch located in one of the returned zones. For example, pass the corresponding vSwitch ID when you call [CreateAppInstanceGroup](~~CreateAppInstanceGroup~~) or [CreateWuyingServer](~~CreateWuyingServer~~).
   * The returned list of available zones is determined by the available resources in the current region and may change over time. Query the list in real time before creating resources instead of caching the list for a long time.
   * 
   * @param request - ListZonesRequest
   * @returns ListZonesResponse
   */
  async listZones(request: $_model.ListZonesRequest): Promise<$_model.ListZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listZonesWithOptions(request, runtime);
  }

  /**
   * Logs off all sessions under a pay-as-you-go delivery group that has a scheduled scaling policy enabled.
   * 
   * @remarks
   * > This operation applies only to pay-as-you-go resource delivery groups that have a scheduled scaling policy enabled. It can be called successfully only outside the scaling time windows specified in the scheduled scaling policy.
   * 
   * @param request - LogOffAllSessionsInAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LogOffAllSessionsInAppInstanceGroupResponse
   */
  async logOffAllSessionsInAppInstanceGroupWithOptions(request: $_model.LogOffAllSessionsInAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LogOffAllSessionsInAppInstanceGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "LogOffAllSessionsInAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LogOffAllSessionsInAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.LogOffAllSessionsInAppInstanceGroupResponse({}));
  }

  /**
   * Logs off all sessions under a pay-as-you-go delivery group that has a scheduled scaling policy enabled.
   * 
   * @remarks
   * > This operation applies only to pay-as-you-go resource delivery groups that have a scheduled scaling policy enabled. It can be called successfully only outside the scaling time windows specified in the scheduled scaling policy.
   * 
   * @param request - LogOffAllSessionsInAppInstanceGroupRequest
   * @returns LogOffAllSessionsInAppInstanceGroupResponse
   */
  async logOffAllSessionsInAppInstanceGroup(request: $_model.LogOffAllSessionsInAppInstanceGroupRequest): Promise<$_model.LogOffAllSessionsInAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.logOffAllSessionsInAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Enables or disables the memory feature for the specified agent instances.
   * 
   * @remarks
   * Call `ListAgentInstanceMemory` to obtain the target instance IDs. The server validates all instances in the request before updating the memory settings. After the update, you can query the memory settings of the instances.
   * 
   * @param request - ModifyAgentInstanceMemoryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAgentInstanceMemoryConfigResponse
   */
  async modifyAgentInstanceMemoryConfigWithOptions(request: $_model.ModifyAgentInstanceMemoryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAgentInstanceMemoryConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentInstanceIds)) {
      body["AgentInstanceIds"] = request.agentInstanceIds;
    }

    if (!$dara.isNull(request.enabled)) {
      body["Enabled"] = request.enabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAgentInstanceMemoryConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAgentInstanceMemoryConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAgentInstanceMemoryConfigResponse({}));
  }

  /**
   * Enables or disables the memory feature for the specified agent instances.
   * 
   * @remarks
   * Call `ListAgentInstanceMemory` to obtain the target instance IDs. The server validates all instances in the request before updating the memory settings. After the update, you can query the memory settings of the instances.
   * 
   * @param request - ModifyAgentInstanceMemoryConfigRequest
   * @returns ModifyAgentInstanceMemoryConfigResponse
   */
  async modifyAgentInstanceMemoryConfig(request: $_model.ModifyAgentInstanceMemoryConfigRequest): Promise<$_model.ModifyAgentInstanceMemoryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAgentInstanceMemoryConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the General Policy of a delivery group, including the number of concurrent sessions and the session retention duration after disconnection.
   * 
   * @param tmpReq - ModifyAppInstanceGroupAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAppInstanceGroupAttributeResponse
   */
  async modifyAppInstanceGroupAttributeWithOptions(tmpReq: $_model.ModifyAppInstanceGroupAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAppInstanceGroupAttributeResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyAppInstanceGroupAttributeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.network)) {
      request.networkShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.network, "Network", "json");
    }

    if (!$dara.isNull(tmpReq.nodePool)) {
      request.nodePoolShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodePool, "NodePool", "json");
    }

    if (!$dara.isNull(tmpReq.securityPolicy)) {
      request.securityPolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.securityPolicy, "SecurityPolicy", "json");
    }

    if (!$dara.isNull(tmpReq.storagePolicy)) {
      request.storagePolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.storagePolicy, "StoragePolicy", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      query["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.nodePoolShrink)) {
      query["NodePool"] = request.nodePoolShrink;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.sessionTimeout)) {
      query["SessionTimeout"] = request.sessionTimeout;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.networkShrink)) {
      body["Network"] = request.networkShrink;
    }

    if (!$dara.isNull(request.perSessionPerApp)) {
      body["PerSessionPerApp"] = request.perSessionPerApp;
    }

    if (!$dara.isNull(request.preOpenAppId)) {
      body["PreOpenAppId"] = request.preOpenAppId;
    }

    if (!$dara.isNull(request.preOpenMode)) {
      body["PreOpenMode"] = request.preOpenMode;
    }

    if (!$dara.isNull(request.securityPolicyShrink)) {
      body["SecurityPolicy"] = request.securityPolicyShrink;
    }

    if (!$dara.isNull(request.storagePolicyShrink)) {
      body["StoragePolicy"] = request.storagePolicyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAppInstanceGroupAttribute",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAppInstanceGroupAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAppInstanceGroupAttributeResponse({}));
  }

  /**
   * Modifies the General Policy of a delivery group, including the number of concurrent sessions and the session retention duration after disconnection.
   * 
   * @param request - ModifyAppInstanceGroupAttributeRequest
   * @returns ModifyAppInstanceGroupAttributeResponse
   */
  async modifyAppInstanceGroupAttribute(request: $_model.ModifyAppInstanceGroupAttributeRequest): Promise<$_model.ModifyAppInstanceGroupAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAppInstanceGroupAttributeWithOptions(request, runtime);
  }

  /**
   * Changes the billing method of a specified app instance group to the target billing method and returns the ID of the billing conversion task to be created.
   * 
   * @remarks
   * This operation converts the billing method, which may create an order and trigger subsequent billing changes. **A successful response or a returned task ID does not indicate that the new billing method has taken effect.**
   * **Prerequisites:**
   * - The resources belong to the current account, and the product and business region match the request. Only one app instance group can be specified per request.
   * - The target billing method must be different from the current one, and the target resource specifications must support the corresponding sales and Billable methods.
   * - App instance groups that have been added to a valid collection cannot have their Billable methods converted individually.
   * - Multiple app instance groups created in the same batch of orders cannot have their Billable methods converted separately.
   * **Parameter relationships and call sequence:**
   * 1. Query the resource details first to confirm the product, business region, and current `ChargeType`. You can use [GetAppInstanceGroup](https://api.aliyun.com/document/appstream-center/2021-09-01/GetAppInstanceGroup) to query cloud app instance groups.
   * 2. Explicitly specify the target `ChargeType`. If you need to purchase a subscription, specify the purchase duration by combining `Period` and `PeriodUnit`. The period combination must comply with the sales rules currently supported by the resource.
   * 3. Set `AutoPay` based on whether automatic payment is allowed. If auto-renewal is involved, explicitly set `AutoRenew`.
   * 4. After the call, save the returned `AppInstanceGroupModel.TaskId`. If there are unpaid orders, complete the payment first, and then query the resource details again to confirm that the billing method has been changed.
   * This operation does not accept an expiration time parameter. Do not pass the expiration time from other operations into this request. The task examples only illustrate the purpose of the ID and do not define a fixed prefix or length for actual task IDs.
   * 
   * @param tmpReq - ModifyAppInstanceGroupChargeTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAppInstanceGroupChargeTypeResponse
   */
  async modifyAppInstanceGroupChargeTypeWithOptions(tmpReq: $_model.ModifyAppInstanceGroupChargeTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAppInstanceGroupChargeTypeResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyAppInstanceGroupChargeTypeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.appInstanceGroupIds)) {
      request.appInstanceGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.appInstanceGroupIds, "AppInstanceGroupIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupIdsShrink)) {
      body["AppInstanceGroupIds"] = request.appInstanceGroupIdsShrink;
    }

    if (!$dara.isNull(request.autoPay)) {
      body["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.period)) {
      body["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      body["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.promotionId)) {
      body["PromotionId"] = request.promotionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAppInstanceGroupChargeType",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAppInstanceGroupChargeTypeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAppInstanceGroupChargeTypeResponse({}));
  }

  /**
   * Changes the billing method of a specified app instance group to the target billing method and returns the ID of the billing conversion task to be created.
   * 
   * @remarks
   * This operation converts the billing method, which may create an order and trigger subsequent billing changes. **A successful response or a returned task ID does not indicate that the new billing method has taken effect.**
   * **Prerequisites:**
   * - The resources belong to the current account, and the product and business region match the request. Only one app instance group can be specified per request.
   * - The target billing method must be different from the current one, and the target resource specifications must support the corresponding sales and Billable methods.
   * - App instance groups that have been added to a valid collection cannot have their Billable methods converted individually.
   * - Multiple app instance groups created in the same batch of orders cannot have their Billable methods converted separately.
   * **Parameter relationships and call sequence:**
   * 1. Query the resource details first to confirm the product, business region, and current `ChargeType`. You can use [GetAppInstanceGroup](https://api.aliyun.com/document/appstream-center/2021-09-01/GetAppInstanceGroup) to query cloud app instance groups.
   * 2. Explicitly specify the target `ChargeType`. If you need to purchase a subscription, specify the purchase duration by combining `Period` and `PeriodUnit`. The period combination must comply with the sales rules currently supported by the resource.
   * 3. Set `AutoPay` based on whether automatic payment is allowed. If auto-renewal is involved, explicitly set `AutoRenew`.
   * 4. After the call, save the returned `AppInstanceGroupModel.TaskId`. If there are unpaid orders, complete the payment first, and then query the resource details again to confirm that the billing method has been changed.
   * This operation does not accept an expiration time parameter. Do not pass the expiration time from other operations into this request. The task examples only illustrate the purpose of the ID and do not define a fixed prefix or length for actual task IDs.
   * 
   * @param request - ModifyAppInstanceGroupChargeTypeRequest
   * @returns ModifyAppInstanceGroupChargeTypeResponse
   */
  async modifyAppInstanceGroupChargeType(request: $_model.ModifyAppInstanceGroupChargeTypeRequest): Promise<$_model.ModifyAppInstanceGroupChargeTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAppInstanceGroupChargeTypeWithOptions(request, runtime);
  }

  /**
   * Modifies the display policy of a delivery group, including settings such as frame rate, resolution, and protocol type.
   * 
   * @param tmpReq - ModifyAppPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAppPolicyResponse
   */
  async modifyAppPolicyWithOptions(tmpReq: $_model.ModifyAppPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAppPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyAppPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.videoPolicy)) {
      request.videoPolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.videoPolicy, "VideoPolicy", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appPolicyId)) {
      query["AppPolicyId"] = request.appPolicyId;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.videoPolicyShrink)) {
      query["VideoPolicy"] = request.videoPolicyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAppPolicy",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAppPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAppPolicyResponse({}));
  }

  /**
   * Modifies the display policy of a delivery group, including settings such as frame rate, resolution, and protocol type.
   * 
   * @param request - ModifyAppPolicyRequest
   * @returns ModifyAppPolicyResponse
   */
  async modifyAppPolicy(request: $_model.ModifyAppPolicyRequest): Promise<$_model.ModifyAppPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAppPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies the properties of a Wuying cloud browser.
   * 
   * @remarks
   * Modifies the properties of a Wuying cloud browser.
   * 
   * @param tmpReq - ModifyBrowserInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyBrowserInstanceGroupResponse
   */
  async modifyBrowserInstanceGroupWithOptions(tmpReq: $_model.ModifyBrowserInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyBrowserInstanceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyBrowserInstanceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.browserConfig)) {
      request.browserConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.browserConfig, "BrowserConfig", "json");
    }

    if (!$dara.isNull(tmpReq.network)) {
      request.networkShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.network, "Network", "json");
    }

    if (!$dara.isNull(tmpReq.policy)) {
      request.policyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.policy, "Policy", "json");
    }

    if (!$dara.isNull(tmpReq.storagePolicy)) {
      request.storagePolicyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.storagePolicy, "StoragePolicy", "json");
    }

    if (!$dara.isNull(tmpReq.timers)) {
      request.timersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.timers, "Timers", "json");
    }

    let query = { };
    if (!$dara.isNull(request.browserConfigShrink)) {
      query["BrowserConfig"] = request.browserConfigShrink;
    }

    if (!$dara.isNull(request.browserInstanceGroupId)) {
      query["BrowserInstanceGroupId"] = request.browserInstanceGroupId;
    }

    if (!$dara.isNull(request.policyShrink)) {
      query["Policy"] = request.policyShrink;
    }

    if (!$dara.isNull(request.timersShrink)) {
      query["Timers"] = request.timersShrink;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authNotificationEnabled)) {
      body["AuthNotificationEnabled"] = request.authNotificationEnabled;
    }

    if (!$dara.isNull(request.cloudBrowserName)) {
      body["CloudBrowserName"] = request.cloudBrowserName;
    }

    if (!$dara.isNull(request.maxAmount)) {
      body["MaxAmount"] = request.maxAmount;
    }

    if (!$dara.isNull(request.networkShrink)) {
      body["Network"] = request.networkShrink;
    }

    if (!$dara.isNull(request.storagePolicyShrink)) {
      body["StoragePolicy"] = request.storagePolicyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyBrowserInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyBrowserInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ModifyBrowserInstanceGroupResponse({}));
  }

  /**
   * Modifies the properties of a Wuying cloud browser.
   * 
   * @remarks
   * Modifies the properties of a Wuying cloud browser.
   * 
   * @param request - ModifyBrowserInstanceGroupRequest
   * @returns ModifyBrowserInstanceGroupResponse
   */
  async modifyBrowserInstanceGroup(request: $_model.ModifyBrowserInstanceGroupRequest): Promise<$_model.ModifyBrowserInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyBrowserInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Upgrades the number of nodes in a subscription delivery group.
   * 
   * @param tmpReq - ModifyNodePoolAmountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNodePoolAmountResponse
   */
  async modifyNodePoolAmountWithOptions(tmpReq: $_model.ModifyNodePoolAmountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNodePoolAmountResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyNodePoolAmountShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.nodePool)) {
      request.nodePoolShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodePool, "NodePool", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.nodePoolShrink)) {
      body["NodePool"] = request.nodePoolShrink;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNodePoolAmount",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNodePoolAmountResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNodePoolAmountResponse({}));
  }

  /**
   * Upgrades the number of nodes in a subscription delivery group.
   * 
   * @param request - ModifyNodePoolAmountRequest
   * @returns ModifyNodePoolAmountResponse
   */
  async modifyNodePoolAmount(request: $_model.ModifyNodePoolAmountRequest): Promise<$_model.ModifyNodePoolAmountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNodePoolAmountWithOptions(request, runtime);
  }

  /**
   * Modifies the elastic mode of a delivery group, including fixed quantity (no elastic scaling), scheduled scaling, and automatic scaling.
   * 
   * @remarks
   * You can configure the elastic pattern for WUYING Cloud Application resources in Settings:
   * - Fixed quantity: Elastic scaling is not used.
   * - Automatic scaling: Automatically scales resources based on the number of connected sessions and the duration without session connections.
   * - Scheduled scaling: Executes resource scaling during specified time periods on specified dates.
   * Before using this operation, make sure that you fully understand the [billing method and pricing](https://help.aliyun.com/document_detail/426039.html) of WUYING Cloud Application.
   * 
   * @param tmpReq - ModifyNodePoolAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNodePoolAttributeResponse
   */
  async modifyNodePoolAttributeWithOptions(tmpReq: $_model.ModifyNodePoolAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNodePoolAttributeResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyNodePoolAttributeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.nodePoolStrategy)) {
      request.nodePoolStrategyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.nodePoolStrategy, "NodePoolStrategy", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.nodeCapacity)) {
      body["NodeCapacity"] = request.nodeCapacity;
    }

    if (!$dara.isNull(request.nodePoolStrategyShrink)) {
      body["NodePoolStrategy"] = request.nodePoolStrategyShrink;
    }

    if (!$dara.isNull(request.poolId)) {
      body["PoolId"] = request.poolId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNodePoolAttribute",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNodePoolAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyNodePoolAttributeResponse({}));
  }

  /**
   * Modifies the elastic mode of a delivery group, including fixed quantity (no elastic scaling), scheduled scaling, and automatic scaling.
   * 
   * @remarks
   * You can configure the elastic pattern for WUYING Cloud Application resources in Settings:
   * - Fixed quantity: Elastic scaling is not used.
   * - Automatic scaling: Automatically scales resources based on the number of connected sessions and the duration without session connections.
   * - Scheduled scaling: Executes resource scaling during specified time periods on specified dates.
   * Before using this operation, make sure that you fully understand the [billing method and pricing](https://help.aliyun.com/document_detail/426039.html) of WUYING Cloud Application.
   * 
   * @param request - ModifyNodePoolAttributeRequest
   * @returns ModifyNodePoolAttributeResponse
   */
  async modifyNodePoolAttribute(request: $_model.ModifyNodePoolAttributeRequest): Promise<$_model.ModifyNodePoolAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNodePoolAttributeWithOptions(request, runtime);
  }

  /**
   * Shares an image with other WUYING Workspace users or cancels image sharing.
   * 
   * @param request - ModifyShareImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyShareImageResponse
   */
  async modifyShareImageWithOptions(request: $_model.ModifyShareImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyShareImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addAccount)) {
      body["AddAccount"] = request.addAccount;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.removeAccount)) {
      body["RemoveAccount"] = request.removeAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyShareImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyShareImageResponse>(await this.callApi(params, req, runtime), new $_model.ModifyShareImageResponse({}));
  }

  /**
   * Shares an image with other WUYING Workspace users or cancels image sharing.
   * 
   * @param request - ModifyShareImageRequest
   * @returns ModifyShareImageResponse
   */
  async modifyShareImage(request: $_model.ModifyShareImageRequest): Promise<$_model.ModifyShareImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyShareImageWithOptions(request, runtime);
  }

  /**
   * Modifies the administrator account configuration, such as whether to enable resource expiration reminders.
   * 
   * @param request - ModifyTenantConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyTenantConfigResponse
   */
  async modifyTenantConfigWithOptions(request: $_model.ModifyTenantConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyTenantConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupExpireRemind)) {
      body["AppInstanceGroupExpireRemind"] = request.appInstanceGroupExpireRemind;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyTenantConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyTenantConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyTenantConfigResponse({}));
  }

  /**
   * Modifies the administrator account configuration, such as whether to enable resource expiration reminders.
   * 
   * @param request - ModifyTenantConfigRequest
   * @returns ModifyTenantConfigResponse
   */
  async modifyTenantConfig(request: $_model.ModifyTenantConfigRequest): Promise<$_model.ModifyTenantConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyTenantConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the tenant-level memory configuration for the current account based on the agent provider, business platform, and business type.
   * 
   * @remarks
   * *Modifying the switch status also updates existing instances that have the corresponding memory feature configured under the same business combination.** After the modification, call `GetTenantMemoryConfig` and pass the same provider, platform, and business type to verify the configuration.
   * 
   * @param request - ModifyTenantMemoryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyTenantMemoryConfigResponse
   */
  async modifyTenantMemoryConfigWithOptions(request: $_model.ModifyTenantMemoryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyTenantMemoryConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentPlatform)) {
      body["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      body["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.bizType)) {
      body["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.enabled)) {
      body["Enabled"] = request.enabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyTenantMemoryConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyTenantMemoryConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyTenantMemoryConfigResponse({}));
  }

  /**
   * Modifies the tenant-level memory configuration for the current account based on the agent provider, business platform, and business type.
   * 
   * @remarks
   * *Modifying the switch status also updates existing instances that have the corresponding memory feature configured under the same business combination.** After the modification, call `GetTenantMemoryConfig` and pass the same provider, platform, and business type to verify the configuration.
   * 
   * @param request - ModifyTenantMemoryConfigRequest
   * @returns ModifyTenantMemoryConfigResponse
   */
  async modifyTenantMemoryConfig(request: $_model.ModifyTenantMemoryConfigRequest): Promise<$_model.ModifyTenantMemoryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyTenantMemoryConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the properties of a workstation.
   * 
   * @param request - ModifyWuyingServerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyWuyingServerAttributeResponse
   */
  async modifyWuyingServerAttributeWithOptions(request: $_model.ModifyWuyingServerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyWuyingServerAttributeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.erdmaEnabled)) {
      body["ErdmaEnabled"] = request.erdmaEnabled;
    }

    if (!$dara.isNull(request.password)) {
      body["Password"] = request.password;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    if (!$dara.isNull(request.wuyingServerName)) {
      body["WuyingServerName"] = request.wuyingServerName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyWuyingServerAttribute",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyWuyingServerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyWuyingServerAttributeResponse({}));
  }

  /**
   * Modifies the properties of a workstation.
   * 
   * @param request - ModifyWuyingServerAttributeRequest
   * @returns ModifyWuyingServerAttributeResponse
   */
  async modifyWuyingServerAttribute(request: $_model.ModifyWuyingServerAttributeRequest): Promise<$_model.ModifyWuyingServerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyWuyingServerAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the specifications of an existing WUYING workstation.
   * 
   * @remarks
   * ## Before you begin
   * - The workstation is created and belongs to the current account.
   * - When you change the specifications, the resource must be in the Deployed, Published, or Maintenance Failed state. The target specifications must be available in the region where the resource resides and must be compatible with the operating system and existing resource configurations.
   * - Conversion between CPU specifications and GPU specifications is not supported.
   * ## Post-call processing
   * A successful API response does not indicate that the specification change is complete. If the generated order is unpaid, complete the payment first, and then query the workstation status and specifications to confirm the change result.
   * 
   * @param request - ModifyWuyingServerSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyWuyingServerSpecResponse
   */
  async modifyWuyingServerSpecWithOptions(request: $_model.ModifyWuyingServerSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyWuyingServerSpecResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.afterStatus)) {
      body["AfterStatus"] = request.afterStatus;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.promotionId)) {
      body["PromotionId"] = request.promotionId;
    }

    if (!$dara.isNull(request.serverInstanceType)) {
      body["ServerInstanceType"] = request.serverInstanceType;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyWuyingServerSpec",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyWuyingServerSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyWuyingServerSpecResponse({}));
  }

  /**
   * Modifies the specifications of an existing WUYING workstation.
   * 
   * @remarks
   * ## Before you begin
   * - The workstation is created and belongs to the current account.
   * - When you change the specifications, the resource must be in the Deployed, Published, or Maintenance Failed state. The target specifications must be available in the region where the resource resides and must be compatible with the operating system and existing resource configurations.
   * - Conversion between CPU specifications and GPU specifications is not supported.
   * ## Post-call processing
   * A successful API response does not indicate that the specification change is complete. If the generated order is unpaid, complete the payment first, and then query the workstation status and specifications to confirm the change result.
   * 
   * @param request - ModifyWuyingServerSpecRequest
   * @returns ModifyWuyingServerSpecResponse
   */
  async modifyWuyingServerSpec(request: $_model.ModifyWuyingServerSpecRequest): Promise<$_model.ModifyWuyingServerSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyWuyingServerSpecWithOptions(request, runtime);
  }

  /**
   * Queries the allocated users added to a delivery group by paging.
   * 
   * @param request - PageListAppInstanceGroupUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PageListAppInstanceGroupUserResponse
   */
  async pageListAppInstanceGroupUserWithOptions(request: $_model.PageListAppInstanceGroupUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PageListAppInstanceGroupUserResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PageListAppInstanceGroupUser",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PageListAppInstanceGroupUserResponse>(await this.callApi(params, req, runtime), new $_model.PageListAppInstanceGroupUserResponse({}));
  }

  /**
   * Queries the allocated users added to a delivery group by paging.
   * 
   * @param request - PageListAppInstanceGroupUserRequest
   * @returns PageListAppInstanceGroupUserResponse
   */
  async pageListAppInstanceGroupUser(request: $_model.PageListAppInstanceGroupUserRequest): Promise<$_model.PageListAppInstanceGroupUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.pageListAppInstanceGroupUserWithOptions(request, runtime);
  }

  /**
   * Queries delivery group reports by region, delivery group, status, user authorization relationship, or statistical date.
   * 
   * @remarks
   * Queries the delivery group ID, name, and status in delivery group reports. You can call [ListRegions](~~ListRegions~~) to obtain the business region, and then call [ListAppInstanceGroup](~~ListAppInstanceGroup~~) to obtain the delivery group. AppInstanceGroupId matches the exact ID, and AppInstanceGroupName filters by inclusion. If multiple filter conditions are specified at the same time, the intersection is used. When filtering by date, StatDate specifies a single day, and StartDate and EndDate must be specified in pairs to represent a closed interval. If both a single day and an interval are specified, the results must meet both conditions. Before using EndUserId, make sure that the user has a valid authorization relationship.
   * 
   * @param request - QueryAppInstanceGroupReportListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryAppInstanceGroupReportListResponse
   */
  async queryAppInstanceGroupReportListWithOptions(request: $_model.QueryAppInstanceGroupReportListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryAppInstanceGroupReportListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupName)) {
      body["AppInstanceGroupName"] = request.appInstanceGroupName;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statDate)) {
      body["StatDate"] = request.statDate;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryAppInstanceGroupReportList",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryAppInstanceGroupReportListResponse>(await this.callApi(params, req, runtime), new $_model.QueryAppInstanceGroupReportListResponse({}));
  }

  /**
   * Queries delivery group reports by region, delivery group, status, user authorization relationship, or statistical date.
   * 
   * @remarks
   * Queries the delivery group ID, name, and status in delivery group reports. You can call [ListRegions](~~ListRegions~~) to obtain the business region, and then call [ListAppInstanceGroup](~~ListAppInstanceGroup~~) to obtain the delivery group. AppInstanceGroupId matches the exact ID, and AppInstanceGroupName filters by inclusion. If multiple filter conditions are specified at the same time, the intersection is used. When filtering by date, StatDate specifies a single day, and StartDate and EndDate must be specified in pairs to represent a closed interval. If both a single day and an interval are specified, the results must meet both conditions. Before using EndUserId, make sure that the user has a valid authorization relationship.
   * 
   * @param request - QueryAppInstanceGroupReportListRequest
   * @returns QueryAppInstanceGroupReportListResponse
   */
  async queryAppInstanceGroupReportList(request: $_model.QueryAppInstanceGroupReportListRequest): Promise<$_model.QueryAppInstanceGroupReportListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryAppInstanceGroupReportListWithOptions(request, runtime);
  }

  /**
   * Queries the number of successful connections, the number of failed connections, the success rate, and the average connection duration within a specified time range.
   * 
   * @remarks
   * Queries connection statistical reports. Before you invoke this operation, you can invoke [ListRegions](~~ListRegions~~) and [ListAppInstanceGroup](~~ListAppInstanceGroup~~) to obtain the `BizRegionId` and `AppInstanceGroupId` parameters. The `ProductType`, `StartDate`, and `EndDate` parameters are required for server-side validation. The statistical interval is `[StartDate, EndDate)`, which includes the start time but excludes the end time. Results are returned by page, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryConnectionReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryConnectionReportResponse
   */
  async queryConnectionReportWithOptions(request: $_model.QueryConnectionReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryConnectionReportResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryConnectionReport",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryConnectionReportResponse>(await this.callApi(params, req, runtime), new $_model.QueryConnectionReportResponse({}));
  }

  /**
   * Queries the number of successful connections, the number of failed connections, the success rate, and the average connection duration within a specified time range.
   * 
   * @remarks
   * Queries connection statistical reports. Before you invoke this operation, you can invoke [ListRegions](~~ListRegions~~) and [ListAppInstanceGroup](~~ListAppInstanceGroup~~) to obtain the `BizRegionId` and `AppInstanceGroupId` parameters. The `ProductType`, `StartDate`, and `EndDate` parameters are required for server-side validation. The statistical interval is `[StartDate, EndDate)`, which includes the start time but excludes the end time. Results are returned by page, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryConnectionReportRequest
   * @returns QueryConnectionReportResponse
   */
  async queryConnectionReport(request: $_model.QueryConnectionReportRequest): Promise<$_model.QueryConnectionReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryConnectionReportWithOptions(request, runtime);
  }

  /**
   * Queries the number of daily active users and streaming daily active users by date.
   * 
   * @remarks
   * Queries the daily active user (DAU) report. StartDate and EndDate are required. The date range is inclusive and cannot exceed 180 days. If ProductType is not specified or cannot be recognized, the query defaults to `CloudApp`. You can use BizRegionId and AppInstanceGroupId to narrow down the scope. If neither is specified, the query returns aggregated data for all business regions. Results are returned in pages, with a maximum of 1,500 records per page.
   * 
   * @param request - QueryDauReportDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDauReportDataResponse
   */
  async queryDauReportDataWithOptions(request: $_model.QueryDauReportDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDauReportDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDauReportData",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDauReportDataResponse>(await this.callApi(params, req, runtime), new $_model.QueryDauReportDataResponse({}));
  }

  /**
   * Queries the number of daily active users and streaming daily active users by date.
   * 
   * @remarks
   * Queries the daily active user (DAU) report. StartDate and EndDate are required. The date range is inclusive and cannot exceed 180 days. If ProductType is not specified or cannot be recognized, the query defaults to `CloudApp`. You can use BizRegionId and AppInstanceGroupId to narrow down the scope. If neither is specified, the query returns aggregated data for all business regions. Results are returned in pages, with a maximum of 1,500 records per page.
   * 
   * @param request - QueryDauReportDataRequest
   * @returns QueryDauReportDataResponse
   */
  async queryDauReportData(request: $_model.QueryDauReportDataRequest): Promise<$_model.QueryDauReportDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryDauReportDataWithOptions(request, runtime);
  }

  /**
   * Queries the number of monthly active users for each month within a specified time range.
   * 
   * @remarks
   * Queries the monthly active user (MAU) report. ProductType, StartDate, and EndDate are required for server-side validation, and the time span cannot exceed 60 months. The API returns statistical values by month. To adapt to offline data generated on the next day, the last month in the query range uses the day before EndDate as the statistical cutoff date. Results are returned by page, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryMauReportDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMauReportDataResponse
   */
  async queryMauReportDataWithOptions(request: $_model.QueryMauReportDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMauReportDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMauReportData",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMauReportDataResponse>(await this.callApi(params, req, runtime), new $_model.QueryMauReportDataResponse({}));
  }

  /**
   * Queries the number of monthly active users for each month within a specified time range.
   * 
   * @remarks
   * Queries the monthly active user (MAU) report. ProductType, StartDate, and EndDate are required for server-side validation, and the time span cannot exceed 60 months. The API returns statistical values by month. To adapt to offline data generated on the next day, the last month in the query range uses the day before EndDate as the statistical cutoff date. Results are returned by page, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryMauReportDataRequest
   * @returns QueryMauReportDataResponse
   */
  async queryMauReportData(request: $_model.QueryMauReportDataRequest): Promise<$_model.QueryMauReportDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMauReportDataWithOptions(request, runtime);
  }

  /**
   * Queries the number of invoked models, total number of calls, and consumed points by business type, statistical window, and model type.
   * 
   * @remarks
   * ## Prerequisites
   * The caller must have the RAM permissions for the corresponding API operation. The query scope is limited to the model usage of the specified business for the current account. The returned results depend on the generated statistical data and do not indicate that every call has been counted in real time.
   * ## Time and missing data
   * Time boundaries are uniformly based on Asia/Shanghai (UTC+8). For a custom range, set StatDateType to 1d and specify both StartDate and EndDate. The range includes both the start and end dates, and the maximum span is 90 days. If statistical data is unavailable for some dates, only the existing data within the range is aggregated.
   * If no statistical results are available for 24h or 1d queries without specified dates, the summary API returns zero values and the list API returns an empty list. **This does not mean that no actual calls were made.** If no statistical results are available for other windows or custom date ranges, metrics or lists may be empty. Do not treat empty values as zeros.
   * ## Combined calls
   * You can call QueryModelUsageInfo to obtain summary metrics and QueryModelUsageList to obtain model details. Both API operations can be called independently. When comparing summary and detail data, BizType, StatDateType, StartDate, EndDate, and ModelType must be consistent. Keyword applies only to the detail API. Details filtered by keyword cannot be directly compared with unfiltered summary results.
   * [QueryModelUsageInfo](~~QueryModelUsageInfo~~)
   * [QueryModelUsageList](~~QueryModelUsageList~~)
   * ## Request example combinations
   * In the parameter table, StatDateType=1d, StartDate=2026-08-01, and EndDate=2026-08-07 indicate querying the cumulative usage from August 1 to August 7, 2026 (inclusive), in the Asia/Shanghai (UTC+8) time zone. To query the usage for the last 7 days, change the value to StatDateType=1w and omit both date parameters.
   * The number of calls, points, and model information in the examples are used to illustrate the meaning of the fields. They do not represent the actual usage of the current account and do not constitute a commitment to model specifications or pricing. The actual usage and available model information are subject to the API response.
   * 
   * @param request - QueryModelUsageInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryModelUsageInfoResponse
   */
  async queryModelUsageInfoWithOptions(request: $_model.QueryModelUsageInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryModelUsageInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.modelType)) {
      query["ModelType"] = request.modelType;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statDateType)) {
      query["StatDateType"] = request.statDateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryModelUsageInfo",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryModelUsageInfoResponse>(await this.callApi(params, req, runtime), new $_model.QueryModelUsageInfoResponse({}));
  }

  /**
   * Queries the number of invoked models, total number of calls, and consumed points by business type, statistical window, and model type.
   * 
   * @remarks
   * ## Prerequisites
   * The caller must have the RAM permissions for the corresponding API operation. The query scope is limited to the model usage of the specified business for the current account. The returned results depend on the generated statistical data and do not indicate that every call has been counted in real time.
   * ## Time and missing data
   * Time boundaries are uniformly based on Asia/Shanghai (UTC+8). For a custom range, set StatDateType to 1d and specify both StartDate and EndDate. The range includes both the start and end dates, and the maximum span is 90 days. If statistical data is unavailable for some dates, only the existing data within the range is aggregated.
   * If no statistical results are available for 24h or 1d queries without specified dates, the summary API returns zero values and the list API returns an empty list. **This does not mean that no actual calls were made.** If no statistical results are available for other windows or custom date ranges, metrics or lists may be empty. Do not treat empty values as zeros.
   * ## Combined calls
   * You can call QueryModelUsageInfo to obtain summary metrics and QueryModelUsageList to obtain model details. Both API operations can be called independently. When comparing summary and detail data, BizType, StatDateType, StartDate, EndDate, and ModelType must be consistent. Keyword applies only to the detail API. Details filtered by keyword cannot be directly compared with unfiltered summary results.
   * [QueryModelUsageInfo](~~QueryModelUsageInfo~~)
   * [QueryModelUsageList](~~QueryModelUsageList~~)
   * ## Request example combinations
   * In the parameter table, StatDateType=1d, StartDate=2026-08-01, and EndDate=2026-08-07 indicate querying the cumulative usage from August 1 to August 7, 2026 (inclusive), in the Asia/Shanghai (UTC+8) time zone. To query the usage for the last 7 days, change the value to StatDateType=1w and omit both date parameters.
   * The number of calls, points, and model information in the examples are used to illustrate the meaning of the fields. They do not represent the actual usage of the current account and do not constitute a commitment to model specifications or pricing. The actual usage and available model information are subject to the API response.
   * 
   * @param request - QueryModelUsageInfoRequest
   * @returns QueryModelUsageInfoResponse
   */
  async queryModelUsageInfo(request: $_model.QueryModelUsageInfoRequest): Promise<$_model.QueryModelUsageInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryModelUsageInfoWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve the invoke count, consumed points, success rate, and time to first token (TTFT) latency for each model by business type, statistical window, and model type.
   * 
   * @remarks
   * ## Prerequisites
   * The caller must have the RAM permissions for the corresponding API operation. The query scope is limited to the model usage of the specified business for the current account. The returned results depend on the generated statistical data and do not indicate that every call is counted in real time.
   * ## Time and missing data
   * Time boundaries are uniformly based on Asia/Shanghai (UTC+8). To specify a custom range, set StatDateType=1d and specify both StartDate and EndDate. The range includes the start and end dates and can span up to 90 days. If statistical data is unavailable for some dates, only the existing data within the range is aggregated.
   * If no statistical results are available for 24h or 1d queries without specified dates, the aggregation API operation returns zero values and the list API operation returns an empty list. **This does not mean that no actual calls were made.** If no statistical results are available for other windows or custom date ranges, metrics or lists may be empty. Do not treat empty values as zeros.
   * ## Combined calls
   * You can call [QueryModelUsageInfo](~~QueryModelUsageInfo~~) to obtain aggregated metrics and [QueryModelUsageList](~~QueryModelUsageList~~) to obtain model details. Both API operations can be called independently. When comparing aggregated metrics with details, you must keep BizType, StatDateType, StartDate, EndDate, and ModelType consistent. Keyword applies only to the detail API operation. Details filtered by keyword cannot be directly compared with unfiltered aggregated results.
   * ## Pagination and metrics
   * Start with PageNumber=1 and increment the page number as needed. Keep other filter conditions and sorting methods consistent. The model list may include models that have historical usage but zero calls in the current query range. All ratio fields are returned as decimals between 0 and 1. An empty metric indicates that the value is incalculable or the data is unavailable, which is not equivalent to zero.
   * When new statistical data is continuously generated, the count and sorting of different pagination requests may change. When comparing totals with details, ensure that the query conditions are consistent and consider the data update time difference between the two requests.
   * ## Request example combinations
   * In the parameter table, StatDateType=1d, StartDate=2026-08-01, and EndDate=2026-08-07 indicate querying the cumulative usage from August 1 to August 7, 2026 (inclusive), in the Asia/Shanghai (UTC+8) time zone. To query the usage for the last 7 days, change the value to StatDateType=1w and omit both date parameters.
   * The call counts, points, and model information in the examples are used to illustrate field meanings. They do not represent the actual usage of the current account and do not constitute a commitment to model specifications or pricing. The actual usage and available model information are subject to the API response. Custom date queries do not provide TtftP95Ms. The example details show only some fields. Unshown fields do not necessarily return empty values.
   * ## Missing statistical records for a single model
   * If an existing model in the model list has no active statistical records in the selected statistical range, CallCount, FailureCount, and PointsConsumption return 0. The input and output point ratios, success rate, cache hit rate, and time to first token latency are empty. In this case, you cannot determine that the model has no actual invokes based solely on the zero values.
   * 
   * @param request - QueryModelUsageListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryModelUsageListResponse
   */
  async queryModelUsageListWithOptions(request: $_model.QueryModelUsageListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryModelUsageListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.endDate)) {
      query["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.modelType)) {
      query["ModelType"] = request.modelType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortType)) {
      query["SortType"] = request.sortType;
    }

    if (!$dara.isNull(request.startDate)) {
      query["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statDateType)) {
      query["StatDateType"] = request.statDateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryModelUsageList",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryModelUsageListResponse>(await this.callApi(params, req, runtime), new $_model.QueryModelUsageListResponse({}));
  }

  /**
   * Performs a paging query to retrieve the invoke count, consumed points, success rate, and time to first token (TTFT) latency for each model by business type, statistical window, and model type.
   * 
   * @remarks
   * ## Prerequisites
   * The caller must have the RAM permissions for the corresponding API operation. The query scope is limited to the model usage of the specified business for the current account. The returned results depend on the generated statistical data and do not indicate that every call is counted in real time.
   * ## Time and missing data
   * Time boundaries are uniformly based on Asia/Shanghai (UTC+8). To specify a custom range, set StatDateType=1d and specify both StartDate and EndDate. The range includes the start and end dates and can span up to 90 days. If statistical data is unavailable for some dates, only the existing data within the range is aggregated.
   * If no statistical results are available for 24h or 1d queries without specified dates, the aggregation API operation returns zero values and the list API operation returns an empty list. **This does not mean that no actual calls were made.** If no statistical results are available for other windows or custom date ranges, metrics or lists may be empty. Do not treat empty values as zeros.
   * ## Combined calls
   * You can call [QueryModelUsageInfo](~~QueryModelUsageInfo~~) to obtain aggregated metrics and [QueryModelUsageList](~~QueryModelUsageList~~) to obtain model details. Both API operations can be called independently. When comparing aggregated metrics with details, you must keep BizType, StatDateType, StartDate, EndDate, and ModelType consistent. Keyword applies only to the detail API operation. Details filtered by keyword cannot be directly compared with unfiltered aggregated results.
   * ## Pagination and metrics
   * Start with PageNumber=1 and increment the page number as needed. Keep other filter conditions and sorting methods consistent. The model list may include models that have historical usage but zero calls in the current query range. All ratio fields are returned as decimals between 0 and 1. An empty metric indicates that the value is incalculable or the data is unavailable, which is not equivalent to zero.
   * When new statistical data is continuously generated, the count and sorting of different pagination requests may change. When comparing totals with details, ensure that the query conditions are consistent and consider the data update time difference between the two requests.
   * ## Request example combinations
   * In the parameter table, StatDateType=1d, StartDate=2026-08-01, and EndDate=2026-08-07 indicate querying the cumulative usage from August 1 to August 7, 2026 (inclusive), in the Asia/Shanghai (UTC+8) time zone. To query the usage for the last 7 days, change the value to StatDateType=1w and omit both date parameters.
   * The call counts, points, and model information in the examples are used to illustrate field meanings. They do not represent the actual usage of the current account and do not constitute a commitment to model specifications or pricing. The actual usage and available model information are subject to the API response. Custom date queries do not provide TtftP95Ms. The example details show only some fields. Unshown fields do not necessarily return empty values.
   * ## Missing statistical records for a single model
   * If an existing model in the model list has no active statistical records in the selected statistical range, CallCount, FailureCount, and PointsConsumption return 0. The input and output point ratios, success rate, cache hit rate, and time to first token latency are empty. In this case, you cannot determine that the model has no actual invokes based solely on the zero values.
   * 
   * @param request - QueryModelUsageListRequest
   * @returns QueryModelUsageListResponse
   */
  async queryModelUsageList(request: $_model.QueryModelUsageListRequest): Promise<$_model.QueryModelUsageListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryModelUsageListWithOptions(request, runtime);
  }

  /**
   * Queries network RTT and low-RTT user statistics within a specified time range.
   * 
   * @remarks
   * Queries network round-trip time (RTT) reports. ProductType, StartDate, and EndDate are required for server-side validation. The statistical interval is [StartDate, EndDate). The minimum, maximum, and average RTT values are measured in milliseconds. The low-RTT threshold is determined by the report statistical caliber, and the current API operation does not return this threshold. Results are returned in pages, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryNetworkRttReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryNetworkRttReportResponse
   */
  async queryNetworkRttReportWithOptions(request: $_model.QueryNetworkRttReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryNetworkRttReportResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryNetworkRttReport",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryNetworkRttReportResponse>(await this.callApi(params, req, runtime), new $_model.QueryNetworkRttReportResponse({}));
  }

  /**
   * Queries network RTT and low-RTT user statistics within a specified time range.
   * 
   * @remarks
   * Queries network round-trip time (RTT) reports. ProductType, StartDate, and EndDate are required for server-side validation. The statistical interval is [StartDate, EndDate). The minimum, maximum, and average RTT values are measured in milliseconds. The low-RTT threshold is determined by the report statistical caliber, and the current API operation does not return this threshold. Results are returned in pages, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryNetworkRttReportRequest
   * @returns QueryNetworkRttReportResponse
   */
  async queryNetworkRttReport(request: $_model.QueryNetworkRttReportRequest): Promise<$_model.QueryNetworkRttReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryNetworkRttReportWithOptions(request, runtime);
  }

  /**
   * Queries the total number of nodes, the number of subscription nodes, and the number of pay-as-you-go nodes by statistical granularity.
   * 
   * @remarks
   * Queries node quantity reports. StartDate, EndDate, and StatDateType are required. The query span limit is determined by the statistical granularity: up to 1 day for `1m` and `30m`, up to 15 days for `6h`, and up to 180 days for `1d`. Both the start and end boundaries are included in the query range. Results are returned in pages, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryNodeReportDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryNodeReportDataResponse
   */
  async queryNodeReportDataWithOptions(request: $_model.QueryNodeReportDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryNodeReportDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statDateType)) {
      body["StatDateType"] = request.statDateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryNodeReportData",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryNodeReportDataResponse>(await this.callApi(params, req, runtime), new $_model.QueryNodeReportDataResponse({}));
  }

  /**
   * Queries the total number of nodes, the number of subscription nodes, and the number of pay-as-you-go nodes by statistical granularity.
   * 
   * @remarks
   * Queries node quantity reports. StartDate, EndDate, and StatDateType are required. The query span limit is determined by the statistical granularity: up to 1 day for `1m` and `30m`, up to 15 days for `6h`, and up to 180 days for `1d`. Both the start and end boundaries are included in the query range. Results are returned in pages, with a maximum of 1,500 entries per page.
   * 
   * @param request - QueryNodeReportDataRequest
   * @returns QueryNodeReportDataResponse
   */
  async queryNodeReportData(request: $_model.QueryNodeReportDataRequest): Promise<$_model.QueryNodeReportDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryNodeReportDataWithOptions(request, runtime);
  }

  /**
   * Queries the session count trend at various time points on a specified date, returned in 10-minute intervals.
   * 
   * @remarks
   * Call this operation to query the session count trend data for the current Alibaba Cloud account on a specified date. The data consists of offline statistical results organized by day and returns the session counts at various time points on that date.
   * The returned results are aggregated in 10-minute intervals. Each data point is identified by an hour (Hh, values 00-23) and a minute (Mi, values 00, 10, 20, 30, 40, 50) representing a time point, and SessionCntMi is the aggregated session count within the 10-minute interval for that time point. The results are sorted in ascending order by hour and minute.
   * You can specify a business region by using BizRegionId and filter by delivery group by using AppInstanceGroupId. If neither parameter is provided, the aggregated session data for all regions and all delivery groups under the current account is returned. The actual region used to filter session data is determined by BizRegionId.
   * StatDate is the statistical date in the yyyyMMdd format. If this parameter is not provided, the data for yesterday is queried by default. Only dates within the last 90 days are supported. If there is no session data on the specified date, an empty list is returned and the return code is NO_DATA.
   * 
   * @param request - QuerySessionDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySessionDataResponse
   */
  async querySessionDataWithOptions(request: $_model.QuerySessionDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySessionDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.statDate)) {
      body["StatDate"] = request.statDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySessionData",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySessionDataResponse>(await this.callApi(params, req, runtime), new $_model.QuerySessionDataResponse({}));
  }

  /**
   * Queries the session count trend at various time points on a specified date, returned in 10-minute intervals.
   * 
   * @remarks
   * Call this operation to query the session count trend data for the current Alibaba Cloud account on a specified date. The data consists of offline statistical results organized by day and returns the session counts at various time points on that date.
   * The returned results are aggregated in 10-minute intervals. Each data point is identified by an hour (Hh, values 00-23) and a minute (Mi, values 00, 10, 20, 30, 40, 50) representing a time point, and SessionCntMi is the aggregated session count within the 10-minute interval for that time point. The results are sorted in ascending order by hour and minute.
   * You can specify a business region by using BizRegionId and filter by delivery group by using AppInstanceGroupId. If neither parameter is provided, the aggregated session data for all regions and all delivery groups under the current account is returned. The actual region used to filter session data is determined by BizRegionId.
   * StatDate is the statistical date in the yyyyMMdd format. If this parameter is not provided, the data for yesterday is queried by default. Only dates within the last 90 days are supported. If there is no session data on the specified date, an empty list is returned and the return code is NO_DATA.
   * 
   * @param request - QuerySessionDataRequest
   * @returns QuerySessionDataResponse
   */
  async querySessionData(request: $_model.QuerySessionDataRequest): Promise<$_model.QuerySessionDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySessionDataWithOptions(request, runtime);
  }

  /**
   * Queries the total number of sessions, connected sessions, and streaming sessions by statistical granularity.
   * 
   * @remarks
   * Queries session quantity reports. `StartDate`, `EndDate`, and `StatDateType` are required. The query span limit is determined by the statistical granularity: up to 1 day for `1m` and `30m`, up to 15 days for `6h`, and up to 180 days for `1d`. Both the start and end boundaries are included in the query range. Results are returned in pages, with a maximum of 1,500 records per page.
   * 
   * @param request - QuerySessionReportDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySessionReportDataResponse
   */
  async querySessionReportDataWithOptions(request: $_model.QuerySessionReportDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySessionReportDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.statDateType)) {
      body["StatDateType"] = request.statDateType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySessionReportData",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySessionReportDataResponse>(await this.callApi(params, req, runtime), new $_model.QuerySessionReportDataResponse({}));
  }

  /**
   * Queries the total number of sessions, connected sessions, and streaming sessions by statistical granularity.
   * 
   * @remarks
   * Queries session quantity reports. `StartDate`, `EndDate`, and `StatDateType` are required. The query span limit is determined by the statistical granularity: up to 1 day for `1m` and `30m`, up to 15 days for `6h`, and up to 180 days for `1d`. Both the start and end boundaries are included in the query range. Results are returned in pages, with a maximum of 1,500 records per page.
   * 
   * @param request - QuerySessionReportDataRequest
   * @returns QuerySessionReportDataResponse
   */
  async querySessionReportData(request: $_model.QuerySessionReportDataRequest): Promise<$_model.QuerySessionReportDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySessionReportDataWithOptions(request, runtime);
  }

  /**
   * Queries the cumulative duration of application usage by a specified user on an hourly basis and returns the top five applications for each hour.
   * 
   * @remarks
   * Queries the application usage of a specified user on an hourly basis. StartDate and EndDate use the yyyyMMdd format. If either parameter is not provided, it defaults to yesterday. Both dates must be within the last 90 days, and the start date cannot be later than the end date. The query range includes the start and end dates. UserId must be set to the ID of the user to be queried. A maximum of the top five applications by usage duration are returned for each hour.
   * 
   * @param request - QueryUserAppUsageAggregateByHourRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryUserAppUsageAggregateByHourResponse
   */
  async queryUserAppUsageAggregateByHourWithOptions(request: $_model.QueryUserAppUsageAggregateByHourRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryUserAppUsageAggregateByHourResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryUserAppUsageAggregateByHour",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryUserAppUsageAggregateByHourResponse>(await this.callApi(params, req, runtime), new $_model.QueryUserAppUsageAggregateByHourResponse({}));
  }

  /**
   * Queries the cumulative duration of application usage by a specified user on an hourly basis and returns the top five applications for each hour.
   * 
   * @remarks
   * Queries the application usage of a specified user on an hourly basis. StartDate and EndDate use the yyyyMMdd format. If either parameter is not provided, it defaults to yesterday. Both dates must be within the last 90 days, and the start date cannot be later than the end date. The query range includes the start and end dates. UserId must be set to the ID of the user to be queried. A maximum of the top five applications by usage duration are returned for each hour.
   * 
   * @param request - QueryUserAppUsageAggregateByHourRequest
   * @returns QueryUserAppUsageAggregateByHourResponse
   */
  async queryUserAppUsageAggregateByHour(request: $_model.QueryUserAppUsageAggregateByHourRequest): Promise<$_model.QueryUserAppUsageAggregateByHourResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryUserAppUsageAggregateByHourWithOptions(request, runtime);
  }

  /**
   * Queries the ranking of cumulative application usage duration for a specified user within a date range.
   * 
   * @remarks
   * Queries the ranking of application usage duration for a specified user within a statistical range. `StartDate` and `EndDate` use the `yyyyMMdd` format. If either parameter is not provided, it defaults to yesterday. Both dates must be within the last 90 days, and the start date cannot be later than the end date. The query range includes the start and end dates. `UserId` must be set to the ID of the user to be queried. The results are sorted in descending order of cumulative application usage duration.
   * 
   * @param request - QueryUserAppUsageTimeRankRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryUserAppUsageTimeRankResponse
   */
  async queryUserAppUsageTimeRankWithOptions(request: $_model.QueryUserAppUsageTimeRankRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryUserAppUsageTimeRankResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryUserAppUsageTimeRank",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryUserAppUsageTimeRankResponse>(await this.callApi(params, req, runtime), new $_model.QueryUserAppUsageTimeRankResponse({}));
  }

  /**
   * Queries the ranking of cumulative application usage duration for a specified user within a date range.
   * 
   * @remarks
   * Queries the ranking of application usage duration for a specified user within a statistical range. `StartDate` and `EndDate` use the `yyyyMMdd` format. If either parameter is not provided, it defaults to yesterday. Both dates must be within the last 90 days, and the start date cannot be later than the end date. The query range includes the start and end dates. `UserId` must be set to the ID of the user to be queried. The results are sorted in descending order of cumulative application usage duration.
   * 
   * @param request - QueryUserAppUsageTimeRankRequest
   * @returns QueryUserAppUsageTimeRankResponse
   */
  async queryUserAppUsageTimeRank(request: $_model.QueryUserAppUsageTimeRankRequest): Promise<$_model.QueryUserAppUsageTimeRankResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryUserAppUsageTimeRankWithOptions(request, runtime);
  }

  /**
   * Queries the connection status, last connection time, cumulative usage duration, and session persistence duration of users.
   * 
   * @remarks
   * Queries user usage reports. **`ProductType`, `StartDate`, and `EndDate` are all required.** The interval between the start and end times calculated by full months must not exceed 60 months.
   * The query aggregates data within the closed interval of natural days specified by the start and end dates. Records for the same user under the same app instance group are merged and counted. The results are paginated in descending order of cumulative usage duration, with a maximum of 1,500 records per page. You can combine `ConnectionStatus`, `UserId`, `BizRegionId`, and `AppInstanceGroupId` for filtering.
   * ### Response handling
   * A successful response may not contain `Code` and `Message`. Do not require these two fields to be `200` and `success` respectively. When no matching records are found, the API can normally return `Count=0` and an empty `UserUsageReportDataModel` list. This does not indicate a request failure.
   * Example of a successful response when no matching records are found (HTTP status code: 200):
   * ```json
   * {
   *   "RequestId": "01A1F2C3-572F-544E-880D-B0E347E3DCB3",
   *   "PageSize": 1,
   *   "PageNumber": 1,
   *   "Count": 0,
   *   "UserUsageReportDataModel": []
   * }
   * ```
   * 
   * @param request - QueryUserUsageReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryUserUsageReportResponse
   */
  async queryUserUsageReportWithOptions(request: $_model.QueryUserUsageReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryUserUsageReportResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.connectionStatus)) {
      body["ConnectionStatus"] = request.connectionStatus;
    }

    if (!$dara.isNull(request.endDate)) {
      body["EndDate"] = request.endDate;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.startDate)) {
      body["StartDate"] = request.startDate;
    }

    if (!$dara.isNull(request.userId)) {
      body["UserId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryUserUsageReport",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryUserUsageReportResponse>(await this.callApi(params, req, runtime), new $_model.QueryUserUsageReportResponse({}));
  }

  /**
   * Queries the connection status, last connection time, cumulative usage duration, and session persistence duration of users.
   * 
   * @remarks
   * Queries user usage reports. **`ProductType`, `StartDate`, and `EndDate` are all required.** The interval between the start and end times calculated by full months must not exceed 60 months.
   * The query aggregates data within the closed interval of natural days specified by the start and end dates. Records for the same user under the same app instance group are merged and counted. The results are paginated in descending order of cumulative usage duration, with a maximum of 1,500 records per page. You can combine `ConnectionStatus`, `UserId`, `BizRegionId`, and `AppInstanceGroupId` for filtering.
   * ### Response handling
   * A successful response may not contain `Code` and `Message`. Do not require these two fields to be `200` and `success` respectively. When no matching records are found, the API can normally return `Count=0` and an empty `UserUsageReportDataModel` list. This does not indicate a request failure.
   * Example of a successful response when no matching records are found (HTTP status code: 200):
   * ```json
   * {
   *   "RequestId": "01A1F2C3-572F-544E-880D-B0E347E3DCB3",
   *   "PageSize": 1,
   *   "PageNumber": 1,
   *   "Count": 0,
   *   "UserUsageReportDataModel": []
   * }
   * ```
   * 
   * @param request - QueryUserUsageReportRequest
   * @returns QueryUserUsageReportResponse
   */
  async queryUserUsageReport(request: $_model.QueryUserUsageReportRequest): Promise<$_model.QueryUserUsageReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryUserUsageReportWithOptions(request, runtime);
  }

  /**
   * Removes a third-party integration configuration from the current model group. After the removal, the source configuration, models, and associations with other groups are retained. If the default model of the current group uses this configuration, change the default model first.
   * 
   * @param request - RemoveProviderTemplateFromModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveProviderTemplateFromModelTemplateResponse
   */
  async removeProviderTemplateFromModelTemplateWithOptions(request: $_model.RemoveProviderTemplateFromModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveProviderTemplateFromModelTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveProviderTemplateFromModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveProviderTemplateFromModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.RemoveProviderTemplateFromModelTemplateResponse({}));
  }

  /**
   * Removes a third-party integration configuration from the current model group. After the removal, the source configuration, models, and associations with other groups are retained. If the default model of the current group uses this configuration, change the default model first.
   * 
   * @param request - RemoveProviderTemplateFromModelTemplateRequest
   * @returns RemoveProviderTemplateFromModelTemplateResponse
   */
  async removeProviderTemplateFromModelTemplate(request: $_model.RemoveProviderTemplateFromModelTemplateRequest): Promise<$_model.RemoveProviderTemplateFromModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeProviderTemplateFromModelTemplateWithOptions(request, runtime);
  }

  /**
   * Removes a model group from resource groups.
   * 
   * @remarks
   * You can authorize model groups for the resources to which agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent belong in the Wuying Agent Management Center. These model groups serve as inference engines for agents in the resource groups to execute tasks.
   * If an agent runtime is configured with a model group and its resource group is also configured with a model group, the model group bound to the resource group takes effect. That is, the resource group settings take precedence over the agent runtime settings.
   * When you remove the model group from the resource group to which the agent runtime belongs, the model group configured for the agent runtime automatically takes effect.
   * Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - RemoveResourceGroupModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveResourceGroupModelTemplateResponse
   */
  async removeResourceGroupModelTemplateWithOptions(request: $_model.RemoveResourceGroupModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveResourceGroupModelTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      body["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.resourceGroupIds)) {
      body["ResourceGroupIds"] = request.resourceGroupIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveResourceGroupModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveResourceGroupModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.RemoveResourceGroupModelTemplateResponse({}));
  }

  /**
   * Removes a model group from resource groups.
   * 
   * @remarks
   * You can authorize model groups for the resources to which agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent belong in the Wuying Agent Management Center. These model groups serve as inference engines for agents in the resource groups to execute tasks.
   * If an agent runtime is configured with a model group and its resource group is also configured with a model group, the model group bound to the resource group takes effect. That is, the resource group settings take precedence over the agent runtime settings.
   * When you remove the model group from the resource group to which the agent runtime belongs, the model group configured for the agent runtime automatically takes effect.
   * Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - RemoveResourceGroupModelTemplateRequest
   * @returns RemoveResourceGroupModelTemplateResponse
   */
  async removeResourceGroupModelTemplate(request: $_model.RemoveResourceGroupModelTemplateRequest): Promise<$_model.RemoveResourceGroupModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeResourceGroupModelTemplateWithOptions(request, runtime);
  }

  /**
   * Removes the third-party channel configuration for an agent runtime.
   * 
   * @remarks
   * You can call this operation to remove the specific third-party channel configuration for agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent in the WUYING Agent Management Center. After the configuration is removed, the agent cannot use the third-party channel for conversations.
   * Make sure that you are fully familiar with the operations and usage of the WUYING Agent Management Center before you call this operation.
   * Before you begin:
   * - The RuntimeIds passed to this operation must be agent runtimes that are managed by the WUYING Agent Management Center. The cloud desktops that host these runtimes must be created by calling API operations such as CreateDesktop of Elastic Desktop Service (EDS). Cross-product call chain example: CreateDesktop → ListDesktops → use DesktopId as RuntimeIds.
   * - OpenClaw scenario: RuntimeIds are cloud desktop IDs in the format of ecd-xxxx, which are the DesktopId values returned by the ListDesktops operation of EDS.
   * - JVS Computer and Hermes Agent scenarios: RuntimeIds are the corresponding JVS IDs in the format of jvs-xxxx. The cloud desktops that host these runtimes are also created by calling API operations such as CreateDesktop of EDS.
   * - You can call the ListDesktopAgentRuntime operation of this product to query the agent runtimes managed by the WUYING Agent Management Center. If the query result is empty, the corresponding cloud desktop is not managed. In this case, you must first call the CreateDesktop operation of EDS to create the cloud desktop. The WUYING Agent Management Center automatically manages the cloud desktop after it receives the desktop lifecycle event. After that, you can call this operation.
   * 
   * @param request - RemoveRuntimeChannelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveRuntimeChannelResponse
   */
  async removeRuntimeChannelWithOptions(request: $_model.RemoveRuntimeChannelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveRuntimeChannelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentPlatform)) {
      body["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      body["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.code)) {
      body["Code"] = request.code;
    }

    if (!$dara.isNull(request.runtimeIds)) {
      body["RuntimeIds"] = request.runtimeIds;
    }

    if (!$dara.isNull(request.runtimeType)) {
      body["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveRuntimeChannel",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveRuntimeChannelResponse>(await this.callApi(params, req, runtime), new $_model.RemoveRuntimeChannelResponse({}));
  }

  /**
   * Removes the third-party channel configuration for an agent runtime.
   * 
   * @remarks
   * You can call this operation to remove the specific third-party channel configuration for agent runtimes such as JVS Computer, OpenClaw, and Hermes Agent in the WUYING Agent Management Center. After the configuration is removed, the agent cannot use the third-party channel for conversations.
   * Make sure that you are fully familiar with the operations and usage of the WUYING Agent Management Center before you call this operation.
   * Before you begin:
   * - The RuntimeIds passed to this operation must be agent runtimes that are managed by the WUYING Agent Management Center. The cloud desktops that host these runtimes must be created by calling API operations such as CreateDesktop of Elastic Desktop Service (EDS). Cross-product call chain example: CreateDesktop → ListDesktops → use DesktopId as RuntimeIds.
   * - OpenClaw scenario: RuntimeIds are cloud desktop IDs in the format of ecd-xxxx, which are the DesktopId values returned by the ListDesktops operation of EDS.
   * - JVS Computer and Hermes Agent scenarios: RuntimeIds are the corresponding JVS IDs in the format of jvs-xxxx. The cloud desktops that host these runtimes are also created by calling API operations such as CreateDesktop of EDS.
   * - You can call the ListDesktopAgentRuntime operation of this product to query the agent runtimes managed by the WUYING Agent Management Center. If the query result is empty, the corresponding cloud desktop is not managed. In this case, you must first call the CreateDesktop operation of EDS to create the cloud desktop. The WUYING Agent Management Center automatically manages the cloud desktop after it receives the desktop lifecycle event. After that, you can call this operation.
   * 
   * @param request - RemoveRuntimeChannelRequest
   * @returns RemoveRuntimeChannelResponse
   */
  async removeRuntimeChannel(request: $_model.RemoveRuntimeChannelRequest): Promise<$_model.RemoveRuntimeChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeRuntimeChannelWithOptions(request, runtime);
  }

  /**
   * Removes the model group from agent runtime resources.
   * 
   * @remarks
   * You can remove a model group from agent runtime resources such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center. When an agent runtime resource needs to change its model group, you must first call this operation to remove the authorization relationship between the agent runtime resource and the original model group.
   * Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - RemoveRuntimeModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveRuntimeModelTemplateResponse
   */
  async removeRuntimeModelTemplateWithOptions(request: $_model.RemoveRuntimeModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveRuntimeModelTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.modelTemplateId)) {
      body["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.runtimeIds)) {
      body["RuntimeIds"] = request.runtimeIds;
    }

    if (!$dara.isNull(request.runtimeType)) {
      body["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveRuntimeModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveRuntimeModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.RemoveRuntimeModelTemplateResponse({}));
  }

  /**
   * Removes the model group from agent runtime resources.
   * 
   * @remarks
   * You can remove a model group from agent runtime resources such as JVS Computer, OpenClaw, and Hermes Agent in the Wuying Agent Management Center. When an agent runtime resource needs to change its model group, you must first call this operation to remove the authorization relationship between the agent runtime resource and the original model group.
   * Make sure that you fully understand the operations and usage of the Wuying Agent Management Center before you call this operation.
   * 
   * @param request - RemoveRuntimeModelTemplateRequest
   * @returns RemoveRuntimeModelTemplateResponse
   */
  async removeRuntimeModelTemplate(request: $_model.RemoveRuntimeModelTemplateRequest): Promise<$_model.RemoveRuntimeModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeRuntimeModelTemplateWithOptions(request, runtime);
  }

  /**
   * Renews a delivery group.
   * 
   * @remarks
   * Make sure that you fully understand the [billing methods and pricing](https://help.aliyun.com/document_detail/426039.html) of WUYING Cloud App before you call this operation.
   * > Before you begin:
   * > - The delivery group must be in the PUBLISHED state and the ChargeType parameter must be set to PrePaid.
   * 
   * @param tmpReq - RenewAppInstanceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenewAppInstanceGroupResponse
   */
  async renewAppInstanceGroupWithOptions(tmpReq: $_model.RenewAppInstanceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RenewAppInstanceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.RenewAppInstanceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.renewNodes)) {
      request.renewNodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.renewNodes, "RenewNodes", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.autoPay)) {
      query["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      query["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.promotionId)) {
      query["PromotionId"] = request.promotionId;
    }

    if (!$dara.isNull(request.renewAmount)) {
      query["RenewAmount"] = request.renewAmount;
    }

    if (!$dara.isNull(request.renewMode)) {
      query["RenewMode"] = request.renewMode;
    }

    if (!$dara.isNull(request.renewNodesShrink)) {
      query["RenewNodes"] = request.renewNodesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenewAppInstanceGroup",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenewAppInstanceGroupResponse>(await this.callApi(params, req, runtime), new $_model.RenewAppInstanceGroupResponse({}));
  }

  /**
   * Renews a delivery group.
   * 
   * @remarks
   * Make sure that you fully understand the [billing methods and pricing](https://help.aliyun.com/document_detail/426039.html) of WUYING Cloud App before you call this operation.
   * > Before you begin:
   * > - The delivery group must be in the PUBLISHED state and the ChargeType parameter must be set to PrePaid.
   * 
   * @param request - RenewAppInstanceGroupRequest
   * @returns RenewAppInstanceGroupResponse
   */
  async renewAppInstanceGroup(request: $_model.RenewAppInstanceGroupRequest): Promise<$_model.RenewAppInstanceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.renewAppInstanceGroupWithOptions(request, runtime);
  }

  /**
   * Renews a workstation.
   * 
   * @param request - RenewWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenewWuyingServerResponse
   */
  async renewWuyingServerWithOptions(request: $_model.RenewWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RenewWuyingServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoPay)) {
      body["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.period)) {
      body["Period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      body["PeriodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.promotionId)) {
      body["PromotionId"] = request.promotionId;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenewWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenewWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.RenewWuyingServerResponse({}));
  }

  /**
   * Renews a workstation.
   * 
   * @param request - RenewWuyingServerRequest
   * @returns RenewWuyingServerResponse
   */
  async renewWuyingServer(request: $_model.RenewWuyingServerRequest): Promise<$_model.RenewWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.renewWuyingServerWithOptions(request, runtime);
  }

  /**
   * Expands the system cloud disk or user data cloud disk of a WUYING Workspace Enterprise Edition instance and returns the related order information.
   * 
   * @remarks
   * This operation expands the disks of a WUYING Workspace.
   * 
   * @param tmpReq - ResizeWuyingServerDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResizeWuyingServerDiskResponse
   */
  async resizeWuyingServerDiskWithOptions(tmpReq: $_model.ResizeWuyingServerDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResizeWuyingServerDiskResponse> {
    tmpReq.validate();
    let request = new $_model.ResizeWuyingServerDiskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataDiskList)) {
      request.dataDiskListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataDiskList, "DataDiskList", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataDiskListShrink)) {
      body["DataDiskList"] = request.dataDiskListShrink;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.systemDiskNewSize)) {
      body["SystemDiskNewSize"] = request.systemDiskNewSize;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResizeWuyingServerDisk",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResizeWuyingServerDiskResponse>(await this.callApi(params, req, runtime), new $_model.ResizeWuyingServerDiskResponse({}));
  }

  /**
   * Expands the system cloud disk or user data cloud disk of a WUYING Workspace Enterprise Edition instance and returns the related order information.
   * 
   * @remarks
   * This operation expands the disks of a WUYING Workspace.
   * 
   * @param request - ResizeWuyingServerDiskRequest
   * @returns ResizeWuyingServerDiskResponse
   */
  async resizeWuyingServerDisk(request: $_model.ResizeWuyingServerDiskRequest): Promise<$_model.ResizeWuyingServerDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resizeWuyingServerDiskWithOptions(request, runtime);
  }

  /**
   * Restarts a workstation.
   * 
   * @param request - RestartWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartWuyingServerResponse
   */
  async restartWuyingServerWithOptions(request: $_model.RestartWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartWuyingServerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.enableRestartRetry)) {
      query["EnableRestartRetry"] = request.enableRestartRetry;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wuyingServerIdList)) {
      bodyFlat["WuyingServerIdList"] = request.wuyingServerIdList;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.RestartWuyingServerResponse({}));
  }

  /**
   * Restarts a workstation.
   * 
   * @param request - RestartWuyingServerRequest
   * @returns RestartWuyingServerResponse
   */
  async restartWuyingServer(request: $_model.RestartWuyingServerRequest): Promise<$_model.RestartWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartWuyingServerWithOptions(request, runtime);
  }

  /**
   * Issues Cloud Assistant commands to persistent sessions in WUYING Workspace delivery groups, supports batch delivery to a single delivery group or multiple delivery groups in the same region, and returns the command execution ID.
   * 
   * @remarks
   * Call this operation to issue Cloud Assistant commands to persistent sessions in WUYING Workspace delivery groups. Currently, ProductType only supports WuyingServer, and CommandType only supports CloudAssistantCmd. Passing other values returns a parameter error.
   * You can specify the delivery scope in two ways:
   * - Single delivery group: Specify the delivery group by using AppInstanceGroupId. You can also specify the persistent sessions in the delivery group by using AppInstancePersistentId or AppInstancePersistentIds.
   * - Multiple delivery groups in the same region: Specify a list of delivery groups by using AppInstanceGroupIds. The command is executed on all persistent sessions in each delivery group in the list. All delivery groups must belong to the same region. Otherwise, InvalidRegion.NotMatch is returned. If any delivery group does not exist or none of the delivery groups have persistent sessions, InvalidAppInstanceGroup.NotFound is returned.
   * You must specify at least one of AppInstanceGroupIds and AppInstanceGroupId. If both are specified, AppInstanceGroupIds takes precedence.
   * This operation only issues commands, which are executed asynchronously in sessions. Regardless of whether the command is issued to one or multiple delivery groups, only one command execution ID (InvocationId) is returned. You can use this ID to call ListCommandInvocationResults to query the execution status and output on each session.
   * 
   * @param request - RunAppInstanceCommandRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunAppInstanceCommandResponse
   */
  async runAppInstanceCommandWithOptions(request: $_model.RunAppInstanceCommandRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RunAppInstanceCommandResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupIds)) {
      body["AppInstanceGroupIds"] = request.appInstanceGroupIds;
    }

    if (!$dara.isNull(request.appInstancePersistentId)) {
      body["AppInstancePersistentId"] = request.appInstancePersistentId;
    }

    if (!$dara.isNull(request.appInstancePersistentIds)) {
      body["AppInstancePersistentIds"] = request.appInstancePersistentIds;
    }

    if (!$dara.isNull(request.commandContent)) {
      body["CommandContent"] = request.commandContent;
    }

    if (!$dara.isNull(request.commandParam)) {
      body["CommandParam"] = request.commandParam;
    }

    if (!$dara.isNull(request.commandType)) {
      body["CommandType"] = request.commandType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.runScriptType)) {
      body["RunScriptType"] = request.runScriptType;
    }

    if (!$dara.isNull(request.timeout)) {
      body["Timeout"] = request.timeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RunAppInstanceCommand",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunAppInstanceCommandResponse>(await this.callApi(params, req, runtime), new $_model.RunAppInstanceCommandResponse({}));
  }

  /**
   * Issues Cloud Assistant commands to persistent sessions in WUYING Workspace delivery groups, supports batch delivery to a single delivery group or multiple delivery groups in the same region, and returns the command execution ID.
   * 
   * @remarks
   * Call this operation to issue Cloud Assistant commands to persistent sessions in WUYING Workspace delivery groups. Currently, ProductType only supports WuyingServer, and CommandType only supports CloudAssistantCmd. Passing other values returns a parameter error.
   * You can specify the delivery scope in two ways:
   * - Single delivery group: Specify the delivery group by using AppInstanceGroupId. You can also specify the persistent sessions in the delivery group by using AppInstancePersistentId or AppInstancePersistentIds.
   * - Multiple delivery groups in the same region: Specify a list of delivery groups by using AppInstanceGroupIds. The command is executed on all persistent sessions in each delivery group in the list. All delivery groups must belong to the same region. Otherwise, InvalidRegion.NotMatch is returned. If any delivery group does not exist or none of the delivery groups have persistent sessions, InvalidAppInstanceGroup.NotFound is returned.
   * You must specify at least one of AppInstanceGroupIds and AppInstanceGroupId. If both are specified, AppInstanceGroupIds takes precedence.
   * This operation only issues commands, which are executed asynchronously in sessions. Regardless of whether the command is issued to one or multiple delivery groups, only one command execution ID (InvocationId) is returned. You can use this ID to call ListCommandInvocationResults to query the execution status and output on each session.
   * 
   * @param request - RunAppInstanceCommandRequest
   * @returns RunAppInstanceCommandResponse
   */
  async runAppInstanceCommand(request: $_model.RunAppInstanceCommandRequest): Promise<$_model.RunAppInstanceCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.runAppInstanceCommandWithOptions(request, runtime);
  }

  /**
   * Initiates the third-party channel QR code configuration process for the specified cloud desktop runtimes in batches, generates the QR code configuration page URLs, and notifies the authorized users of the runtimes by email and SMS.
   * 
   * @remarks
   * You can call this operation to initiate the third-party channel QR code configuration process in batches for cloud desktop runtimes managed in the Wuying Agent Management Center. The system generates a QR code configuration page URL for each runtime and notifies the authorized user of the runtime by email and SMS. The user can complete the channel configuration by opening the page and scanning the QR code.
   * Usage notes:
   * - Only CloudDesktop (cloud desktop) is supported for RuntimeType. You can specify up to 200 runtime IDs in a single request.
   * - Each runtime must have exactly one authorized user. Otherwise, the sending result for the runtime returns the error code Runtime.UserNotSupported.
   * - The taskId in the QR code configuration page URL is valid for 1 hour. After it expires, you must call this operation again to initiate the process.
   * - If the sending fails for some runtimes, the operation still returns a success response. Check the Success, Code, and Message fields for each runtime in Data. If the sending fails for all runtimes, the operation returns a failure response. If the error codes for all runtimes are the same, the operation returns that error code. Otherwise, the operation returns SendQrCodeConfigMessage.SendFailed.
   * - Email and SMS notifications are sent on a best-effort basis. Notification failures do not affect the operation response. After initiation, you can call GetRuntimeChannelQrCodeDetail to query the details of the QR code configuration process.
   * 
   * @param request - SendRuntimeQrCodeConfigChannelMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendRuntimeQrCodeConfigChannelMessageResponse
   */
  async sendRuntimeQrCodeConfigChannelMessageWithOptions(request: $_model.SendRuntimeQrCodeConfigChannelMessageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendRuntimeQrCodeConfigChannelMessageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentPlatform)) {
      body["AgentPlatform"] = request.agentPlatform;
    }

    if (!$dara.isNull(request.agentProvider)) {
      body["AgentProvider"] = request.agentProvider;
    }

    if (!$dara.isNull(request.code)) {
      body["Code"] = request.code;
    }

    if (!$dara.isNull(request.runtimeIds)) {
      body["RuntimeIds"] = request.runtimeIds;
    }

    if (!$dara.isNull(request.runtimeType)) {
      body["RuntimeType"] = request.runtimeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendRuntimeQrCodeConfigChannelMessage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendRuntimeQrCodeConfigChannelMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendRuntimeQrCodeConfigChannelMessageResponse({}));
  }

  /**
   * Initiates the third-party channel QR code configuration process for the specified cloud desktop runtimes in batches, generates the QR code configuration page URLs, and notifies the authorized users of the runtimes by email and SMS.
   * 
   * @remarks
   * You can call this operation to initiate the third-party channel QR code configuration process in batches for cloud desktop runtimes managed in the Wuying Agent Management Center. The system generates a QR code configuration page URL for each runtime and notifies the authorized user of the runtime by email and SMS. The user can complete the channel configuration by opening the page and scanning the QR code.
   * Usage notes:
   * - Only CloudDesktop (cloud desktop) is supported for RuntimeType. You can specify up to 200 runtime IDs in a single request.
   * - Each runtime must have exactly one authorized user. Otherwise, the sending result for the runtime returns the error code Runtime.UserNotSupported.
   * - The taskId in the QR code configuration page URL is valid for 1 hour. After it expires, you must call this operation again to initiate the process.
   * - If the sending fails for some runtimes, the operation still returns a success response. Check the Success, Code, and Message fields for each runtime in Data. If the sending fails for all runtimes, the operation returns a failure response. If the error codes for all runtimes are the same, the operation returns that error code. Otherwise, the operation returns SendQrCodeConfigMessage.SendFailed.
   * - Email and SMS notifications are sent on a best-effort basis. Notification failures do not affect the operation response. After initiation, you can call GetRuntimeChannelQrCodeDetail to query the details of the QR code configuration process.
   * 
   * @param request - SendRuntimeQrCodeConfigChannelMessageRequest
   * @returns SendRuntimeQrCodeConfigChannelMessageResponse
   */
  async sendRuntimeQrCodeConfigChannelMessage(request: $_model.SendRuntimeQrCodeConfigChannelMessageRequest): Promise<$_model.SendRuntimeQrCodeConfigChannelMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendRuntimeQrCodeConfigChannelMessageWithOptions(request, runtime);
  }

  /**
   * Sets user data roaming path rules for an app instance group or an app instance group set.
   * 
   * @remarks
   * First, call `DescribeUserProfilePathRules` to query the target rules, and then submit the complete list of rules that you want to retain. **The submission overwrites the existing rules of the target. Passing an empty array or omitting the rule list sets the target rules to an empty list.** When a set ID is used, the rules apply to the members of the set. After the rules are configured, you can call the query operation to verify the settings.
   * 
   * @param request - SetUserProfilePathRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetUserProfilePathRulesResponse
   */
  async setUserProfilePathRulesWithOptions(request: $_model.SetUserProfilePathRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetUserProfilePathRulesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceGroupSetId)) {
      body["AppInstanceGroupSetId"] = request.appInstanceGroupSetId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.userProfilePathRules)) {
      body["UserProfilePathRules"] = request.userProfilePathRules;
    }

    if (!$dara.isNull(request.userProfileRuleType)) {
      body["UserProfileRuleType"] = request.userProfileRuleType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetUserProfilePathRules",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetUserProfilePathRulesResponse>(await this.callApi(params, req, runtime), new $_model.SetUserProfilePathRulesResponse({}));
  }

  /**
   * Sets user data roaming path rules for an app instance group or an app instance group set.
   * 
   * @remarks
   * First, call `DescribeUserProfilePathRules` to query the target rules, and then submit the complete list of rules that you want to retain. **The submission overwrites the existing rules of the target. Passing an empty array or omitting the rule list sets the target rules to an empty list.** When a set ID is used, the rules apply to the members of the set. After the rules are configured, you can call the query operation to verify the settings.
   * 
   * @param request - SetUserProfilePathRulesRequest
   * @returns SetUserProfilePathRulesResponse
   */
  async setUserProfilePathRules(request: $_model.SetUserProfilePathRulesRequest): Promise<$_model.SetUserProfilePathRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setUserProfilePathRulesWithOptions(request, runtime);
  }

  /**
   * Starts an image creation task for an existing image version, or resumes an existing creation task.
   * 
   * @param request - StartTaskForCreateImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartTaskForCreateImageResponse
   */
  async startTaskForCreateImageWithOptions(request: $_model.StartTaskForCreateImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartTaskForCreateImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageCreateMode)) {
      body["ImageCreateMode"] = request.imageCreateMode;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.jumpStep)) {
      body["JumpStep"] = request.jumpStep;
    }

    if (!$dara.isNull(request.performanceType)) {
      body["PerformanceType"] = request.performanceType;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.resourceList)) {
      body["ResourceList"] = request.resourceList;
    }

    if (!$dara.isNull(request.retryType)) {
      body["RetryType"] = request.retryType;
    }

    if (!$dara.isNull(request.runMode)) {
      body["RunMode"] = request.runMode;
    }

    if (!$dara.isNull(request.sourceRegion)) {
      body["SourceRegion"] = request.sourceRegion;
    }

    if (!$dara.isNull(request.subInstanceId)) {
      body["SubInstanceId"] = request.subInstanceId;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      body["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartTaskForCreateImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartTaskForCreateImageResponse>(await this.callApi(params, req, runtime), new $_model.StartTaskForCreateImageResponse({}));
  }

  /**
   * Starts an image creation task for an existing image version, or resumes an existing creation task.
   * 
   * @param request - StartTaskForCreateImageRequest
   * @returns StartTaskForCreateImageResponse
   */
  async startTaskForCreateImage(request: $_model.StartTaskForCreateImageRequest): Promise<$_model.StartTaskForCreateImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startTaskForCreateImageWithOptions(request, runtime);
  }

  /**
   * Initiates a task to copy an image to other regions.
   * 
   * @param request - StartTaskForDistributeImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartTaskForDistributeImageResponse
   */
  async startTaskForDistributeImageWithOptions(request: $_model.StartTaskForDistributeImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartTaskForDistributeImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.destinationRegionList)) {
      body["DestinationRegionList"] = request.destinationRegionList;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.retryType)) {
      body["RetryType"] = request.retryType;
    }

    if (!$dara.isNull(request.sourceRegion)) {
      body["SourceRegion"] = request.sourceRegion;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartTaskForDistributeImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartTaskForDistributeImageResponse>(await this.callApi(params, req, runtime), new $_model.StartTaskForDistributeImageResponse({}));
  }

  /**
   * Initiates a task to copy an image to other regions.
   * 
   * @param request - StartTaskForDistributeImageRequest
   * @returns StartTaskForDistributeImageResponse
   */
  async startTaskForDistributeImage(request: $_model.StartTaskForDistributeImageRequest): Promise<$_model.StartTaskForDistributeImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startTaskForDistributeImageWithOptions(request, runtime);
  }

  /**
   * Starts one or more workstations.
   * 
   * @param request - StartWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartWuyingServerResponse
   */
  async startWuyingServerWithOptions(request: $_model.StartWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartWuyingServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wuyingServerIdList)) {
      bodyFlat["WuyingServerIdList"] = request.wuyingServerIdList;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.StartWuyingServerResponse({}));
  }

  /**
   * Starts one or more workstations.
   * 
   * @param request - StartWuyingServerRequest
   * @returns StartWuyingServerResponse
   */
  async startWuyingServer(request: $_model.StartWuyingServerRequest): Promise<$_model.StartWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startWuyingServerWithOptions(request, runtime);
  }

  /**
   * Stops a workstation.
   * 
   * @param request - StopWuyingServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopWuyingServerResponse
   */
  async stopWuyingServerWithOptions(request: $_model.StopWuyingServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopWuyingServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.force)) {
      body["Force"] = request.force;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wuyingServerIdList)) {
      bodyFlat["WuyingServerIdList"] = request.wuyingServerIdList;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopWuyingServer",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopWuyingServerResponse>(await this.callApi(params, req, runtime), new $_model.StopWuyingServerResponse({}));
  }

  /**
   * Stops a workstation.
   * 
   * @param request - StopWuyingServerRequest
   * @returns StopWuyingServerResponse
   */
  async stopWuyingServer(request: $_model.StopWuyingServerRequest): Promise<$_model.StopWuyingServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopWuyingServerWithOptions(request, runtime);
  }

  /**
   * Confirms the completion of image creation.
   * 
   * @param request - SubmitImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitImageResponse
   */
  async submitImageWithOptions(request: $_model.SubmitImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.destinationRegionList)) {
      body["DestinationRegionList"] = request.destinationRegionList;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitImageResponse>(await this.callApi(params, req, runtime), new $_model.SubmitImageResponse({}));
  }

  /**
   * Confirms the completion of image creation.
   * 
   * @param request - SubmitImageRequest
   * @returns SubmitImageResponse
   */
  async submitImage(request: $_model.SubmitImageRequest): Promise<$_model.SubmitImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitImageWithOptions(request, runtime);
  }

  /**
   * Creates and binds tags to cloud resources, and updates the values of existing tags.
   * 
   * @param request - TagCloudResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagCloudResourcesResponse
   */
  async tagCloudResourcesWithOptions(request: $_model.TagCloudResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagCloudResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceIds)) {
      body["ResourceIds"] = request.resourceIds;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tags)) {
      body["Tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagCloudResources",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagCloudResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagCloudResourcesResponse({}));
  }

  /**
   * Creates and binds tags to cloud resources, and updates the values of existing tags.
   * 
   * @param request - TagCloudResourcesRequest
   * @returns TagCloudResourcesResponse
   */
  async tagCloudResources(request: $_model.TagCloudResourcesRequest): Promise<$_model.TagCloudResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagCloudResourcesWithOptions(request, runtime);
  }

  /**
   * Creates and binds tags to specified app instance groups according to Alibaba Cloud tag specifications. If a tag with the same key already exists on a resource, the tag value is updated to the value specified in the current request. Currently, only the app instance group (`APPINSTANCEGROUP`) resource type is supported.
   * 
   * @remarks
   * ## Prerequisites
   * When you call this operation as a RAM user or by using STS credentials, you must have the `appstreaming:TagResources` permission.
   * The resources to which you want to bind tags must belong to the current Alibaba Cloud account. **This operation currently supports only app instance group resources**. You must set ResourceType to `APPINSTANCEGROUP`. You can obtain the app instance group ID by calling [ListAppInstanceGroup](~~ListAppInstanceGroup~~).
   * ## Tag rules
   * - A single request can bind up to **20 tags** to up to **50 resources**. Duplicate resource IDs are automatically deduplicated.
   * - A tag key must be 1 to 128 characters in length, and a tag value must be 0 to 256 characters in length. Both are case-sensitive.
   * - A tag key cannot start with `aliyun` or `acs:` (case-insensitive). Neither tag keys nor tag values can contain `http://` or `https://`.
   * - Tag keys in the same request cannot be duplicate. Otherwise, the error code `InvalidTag.Duplicated` is returned.
   * - A tag key on a resource can correspond to only one tag value. If the tag key already exists on the resource, the tag value is updated to the new value.
   * - A single resource can be bound to up to 20 custom tags. If this limit is exceeded, the error code `ResourceTag.CustomTagCountExceed` is returned.
   * ## Execution results
   * - **If any specified app instance group does not exist or does not belong to the current account, the entire request fails**, and the error code `InvalidAppInstanceGroup.NotFound` is returned. No tags are bound to any resources.
   * - If the binding is successful, the response contains only RequestId and does not return tag details.
   * - If multiple resources are specified and the binding fails for only some of the resources, the operation still returns a success response, and the response does not contain failure details. Call ListTagResources to verify the binding results. If only one resource is specified and the binding fails, the operation directly returns the corresponding error code.
   * ## Call sequence
   * 1. Call [ListAppInstanceGroup](~~ListAppInstanceGroup~~) to obtain the IDs of the app instance groups to which you want to bind tags.
   * 2. Call this operation and specify ResourceType=`APPINSTANCEGROUP`, ResourceId.N, and Tag.N.Key/Tag.N.Value.
   * 3. To view the tags bound to a resource, call ListTagResources. To unbind tags, call UntagResources.
   * The masked identifiers in the examples are used to demonstrate the format. Replace them with your actual identifiers when you call the operation.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      body["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      body["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2021-09-01",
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
   * Creates and binds tags to specified app instance groups according to Alibaba Cloud tag specifications. If a tag with the same key already exists on a resource, the tag value is updated to the value specified in the current request. Currently, only the app instance group (`APPINSTANCEGROUP`) resource type is supported.
   * 
   * @remarks
   * ## Prerequisites
   * When you call this operation as a RAM user or by using STS credentials, you must have the `appstreaming:TagResources` permission.
   * The resources to which you want to bind tags must belong to the current Alibaba Cloud account. **This operation currently supports only app instance group resources**. You must set ResourceType to `APPINSTANCEGROUP`. You can obtain the app instance group ID by calling [ListAppInstanceGroup](~~ListAppInstanceGroup~~).
   * ## Tag rules
   * - A single request can bind up to **20 tags** to up to **50 resources**. Duplicate resource IDs are automatically deduplicated.
   * - A tag key must be 1 to 128 characters in length, and a tag value must be 0 to 256 characters in length. Both are case-sensitive.
   * - A tag key cannot start with `aliyun` or `acs:` (case-insensitive). Neither tag keys nor tag values can contain `http://` or `https://`.
   * - Tag keys in the same request cannot be duplicate. Otherwise, the error code `InvalidTag.Duplicated` is returned.
   * - A tag key on a resource can correspond to only one tag value. If the tag key already exists on the resource, the tag value is updated to the new value.
   * - A single resource can be bound to up to 20 custom tags. If this limit is exceeded, the error code `ResourceTag.CustomTagCountExceed` is returned.
   * ## Execution results
   * - **If any specified app instance group does not exist or does not belong to the current account, the entire request fails**, and the error code `InvalidAppInstanceGroup.NotFound` is returned. No tags are bound to any resources.
   * - If the binding is successful, the response contains only RequestId and does not return tag details.
   * - If multiple resources are specified and the binding fails for only some of the resources, the operation still returns a success response, and the response does not contain failure details. Call ListTagResources to verify the binding results. If only one resource is specified and the binding fails, the operation directly returns the corresponding error code.
   * ## Call sequence
   * 1. Call [ListAppInstanceGroup](~~ListAppInstanceGroup~~) to obtain the IDs of the app instance groups to which you want to bind tags.
   * 2. Call this operation and specify ResourceType=`APPINSTANCEGROUP`, ResourceId.N, and Tag.N.Key/Tag.N.Value.
   * 3. To view the tags bound to a resource, call ListTagResources. To unbind tags, call UntagResources.
   * The masked identifiers in the examples are used to demonstrate the format. Replace them with your actual identifiers when you call the operation.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Tests whether the provider\\"s model list can be accessed by using the saved endpoint and key. Select a configuration with SupportConnectionTest set to true from the results of ListModelProviderTemplates.
   * 
   * @param request - TestModelProviderConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TestModelProviderConnectionResponse
   */
  async testModelProviderConnectionWithOptions(request: $_model.TestModelProviderConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TestModelProviderConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TestModelProviderConnection",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TestModelProviderConnectionResponse>(await this.callApi(params, req, runtime), new $_model.TestModelProviderConnectionResponse({}));
  }

  /**
   * Tests whether the provider\\"s model list can be accessed by using the saved endpoint and key. Select a configuration with SupportConnectionTest set to true from the results of ListModelProviderTemplates.
   * 
   * @param request - TestModelProviderConnectionRequest
   * @returns TestModelProviderConnectionResponse
   */
  async testModelProviderConnection(request: $_model.TestModelProviderConnectionRequest): Promise<$_model.TestModelProviderConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.testModelProviderConnectionWithOptions(request, runtime);
  }

  /**
   * Disassociates secondary private IP addresses from a development host.
   * 
   * @param request - UnassignWuyingServerPrivateAddressesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnassignWuyingServerPrivateAddressesResponse
   */
  async unassignWuyingServerPrivateAddressesWithOptions(request: $_model.UnassignWuyingServerPrivateAddressesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnassignWuyingServerPrivateAddressesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.privateIpAddresses)) {
      body["PrivateIpAddresses"] = request.privateIpAddresses;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnassignWuyingServerPrivateAddresses",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnassignWuyingServerPrivateAddressesResponse>(await this.callApi(params, req, runtime), new $_model.UnassignWuyingServerPrivateAddressesResponse({}));
  }

  /**
   * Disassociates secondary private IP addresses from a development host.
   * 
   * @param request - UnassignWuyingServerPrivateAddressesRequest
   * @returns UnassignWuyingServerPrivateAddressesResponse
   */
  async unassignWuyingServerPrivateAddresses(request: $_model.UnassignWuyingServerPrivateAddressesRequest): Promise<$_model.UnassignWuyingServerPrivateAddressesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unassignWuyingServerPrivateAddressesWithOptions(request, runtime);
  }

  /**
   * Unbinds a user from a session.
   * 
   * @param request - UnbindRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindResponse
   */
  async unbindWithOptions(request: $_model.UnbindRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appInstanceGroupId)) {
      body["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.appInstanceId)) {
      body["AppInstanceId"] = request.appInstanceId;
    }

    if (!$dara.isNull(request.appInstancePersistentId)) {
      body["AppInstancePersistentId"] = request.appInstancePersistentId;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Unbind",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindResponse>(await this.callApi(params, req, runtime), new $_model.UnbindResponse({}));
  }

  /**
   * Unbinds a user from a session.
   * 
   * @param request - UnbindRequest
   * @returns UnbindResponse
   */
  async unbind(request: $_model.UnbindRequest): Promise<$_model.UnbindResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindWithOptions(request, runtime);
  }

  /**
   * Disassociates multiple applications from a specified image version.
   * 
   * @remarks
   * Only custom images and community images manageable by the current account are supported. If VersionId is omitted, the current active version is used. If specified, the version must belong to the image specified by ImageId.
   * Verify the association between the applications and the version through image query results before submitting AppIdList. **Disassociating an application does not delete the application record.** To delete an application, call DeleteApp.
   * 
   * @param request - UnbindAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindAppResponse
   */
  async unbindAppWithOptions(request: $_model.UnbindAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindAppResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appIdList)) {
      bodyFlat["AppIdList"] = request.appIdList;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindApp",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindAppResponse>(await this.callApi(params, req, runtime), new $_model.UnbindAppResponse({}));
  }

  /**
   * Disassociates multiple applications from a specified image version.
   * 
   * @remarks
   * Only custom images and community images manageable by the current account are supported. If VersionId is omitted, the current active version is used. If specified, the version must belong to the image specified by ImageId.
   * Verify the association between the applications and the version through image query results before submitting AppIdList. **Disassociating an application does not delete the application record.** To delete an application, call DeleteApp.
   * 
   * @param request - UnbindAppRequest
   * @returns UnbindAppResponse
   */
  async unbindApp(request: $_model.UnbindAppRequest): Promise<$_model.UnbindAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindAppWithOptions(request, runtime);
  }

  /**
   * Dissociates tags from cloud resources.
   * 
   * @param request - UntagCloudResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagCloudResourcesResponse
   */
  async untagCloudResourcesWithOptions(request: $_model.UntagCloudResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagCloudResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceIds)) {
      body["ResourceIds"] = request.resourceIds;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKeys)) {
      body["TagKeys"] = request.tagKeys;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagCloudResources",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagCloudResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagCloudResourcesResponse({}));
  }

  /**
   * Dissociates tags from cloud resources.
   * 
   * @param request - UntagCloudResourcesRequest
   * @returns UntagCloudResourcesResponse
   */
  async untagCloudResources(request: $_model.UntagCloudResourcesRequest): Promise<$_model.UntagCloudResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagCloudResourcesWithOptions(request, runtime);
  }

  /**
   * Removes tags from the specified Wuying app instance groups according to Alibaba Cloud tag specifications. You can remove specific tags by tag key, or remove all custom tags from the resources at once by setting All to true without specifying tag keys. Currently, only the app instance group (APPINSTANCEGROUP) resource type is supported.
   * 
   * @remarks
   * ## Prerequisites
   * When you call this operation as a RAM user or by using STS credentials, you must have the appstreaming:UntagResources permission.
   * The resources from which you want to remove tags must belong to the current Alibaba Cloud account. **This operation currently supports only app instance group resources**. You must set ResourceType to APPINSTANCEGROUP. You can call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID, and call the [ListTagResources](~~ListTagResources~~) operation to query the tags bound to the resources.
   * ## metric description
   * - A single request can remove labels from up to **50 resources**. Duplicate resource IDs are automatically deduplicated.
   * - **You must specify at least one of TagKey.N and All**: If neither is specified, or if TagKey.N is not specified and All is set to false, the error code InvalidParameter.TagKeyListOrAll is returned.
   *   - If TagKey.N is specified: Only the labels corresponding to these label keys are removed. A maximum of 20 label keys can be specified in a single request. In this case, the All parameter is ignored.
   *   - If TagKey.N is not specified and All is set to true: All custom labels on the resources are removed, including Wuying system labels that start with `System/` and are attached by calling the [TagResources](~~TagResources~~) operation.
   * - If a specified label key does not exist on a resource, the label key is skipped and no fault is returned.
   * - Label keys that start with `System/` are Wuying system labels. Only System/Scheduler/GRAYSCALE and System/Scheduler/STOP_NEW_USER_CONNECTION are supported. If you specify other label keys that start with `System/`, the error code InvalidTagPolicy.KeyInvalid or InvalidTag.SystemKeyNotAllow is returned.
   * ## Execution results
   * - **If any specified app instance group does not exist or does not belong to the current account, the entire request fails**, and the error code InvalidAppInstanceGroup.NotFound is returned. No tags are removed from any resources.
   * - If tags are successfully removed, the response contains only RequestId and does not return tag details.
   * - If multiple resources are specified and tags are removed from only some of the resources, the operation still returns a success response, and the response does not contain failure details. You can call the [ListTagResources](~~ListTagResources~~) operation to verify the tag removal results. If only one resource is specified and tag removal fails, the operation directly returns the corresponding error code.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID. To confirm the tag keys bound to the resources, call the [ListTagResources](~~ListTagResources~~) operation.
   * 2. Call this operation, set ResourceType to APPINSTANCEGROUP, specify ResourceId.N, and specify TagKey.N or set All to true to indicate the tags to be removed.
   * 3. To bind tags again, call the [TagResources](~~TagResources~~) operation.
   * The desensitized identifiers in the examples are used to demonstrate the format. Replace them with your actual identifiers when you call the operation.
   * 
   * @param request - UntagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      body["All"] = request.all;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      body["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      body["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2021-09-01",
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
   * Removes tags from the specified Wuying app instance groups according to Alibaba Cloud tag specifications. You can remove specific tags by tag key, or remove all custom tags from the resources at once by setting All to true without specifying tag keys. Currently, only the app instance group (APPINSTANCEGROUP) resource type is supported.
   * 
   * @remarks
   * ## Prerequisites
   * When you call this operation as a RAM user or by using STS credentials, you must have the appstreaming:UntagResources permission.
   * The resources from which you want to remove tags must belong to the current Alibaba Cloud account. **This operation currently supports only app instance group resources**. You must set ResourceType to APPINSTANCEGROUP. You can call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID, and call the [ListTagResources](~~ListTagResources~~) operation to query the tags bound to the resources.
   * ## metric description
   * - A single request can remove labels from up to **50 resources**. Duplicate resource IDs are automatically deduplicated.
   * - **You must specify at least one of TagKey.N and All**: If neither is specified, or if TagKey.N is not specified and All is set to false, the error code InvalidParameter.TagKeyListOrAll is returned.
   *   - If TagKey.N is specified: Only the labels corresponding to these label keys are removed. A maximum of 20 label keys can be specified in a single request. In this case, the All parameter is ignored.
   *   - If TagKey.N is not specified and All is set to true: All custom labels on the resources are removed, including Wuying system labels that start with `System/` and are attached by calling the [TagResources](~~TagResources~~) operation.
   * - If a specified label key does not exist on a resource, the label key is skipped and no fault is returned.
   * - Label keys that start with `System/` are Wuying system labels. Only System/Scheduler/GRAYSCALE and System/Scheduler/STOP_NEW_USER_CONNECTION are supported. If you specify other label keys that start with `System/`, the error code InvalidTagPolicy.KeyInvalid or InvalidTag.SystemKeyNotAllow is returned.
   * ## Execution results
   * - **If any specified app instance group does not exist or does not belong to the current account, the entire request fails**, and the error code InvalidAppInstanceGroup.NotFound is returned. No tags are removed from any resources.
   * - If tags are successfully removed, the response contains only RequestId and does not return tag details.
   * - If multiple resources are specified and tags are removed from only some of the resources, the operation still returns a success response, and the response does not contain failure details. You can call the [ListTagResources](~~ListTagResources~~) operation to verify the tag removal results. If only one resource is specified and tag removal fails, the operation directly returns the corresponding error code.
   * ## Call sequence
   * 1. Call the [ListAppInstanceGroup](~~ListAppInstanceGroup~~) operation to obtain the app instance group ID. To confirm the tag keys bound to the resources, call the [ListTagResources](~~ListTagResources~~) operation.
   * 2. Call this operation, set ResourceType to APPINSTANCEGROUP, specify ResourceId.N, and specify TagKey.N or set All to true to indicate the tags to be removed.
   * 3. To bind tags again, call the [TagResources](~~TagResources~~) operation.
   * The desensitized identifiers in the examples are used to demonstrate the format. Replace them with your actual identifiers when you call the operation.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies the runtime parameters, optimization configurations, and user configurations of a specified application adapter.
   * 
   * @remarks
   * The AdaptorId must correspond to a valid application adapter manageable by the current account. Pass only the configurations that need to be modified in this request.
   * SilenceParam is used for application startup parameters. UserConfig is used for application runtime configurations. **This operation does not support modifying application scripts or executable file paths through AppScript or ExecuteFileAddress. Do not pass these two parameters.**
   * 
   * @param tmpReq - UpdateAdaptorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAdaptorResponse
   */
  async updateAdaptorWithOptions(tmpReq: $_model.UpdateAdaptorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAdaptorResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAdaptorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userConfig)) {
      request.userConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userConfig, "UserConfig", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.adaptorId)) {
      body["AdaptorId"] = request.adaptorId;
    }

    if (!$dara.isNull(request.appScript)) {
      body["AppScript"] = request.appScript;
    }

    if (!$dara.isNull(request.executeFileAddress)) {
      body["ExecuteFileAddress"] = request.executeFileAddress;
    }

    if (!$dara.isNull(request.optimizeParam)) {
      body["OptimizeParam"] = request.optimizeParam;
    }

    if (!$dara.isNull(request.silenceParam)) {
      body["SilenceParam"] = request.silenceParam;
    }

    if (!$dara.isNull(request.userConfigShrink)) {
      body["UserConfig"] = request.userConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAdaptor",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAdaptorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAdaptorResponse({}));
  }

  /**
   * Modifies the runtime parameters, optimization configurations, and user configurations of a specified application adapter.
   * 
   * @remarks
   * The AdaptorId must correspond to a valid application adapter manageable by the current account. Pass only the configurations that need to be modified in this request.
   * SilenceParam is used for application startup parameters. UserConfig is used for application runtime configurations. **This operation does not support modifying application scripts or executable file paths through AppScript or ExecuteFileAddress. Do not pass these two parameters.**
   * 
   * @param request - UpdateAdaptorRequest
   * @returns UpdateAdaptorResponse
   */
  async updateAdaptor(request: $_model.UpdateAdaptorRequest): Promise<$_model.UpdateAdaptorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAdaptorWithOptions(request, runtime);
  }

  /**
   * Updates the image of an app instance group.
   * 
   * @remarks
   * ## Before you begin
   * Before you call UpdateAppInstanceGroupImage, the target app instance group must be in one of the following states:
   * - `PUBLISHED` (Published successfully).
   * - `DEPLOYED` (Deployed successfully, pending publish).
   * - `MAINTAIN_FAILED` (Update failed).
   * Other states such as `DEPLOYING` do not meet the state requirements for updating the image. This operation cannot be used to transition an app instance group from the `DEPLOYING` state to any of the preceding updatable states.
   * ## Call sequence and state exception handling
   * 1. Call [GetAppInstanceGroup](~~GetAppInstanceGroup~~) and pass the `AppInstanceGroupId` and `ProductType` of the target app instance group to query the `AppInstanceGroupModels.Status` in the response.
   * 2. Call this operation to update the image only when the state is `PUBLISHED`, `DEPLOYED`, or `MAINTAIN_FAILED`.
   * 3. If `InvalidAppInstanceGroup.StatusInvalid` (HTTP 400) is returned, it indicates that the current state of the app instance group does not meet the update conditions. Query the state of the same app instance group again and try the update after the state meets the preceding conditions.
   * 4. If the app instance group remains in the `DEPLOYING` state, pause the current image update and troubleshoot the publish process of the app instance group. Do not repeatedly call this operation when the state does not meet the conditions, and do not repeatedly create new app instance groups just to bypass this error.
   * ## Precautions
   * >Warning: After the image update starts, the sessions of end users accessing cloud applications are disconnected. Proceed with caution to avoid data loss for end users.
   * > After the update is published, it generally takes about 2 minutes for the changes to take effect on the terminals.
   * 
   * @param request - UpdateAppInstanceGroupImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAppInstanceGroupImageResponse
   */
  async updateAppInstanceGroupImageWithOptions(request: $_model.UpdateAppInstanceGroupImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAppInstanceGroupImageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appCenterImageId)) {
      query["AppCenterImageId"] = request.appCenterImageId;
    }

    if (!$dara.isNull(request.appInstanceGroupId)) {
      query["AppInstanceGroupId"] = request.appInstanceGroupId;
    }

    if (!$dara.isNull(request.bizRegionId)) {
      query["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAppInstanceGroupImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAppInstanceGroupImageResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAppInstanceGroupImageResponse({}));
  }

  /**
   * Updates the image of an app instance group.
   * 
   * @remarks
   * ## Before you begin
   * Before you call UpdateAppInstanceGroupImage, the target app instance group must be in one of the following states:
   * - `PUBLISHED` (Published successfully).
   * - `DEPLOYED` (Deployed successfully, pending publish).
   * - `MAINTAIN_FAILED` (Update failed).
   * Other states such as `DEPLOYING` do not meet the state requirements for updating the image. This operation cannot be used to transition an app instance group from the `DEPLOYING` state to any of the preceding updatable states.
   * ## Call sequence and state exception handling
   * 1. Call [GetAppInstanceGroup](~~GetAppInstanceGroup~~) and pass the `AppInstanceGroupId` and `ProductType` of the target app instance group to query the `AppInstanceGroupModels.Status` in the response.
   * 2. Call this operation to update the image only when the state is `PUBLISHED`, `DEPLOYED`, or `MAINTAIN_FAILED`.
   * 3. If `InvalidAppInstanceGroup.StatusInvalid` (HTTP 400) is returned, it indicates that the current state of the app instance group does not meet the update conditions. Query the state of the same app instance group again and try the update after the state meets the preceding conditions.
   * 4. If the app instance group remains in the `DEPLOYING` state, pause the current image update and troubleshoot the publish process of the app instance group. Do not repeatedly call this operation when the state does not meet the conditions, and do not repeatedly create new app instance groups just to bypass this error.
   * ## Precautions
   * >Warning: After the image update starts, the sessions of end users accessing cloud applications are disconnected. Proceed with caution to avoid data loss for end users.
   * > After the update is published, it generally takes about 2 minutes for the changes to take effect on the terminals.
   * 
   * @param request - UpdateAppInstanceGroupImageRequest
   * @returns UpdateAppInstanceGroupImageResponse
   */
  async updateAppInstanceGroupImage(request: $_model.UpdateAppInstanceGroupImageRequest): Promise<$_model.UpdateAppInstanceGroupImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAppInstanceGroupImageWithOptions(request, runtime);
  }

  /**
   * Modifies the name, description, version information, and associated application adapters of an image.
   * 
   * @remarks
   * You can only modify images that are owned by the current account and allow modifications. Shared images cannot be modified.
   * You must provide at least one of ImageId and VersionId. If both are provided, they must point to the same image. If VersionId is omitted, the current effective version of the image is used. Passing a non-empty AdaptorIdList updates the application adapter associations of the selected version based on the complete list. Make sure to include the adapters that you want to retain.
   * 
   * @param request - UpdateImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateImageResponse
   */
  async updateImageWithOptions(request: $_model.UpdateImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.adaptorIdList)) {
      body["AdaptorIdList"] = request.adaptorIdList;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.distro)) {
      body["Distro"] = request.distro;
    }

    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.imageName)) {
      body["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.language)) {
      body["Language"] = request.language;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    if (!$dara.isNull(request.versionName)) {
      body["VersionName"] = request.versionName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateImageResponse>(await this.callApi(params, req, runtime), new $_model.UpdateImageResponse({}));
  }

  /**
   * Modifies the name, description, version information, and associated application adapters of an image.
   * 
   * @remarks
   * You can only modify images that are owned by the current account and allow modifications. Shared images cannot be modified.
   * You must provide at least one of ImageId and VersionId. If both are provided, they must point to the same image. If VersionId is omitted, the current effective version of the image is used. Passing a non-empty AdaptorIdList updates the application adapter associations of the selected version based on the complete list. Make sure to include the adapters that you want to retain.
   * 
   * @param request - UpdateImageRequest
   * @returns UpdateImageResponse
   */
  async updateImage(request: $_model.UpdateImageRequest): Promise<$_model.UpdateImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateImageWithOptions(request, runtime);
  }

  /**
   * Sends a status update request for an existing image creation task to the corresponding creation resource.
   * 
   * @remarks
   * The task must exist before you call this operation, and the corresponding creation resource and resource node must be available. The TaskType must match the actual type of the task. **This operation does not support modifying the task step, image version, or destination region by using TaskStep, VersionId, or BizRegionId. Do not pass these three parameters.** A successful request only indicates that the status update call is completed. To query the final status of the task, call GetTask.
   * 
   * @param request - UpdateImageTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateImageTaskResponse
   */
  async updateImageTaskWithOptions(request: $_model.UpdateImageTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateImageTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizRegionId)) {
      body["BizRegionId"] = request.bizRegionId;
    }

    if (!$dara.isNull(request.code)) {
      body["Code"] = request.code;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.taskId)) {
      body["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskStep)) {
      body["TaskStep"] = request.taskStep;
    }

    if (!$dara.isNull(request.taskType)) {
      body["TaskType"] = request.taskType;
    }

    if (!$dara.isNull(request.versionId)) {
      body["VersionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateImageTask",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateImageTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateImageTaskResponse({}));
  }

  /**
   * Sends a status update request for an existing image creation task to the corresponding creation resource.
   * 
   * @remarks
   * The task must exist before you call this operation, and the corresponding creation resource and resource node must be available. The TaskType must match the actual type of the task. **This operation does not support modifying the task step, image version, or destination region by using TaskStep, VersionId, or BizRegionId. Do not pass these three parameters.** A successful request only indicates that the status update call is completed. To query the final status of the task, call GetTask.
   * 
   * @param request - UpdateImageTaskRequest
   * @returns UpdateImageTaskResponse
   */
  async updateImageTask(request: $_model.UpdateImageTaskRequest): Promise<$_model.UpdateImageTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateImageTaskWithOptions(request, runtime);
  }

  /**
   * Updates a model provider template.
   * 
   * @remarks
   * You can update a model provider template created in the Wuying Agent Management Center, including the template name, description, model service connection configuration, and Wuying secure proxy switch. Partial updates are supported. Simply pass the fields that you want to modify.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param tmpReq - UpdateModelProviderTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelProviderTemplateResponse
   */
  async updateModelProviderTemplateWithOptions(tmpReq: $_model.UpdateModelProviderTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelProviderTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateModelProviderTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.config)) {
      request.configShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.config, "Config", "json");
    }

    let query = { };
    if (!$dara.isNull(request.configShrink)) {
      query["Config"] = request.configShrink;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableWuyingProxy)) {
      body["EnableWuyingProxy"] = request.enableWuyingProxy;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      body["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelProviderTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelProviderTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelProviderTemplateResponse({}));
  }

  /**
   * Updates a model provider template.
   * 
   * @remarks
   * You can update a model provider template created in the Wuying Agent Management Center, including the template name, description, model service connection configuration, and Wuying secure proxy switch. Partial updates are supported. Simply pass the fields that you want to modify.
   * Before you call this operation, make sure that you fully understand the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - UpdateModelProviderTemplateRequest
   * @returns UpdateModelProviderTemplateResponse
   */
  async updateModelProviderTemplate(request: $_model.UpdateModelProviderTemplateRequest): Promise<$_model.UpdateModelProviderTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateModelProviderTemplateWithOptions(request, runtime);
  }

  /**
   * Updates a model template.
   * 
   * @remarks
   * You can update a model group that has been created in the Wuying Agent Management Center, including the group name, description, and model configuration information. You can modify the default model of a model group by updating the Config field. The updated configuration automatically takes effect on associated cloud desktops.
   * Before you call this operation, make sure that you are familiar with the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - UpdateModelTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateModelTemplateResponse
   */
  async updateModelTemplateWithOptions(request: $_model.UpdateModelTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateModelTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.modelTemplateId)) {
      query["ModelTemplateId"] = request.modelTemplateId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.refScope)) {
      query["RefScope"] = request.refScope;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateModelTemplate",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateModelTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateModelTemplateResponse({}));
  }

  /**
   * Updates a model template.
   * 
   * @remarks
   * You can update a model group that has been created in the Wuying Agent Management Center, including the group name, description, and model configuration information. You can modify the default model of a model group by updating the Config field. The updated configuration automatically takes effect on associated cloud desktops.
   * Before you call this operation, make sure that you are familiar with the operations and usage of the Wuying Agent Management Center.
   * 
   * @param request - UpdateModelTemplateRequest
   * @returns UpdateModelTemplateResponse
   */
  async updateModelTemplate(request: $_model.UpdateModelTemplateRequest): Promise<$_model.UpdateModelTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateModelTemplateWithOptions(request, runtime);
  }

  /**
   * Updates a workstation image.
   * 
   * @param request - UpdateWuyingServerImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWuyingServerImageResponse
   */
  async updateWuyingServerImageWithOptions(request: $_model.UpdateWuyingServerImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWuyingServerImageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.imageId)) {
      body["ImageId"] = request.imageId;
    }

    if (!$dara.isNull(request.productType)) {
      body["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.wuyingServerId)) {
      body["WuyingServerId"] = request.wuyingServerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWuyingServerImage",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWuyingServerImageResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWuyingServerImageResponse({}));
  }

  /**
   * Updates a workstation image.
   * 
   * @param request - UpdateWuyingServerImageRequest
   * @returns UpdateWuyingServerImageResponse
   */
  async updateWuyingServerImage(request: $_model.UpdateWuyingServerImageRequest): Promise<$_model.UpdateWuyingServerImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateWuyingServerImageWithOptions(request, runtime);
  }

  /**
   * Validates the LLM template configuration.
   * 
   * @param request - ValidateLlmTemplateConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ValidateLlmTemplateConfigResponse
   */
  async validateLlmTemplateConfigWithOptions(request: $_model.ValidateLlmTemplateConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ValidateLlmTemplateConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.providerTemplateId)) {
      query["ProviderTemplateId"] = request.providerTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ValidateLlmTemplateConfig",
      version: "2021-09-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ValidateLlmTemplateConfigResponse>(await this.callApi(params, req, runtime), new $_model.ValidateLlmTemplateConfigResponse({}));
  }

  /**
   * Validates the LLM template configuration.
   * 
   * @param request - ValidateLlmTemplateConfigRequest
   * @returns ValidateLlmTemplateConfigResponse
   */
  async validateLlmTemplateConfig(request: $_model.ValidateLlmTemplateConfigRequest): Promise<$_model.ValidateLlmTemplateConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.validateLlmTemplateConfigWithOptions(request, runtime);
  }

}
