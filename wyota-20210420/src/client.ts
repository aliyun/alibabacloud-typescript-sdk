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
   * 绑定免账号登录用户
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
   * 绑定免账号登录用户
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
   * - Call this operation over HTTPS POST, sign the request by using an AccessKey pair or STS credentials, and grant the ecd:CreateUserInvitationCode permission. You can only create management codes for users and terminal groups that belong to the Alibaba Cloud account of the caller identity.
   * - You must specify either EndUserIds or the single-user compatible parameter EndUserId. Batch requests support 1 to 100 users. An independent eight-digit management code is generated for each user. Empty items or duplicate users are not supported.
   * - Users in a single request use the same TerminalGroupId and ValidityMinutes. Repeated calls can create multiple different management codes for the same user.
   * - Both users and groups must already exist and belong to the current account. The group cannot be in the deleted state. After parameter and user validation passes, the entire batch is written. The system does not create codes user by user and return partial results.
   * - A management code is a terminal redemption credential. Provide it to the corresponding user only through trusted channels and avoid recording the complete code in public logs.
   * - The returned Data is always an array, even if only one code is created, in which case it is a single-element array. Creating a code does not mean that the terminal has completed management. A UUID and binding time are generated only after the device uses the code to complete management.
   * - Status indicates only the usage status: ACTIVE means unused, and USED means used. To determine whether a code has expired, refer to the Expired field returned by the server. The EXPIRED status is not used.
   * - This operation does not have a ClientToken parameter for business idempotence. Resending a creation request may generate a new management code. If you encounter uncertain results such as timeouts, check whether the code has been created before retrying unconditionally.
   * 
   * @param request - CreateUserInvitationCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserInvitationCodeResponse
   */
  async createUserInvitationCodeWithOptions(request: $_model.CreateUserInvitationCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserInvitationCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endUserId)) {
      body["EndUserId"] = request.endUserId;
    }

    if (!$dara.isNull(request.endUserIds)) {
      body["EndUserIds"] = request.endUserIds;
    }

    if (!$dara.isNull(request.terminalGroupId)) {
      body["TerminalGroupId"] = request.terminalGroupId;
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
   * - Call this operation over HTTPS POST, sign the request by using an AccessKey pair or STS credentials, and grant the ecd:CreateUserInvitationCode permission. You can only create management codes for users and terminal groups that belong to the Alibaba Cloud account of the caller identity.
   * - You must specify either EndUserIds or the single-user compatible parameter EndUserId. Batch requests support 1 to 100 users. An independent eight-digit management code is generated for each user. Empty items or duplicate users are not supported.
   * - Users in a single request use the same TerminalGroupId and ValidityMinutes. Repeated calls can create multiple different management codes for the same user.
   * - Both users and groups must already exist and belong to the current account. The group cannot be in the deleted state. After parameter and user validation passes, the entire batch is written. The system does not create codes user by user and return partial results.
   * - A management code is a terminal redemption credential. Provide it to the corresponding user only through trusted channels and avoid recording the complete code in public logs.
   * - The returned Data is always an array, even if only one code is created, in which case it is a single-element array. Creating a code does not mean that the terminal has completed management. A UUID and binding time are generated only after the device uses the code to complete management.
   * - Status indicates only the usage status: ACTIVE means unused, and USED means used. To determine whether a code has expired, refer to the Expired field returned by the server. The EXPIRED status is not used.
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
   * 解绑免账号登录用户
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
   * 解绑免账号登录用户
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

}
