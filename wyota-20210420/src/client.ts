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
    this._productId = "wyota";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("wyota", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 添加终端
   * 
   * @param request - AddTerminalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTerminalResponse
   */
  async addTerminalWithOptions(request: $_model.AddTerminalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTerminalResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alias)) {
      body["Alias"] = request.alias;
    }

    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTerminal",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTerminalResponse>(await this.callApi(params, req, runtime), new $_model.AddTerminalResponse({}));
  }

  /**
   * 添加终端
   * 
   * @param request - AddTerminalRequest
   * @returns AddTerminalResponse
   */
  async addTerminal(request: $_model.AddTerminalRequest): Promise<$_model.AddTerminalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTerminalWithOptions(request, runtime);
  }

  /**
   * 添加终端
   * 
   * @param request - AddTerminalsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTerminalsResponse
   */
  async addTerminalsWithOptions(request: $_model.AddTerminalsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTerminalsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addTerminalParams)) {
      bodyFlat["AddTerminalParams"] = request.addTerminalParams;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTerminals",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTerminalsResponse>(await this.callApi(params, req, runtime), new $_model.AddTerminalsResponse({}));
  }

  /**
   * 添加终端
   * 
   * @param request - AddTerminalsRequest
   * @returns AddTerminalsResponse
   */
  async addTerminals(request: $_model.AddTerminalsRequest): Promise<$_model.AddTerminalsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTerminalsWithOptions(request, runtime);
  }

  /**
   * Upgrades a terminal group automatically and specifies whether to wake up terminals by using the Wuying gateway.
   * 
   * @param request - AutoUpgradeInOneGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AutoUpgradeInOneGroupResponse
   */
  async autoUpgradeInOneGroupWithOptions(request: $_model.AutoUpgradeInOneGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AutoUpgradeInOneGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    if (!$dara.isNull(request.wakeUpByAgw)) {
      body["WakeUpByAgw"] = request.wakeUpByAgw;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AutoUpgradeInOneGroup",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AutoUpgradeInOneGroupResponse>(await this.callApi(params, req, runtime), new $_model.AutoUpgradeInOneGroupResponse({}));
  }

  /**
   * Upgrades a terminal group automatically and specifies whether to wake up terminals by using the Wuying gateway.
   * 
   * @param request - AutoUpgradeInOneGroupRequest
   * @returns AutoUpgradeInOneGroupResponse
   */
  async autoUpgradeInOneGroup(request: $_model.AutoUpgradeInOneGroupRequest): Promise<$_model.AutoUpgradeInOneGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.autoUpgradeInOneGroupWithOptions(request, runtime);
  }

  /**
   * Adds the specified resource groups to a virtual circuit in batches.
   * 
   * @param request - BatchAddRgToSdnRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchAddRgToSdnResponse
   */
  async batchAddRgToSdnWithOptions(request: $_model.BatchAddRgToSdnRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchAddRgToSdnResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.officeSiteRegion)) {
      body["OfficeSiteRegion"] = request.officeSiteRegion;
    }

    if (!$dara.isNull(request.resourceGroupIdJsonList)) {
      body["ResourceGroupIdJsonList"] = request.resourceGroupIdJsonList;
    }

    if (!$dara.isNull(request.resourceGroupNameJsonList)) {
      body["ResourceGroupNameJsonList"] = request.resourceGroupNameJsonList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchAddRgToSdn",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchAddRgToSdnResponse>(await this.callApi(params, req, runtime), new $_model.BatchAddRgToSdnResponse({}));
  }

  /**
   * Adds the specified resource groups to a virtual circuit in batches.
   * 
   * @param request - BatchAddRgToSdnRequest
   * @returns BatchAddRgToSdnResponse
   */
  async batchAddRgToSdn(request: $_model.BatchAddRgToSdnRequest): Promise<$_model.BatchAddRgToSdnResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchAddRgToSdnWithOptions(request, runtime);
  }

  /**
   * Unbinds restricted logon devices in batches.
   * 
   * @param request - BatchUnbindDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchUnbindDevicesResponse
   */
  async batchUnbindDevicesWithOptions(request: $_model.BatchUnbindDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchUnbindDevicesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.batchUnbindDevicesParams)) {
      bodyFlat["BatchUnbindDevicesParams"] = request.batchUnbindDevicesParams;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchUnbindDevices",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchUnbindDevicesResponse>(await this.callApi(params, req, runtime), new $_model.BatchUnbindDevicesResponse({}));
  }

  /**
   * Unbinds restricted logon devices in batches.
   * 
   * @param request - BatchUnbindDevicesRequest
   * @returns BatchUnbindDevicesResponse
   */
  async batchUnbindDevices(request: $_model.BatchUnbindDevicesRequest): Promise<$_model.BatchUnbindDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchUnbindDevicesWithOptions(request, runtime);
  }

  /**
   * Binds a user for passwordless logon.
   * 
   * @param request - BindAccountLessLoginUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindAccountLessLoginUserResponse
   */
  async bindAccountLessLoginUserWithOptions(request: $_model.BindAccountLessLoginUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindAccountLessLoginUserResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindAccountLessLoginUser",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindAccountLessLoginUserResponse>(await this.callApi(params, req, runtime), new $_model.BindAccountLessLoginUserResponse({}));
  }

  /**
   * Binds a user for passwordless logon.
   * 
   * @param request - BindAccountLessLoginUserRequest
   * @returns BindAccountLessLoginUserResponse
   */
  async bindAccountLessLoginUser(request: $_model.BindAccountLessLoginUserRequest): Promise<$_model.BindAccountLessLoginUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindAccountLessLoginUserWithOptions(request, runtime);
  }

  /**
   * 绑定免账号登录用户
   * 
   * @param request - BindPasswordFreeLoginUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindPasswordFreeLoginUserResponse
   */
  async bindPasswordFreeLoginUserWithOptions(request: $_model.BindPasswordFreeLoginUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindPasswordFreeLoginUserResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindPasswordFreeLoginUser",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindPasswordFreeLoginUserResponse>(await this.callApi(params, req, runtime), new $_model.BindPasswordFreeLoginUserResponse({}));
  }

  /**
   * 绑定免账号登录用户
   * 
   * @param request - BindPasswordFreeLoginUserRequest
   * @returns BindPasswordFreeLoginUserResponse
   */
  async bindPasswordFreeLoginUser(request: $_model.BindPasswordFreeLoginUserRequest): Promise<$_model.BindPasswordFreeLoginUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindPasswordFreeLoginUserWithOptions(request, runtime);
  }

  /**
   * Checks the binding status of a CNAME domain name.
   * 
   * @param request - CheckCustomDomainCnameBindRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckCustomDomainCnameBindResponse
   */
  async checkCustomDomainCnameBindWithOptions(request: $_model.CheckCustomDomainCnameBindRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckCustomDomainCnameBindResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customDomain)) {
      body["CustomDomain"] = request.customDomain;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckCustomDomainCnameBind",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckCustomDomainCnameBindResponse>(await this.callApi(params, req, runtime), new $_model.CheckCustomDomainCnameBindResponse({}));
  }

  /**
   * Checks the binding status of a CNAME domain name.
   * 
   * @param request - CheckCustomDomainCnameBindRequest
   * @returns CheckCustomDomainCnameBindResponse
   */
  async checkCustomDomainCnameBind(request: $_model.CheckCustomDomainCnameBindRequest): Promise<$_model.CheckCustomDomainCnameBindResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkCustomDomainCnameBindWithOptions(request, runtime);
  }

  /**
   * Checks the effective scope of SDN for a specified workspace.
   * 
   * @param request - CheckSdnInEffectRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckSdnInEffectResponse
   */
  async checkSdnInEffectWithOptions(request: $_model.CheckSdnInEffectRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckSdnInEffectResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.officeSiteRegion)) {
      body["OfficeSiteRegion"] = request.officeSiteRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckSdnInEffect",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckSdnInEffectResponse>(await this.callApi(params, req, runtime), new $_model.CheckSdnInEffectResponse({}));
  }

  /**
   * Checks the effective scope of SDN for a specified workspace.
   * 
   * @param request - CheckSdnInEffectRequest
   * @returns CheckSdnInEffectResponse
   */
  async checkSdnInEffect(request: $_model.CheckSdnInEffectRequest): Promise<$_model.CheckSdnInEffectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkSdnInEffectWithOptions(request, runtime);
  }

  /**
   * Queries the custom domain name enablement status for the current tenant.
   * 
   * @param request - CheckTenantCustomDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckTenantCustomDomainResponse
   */
  async checkTenantCustomDomainWithOptions(request: $_model.CheckTenantCustomDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckTenantCustomDomainResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "CheckTenantCustomDomain",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckTenantCustomDomainResponse>(await this.callApi(params, req, runtime), new $_model.CheckTenantCustomDomainResponse({}));
  }

  /**
   * Queries the custom domain name enablement status for the current tenant.
   * 
   * @param request - CheckTenantCustomDomainRequest
   * @returns CheckTenantCustomDomainResponse
   */
  async checkTenantCustomDomain(request: $_model.CheckTenantCustomDomainRequest): Promise<$_model.CheckTenantCustomDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkTenantCustomDomainWithOptions(request, runtime);
  }

  /**
   * Closes a feedback record by issue ID and specifies the reason for closing.
   * 
   * @param request - CloseFeedbackIssueRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloseFeedbackIssueResponse
   */
  async closeFeedbackIssueWithOptions(request: $_model.CloseFeedbackIssueRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CloseFeedbackIssueResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.closeReason)) {
      body["CloseReason"] = request.closeReason;
    }

    if (!$dara.isNull(request.issueId)) {
      body["IssueId"] = request.issueId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CloseFeedbackIssue",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloseFeedbackIssueResponse>(await this.callApi(params, req, runtime), new $_model.CloseFeedbackIssueResponse({}));
  }

  /**
   * Closes a feedback record by issue ID and specifies the reason for closing.
   * 
   * @param request - CloseFeedbackIssueRequest
   * @returns CloseFeedbackIssueResponse
   */
  async closeFeedbackIssue(request: $_model.CloseFeedbackIssueRequest): Promise<$_model.CloseFeedbackIssueResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.closeFeedbackIssueWithOptions(request, runtime);
  }

  /**
   * Creates dedicated terminal management invitation codes for one or more users under the current Alibaba Cloud account, generates an eight-digit code for each user, and uniformly specifies the terminal group and validity period.
   * 
   * @remarks
   * ## Usage notes
   * - Call this operation over HTTPS POST. Sign the request by using an AccessKey pair or STS credentials, and grant the ecd:CreateUserInvitationCode permission. You can only create management codes for users and terminal groups that belong to the Alibaba Cloud account of the caller identity.
   * - You must specify either EndUserIds or the single-user compatible parameter EndUserId. Batch requests support 1 to 100 users. An independent eight-digit management code is generated for each user. Empty items or duplicate users are not supported.
   * - Users in a single request share the same TerminalGroupId and ValidityMinutes. Repeated calls can create multiple different management codes for the same user.
   * - Both the users and the group must already exist and belong to the current account. The group must not be deleted. After parameter and user validation passes, the entire batch is written. The system does not create codes user by user or return partial results.
   * - A management code is a terminal redemption credential. Provide it to the corresponding user only through trusted channels and avoid logging the complete code in public logs.
   * - The Data field in the response is always an array, even if only one code is created. Creating a code does not mean that the terminal has completed management. A UUID and binding time are generated only after the device uses the code to complete management.
   * - Status indicates only the usage status: ACTIVE means unused, and USED means used. To check whether a code has expired, refer to the Expired field returned by the server. The EXPIRED status is not used.
   * - This operation does not have a ClientToken parameter for business idempotence. Resending a creation request may generate a new management code. If you encounter uncertain results such as timeouts, check whether the code has been created before retrying unconditionally.
   * 
   * @param request - CreateUserInvitationCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserInvitationCodeResponse
   */
  async createUserInvitationCodeWithOptions(request: $_model.CreateUserInvitationCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserInvitationCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.adDomain)) {
      body["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    if (!$dara.isNull(request.userType)) {
      body["UserType"] = request.userType;
    }

    if (!$dara.isNull(request.validityMinutes)) {
      body["ValidityMinutes"] = request.validityMinutes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserInvitationCode",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserInvitationCodeResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserInvitationCodeResponse({}));
  }

  /**
   * Creates dedicated terminal management invitation codes for one or more users under the current Alibaba Cloud account, generates an eight-digit code for each user, and uniformly specifies the terminal group and validity period.
   * 
   * @remarks
   * ## Usage notes
   * - Call this operation over HTTPS POST. Sign the request by using an AccessKey pair or STS credentials, and grant the ecd:CreateUserInvitationCode permission. You can only create management codes for users and terminal groups that belong to the Alibaba Cloud account of the caller identity.
   * - You must specify either EndUserIds or the single-user compatible parameter EndUserId. Batch requests support 1 to 100 users. An independent eight-digit management code is generated for each user. Empty items or duplicate users are not supported.
   * - Users in a single request share the same TerminalGroupId and ValidityMinutes. Repeated calls can create multiple different management codes for the same user.
   * - Both the users and the group must already exist and belong to the current account. The group must not be deleted. After parameter and user validation passes, the entire batch is written. The system does not create codes user by user or return partial results.
   * - A management code is a terminal redemption credential. Provide it to the corresponding user only through trusted channels and avoid logging the complete code in public logs.
   * - The Data field in the response is always an array, even if only one code is created. Creating a code does not mean that the terminal has completed management. A UUID and binding time are generated only after the device uses the code to complete management.
   * - Status indicates only the usage status: ACTIVE means unused, and USED means used. To check whether a code has expired, refer to the Expired field returned by the server. The EXPIRED status is not used.
   * - This operation does not have a ClientToken parameter for business idempotence. Resending a creation request may generate a new management code. If you encounter uncertain results such as timeouts, check whether the code has been created before retrying unconditionally.
   * 
   * @param request - CreateUserInvitationCodeRequest
   * @returns CreateUserInvitationCodeResponse
   */
  async createUserInvitationCode(request: $_model.CreateUserInvitationCodeRequest): Promise<$_model.CreateUserInvitationCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUserInvitationCodeWithOptions(request, runtime);
  }

  /**
   * Removes endpoint devices from management based on their UUIDs.
   * 
   * @param request - DeleteClientsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteClientsResponse
   */
  async deleteClientsWithOptions(request: $_model.DeleteClientsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteClientsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callerAliUid)) {
      query["CallerAliUid"] = request.callerAliUid;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.inManage)) {
      body["InManage"] = request.inManage;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuids)) {
      bodyFlat["Uuids"] = request.uuids;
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
      action: "DeleteClients",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteClientsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteClientsResponse({}));
  }

  /**
   * Removes endpoint devices from management based on their UUIDs.
   * 
   * @param request - DeleteClientsRequest
   * @returns DeleteClientsResponse
   */
  async deleteClients(request: $_model.DeleteClientsRequest): Promise<$_model.DeleteClientsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteClientsWithOptions(request, runtime);
  }

  /**
   * Deletes a user agent server.
   * 
   * @param request - DeleteCustomProxyServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomProxyServerResponse
   */
  async deleteCustomProxyServerWithOptions(request: $_model.DeleteCustomProxyServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomProxyServerResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.officeSiteRegion)) {
      body["OfficeSiteRegion"] = request.officeSiteRegion;
    }

    if (!$dara.isNull(request.proxyId)) {
      body["ProxyId"] = request.proxyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomProxyServer",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomProxyServerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomProxyServerResponse({}));
  }

  /**
   * Deletes a user agent server.
   * 
   * @param request - DeleteCustomProxyServerRequest
   * @returns DeleteCustomProxyServerResponse
   */
  async deleteCustomProxyServer(request: $_model.DeleteCustomProxyServerRequest): Promise<$_model.DeleteCustomProxyServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomProxyServerWithOptions(request, runtime);
  }

  /**
   * Deletes a custom resource.
   * 
   * @param request - DeleteCustomResourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomResourceResponse
   */
  async deleteCustomResourceWithOptions(request: $_model.DeleteCustomResourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomResourceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customResourceId)) {
      body["CustomResourceId"] = request.customResourceId;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomResource",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomResourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomResourceResponse({}));
  }

  /**
   * Deletes a custom resource.
   * 
   * @param request - DeleteCustomResourceRequest
   * @returns DeleteCustomResourceResponse
   */
  async deleteCustomResource(request: $_model.DeleteCustomResourceRequest): Promise<$_model.DeleteCustomResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomResourceWithOptions(request, runtime);
  }

  /**
   * Deletes a specified environment survey report by report ID.
   * 
   * @param request - DeleteEnvTestReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnvTestReportResponse
   */
  async deleteEnvTestReportWithOptions(request: $_model.DeleteEnvTestReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnvTestReportResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.testId)) {
      body["TestId"] = request.testId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnvTestReport",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnvTestReportResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnvTestReportResponse({}));
  }

  /**
   * Deletes a specified environment survey report by report ID.
   * 
   * @param request - DeleteEnvTestReportRequest
   * @returns DeleteEnvTestReportResponse
   */
  async deleteEnvTestReport(request: $_model.DeleteEnvTestReportRequest): Promise<$_model.DeleteEnvTestReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEnvTestReportWithOptions(request, runtime);
  }

  /**
   * Deletes a specified desktop client management invitation code.
   * 
   * @param request - DeleteInvitationCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInvitationCodeResponse
   */
  async deleteInvitationCodeWithOptions(request: $_model.DeleteInvitationCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInvitationCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.invitationCode)) {
      body["InvitationCode"] = request.invitationCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInvitationCode",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInvitationCodeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInvitationCodeResponse({}));
  }

  /**
   * Deletes a specified desktop client management invitation code.
   * 
   * @param request - DeleteInvitationCodeRequest
   * @returns DeleteInvitationCodeResponse
   */
  async deleteInvitationCode(request: $_model.DeleteInvitationCodeRequest): Promise<$_model.DeleteInvitationCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteInvitationCodeWithOptions(request, runtime);
  }

  /**
   * Deletes a specified terminal group by terminal group ID.
   * 
   * @param request - DeleteTerminalGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTerminalGroupResponse
   */
  async deleteTerminalGroupWithOptions(request: $_model.DeleteTerminalGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTerminalGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTerminalGroup",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTerminalGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTerminalGroupResponse({}));
  }

  /**
   * Deletes a specified terminal group by terminal group ID.
   * 
   * @param request - DeleteTerminalGroupRequest
   * @returns DeleteTerminalGroupResponse
   */
  async deleteTerminalGroup(request: $_model.DeleteTerminalGroupRequest): Promise<$_model.DeleteTerminalGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTerminalGroupWithOptions(request, runtime);
  }

  /**
   * Deletes an endpoint policy.
   * 
   * @param request - DeleteTerminalPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTerminalPolicyResponse
   */
  async deleteTerminalPolicyWithOptions(request: $_model.DeleteTerminalPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTerminalPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.terminalPolicyId)) {
      body["TerminalPolicyId"] = request.terminalPolicyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTerminalPolicy",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTerminalPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTerminalPolicyResponse({}));
  }

  /**
   * Deletes an endpoint policy.
   * 
   * @param request - DeleteTerminalPolicyRequest
   * @returns DeleteTerminalPolicyResponse
   */
  async deleteTerminalPolicy(request: $_model.DeleteTerminalPolicyRequest): Promise<$_model.DeleteTerminalPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTerminalPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the information of all managed clients.
   * 
   * @param request - DescribeClientsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeClientsResponse
   */
  async describeClientsWithOptions(request: $_model.DescribeClientsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeClientsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callerAliUid)) {
      query["CallerAliUid"] = request.callerAliUid;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.customResourceId)) {
      body["CustomResourceId"] = request.customResourceId;
    }

    if (!$dara.isNull(request.customResourceStatus)) {
      body["CustomResourceStatus"] = request.customResourceStatus;
    }

    if (!$dara.isNull(request.inManage)) {
      body["InManage"] = request.inManage;
    }

    if (!$dara.isNull(request.includeSubGroups)) {
      body["IncludeSubGroups"] = request.includeSubGroups;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.model)) {
      body["Model"] = request.model;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.onlineStatus)) {
      body["OnlineStatus"] = request.onlineStatus;
    }

    if (!$dara.isNull(request.platform)) {
      body["Platform"] = request.platform;
    }

    if (!$dara.isNull(request.searchKeyword)) {
      body["SearchKeyword"] = request.searchKeyword;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuids)) {
      bodyFlat["Uuids"] = request.uuids;
    }

    if (!$dara.isNull(request.withBindUser)) {
      body["WithBindUser"] = request.withBindUser;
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
      action: "DescribeClients",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeClientsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeClientsResponse({}));
  }

  /**
   * Queries the information of all managed clients.
   * 
   * @param request - DescribeClientsRequest
   * @returns DescribeClientsResponse
   */
  async describeClients(request: $_model.DescribeClientsRequest): Promise<$_model.DescribeClientsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeClientsWithOptions(request, runtime);
  }

  /**
   * Downloads the template for batch importing restricted logon devices.
   * 
   * @param request - DownloadBindDevicesTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DownloadBindDevicesTemplateResponse
   */
  async downloadBindDevicesTemplateWithOptions(request: $_model.DownloadBindDevicesTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DownloadBindDevicesTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DownloadBindDevicesTemplate",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DownloadBindDevicesTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DownloadBindDevicesTemplateResponse({}));
  }

  /**
   * Downloads the template for batch importing restricted logon devices.
   * 
   * @param request - DownloadBindDevicesTemplateRequest
   * @returns DownloadBindDevicesTemplateResponse
   */
  async downloadBindDevicesTemplate(request: $_model.DownloadBindDevicesTemplateRequest): Promise<$_model.DownloadBindDevicesTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.downloadBindDevicesTemplateWithOptions(request, runtime);
  }

  /**
   * Retrieves custom resource statistics information.
   * 
   * @param request - GetCustomResourceStatsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCustomResourceStatsResponse
   */
  async getCustomResourceStatsWithOptions(request: $_model.GetCustomResourceStatsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetCustomResourceStatsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCustomResourceStats",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCustomResourceStatsResponse>(await this.callApi(params, req, runtime), new $_model.GetCustomResourceStatsResponse({}));
  }

  /**
   * Retrieves custom resource statistics information.
   * 
   * @param request - GetCustomResourceStatsRequest
   * @returns GetCustomResourceStatsResponse
   */
  async getCustomResourceStats(request: $_model.GetCustomResourceStatsRequest): Promise<$_model.GetCustomResourceStatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getCustomResourceStatsWithOptions(request, runtime);
  }

  /**
   * Queries the administrators associated with a Linggou Exclusive Edition workspace.
   * 
   * @param request - GetOfficeSiteBindAdminRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOfficeSiteBindAdminResponse
   */
  async getOfficeSiteBindAdminWithOptions(request: $_model.GetOfficeSiteBindAdminRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOfficeSiteBindAdminResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.officeSiteRegion)) {
      body["OfficeSiteRegion"] = request.officeSiteRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOfficeSiteBindAdmin",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOfficeSiteBindAdminResponse>(await this.callApi(params, req, runtime), new $_model.GetOfficeSiteBindAdminResponse({}));
  }

  /**
   * Queries the administrators associated with a Linggou Exclusive Edition workspace.
   * 
   * @param request - GetOfficeSiteBindAdminRequest
   * @returns GetOfficeSiteBindAdminResponse
   */
  async getOfficeSiteBindAdmin(request: $_model.GetOfficeSiteBindAdminRequest): Promise<$_model.GetOfficeSiteBindAdminResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOfficeSiteBindAdminWithOptions(request, runtime);
  }

  /**
   * Queries or creates a gateway binding token.
   * 
   * @param request - GetOrCreateAgwBindTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOrCreateAgwBindTokenResponse
   */
  async getOrCreateAgwBindTokenWithOptions(request: $_model.GetOrCreateAgwBindTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOrCreateAgwBindTokenResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOrCreateAgwBindToken",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOrCreateAgwBindTokenResponse>(await this.callApi(params, req, runtime), new $_model.GetOrCreateAgwBindTokenResponse({}));
  }

  /**
   * Queries or creates a gateway binding token.
   * 
   * @param request - GetOrCreateAgwBindTokenRequest
   * @returns GetOrCreateAgwBindTokenResponse
   */
  async getOrCreateAgwBindToken(request: $_model.GetOrCreateAgwBindTokenRequest): Promise<$_model.GetOrCreateAgwBindTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOrCreateAgwBindTokenWithOptions(request, runtime);
  }

  /**
   * Retrieves the invitation code for desktop client management. In query mode, if only TerminalGroupId is specified, the current invitation code and its expiration status are returned. In creation mode, if TerminalGroupId and an expiration duration (ExpireDays or ExpireMinutes) are specified, a new code is generated and overwrites the existing invitation code.
   * 
   * @param request - GetOrCreateInvitationCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOrCreateInvitationCodeResponse
   */
  async getOrCreateInvitationCodeWithOptions(request: $_model.GetOrCreateInvitationCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOrCreateInvitationCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expireDays)) {
      body["ExpireDays"] = request.expireDays;
    }

    if (!$dara.isNull(request.expireMinutes)) {
      body["ExpireMinutes"] = request.expireMinutes;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    if (!$dara.isNull(request.type)) {
      body["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOrCreateInvitationCode",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOrCreateInvitationCodeResponse>(await this.callApi(params, req, runtime), new $_model.GetOrCreateInvitationCodeResponse({}));
  }

  /**
   * Retrieves the invitation code for desktop client management. In query mode, if only TerminalGroupId is specified, the current invitation code and its expiration status are returned. In creation mode, if TerminalGroupId and an expiration duration (ExpireDays or ExpireMinutes) are specified, a new code is generated and overwrites the existing invitation code.
   * 
   * @param request - GetOrCreateInvitationCodeRequest
   * @returns GetOrCreateInvitationCodeResponse
   */
  async getOrCreateInvitationCode(request: $_model.GetOrCreateInvitationCodeRequest): Promise<$_model.GetOrCreateInvitationCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOrCreateInvitationCodeWithOptions(request, runtime);
  }

  /**
   * Queries the number of privileges that are pending activation, nearing expiration, or failed to activate.
   * 
   * @param request - GetRightsDashboardRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRightsDashboardResponse
   */
  async getRightsDashboardWithOptions(request: $_model.GetRightsDashboardRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRightsDashboardResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetRightsDashboard",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRightsDashboardResponse>(await this.callApi(params, req, runtime), new $_model.GetRightsDashboardResponse({}));
  }

  /**
   * Queries the number of privileges that are pending activation, nearing expiration, or failed to activate.
   * 
   * @param request - GetRightsDashboardRequest
   * @returns GetRightsDashboardResponse
   */
  async getRightsDashboard(request: $_model.GetRightsDashboardRequest): Promise<$_model.GetRightsDashboardResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRightsDashboardWithOptions(request, runtime);
  }

  /**
   * Retrieves the number of terminals.
   * 
   * @param request - GetTerminalCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTerminalCountResponse
   */
  async getTerminalCountWithOptions(request: $_model.GetTerminalCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetTerminalCountResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTerminalCount",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTerminalCountResponse>(await this.callApi(params, req, runtime), new $_model.GetTerminalCountResponse({}));
  }

  /**
   * Retrieves the number of terminals.
   * 
   * @param request - GetTerminalCountRequest
   * @returns GetTerminalCountResponse
   */
  async getTerminalCount(request: $_model.GetTerminalCountRequest): Promise<$_model.GetTerminalCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getTerminalCountWithOptions(request, runtime);
  }

  /**
   * Queries the password-free logon information of users.
   * 
   * @param request - ListBindAccountLessLoginUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBindAccountLessLoginUserResponse
   */
  async listBindAccountLessLoginUserWithOptions(request: $_model.ListBindAccountLessLoginUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListBindAccountLessLoginUserResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endUserIds)) {
      bodyFlat["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBindAccountLessLoginUser",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBindAccountLessLoginUserResponse>(await this.callApi(params, req, runtime), new $_model.ListBindAccountLessLoginUserResponse({}));
  }

  /**
   * Queries the password-free logon information of users.
   * 
   * @param request - ListBindAccountLessLoginUserRequest
   * @returns ListBindAccountLessLoginUserResponse
   */
  async listBindAccountLessLoginUser(request: $_model.ListBindAccountLessLoginUserRequest): Promise<$_model.ListBindAccountLessLoginUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listBindAccountLessLoginUserWithOptions(request, runtime);
  }

  /**
   * Queries the location of the public IP address of a terminal based on the terminal type.
   * 
   * @param request - ListIpGeolocationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIpGeolocationResponse
   */
  async listIpGeolocationWithOptions(request: $_model.ListIpGeolocationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIpGeolocationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIpGeolocation",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIpGeolocationResponse>(await this.callApi(params, req, runtime), new $_model.ListIpGeolocationResponse({}));
  }

  /**
   * Queries the location of the public IP address of a terminal based on the terminal type.
   * 
   * @param request - ListIpGeolocationRequest
   * @returns ListIpGeolocationResponse
   */
  async listIpGeolocation(request: $_model.ListIpGeolocationRequest): Promise<$_model.ListIpGeolocationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIpGeolocationWithOptions(request, runtime);
  }

  /**
   * 查询终端列表
   * 
   * @param request - ListTerminalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTerminalResponse
   */
  async listTerminalWithOptions(request: $_model.ListTerminalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTerminalResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alias)) {
      body["Alias"] = request.alias;
    }

    if (!$dara.isNull(request.buildId)) {
      body["BuildId"] = request.buildId;
    }

    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.inManage)) {
      body["InManage"] = request.inManage;
    }

    if (!$dara.isNull(request.ipv4)) {
      body["Ipv4"] = request.ipv4;
    }

    if (!$dara.isNull(request.locationInfo)) {
      body["LocationInfo"] = request.locationInfo;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.model)) {
      body["Model"] = request.model;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchKeyword)) {
      body["SearchKeyword"] = request.searchKeyword;
    }

    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTerminal",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTerminalResponse>(await this.callApi(params, req, runtime), new $_model.ListTerminalResponse({}));
  }

  /**
   * 查询终端列表
   * 
   * @param request - ListTerminalRequest
   * @returns ListTerminalResponse
   */
  async listTerminal(request: $_model.ListTerminalRequest): Promise<$_model.ListTerminalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTerminalWithOptions(request, runtime);
  }

  /**
   * Queries the list and count of restricted logon clients for users.
   * 
   * @param request - ListUserBindInfosRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserBindInfosResponse
   */
  async listUserBindInfosWithOptions(request: $_model.ListUserBindInfosRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserBindInfosResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.adDomain)) {
      body["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["DirectoryId"] = request.directoryId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endUserIds)) {
      bodyFlat["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.userType)) {
      body["UserType"] = request.userType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserBindInfos",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserBindInfosResponse>(await this.callApi(params, req, runtime), new $_model.ListUserBindInfosResponse({}));
  }

  /**
   * Queries the list and count of restricted logon clients for users.
   * 
   * @param request - ListUserBindInfosRequest
   * @returns ListUserBindInfosResponse
   */
  async listUserBindInfos(request: $_model.ListUserBindInfosRequest): Promise<$_model.ListUserBindInfosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserBindInfosWithOptions(request, runtime);
  }

  /**
   * Performs a paging query for user-specific terminal management invitation codes under the current Alibaba Cloud account to check the usage status, validity period, and bound terminals of a specified invitation code.
   * 
   * @remarks
   * To verify a management application, pass the InvitationCode returned during creation. A single user can have multiple invitation codes. A Status of USED indicates that the code has been bound, and BindTime is the completion time. When Status is ACTIVE and Uuid has a value, the device has occupied the code, and the binding is still pending confirmation. Only when an exact match record simultaneously meets the conditions of Status being ACTIVE, Expired being true, and Uuid being empty, it indicates that the code has expired and is not occupied by any device. If no record is found or an error occurs during the call, the binding result of the code cannot be determined.
   * 
   * @param request - ListUserInvitationCodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserInvitationCodesResponse
   */
  async listUserInvitationCodesWithOptions(request: $_model.ListUserInvitationCodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserInvitationCodesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.adDomain)) {
      body["AdDomain"] = request.adDomain;
    }

    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.invitationCode)) {
      body["InvitationCode"] = request.invitationCode;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchKeyword)) {
      body["SearchKeyword"] = request.searchKeyword;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    if (!$dara.isNull(request.userName)) {
      body["UserName"] = request.userName;
    }

    if (!$dara.isNull(request.userType)) {
      body["UserType"] = request.userType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserInvitationCodes",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserInvitationCodesResponse>(await this.callApi(params, req, runtime), new $_model.ListUserInvitationCodesResponse({}));
  }

  /**
   * Performs a paging query for user-specific terminal management invitation codes under the current Alibaba Cloud account to check the usage status, validity period, and bound terminals of a specified invitation code.
   * 
   * @remarks
   * To verify a management application, pass the InvitationCode returned during creation. A single user can have multiple invitation codes. A Status of USED indicates that the code has been bound, and BindTime is the completion time. When Status is ACTIVE and Uuid has a value, the device has occupied the code, and the binding is still pending confirmation. Only when an exact match record simultaneously meets the conditions of Status being ACTIVE, Expired being true, and Uuid being empty, it indicates that the code has expired and is not occupied by any device. If no record is found or an error occurs during the call, the binding result of the code cannot be determined.
   * 
   * @param request - ListUserInvitationCodesRequest
   * @returns ListUserInvitationCodesResponse
   */
  async listUserInvitationCodes(request: $_model.ListUserInvitationCodesRequest): Promise<$_model.ListUserInvitationCodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserInvitationCodesWithOptions(request, runtime);
  }

  /**
   * Queries the distribution of endpoint versions.
   * 
   * @param request - ListVersionDistributionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVersionDistributionResponse
   */
  async listVersionDistributionWithOptions(request: $_model.ListVersionDistributionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVersionDistributionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientType)) {
      body["ClientType"] = request.clientType;
    }

    if (!$dara.isNull(request.inManage)) {
      body["InManage"] = request.inManage;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.model)) {
      body["Model"] = request.model;
    }

    if (!$dara.isNull(request.versionType)) {
      body["VersionType"] = request.versionType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVersionDistribution",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVersionDistributionResponse>(await this.callApi(params, req, runtime), new $_model.ListVersionDistributionResponse({}));
  }

  /**
   * Queries the distribution of endpoint versions.
   * 
   * @param request - ListVersionDistributionRequest
   * @returns ListVersionDistributionResponse
   */
  async listVersionDistribution(request: $_model.ListVersionDistributionRequest): Promise<$_model.ListVersionDistributionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVersionDistributionWithOptions(request, runtime);
  }

  /**
   * Modifies the egress mode of a single P2P desktop.
   * 
   * @param request - ModifyP2pDesktopEgressModeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyP2pDesktopEgressModeResponse
   */
  async modifyP2pDesktopEgressModeWithOptions(request: $_model.ModifyP2pDesktopEgressModeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyP2pDesktopEgressModeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.desktopId)) {
      body["DesktopId"] = request.desktopId;
    }

    if (!$dara.isNull(request.egressMode)) {
      body["EgressMode"] = request.egressMode;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyP2pDesktopEgressMode",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyP2pDesktopEgressModeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyP2pDesktopEgressModeResponse({}));
  }

  /**
   * Modifies the egress mode of a single P2P desktop.
   * 
   * @param request - ModifyP2pDesktopEgressModeRequest
   * @returns ModifyP2pDesktopEgressModeResponse
   */
  async modifyP2pDesktopEgressMode(request: $_model.ModifyP2pDesktopEgressModeRequest): Promise<$_model.ModifyP2pDesktopEgressModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyP2pDesktopEgressModeWithOptions(request, runtime);
  }

  /**
   * Modifies the name of a virtual private line in a specified workspace.
   * 
   * @param request - ModifySdnNameRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySdnNameResponse
   */
  async modifySdnNameWithOptions(request: $_model.ModifySdnNameRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySdnNameResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.officeSiteRegion)) {
      body["OfficeSiteRegion"] = request.officeSiteRegion;
    }

    if (!$dara.isNull(request.sdnId)) {
      body["SdnId"] = request.sdnId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySdnName",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySdnNameResponse>(await this.callApi(params, req, runtime), new $_model.ModifySdnNameResponse({}));
  }

  /**
   * Modifies the name of a virtual private line in a specified workspace.
   * 
   * @param request - ModifySdnNameRequest
   * @returns ModifySdnNameResponse
   */
  async modifySdnName(request: $_model.ModifySdnNameRequest): Promise<$_model.ModifySdnNameResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySdnNameWithOptions(request, runtime);
  }

  /**
   * 向终端发送运维命令
   * 
   * @param request - SendOpsMessageToTerminalsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendOpsMessageToTerminalsResponse
   */
  async sendOpsMessageToTerminalsWithOptions(request: $_model.SendOpsMessageToTerminalsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendOpsMessageToTerminalsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.delay)) {
      query["Delay"] = request.delay;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.msg)) {
      body["Msg"] = request.msg;
    }

    if (!$dara.isNull(request.opDomain)) {
      body["OpDomain"] = request.opDomain;
    }

    if (!$dara.isNull(request.opsAction)) {
      body["OpsAction"] = request.opsAction;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuids)) {
      bodyFlat["Uuids"] = request.uuids;
    }

    if (!$dara.isNull(request.waitForAck)) {
      body["WaitForAck"] = request.waitForAck;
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
      action: "SendOpsMessageToTerminals",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendOpsMessageToTerminalsResponse>(await this.callApi(params, req, runtime), new $_model.SendOpsMessageToTerminalsResponse({}));
  }

  /**
   * 向终端发送运维命令
   * 
   * @param request - SendOpsMessageToTerminalsRequest
   * @returns SendOpsMessageToTerminalsResponse
   */
  async sendOpsMessageToTerminals(request: $_model.SendOpsMessageToTerminalsRequest): Promise<$_model.SendOpsMessageToTerminalsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendOpsMessageToTerminalsWithOptions(request, runtime);
  }

  /**
   * Sets the location remark.
   * 
   * @param request - SetLocationInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLocationInfoResponse
   */
  async setLocationInfoWithOptions(request: $_model.SetLocationInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLocationInfoResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.locationInfo)) {
      body["LocationInfo"] = request.locationInfo;
    }

    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLocationInfo",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLocationInfoResponse>(await this.callApi(params, req, runtime), new $_model.SetLocationInfoResponse({}));
  }

  /**
   * Sets the location remark.
   * 
   * @param request - SetLocationInfoRequest
   * @returns SetLocationInfoResponse
   */
  async setLocationInfo(request: $_model.SetLocationInfoRequest): Promise<$_model.SetLocationInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLocationInfoWithOptions(request, runtime);
  }

  /**
   * Sets the office network ID for passwordless logon for a terminal group.
   * 
   * @param request - SetLoginConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetLoginConfigResponse
   */
  async setLoginConfigWithOptions(request: $_model.SetLoginConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetLoginConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.hideOrgIdPage)) {
      body["HideOrgIdPage"] = request.hideOrgIdPage;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.officeSiteId)) {
      body["OfficeSiteId"] = request.officeSiteId;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetLoginConfig",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetLoginConfigResponse>(await this.callApi(params, req, runtime), new $_model.SetLoginConfigResponse({}));
  }

  /**
   * Sets the office network ID for passwordless logon for a terminal group.
   * 
   * @param request - SetLoginConfigRequest
   * @returns SetLoginConfigResponse
   */
  async setLoginConfig(request: $_model.SetLoginConfigRequest): Promise<$_model.SetLoginConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setLoginConfigWithOptions(request, runtime);
  }

  /**
   * Dissociates an account-free logon user.
   * 
   * @param request - UnbindAccountLessLoginUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindAccountLessLoginUserResponse
   */
  async unbindAccountLessLoginUserWithOptions(request: $_model.UnbindAccountLessLoginUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindAccountLessLoginUserResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindAccountLessLoginUser",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindAccountLessLoginUserResponse>(await this.callApi(params, req, runtime), new $_model.UnbindAccountLessLoginUserResponse({}));
  }

  /**
   * Dissociates an account-free logon user.
   * 
   * @param request - UnbindAccountLessLoginUserRequest
   * @returns UnbindAccountLessLoginUserResponse
   */
  async unbindAccountLessLoginUser(request: $_model.UnbindAccountLessLoginUserRequest): Promise<$_model.UnbindAccountLessLoginUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindAccountLessLoginUserWithOptions(request, runtime);
  }

  /**
   * Dissociates the specified custom access domain name.
   * 
   * @param request - UnbindCustomDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindCustomDomainResponse
   */
  async unbindCustomDomainWithOptions(request: $_model.UnbindCustomDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindCustomDomainResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customDomain)) {
      body["CustomDomain"] = request.customDomain;
    }

    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindCustomDomain",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindCustomDomainResponse>(await this.callApi(params, req, runtime), new $_model.UnbindCustomDomainResponse({}));
  }

  /**
   * Dissociates the specified custom access domain name.
   * 
   * @param request - UnbindCustomDomainRequest
   * @returns UnbindCustomDomainResponse
   */
  async unbindCustomDomain(request: $_model.UnbindCustomDomainRequest): Promise<$_model.UnbindCustomDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindCustomDomainWithOptions(request, runtime);
  }

  /**
   * 解绑免密登录用户
   * 
   * @param request - UnbindPasswordFreeLoginUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindPasswordFreeLoginUserResponse
   */
  async unbindPasswordFreeLoginUserWithOptions(request: $_model.UnbindPasswordFreeLoginUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindPasswordFreeLoginUserResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mainBizType)) {
      body["MainBizType"] = request.mainBizType;
    }

    if (!$dara.isNull(request.serialNumber)) {
      body["SerialNumber"] = request.serialNumber;
    }

    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindPasswordFreeLoginUser",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindPasswordFreeLoginUserResponse>(await this.callApi(params, req, runtime), new $_model.UnbindPasswordFreeLoginUserResponse({}));
  }

  /**
   * 解绑免密登录用户
   * 
   * @param request - UnbindPasswordFreeLoginUserRequest
   * @returns UnbindPasswordFreeLoginUserResponse
   */
  async unbindPasswordFreeLoginUser(request: $_model.UnbindPasswordFreeLoginUserRequest): Promise<$_model.UnbindPasswordFreeLoginUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindPasswordFreeLoginUserWithOptions(request, runtime);
  }

  /**
   * Disassociates a specified on-premises device.
   * 
   * @param request - UnbindSdnDeviceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindSdnDeviceResponse
   */
  async unbindSdnDeviceWithOptions(request: $_model.UnbindSdnDeviceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindSdnDeviceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuid)) {
      body["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindSdnDevice",
      version: "2021-04-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindSdnDeviceResponse>(await this.callApi(params, req, runtime), new $_model.UnbindSdnDeviceResponse({}));
  }

  /**
   * Disassociates a specified on-premises device.
   * 
   * @param request - UnbindSdnDeviceRequest
   * @returns UnbindSdnDeviceResponse
   */
  async unbindSdnDevice(request: $_model.UnbindSdnDeviceRequest): Promise<$_model.UnbindSdnDeviceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindSdnDeviceWithOptions(request, runtime);
  }

}
