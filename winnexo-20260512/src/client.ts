// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi, * as $OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "WinNexo";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("winnexo", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
  }

  async _postOSSObject(bucketName: string, form: {[key: string]: any}, runtime: $dara.RuntimeOptions): Promise<{[key: string]: any}> {
    let _runtime: { [key: string]: any } = {
      key: runtime.key || this._key,
      cert: runtime.cert || this._cert,
      ca: runtime.ca || this._ca,
      readTimeout: runtime.readTimeout || this._readTimeout,
      connectTimeout: runtime.connectTimeout || this._connectTimeout,
      httpProxy: runtime.httpProxy || this._httpProxy,
      httpsProxy: runtime.httpsProxy || this._httpsProxy,
      noProxy: runtime.noProxy || this._noProxy,
      socks5Proxy: runtime.socks5Proxy || this._socks5Proxy,
      socks5NetWork: runtime.socks5NetWork || this._socks5NetWork,
      maxIdleConns: runtime.maxIdleConns || this._maxIdleConns,
      retryOptions: this._retryOptions,
      ignoreSSL: runtime.ignoreSSL || false,
      tlsMinVersion: this._tlsMinVersion,
    }

    let _retriesAttempted = 0;
    let _lastRequest = null, _lastResponse = null;
    let _context = new $dara.RetryPolicyContext({
      retriesAttempted: _retriesAttempted,
    });
    while ($dara.shouldRetry(_runtime['retryOptions'], _context)) {
      if (_retriesAttempted > 0) {
        let _backoffTime = $dara.getBackoffDelay(_runtime['retryOptions'], _context);
        if (_backoffTime > 0) {
          await $dara.sleep(_backoffTime);
        }
      }

      _retriesAttempted = _retriesAttempted + 1;
      try {
        let request_ = new $dara.Request();
        let boundary = $dara.Form.getBoundary();
        let tmp = String(form["host"]);
        let host = `${bucketName}.${tmp}`;
        request_.protocol = "HTTPS";
        request_.method = "POST";
        request_.pathname = `/`;
        request_.headers = {
          host: host,
          date: OpenApiUtil.getDateUTCString(),
          'user-agent': OpenApiUtil.getUserAgent(""),
        };
        request_.headers["content-type"] = `multipart/form-data; boundary=${boundary}`;
        request_.body = $dara.Form.toFileForm(form, boundary);
        _lastRequest = request_;
        let response_ = await $dara.doAction(request_, _runtime);
        _lastResponse = response_;

        let respMap : {[key: string]: any} = null;
        let bodyStr = await $dara.Stream.readAsString(response_.body);
        if ((response_.statusCode >= 400) && (response_.statusCode < 600)) {
          respMap = $dara.XML.parseXml(bodyStr, null);
          let err = respMap["Error"];
          throw new $OpenApi.ClientError({
            code: String(err["Code"]),
            message: String(err["Message"]),
            data: {
              httpCode: response_.statusCode,
              requestId: String(err["RequestId"]),
              hostId: String(err["HostId"]),
            },
          });
        }

        respMap = $dara.XML.parseXml(bodyStr, null);
        return {
          ...respMap,
        };
      } catch (ex) {
        _context = new $dara.RetryPolicyContext({
          retriesAttempted : _retriesAttempted,
          httpRequest : _lastRequest,
          httpResponse : _lastResponse,
          exception : ex,
        });
        continue;
      }
    }

    throw $dara.newUnretryableError(_context);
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
   * Adds multiple tenant members to a specified user group at a time.
   * 
   * @remarks
   * ## Request description
   * - This operation supports adding members in batches by providing a user group ID and one or more user IDs.
   * - Duplicate items in the user ID list do not cause a fault. The system automatically processes the list to ensure that each user is added only once.
   * - The invoker must have the required permissions to execute this operation.
   * - This API operation is applicable to scenarios where you need to quickly manage team structures or adjust an access control policy.
   * 
   * @param tmpReq - AddUserGroupMembersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddUserGroupMembersResponse
   */
  async addUserGroupMembersWithOptions(tmpReq: $_model.AddUserGroupMembersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddUserGroupMembersResponse> {
    tmpReq.validate();
    let request = new $_model.AddUserGroupMembersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userIds)) {
      request.userIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIds, "userIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupId)) {
      body["userGroupId"] = request.userGroupId;
    }

    if (!$dara.isNull(request.userIdsShrink)) {
      body["userIds"] = request.userIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddUserGroupMembers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/addUserGroupMembers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddUserGroupMembersResponse>(await this.callApi(params, req, runtime), new $_model.AddUserGroupMembersResponse({}));
  }

  /**
   * Adds multiple tenant members to a specified user group at a time.
   * 
   * @remarks
   * ## Request description
   * - This operation supports adding members in batches by providing a user group ID and one or more user IDs.
   * - Duplicate items in the user ID list do not cause a fault. The system automatically processes the list to ensure that each user is added only once.
   * - The invoker must have the required permissions to execute this operation.
   * - This API operation is applicable to scenarios where you need to quickly manage team structures or adjust an access control policy.
   * 
   * @param request - AddUserGroupMembersRequest
   * @returns AddUserGroupMembersResponse
   */
  async addUserGroupMembers(request: $_model.AddUserGroupMembersRequest): Promise<$_model.AddUserGroupMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addUserGroupMembersWithOptions(request, headers, runtime);
  }

  /**
   * Invalidates to-do items in batches.
   * 
   * @remarks
   * Invalidates to-do items in batches by a collection of IDs. No error is returned for completed or non-existent items, ensuring idempotence.
   * 
   * @param tmpReq - BatchCancelTodosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCancelTodosResponse
   */
  async batchCancelTodosWithOptions(tmpReq: $_model.BatchCancelTodosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCancelTodosResponse> {
    tmpReq.validate();
    let request = new $_model.BatchCancelTodosShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.todoIds)) {
      request.todoIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.todoIds, "todoIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.todoIdsShrink)) {
      body["todoIds"] = request.todoIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCancelTodos",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/batchCancelTodos`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCancelTodosResponse>(await this.callApi(params, req, runtime), new $_model.BatchCancelTodosResponse({}));
  }

  /**
   * Invalidates to-do items in batches.
   * 
   * @remarks
   * Invalidates to-do items in batches by a collection of IDs. No error is returned for completed or non-existent items, ensuring idempotence.
   * 
   * @param request - BatchCancelTodosRequest
   * @returns BatchCancelTodosResponse
   */
  async batchCancelTodos(request: $_model.BatchCancelTodosRequest): Promise<$_model.BatchCancelTodosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchCancelTodosWithOptions(request, headers, runtime);
  }

  /**
   * Schedules, pauses, resumes, or deletes work items in batches for valid members. A failure of a single item does not roll back other items.
   * 
   * @remarks
   * Schedules, pauses, resumes, or deletes work items in batches for valid members. A failure of a single item does not roll back other items.
   * 
   * @param tmpReq - BatchOperateWorkItemsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchOperateWorkItemsResponse
   */
  async batchOperateWorkItemsWithOptions(tmpReq: $_model.BatchOperateWorkItemsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchOperateWorkItemsResponse> {
    tmpReq.validate();
    let request = new $_model.BatchOperateWorkItemsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.workItemIds)) {
      request.workItemIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.workItemIds, "workItemIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.idempotencyKey)) {
      body["idempotencyKey"] = request.idempotencyKey;
    }

    if (!$dara.isNull(request.workItemIdsShrink)) {
      body["workItemIds"] = request.workItemIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchOperateWorkItems",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/batchOperateWorkItems`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchOperateWorkItemsResponse>(await this.callApi(params, req, runtime), new $_model.BatchOperateWorkItemsResponse({}));
  }

  /**
   * Schedules, pauses, resumes, or deletes work items in batches for valid members. A failure of a single item does not roll back other items.
   * 
   * @remarks
   * Schedules, pauses, resumes, or deletes work items in batches for valid members. A failure of a single item does not roll back other items.
   * 
   * @param request - BatchOperateWorkItemsRequest
   * @returns BatchOperateWorkItemsResponse
   */
  async batchOperateWorkItems(request: $_model.BatchOperateWorkItemsRequest): Promise<$_model.BatchOperateWorkItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchOperateWorkItemsWithOptions(request, headers, runtime);
  }

  /**
   * Removes the favorites of a digital worker for exact object types in batches.
   * 
   * @remarks
   * Idempotently removes favorites based on three independent dimensions: graphName, operatingObjectName, and objectType. A single request accepts an array of 1 to 200 items. Each item must be a non-empty string up to 128 characters in length. The server validates the input, preserves the original order, and removes duplicates. Requests are rejected if they contain non-string values, exceed the maximum length, or exceed the array limit. Deletion, item-level status updates, and the calculation of the remaining valid count are performed within the same transaction. To safely remove all favorites, you must also call ClearOperatingObjectFavorites to clear historical, missing, or permission-hidden records that are invisible in the list, and then read the data back to confirm that the total count is 0.
   * 
   * @param tmpReq - BatchRemoveOperatingObjectFavoritesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchRemoveOperatingObjectFavoritesResponse
   */
  async batchRemoveOperatingObjectFavoritesWithOptions(tmpReq: $_model.BatchRemoveOperatingObjectFavoritesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchRemoveOperatingObjectFavoritesResponse> {
    tmpReq.validate();
    let request = new $_model.BatchRemoveOperatingObjectFavoritesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectIds)) {
      request.objectIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectIds, "objectIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.objectIdsShrink)) {
      body["objectIds"] = request.objectIdsShrink;
    }

    if (!$dara.isNull(request.objectType)) {
      body["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchRemoveOperatingObjectFavorites",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/batchRemoveOperatingObjectFavorites`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchRemoveOperatingObjectFavoritesResponse>(await this.callApi(params, req, runtime), new $_model.BatchRemoveOperatingObjectFavoritesResponse({}));
  }

  /**
   * Removes the favorites of a digital worker for exact object types in batches.
   * 
   * @remarks
   * Idempotently removes favorites based on three independent dimensions: graphName, operatingObjectName, and objectType. A single request accepts an array of 1 to 200 items. Each item must be a non-empty string up to 128 characters in length. The server validates the input, preserves the original order, and removes duplicates. Requests are rejected if they contain non-string values, exceed the maximum length, or exceed the array limit. Deletion, item-level status updates, and the calculation of the remaining valid count are performed within the same transaction. To safely remove all favorites, you must also call ClearOperatingObjectFavorites to clear historical, missing, or permission-hidden records that are invisible in the list, and then read the data back to confirm that the total count is 0.
   * 
   * @param request - BatchRemoveOperatingObjectFavoritesRequest
   * @returns BatchRemoveOperatingObjectFavoritesResponse
   */
  async batchRemoveOperatingObjectFavorites(request: $_model.BatchRemoveOperatingObjectFavoritesRequest): Promise<$_model.BatchRemoveOperatingObjectFavoritesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchRemoveOperatingObjectFavoritesWithOptions(request, headers, runtime);
  }

  /**
   * Cancels to-do items.
   * 
   * @remarks
   * Cancels to-do items. If the to-do item specified by todoId does not exist, a 404 error is returned. For batch cancellations by workItemId, the system makes a best effort to cancel the items.
   * 
   * @param request - CancelTodoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelTodoResponse
   */
  async cancelTodoWithOptions(request: $_model.CancelTodoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CancelTodoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.todoId)) {
      body["todoId"] = request.todoId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelTodo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/cancelTodo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelTodoResponse>(await this.callApi(params, req, runtime), new $_model.CancelTodoResponse({}));
  }

  /**
   * Cancels to-do items.
   * 
   * @remarks
   * Cancels to-do items. If the to-do item specified by todoId does not exist, a 404 error is returned. For batch cancellations by workItemId, the system makes a best effort to cancel the items.
   * 
   * @param request - CancelTodoRequest
   * @returns CancelTodoResponse
   */
  async cancelTodo(request: $_model.CancelTodoRequest): Promise<$_model.CancelTodoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.cancelTodoWithOptions(request, headers, runtime);
  }

  /**
   * Checks the resource permissions within an application.
   * 
   * @remarks
   * Requires the APP/VIEW permission for checking your own resources, and the APP/MANAGE permission for checking resources on behalf of others.
   * 
   * @param request - CheckAppResourcePermissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckAppResourcePermissionResponse
   */
  async checkAppResourcePermissionWithOptions(request: $_model.CheckAppResourcePermissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckAppResourcePermissionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.permission)) {
      body["permission"] = request.permission;
    }

    if (!$dara.isNull(request.resourceKey)) {
      body["resourceKey"] = request.resourceKey;
    }

    if (!$dara.isNull(request.resourceTenantId)) {
      body["resourceTenantId"] = request.resourceTenantId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.targetUserId)) {
      body["targetUserId"] = request.targetUserId;
    }

    if (!$dara.isNull(request.targetUserTenantId)) {
      body["targetUserTenantId"] = request.targetUserTenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckAppResourcePermission",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/checkAppResourcePermission`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckAppResourcePermissionResponse>(await this.callApi(params, req, runtime), new $_model.CheckAppResourcePermissionResponse({}));
  }

  /**
   * Checks the resource permissions within an application.
   * 
   * @remarks
   * Requires the APP/VIEW permission for checking your own resources, and the APP/MANAGE permission for checking resources on behalf of others.
   * 
   * @param request - CheckAppResourcePermissionRequest
   * @returns CheckAppResourcePermissionResponse
   */
  async checkAppResourcePermission(request: $_model.CheckAppResourcePermissionRequest): Promise<$_model.CheckAppResourcePermissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkAppResourcePermissionWithOptions(request, headers, runtime);
  }

  /**
   * Checks the resource permissions within applications in batches.
   * 
   * @remarks
   * Authenticates applications in a batch and reuses constant-time service queries.
   * 
   * @param tmpReq - CheckAppResourcePermissionsBatchRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckAppResourcePermissionsBatchResponse
   */
  async checkAppResourcePermissionsBatchWithOptions(tmpReq: $_model.CheckAppResourcePermissionsBatchRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckAppResourcePermissionsBatchResponse> {
    tmpReq.validate();
    let request = new $_model.CheckAppResourcePermissionsBatchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.checks)) {
      request.checksShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.checks, "checks", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.checksShrink)) {
      body["checks"] = request.checksShrink;
    }

    if (!$dara.isNull(request.resourceTenantId)) {
      body["resourceTenantId"] = request.resourceTenantId;
    }

    if (!$dara.isNull(request.targetUserId)) {
      body["targetUserId"] = request.targetUserId;
    }

    if (!$dara.isNull(request.targetUserTenantId)) {
      body["targetUserTenantId"] = request.targetUserTenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckAppResourcePermissionsBatch",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/checkAppResourcePermissionsBatch`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckAppResourcePermissionsBatchResponse>(await this.callApi(params, req, runtime), new $_model.CheckAppResourcePermissionsBatchResponse({}));
  }

  /**
   * Checks the resource permissions within applications in batches.
   * 
   * @remarks
   * Authenticates applications in a batch and reuses constant-time service queries.
   * 
   * @param request - CheckAppResourcePermissionsBatchRequest
   * @returns CheckAppResourcePermissionsBatchResponse
   */
  async checkAppResourcePermissionsBatch(request: $_model.CheckAppResourcePermissionsBatchRequest): Promise<$_model.CheckAppResourcePermissionsBatchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkAppResourcePermissionsBatchWithOptions(request, headers, runtime);
  }

  /**
   * Performs a service health check.
   * 
   * @param request - CheckHealthRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckHealthResponse
   */
  async checkHealthWithOptions(request: $_model.CheckHealthRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CheckHealthResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckHealth",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/checkHealth`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckHealthResponse>(await this.callApi(params, req, runtime), new $_model.CheckHealthResponse({}));
  }

  /**
   * Performs a service health check.
   * 
   * @param request - CheckHealthRequest
   * @returns CheckHealthResponse
   */
  async checkHealth(request: $_model.CheckHealthRequest): Promise<$_model.CheckHealthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.checkHealthWithOptions(request, headers, runtime);
  }

  /**
   * Clears automatic memory.
   * 
   * @remarks
   * Manages personal or specified writing collaboration workspace memory based on the authenticated user. The workspace mode inherits active member permissions.
   * 
   * @param request - ClearAutoMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ClearAutoMemoryResponse
   */
  async clearAutoMemoryWithOptions(request: $_model.ClearAutoMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ClearAutoMemoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.ownerType)) {
      body["ownerType"] = request.ownerType;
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
      action: "ClearAutoMemory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/clearAutoMemory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ClearAutoMemoryResponse>(await this.callApi(params, req, runtime), new $_model.ClearAutoMemoryResponse({}));
  }

  /**
   * Clears automatic memory.
   * 
   * @remarks
   * Manages personal or specified writing collaboration workspace memory based on the authenticated user. The workspace mode inherits active member permissions.
   * 
   * @param request - ClearAutoMemoryRequest
   * @returns ClearAutoMemoryResponse
   */
  async clearAutoMemory(request: $_model.ClearAutoMemoryRequest): Promise<$_model.ClearAutoMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.clearAutoMemoryWithOptions(request, headers, runtime);
  }

  /**
   * Clears all subscriptions of the digital employee for the exact object type.
   * 
   * @remarks
   * Clears all persistent subscriptions of the current calling user across three independent dimensions: graphName, operatingObjectName, and objectType. This includes historical, MISSING, and permission-hidden records that are invisible in the list. The API does not return the IDs of invisible objects and verifies that the remaining physical records are zero within the same transaction.
   * 
   * @param request - ClearOperatingObjectFavoritesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ClearOperatingObjectFavoritesResponse
   */
  async clearOperatingObjectFavoritesWithOptions(request: $_model.ClearOperatingObjectFavoritesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ClearOperatingObjectFavoritesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.objectType)) {
      body["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ClearOperatingObjectFavorites",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/clearOperatingObjectFavorites`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ClearOperatingObjectFavoritesResponse>(await this.callApi(params, req, runtime), new $_model.ClearOperatingObjectFavoritesResponse({}));
  }

  /**
   * Clears all subscriptions of the digital employee for the exact object type.
   * 
   * @remarks
   * Clears all persistent subscriptions of the current calling user across three independent dimensions: graphName, operatingObjectName, and objectType. This includes historical, MISSING, and permission-hidden records that are invisible in the list. The API does not return the IDs of invisible objects and verifies that the remaining physical records are zero within the same transaction.
   * 
   * @param request - ClearOperatingObjectFavoritesRequest
   * @returns ClearOperatingObjectFavoritesResponse
   */
  async clearOperatingObjectFavorites(request: $_model.ClearOperatingObjectFavoritesRequest): Promise<$_model.ClearOperatingObjectFavoritesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.clearOperatingObjectFavoritesWithOptions(request, headers, runtime);
  }

  /**
   * Closes workflow to-do items in batches.
   * 
   * @remarks
   * Closes to-do items in batches by workflow. This operation matches all PENDING to-do items for the specified workflow run in the workspace and is idempotent.
   * 
   * @param request - CloseWorkflowTodosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloseWorkflowTodosResponse
   */
  async closeWorkflowTodosWithOptions(request: $_model.CloseWorkflowTodosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CloseWorkflowTodosResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.sourceWorkflowId)) {
      body["sourceWorkflowId"] = request.sourceWorkflowId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CloseWorkflowTodos",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/closeWorkflowTodos`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloseWorkflowTodosResponse>(await this.callApi(params, req, runtime), new $_model.CloseWorkflowTodosResponse({}));
  }

  /**
   * Closes workflow to-do items in batches.
   * 
   * @remarks
   * Closes to-do items in batches by workflow. This operation matches all PENDING to-do items for the specified workflow run in the workspace and is idempotent.
   * 
   * @param request - CloseWorkflowTodosRequest
   * @returns CloseWorkflowTodosResponse
   */
  async closeWorkflowTodos(request: $_model.CloseWorkflowTodosRequest): Promise<$_model.CloseWorkflowTodosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.closeWorkflowTodosWithOptions(request, headers, runtime);
  }

  /**
   * Converts a direct session to a work session.
   * 
   * @remarks
   * Freezes the currently valid and completed direct model history of the source session for replication into a new work session, while retaining the source session. For hybrid sessions, the system performs a transform only on the direct history. Ordinary work history or old history with only display records is not included. The transform scope is not limited by directMaxHistoryRounds. The transform itself does not initiate a chat or run a skill. If you invoke the operation repeatedly for the same source session to query or continue the same transform, it produces at most one successful target. After success, the system always returns the original target, and subsequent messages in the source session do not trigger automatic synchronization. Only status=succeeded indicates that the target is ready for use. When the status is processing, continue to query using the same source sessionId. You cannot send messages to, fork, or share a target that is not yet ready. Returns SourceBusy if the source session is generating, NoConvertibleHistory if there is no valid model history, and ConvertedTargetUnavailable if a successful target has been deleted or its history cannot be recovered. The target is not rebuilt. Only ordinary sessions that are operable by the user and have work permissions are allowed. The system will deny restricted sources such as group_shared, task_follow_up, skill_follow_up, and skill_output_backfill. Backend view permissions do not grant transform rights.
   * 
   * @param request - ConvertDirectConversationToWorkRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConvertDirectConversationToWorkResponse
   */
  async convertDirectConversationToWorkWithOptions(request: $_model.ConvertDirectConversationToWorkRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ConvertDirectConversationToWorkResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConvertDirectConversationToWork",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/convertDirectConversationToWork`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConvertDirectConversationToWorkResponse>(await this.callApi(params, req, runtime), new $_model.ConvertDirectConversationToWorkResponse({}));
  }

  /**
   * Converts a direct session to a work session.
   * 
   * @remarks
   * Freezes the currently valid and completed direct model history of the source session for replication into a new work session, while retaining the source session. For hybrid sessions, the system performs a transform only on the direct history. Ordinary work history or old history with only display records is not included. The transform scope is not limited by directMaxHistoryRounds. The transform itself does not initiate a chat or run a skill. If you invoke the operation repeatedly for the same source session to query or continue the same transform, it produces at most one successful target. After success, the system always returns the original target, and subsequent messages in the source session do not trigger automatic synchronization. Only status=succeeded indicates that the target is ready for use. When the status is processing, continue to query using the same source sessionId. You cannot send messages to, fork, or share a target that is not yet ready. Returns SourceBusy if the source session is generating, NoConvertibleHistory if there is no valid model history, and ConvertedTargetUnavailable if a successful target has been deleted or its history cannot be recovered. The target is not rebuilt. Only ordinary sessions that are operable by the user and have work permissions are allowed. The system will deny restricted sources such as group_shared, task_follow_up, skill_follow_up, and skill_output_backfill. Backend view permissions do not grant transform rights.
   * 
   * @param request - ConvertDirectConversationToWorkRequest
   * @returns ConvertDirectConversationToWorkResponse
   */
  async convertDirectConversationToWork(request: $_model.ConvertDirectConversationToWorkRequest): Promise<$_model.ConvertDirectConversationToWorkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.convertDirectConversationToWorkWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the to-do badge counts.
   * 
   * @remarks
   * Retrieves the to-do badge counts for the current user, including the number of pending and unread items.
   * 
   * @param request - CountTodosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CountTodosResponse
   */
  async countTodosWithOptions(request: $_model.CountTodosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CountTodosResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CountTodos",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/countTodos`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CountTodosResponse>(await this.callApi(params, req, runtime), new $_model.CountTodosResponse({}));
  }

  /**
   * Retrieves the to-do badge counts.
   * 
   * @remarks
   * Retrieves the to-do badge counts for the current user, including the number of pending and unread items.
   * 
   * @param request - CountTodosRequest
   * @returns CountTodosResponse
   */
  async countTodos(request: $_model.CountTodosRequest): Promise<$_model.CountTodosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.countTodosWithOptions(request, headers, runtime);
  }

  /**
   * Creates a product announcement.
   * 
   * @remarks
   * ## Request description
   * Creates a platform announcement. The caller identity must be mapped to a real platform user in the system O&M tenant and have the announcement management permission.
   * - `priority`: the importance of the announcement. Valid values: URGENT, IMPORTANT, and GENERAL.
   * - `targetTenantIds` or `targetRoleCodes`: used only when the corresponding target mode is SPECIFIED. Pass the values as a JSON array.
   * - `effectiveStart` or `effectiveEnd`: the time in ISO 8601 format with a time zone.
   * - `publishNow`: specifies whether to publish the announcement immediately after creation. If set to true, the announcement is published immediately. Otherwise, it is saved as a draft.
   * 
   * @param tmpReq - CreateAnnouncementRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAnnouncementResponse
   */
  async createAnnouncementWithOptions(tmpReq: $_model.CreateAnnouncementRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAnnouncementResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAnnouncementShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.targetRoleCodes)) {
      request.targetRoleCodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.targetRoleCodes, "targetRoleCodes", "json");
    }

    if (!$dara.isNull(tmpReq.targetTenantIds)) {
      request.targetTenantIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.targetTenantIds, "targetTenantIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.displayPage)) {
      body["displayPage"] = request.displayPage;
    }

    if (!$dara.isNull(request.displayType)) {
      body["displayType"] = request.displayType;
    }

    if (!$dara.isNull(request.effectiveEnd)) {
      body["effectiveEnd"] = request.effectiveEnd;
    }

    if (!$dara.isNull(request.effectiveStart)) {
      body["effectiveStart"] = request.effectiveStart;
    }

    if (!$dara.isNull(request.priority)) {
      body["priority"] = request.priority;
    }

    if (!$dara.isNull(request.publishNow)) {
      body["publishNow"] = request.publishNow;
    }

    if (!$dara.isNull(request.targetRoleCodesShrink)) {
      body["targetRoleCodes"] = request.targetRoleCodesShrink;
    }

    if (!$dara.isNull(request.targetRoleMode)) {
      body["targetRoleMode"] = request.targetRoleMode;
    }

    if (!$dara.isNull(request.targetTenantIdsShrink)) {
      body["targetTenantIds"] = request.targetTenantIdsShrink;
    }

    if (!$dara.isNull(request.targetTenantMode)) {
      body["targetTenantMode"] = request.targetTenantMode;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAnnouncement",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createAnnouncement`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAnnouncementResponse>(await this.callApi(params, req, runtime), new $_model.CreateAnnouncementResponse({}));
  }

  /**
   * Creates a product announcement.
   * 
   * @remarks
   * ## Request description
   * Creates a platform announcement. The caller identity must be mapped to a real platform user in the system O&M tenant and have the announcement management permission.
   * - `priority`: the importance of the announcement. Valid values: URGENT, IMPORTANT, and GENERAL.
   * - `targetTenantIds` or `targetRoleCodes`: used only when the corresponding target mode is SPECIFIED. Pass the values as a JSON array.
   * - `effectiveStart` or `effectiveEnd`: the time in ISO 8601 format with a time zone.
   * - `publishNow`: specifies whether to publish the announcement immediately after creation. If set to true, the announcement is published immediately. Otherwise, it is saved as a draft.
   * 
   * @param request - CreateAnnouncementRequest
   * @returns CreateAnnouncementResponse
   */
  async createAnnouncement(request: $_model.CreateAnnouncementRequest): Promise<$_model.CreateAnnouncementResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAnnouncementWithOptions(request, headers, runtime);
  }

  /**
   * Creates a session.
   * 
   * @param tmpReq - CreateConversationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConversationResponse
   */
  async createConversationWithOptions(tmpReq: $_model.CreateConversationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConversationResponse> {
    tmpReq.validate();
    let request = new $_model.CreateConversationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.operatingObjectName)) {
      request.operatingObjectNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.operatingObjectName, "operatingObjectName", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.metadata)) {
      body["metadata"] = request.metadata;
    }

    if (!$dara.isNull(request.objectId)) {
      body["objectId"] = request.objectId;
    }

    if (!$dara.isNull(request.operatingObjectNameShrink)) {
      body["operatingObjectName"] = request.operatingObjectNameShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConversation",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createConversation`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConversationResponse>(await this.callApi(params, req, runtime), new $_model.CreateConversationResponse({}));
  }

  /**
   * Creates a session.
   * 
   * @param request - CreateConversationRequest
   * @returns CreateConversationResponse
   */
  async createConversation(request: $_model.CreateConversationRequest): Promise<$_model.CreateConversationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConversationWithOptions(request, headers, runtime);
  }

  /**
   * Registers a purely custom organization.
   * 
   * @remarks
   * Registers a purely custom organization to subsequently push the department tree by using syncOrgStructure.
   *     Registration logic:
   *     1. Validates the corpId format (must start with a lowercase letter or digit, be 3 to 64 characters in length, and can contain hyphens).
   *     2. Delegates the registration to OrgSyncAuthorizedService, which performs permission validation and checks for uniqueness within the tenant.
   *     3. Returns the registration result.
   *     Note: Purely custom organizations support only department tree synchronization and do not support member relationship synchronization.
   * 
   * @param request - CreateCustomOrgRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomOrgResponse
   */
  async createCustomOrgWithOptions(request: $_model.CreateCustomOrgRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomOrgResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.corpId)) {
      body["corpId"] = request.corpId;
    }

    if (!$dara.isNull(request.corpName)) {
      body["corpName"] = request.corpName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomOrg",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createCustomOrg`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomOrgResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomOrgResponse({}));
  }

  /**
   * Registers a purely custom organization.
   * 
   * @remarks
   * Registers a purely custom organization to subsequently push the department tree by using syncOrgStructure.
   *     Registration logic:
   *     1. Validates the corpId format (must start with a lowercase letter or digit, be 3 to 64 characters in length, and can contain hyphens).
   *     2. Delegates the registration to OrgSyncAuthorizedService, which performs permission validation and checks for uniqueness within the tenant.
   *     3. Returns the registration result.
   *     Note: Purely custom organizations support only department tree synchronization and do not support member relationship synchronization.
   * 
   * @param request - CreateCustomOrgRequest
   * @returns CreateCustomOrgResponse
   */
  async createCustomOrg(request: $_model.CreateCustomOrgRequest): Promise<$_model.CreateCustomOrgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCustomOrgWithOptions(request, headers, runtime);
  }

  /**
   * Creates a free exploration work item and group topic consistent with the page, and configures digital workers and the visibility scope.
   * 
   * @remarks
   * Creates a free exploration work item and group topic consistent with the page, and configures digital workers and the visibility scope. This operation does not send messages or execute automatically. It is not idempotent. If a timeout occurs, query queryWorkItemFeed first.
   * 
   * @param tmpReq - CreateFreeExplorationWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFreeExplorationWorkItemResponse
   */
  async createFreeExplorationWorkItemWithOptions(tmpReq: $_model.CreateFreeExplorationWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFreeExplorationWorkItemResponse> {
    tmpReq.validate();
    let request = new $_model.CreateFreeExplorationWorkItemShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.agentNames)) {
      request.agentNamesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.agentNames, "agentNames", "json");
    }

    if (!$dara.isNull(tmpReq.memberUserIds)) {
      request.memberUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.memberUserIds, "memberUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentNamesShrink)) {
      body["agentNames"] = request.agentNamesShrink;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.memberUserIdsShrink)) {
      body["memberUserIds"] = request.memberUserIdsShrink;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    if (!$dara.isNull(request.visibility)) {
      body["visibility"] = request.visibility;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFreeExplorationWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createFreeExplorationWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFreeExplorationWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.CreateFreeExplorationWorkItemResponse({}));
  }

  /**
   * Creates a free exploration work item and group topic consistent with the page, and configures digital workers and the visibility scope.
   * 
   * @remarks
   * Creates a free exploration work item and group topic consistent with the page, and configures digital workers and the visibility scope. This operation does not send messages or execute automatically. It is not idempotent. If a timeout occurs, query queryWorkItemFeed first.
   * 
   * @param request - CreateFreeExplorationWorkItemRequest
   * @returns CreateFreeExplorationWorkItemResponse
   */
  async createFreeExplorationWorkItem(request: $_model.CreateFreeExplorationWorkItemRequest): Promise<$_model.CreateFreeExplorationWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createFreeExplorationWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Creates a semantic graph and binds a data source.
   * 
   * @remarks
   * Creates a semantic graph through OpenAPI (synchronously creates a placeholder record with version 0.0.0) and binds a data source upon creation.
   *     Edit content by using the personal draft API, and publish it officially by using the product console.
   *     Business orchestration:
   *     1. Permission check: verifies semantic management permissions for personal tokens and allows deployment or system-level tokens.
   *     2. Synchronously writes an active placeholder record to the database (schemaVersion is fixed to 0.0.0) and binds the data source. This step does not write to history or trigger runtime rebuilding.
   *     3. The graph content is subsequently edited through personal drafts and officially published in the console.
   *     Error codes:
   *     - ERR.GraphSchema.GraphNameInvalid: The graph name is invalid.
   *     - ERR.GraphSchema.GraphNameDuplicated: The graph name already exists.
   *     - ERR.GraphSchema.DisplayNameInvalid: The display name is invalid or duplicated.
   *     - ERR.GraphDataSource.*: The data source does not exist, or it cannot be bound because it is not an RDB type.
   * 
   * @param request - CreateGraphRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGraphResponse
   */
  async createGraphWithOptions(request: $_model.CreateGraphRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGraphResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessProfile)) {
      body["businessProfile"] = request.businessProfile;
    }

    if (!$dara.isNull(request.dataSourceId)) {
      body["dataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGraph",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGraph`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGraphResponse>(await this.callApi(params, req, runtime), new $_model.CreateGraphResponse({}));
  }

  /**
   * Creates a semantic graph and binds a data source.
   * 
   * @remarks
   * Creates a semantic graph through OpenAPI (synchronously creates a placeholder record with version 0.0.0) and binds a data source upon creation.
   *     Edit content by using the personal draft API, and publish it officially by using the product console.
   *     Business orchestration:
   *     1. Permission check: verifies semantic management permissions for personal tokens and allows deployment or system-level tokens.
   *     2. Synchronously writes an active placeholder record to the database (schemaVersion is fixed to 0.0.0) and binds the data source. This step does not write to history or trigger runtime rebuilding.
   *     3. The graph content is subsequently edited through personal drafts and officially published in the console.
   *     Error codes:
   *     - ERR.GraphSchema.GraphNameInvalid: The graph name is invalid.
   *     - ERR.GraphSchema.GraphNameDuplicated: The graph name already exists.
   *     - ERR.GraphSchema.DisplayNameInvalid: The display name is invalid or duplicated.
   *     - ERR.GraphDataSource.*: The data source does not exist, or it cannot be bound because it is not an RDB type.
   * 
   * @param request - CreateGraphRequest
   * @returns CreateGraphResponse
   */
  async createGraph(request: $_model.CreateGraphRequest): Promise<$_model.CreateGraphResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGraphWithOptions(request, headers, runtime);
  }

  /**
   * Creates DingTalk group chat knowledge for a group.
   * 
   * @remarks
   * ## Request description
   * - Connects a specified DingTalk group chat to the group knowledge base that the caller has joined.
   * - The resource type is fixed to ALI_DING, the scope is fixed to GROUP, and the owning user is parsed from the gateway authentication identity.
   * - groupId, chatId, and historyStartTime are required.
   * - You can configure the subsequent synchronization frequency for updateFrequency by using preset or a five-part cron expression.
   * - The server verifies the caller\\"s group member identity, the target group directory permissions, and the uniqueness of the chatId within the scope.
   * 
   * @param tmpReq - CreateGroupAliDingChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupAliDingChatResponse
   */
  async createGroupAliDingChatWithOptions(tmpReq: $_model.CreateGroupAliDingChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupAliDingChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreateGroupAliDingChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateFrequency)) {
      request.updateFrequencyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateFrequency, "updateFrequency", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.chatName)) {
      body["chatName"] = request.chatName;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.historyStartTime)) {
      body["historyStartTime"] = request.historyStartTime;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.updateFrequencyShrink)) {
      body["updateFrequency"] = request.updateFrequencyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupAliDingChat",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupAliDingChat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupAliDingChatResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupAliDingChatResponse({}));
  }

  /**
   * Creates DingTalk group chat knowledge for a group.
   * 
   * @remarks
   * ## Request description
   * - Connects a specified DingTalk group chat to the group knowledge base that the caller has joined.
   * - The resource type is fixed to ALI_DING, the scope is fixed to GROUP, and the owning user is parsed from the gateway authentication identity.
   * - groupId, chatId, and historyStartTime are required.
   * - You can configure the subsequent synchronization frequency for updateFrequency by using preset or a five-part cron expression.
   * - The server verifies the caller\\"s group member identity, the target group directory permissions, and the uniqueness of the chatId within the scope.
   * 
   * @param request - CreateGroupAliDingChatRequest
   * @returns CreateGroupAliDingChatResponse
   */
  async createGroupAliDingChat(request: $_model.CreateGroupAliDingChatRequest): Promise<$_model.CreateGroupAliDingChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupAliDingChatWithOptions(request, headers, runtime);
  }

  /**
   * Imports DingTalk online documents into a collaborative workspace.
   * 
   * @remarks
   * Allows valid members to import documents into the physical directory of a workspace. Uses the fixed ALI_DING/Vacuum channel. You can query the document status after the asynchronous request is accepted.
   * 
   * @param request - CreateGroupAliDingDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupAliDingDocResponse
   */
  async createGroupAliDingDocWithOptions(request: $_model.CreateGroupAliDingDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupAliDingDocResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupAliDingDoc",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupAliDingDoc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupAliDingDocResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupAliDingDocResponse({}));
  }

  /**
   * Imports DingTalk online documents into a collaborative workspace.
   * 
   * @remarks
   * Allows valid members to import documents into the physical directory of a workspace. Uses the fixed ALI_DING/Vacuum channel. You can query the document status after the asynchronous request is accepted.
   * 
   * @param request - CreateGroupAliDingDocRequest
   * @returns CreateGroupAliDingDocResponse
   */
  async createGroupAliDingDoc(request: $_model.CreateGroupAliDingDocRequest): Promise<$_model.CreateGroupAliDingDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupAliDingDocWithOptions(request, headers, runtime);
  }

  /**
   * Creates common DingTalk group chat knowledge for a group.
   * 
   * @remarks
   * ## Request description
   * - Connects a specified common DingTalk group chat to the group knowledge base that the caller has joined.
   * - The resource type is fixed to DINGTALK, the scope is fixed to GROUP, and the owning user is parsed from the gateway authentication identity.
   * - groupId, chatId, and historyStartTime are required.
   * - You can configure the subsequent synchronization frequency for updateFrequency by using a preset or a five-part cron expression.
   * - The server verifies the caller\\"s group member identity and the target group directory permissions. The same group chat can be created as different sources.
   * 
   * @param tmpReq - CreateGroupDingtalkChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupDingtalkChatResponse
   */
  async createGroupDingtalkChatWithOptions(tmpReq: $_model.CreateGroupDingtalkChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupDingtalkChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreateGroupDingtalkChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateFrequency)) {
      request.updateFrequencyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateFrequency, "updateFrequency", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.chatName)) {
      body["chatName"] = request.chatName;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.historyStartTime)) {
      body["historyStartTime"] = request.historyStartTime;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.updateFrequencyShrink)) {
      body["updateFrequency"] = request.updateFrequencyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupDingtalkChat",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupDingtalkChat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupDingtalkChatResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupDingtalkChatResponse({}));
  }

  /**
   * Creates common DingTalk group chat knowledge for a group.
   * 
   * @remarks
   * ## Request description
   * - Connects a specified common DingTalk group chat to the group knowledge base that the caller has joined.
   * - The resource type is fixed to DINGTALK, the scope is fixed to GROUP, and the owning user is parsed from the gateway authentication identity.
   * - groupId, chatId, and historyStartTime are required.
   * - You can configure the subsequent synchronization frequency for updateFrequency by using a preset or a five-part cron expression.
   * - The server verifies the caller\\"s group member identity and the target group directory permissions. The same group chat can be created as different sources.
   * 
   * @param request - CreateGroupDingtalkChatRequest
   * @returns CreateGroupDingtalkChatResponse
   */
  async createGroupDingtalkChat(request: $_model.CreateGroupDingtalkChatRequest): Promise<$_model.CreateGroupDingtalkChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupDingtalkChatWithOptions(request, headers, runtime);
  }

  /**
   * Creates a material directory for a collaboration workspace.
   * 
   * @remarks
   * Valid workspace members can create physical subdirectories. If the parent directory is omitted or set to root, the internal root is used and created lazily on the first attempt. The parent directory must belong to the current workspace.
   * 
   * @param request - CreateGroupDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupDirectoryResponse
   */
  async createGroupDirectoryWithOptions(request: $_model.CreateGroupDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.parentDirectoryId)) {
      body["parentDirectoryId"] = request.parentDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupDirectoryResponse({}));
  }

  /**
   * Creates a material directory for a collaboration workspace.
   * 
   * @remarks
   * Valid workspace members can create physical subdirectories. If the parent directory is omitted or set to root, the internal root is used and created lazily on the first attempt. The parent directory must belong to the current workspace.
   * 
   * @param request - CreateGroupDirectoryRequest
   * @returns CreateGroupDirectoryResponse
   */
  async createGroupDirectory(request: $_model.CreateGroupDirectoryRequest): Promise<$_model.CreateGroupDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Collects Lark group chats to a workspace.
   * 
   * @remarks
   * A trusted platform user acts as a Lark connector user. After workspace authentication is passed, data is collected asynchronously. The frontend queries the actual status by retrieving the details.
   * 
   * @param tmpReq - CreateGroupFeishuChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupFeishuChatResponse
   */
  async createGroupFeishuChatWithOptions(tmpReq: $_model.CreateGroupFeishuChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupFeishuChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreateGroupFeishuChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateFrequency)) {
      request.updateFrequencyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateFrequency, "updateFrequency", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.historyStartTime)) {
      body["historyStartTime"] = request.historyStartTime;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.updateFrequencyShrink)) {
      body["updateFrequency"] = request.updateFrequencyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupFeishuChat",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupFeishuChat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupFeishuChatResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupFeishuChatResponse({}));
  }

  /**
   * Collects Lark group chats to a workspace.
   * 
   * @remarks
   * A trusted platform user acts as a Lark connector user. After workspace authentication is passed, data is collected asynchronously. The frontend queries the actual status by retrieving the details.
   * 
   * @param request - CreateGroupFeishuChatRequest
   * @returns CreateGroupFeishuChatResponse
   */
  async createGroupFeishuChat(request: $_model.CreateGroupFeishuChatRequest): Promise<$_model.CreateGroupFeishuChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupFeishuChatWithOptions(request, headers, runtime);
  }

  /**
   * Creates a group knowledge resource from a single Lark online document by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description\\n\\nFixed to `ONLINE_DOC + FEISHU + GROUP`. `groupId` is required. If `directoryId` is omitted, the root directory of the group knowledge base is used. Group membership and directory write permissions are verified by the backend.
   * 
   * @param tmpReq - CreateGroupFeishuDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupFeishuDocResponse
   */
  async createGroupFeishuDocWithOptions(tmpReq: $_model.CreateGroupFeishuDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupFeishuDocResponse> {
    tmpReq.validate();
    let request = new $_model.CreateGroupFeishuDocShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    if (!$dara.isNull(tmpReq.syncConfig)) {
      request.syncConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.syncConfig, "syncConfig", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.docUrl)) {
      body["docUrl"] = request.docUrl;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.syncConfigShrink)) {
      body["syncConfig"] = request.syncConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupFeishuDoc",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupFeishuDoc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupFeishuDocResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupFeishuDocResponse({}));
  }

  /**
   * Creates a group knowledge resource from a single Lark online document by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description\\n\\nFixed to `ONLINE_DOC + FEISHU + GROUP`. `groupId` is required. If `directoryId` is omitted, the root directory of the group knowledge base is used. Group membership and directory write permissions are verified by the backend.
   * 
   * @param request - CreateGroupFeishuDocRequest
   * @returns CreateGroupFeishuDocResponse
   */
  async createGroupFeishuDoc(request: $_model.CreateGroupFeishuDocRequest): Promise<$_model.CreateGroupFeishuDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupFeishuDocWithOptions(request, headers, runtime);
  }

  /**
   * Upload a local file to a collaboration space
   * 
   * @remarks
   * First use getSourceUploadSignature to complete a local file PUT, then submit the fileRecordId of the current tenant\\"s own SOURCE/OSS. The file path and name are read by the server and fixed as FILE/LOCAL/GROUP. Writable members can write to the physical directory of the space; when directoryId is omitted or set to root, the space root is used. Returns the creation result; subsequent parsing status requires a query.
   * 
   * @param request - CreateGroupFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupFileResponse
   */
  async createGroupFileWithOptions(request: $_model.CreateGroupFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.fileRecordId)) {
      body["fileRecordId"] = request.fileRecordId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupFileResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupFileResponse({}));
  }

  /**
   * Upload a local file to a collaboration space
   * 
   * @remarks
   * First use getSourceUploadSignature to complete a local file PUT, then submit the fileRecordId of the current tenant\\"s own SOURCE/OSS. The file path and name are read by the server and fixed as FILE/LOCAL/GROUP. Writable members can write to the physical directory of the space; when directoryId is omitted or set to root, the space root is used. Returns the creation result; subsequent parsing status requires a query.
   * 
   * @param request - CreateGroupFileRequest
   * @returns CreateGroupFileResponse
   */
  async createGroupFile(request: $_model.CreateGroupFileRequest): Promise<$_model.CreateGroupFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupFileWithOptions(request, headers, runtime);
  }

  /**
   * Collects a public web page into a collaborative workspace.
   * 
   * @remarks
   * Allows valid members to collect web pages into a physical directory of the workspace. The resource type is fixed to PUBLIC_URL or GROUP. Use the getGroupSource operation to query the backend status.
   * 
   * @param request - CreateGroupPublicUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupPublicUrlResponse
   */
  async createGroupPublicUrlWithOptions(request: $_model.CreateGroupPublicUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupPublicUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.originalUrl)) {
      body["originalUrl"] = request.originalUrl;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupPublicUrl",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupPublicUrl`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupPublicUrlResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupPublicUrlResponse({}));
  }

  /**
   * Collects a public web page into a collaborative workspace.
   * 
   * @remarks
   * Allows valid members to collect web pages into a physical directory of the workspace. The resource type is fixed to PUBLIC_URL or GROUP. Use the getGroupSource operation to query the backend status.
   * 
   * @param request - CreateGroupPublicUrlRequest
   * @returns CreateGroupPublicUrlResponse
   */
  async createGroupPublicUrl(request: $_model.CreateGroupPublicUrlRequest): Promise<$_model.CreateGroupPublicUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupPublicUrlWithOptions(request, headers, runtime);
  }

  /**
   * Uploads plain text to a collaboration workspace.
   * 
   * @remarks
   * Allows valid workspace members to upload plain text to a physical directory. The type is fixed to TEXT or GROUP. If directoryId or root is omitted, the workspace root is resolved. The body and final name follow the provider processing rules. The response returns the actual status and real directory, which does not indicate that the resolution is complete.
   * 
   * @param request - CreateGroupTextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupTextResponse
   */
  async createGroupTextWithOptions(request: $_model.CreateGroupTextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupTextResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.textContent)) {
      body["textContent"] = request.textContent;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupText",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createGroupText`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupTextResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupTextResponse({}));
  }

  /**
   * Uploads plain text to a collaboration workspace.
   * 
   * @remarks
   * Allows valid workspace members to upload plain text to a physical directory. The type is fixed to TEXT or GROUP. If directoryId or root is omitted, the workspace root is resolved. The body and final name follow the provider processing rules. The response returns the actual status and real directory, which does not indicate that the resolution is complete.
   * 
   * @param request - CreateGroupTextRequest
   * @returns CreateGroupTextResponse
   */
  async createGroupText(request: $_model.CreateGroupTextRequest): Promise<$_model.CreateGroupTextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createGroupTextWithOptions(request, headers, runtime);
  }

  /**
   * Uploads an AliDing online document to an enterprise knowledge base. Management permissions are required.
   * 
   * @remarks
   * ## Operation description
   * - Adds an AliDing online document to a specified enterprise knowledge base.
   * - The caller must have the `DEVELOPMENT_KB_MANAGE` feature permission.
   * - The `source_type` parameter is fixed to `ONLINE_DOC`, `platform` is fixed to `ALI_DING`, and `scope` is fixed to `TENANT`.
   * - If `directoryId` is not provided, the document is bound to the root directory of the current digital employee by default. If provided, it must be a valid directory ID under the current tenant.
   * - The `filePublicUrl` parameter is required and specifies the public access URL of the AliDing online document to be uploaded.
   * - Optional parameters include `operatingObjectName` (digital employee name), `description` (resource description), `knowledgeId` (knowledge base ID), and `sourceTags` (resource tags).
   * - A successful response returns information about the newly created resource, such as `sourceId`, `name`, `status`, `directoryId`, and creation time.
   * 
   * @param request - CreateKnowledgeBaseAliDingDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseAliDingDocResponse
   */
  async createKnowledgeBaseAliDingDocWithOptions(request: $_model.CreateKnowledgeBaseAliDingDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseAliDingDocResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.knowledgeId)) {
      body["knowledgeId"] = request.knowledgeId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBaseAliDingDoc",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBaseAlidingDoc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseAliDingDocResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseAliDingDocResponse({}));
  }

  /**
   * Uploads an AliDing online document to an enterprise knowledge base. Management permissions are required.
   * 
   * @remarks
   * ## Operation description
   * - Adds an AliDing online document to a specified enterprise knowledge base.
   * - The caller must have the `DEVELOPMENT_KB_MANAGE` feature permission.
   * - The `source_type` parameter is fixed to `ONLINE_DOC`, `platform` is fixed to `ALI_DING`, and `scope` is fixed to `TENANT`.
   * - If `directoryId` is not provided, the document is bound to the root directory of the current digital employee by default. If provided, it must be a valid directory ID under the current tenant.
   * - The `filePublicUrl` parameter is required and specifies the public access URL of the AliDing online document to be uploaded.
   * - Optional parameters include `operatingObjectName` (digital employee name), `description` (resource description), `knowledgeId` (knowledge base ID), and `sourceTags` (resource tags).
   * - A successful response returns information about the newly created resource, such as `sourceId`, `name`, `status`, `directoryId`, and creation time.
   * 
   * @param request - CreateKnowledgeBaseAliDingDocRequest
   * @returns CreateKnowledgeBaseAliDingDocResponse
   */
  async createKnowledgeBaseAliDingDoc(request: $_model.CreateKnowledgeBaseAliDingDocRequest): Promise<$_model.CreateKnowledgeBaseAliDingDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseAliDingDocWithOptions(request, headers, runtime);
  }

  /**
   * Creates a new category directory in the enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation allows users with the `DEVELOPMENT_KB_MANAGE` permission to create a new category for the enterprise knowledge base.
   * - You can specify a parent category ID during creation. If not specified, the new category is mounted directly under the root directory of the enterprise knowledge base.
   * - The system automatically checks for issues such as name conflicts and directory depth limits.
   * - The `tenant_id` and `user_id` are obtained only through the authenticated identity. Even if provided in the request body, they are ignored.
   * - Ensure that the provided `parentDirectoryId`, if any, belongs to the current tenant.
   * 
   * @param request - CreateKnowledgeBaseDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseDirectoryResponse
   */
  async createKnowledgeBaseDirectoryWithOptions(request: $_model.CreateKnowledgeBaseDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.parentDirectoryId)) {
      body["parentDirectoryId"] = request.parentDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBaseDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBaseDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseDirectoryResponse({}));
  }

  /**
   * Creates a new category directory in the enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation allows users with the `DEVELOPMENT_KB_MANAGE` permission to create a new category for the enterprise knowledge base.
   * - You can specify a parent category ID during creation. If not specified, the new category is mounted directly under the root directory of the enterprise knowledge base.
   * - The system automatically checks for issues such as name conflicts and directory depth limits.
   * - The `tenant_id` and `user_id` are obtained only through the authenticated identity. Even if provided in the request body, they are ignored.
   * - Ensure that the provided `parentDirectoryId`, if any, belongs to the current tenant.
   * 
   * @param request - CreateKnowledgeBaseDirectoryRequest
   * @returns CreateKnowledgeBaseDirectoryResponse
   */
  async createKnowledgeBaseDirectory(request: $_model.CreateKnowledgeBaseDirectoryRequest): Promise<$_model.CreateKnowledgeBaseDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Creates a single Lark online document in the enterprise knowledge base by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description\\n\\nFixed to `ONLINE_DOC + FEISHU + TENANT`. `directoryId` is required. To invoke this operation, you must have the enterprise knowledge base feature permissions and the knowledge base management permissions for the target knowledge base.
   * 
   * @param tmpReq - CreateKnowledgeBaseFeishuDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseFeishuDocResponse
   */
  async createKnowledgeBaseFeishuDocWithOptions(tmpReq: $_model.CreateKnowledgeBaseFeishuDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseFeishuDocResponse> {
    tmpReq.validate();
    let request = new $_model.CreateKnowledgeBaseFeishuDocShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    if (!$dara.isNull(tmpReq.syncConfig)) {
      request.syncConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.syncConfig, "syncConfig", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.docUrl)) {
      body["docUrl"] = request.docUrl;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.syncConfigShrink)) {
      body["syncConfig"] = request.syncConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBaseFeishuDoc",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBaseFeishuDoc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseFeishuDocResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseFeishuDocResponse({}));
  }

  /**
   * Creates a single Lark online document in the enterprise knowledge base by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description\\n\\nFixed to `ONLINE_DOC + FEISHU + TENANT`. `directoryId` is required. To invoke this operation, you must have the enterprise knowledge base feature permissions and the knowledge base management permissions for the target knowledge base.
   * 
   * @param request - CreateKnowledgeBaseFeishuDocRequest
   * @returns CreateKnowledgeBaseFeishuDocResponse
   */
  async createKnowledgeBaseFeishuDoc(request: $_model.CreateKnowledgeBaseFeishuDocRequest): Promise<$_model.CreateKnowledgeBaseFeishuDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseFeishuDocWithOptions(request, headers, runtime);
  }

  /**
   * Uploads a specified file to the enterprise knowledge base. Management permissions are required.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads a file to the enterprise knowledge base.
   * - You must have the DEVELOPMENT_KB_MANAGE feature permission to call this API operation.
   * - When uploading a file, you must provide the Object Storage Service (OSS) persistence URL of the file (filePath).
   * - Optional parameters include the public access URL and the original file name to improve the completeness of the file information.
   * - If directoryId is specified, the file is placed in the specified directory of the enterprise knowledge base. Otherwise, the file is bound to the default root directory of the current digital employee.
   * - You can use sourceTags to add tags to resources for subsequent management and retrieval.
   * - This operation triggers billing for unstructured data parsing (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param request - CreateKnowledgeBaseFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseFileResponse
   */
  async createKnowledgeBaseFileWithOptions(request: $_model.CreateKnowledgeBaseFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.fileExt)) {
      body["fileExt"] = request.fileExt;
    }

    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.filePath)) {
      body["filePath"] = request.filePath;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.fileRecordId)) {
      body["fileRecordId"] = request.fileRecordId;
    }

    if (!$dara.isNull(request.knowledgeId)) {
      body["knowledgeId"] = request.knowledgeId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBaseFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBaseFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseFileResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseFileResponse({}));
  }

  /**
   * Uploads a specified file to the enterprise knowledge base. Management permissions are required.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads a file to the enterprise knowledge base.
   * - You must have the DEVELOPMENT_KB_MANAGE feature permission to call this API operation.
   * - When uploading a file, you must provide the Object Storage Service (OSS) persistence URL of the file (filePath).
   * - Optional parameters include the public access URL and the original file name to improve the completeness of the file information.
   * - If directoryId is specified, the file is placed in the specified directory of the enterprise knowledge base. Otherwise, the file is bound to the default root directory of the current digital employee.
   * - You can use sourceTags to add tags to resources for subsequent management and retrieval.
   * - This operation triggers billing for unstructured data parsing (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param request - CreateKnowledgeBaseFileRequest
   * @returns CreateKnowledgeBaseFileResponse
   */
  async createKnowledgeBaseFile(request: $_model.CreateKnowledgeBaseFileRequest): Promise<$_model.CreateKnowledgeBaseFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseFileWithOptions(request, headers, runtime);
  }

  /**
   * Collects a single public web page into the enterprise knowledge base of the current user.
   * 
   * @remarks
   * ## Request description\\n\\nThe PUBLIC_URL + TENANT combination is fixed, and the user is determined by the trusted OpenAPI identity. A successful creation only indicates that the request is accepted. Invoke getKnowledgeBaseSource to query the background collection status. directoryId is required, and the caller must have knowledge base management permissions on the target knowledge base.
   * 
   * @param request - CreateKnowledgeBasePublicUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBasePublicUrlResponse
   */
  async createKnowledgeBasePublicUrlWithOptions(request: $_model.CreateKnowledgeBasePublicUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBasePublicUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.originalUrl)) {
      body["originalUrl"] = request.originalUrl;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBasePublicUrl",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBasePublicUrl`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBasePublicUrlResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBasePublicUrlResponse({}));
  }

  /**
   * Collects a single public web page into the enterprise knowledge base of the current user.
   * 
   * @remarks
   * ## Request description\\n\\nThe PUBLIC_URL + TENANT combination is fixed, and the user is determined by the trusted OpenAPI identity. A successful creation only indicates that the request is accepted. Invoke getKnowledgeBaseSource to query the background collection status. directoryId is required, and the caller must have knowledge base management permissions on the target knowledge base.
   * 
   * @param request - CreateKnowledgeBasePublicUrlRequest
   * @returns CreateKnowledgeBasePublicUrlResponse
   */
  async createKnowledgeBasePublicUrl(request: $_model.CreateKnowledgeBasePublicUrlRequest): Promise<$_model.CreateKnowledgeBasePublicUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBasePublicUrlWithOptions(request, headers, runtime);
  }

  /**
   * Adds plain text content to a specified enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This API operation uploads plain text information to an enterprise knowledge base. The caller must have the corresponding management permissions.
   * - The `textContent` field is required and specifies the plain text content to be uploaded.
   * - Optional parameters include the digital employee name (`operatingObjectName`) and resource description (`description`), which allow you to customize more details.
   * - If `directoryId` is provided, the uploaded text is attached to the specified knowledge base folder. If it is not provided, the text is attached to the root folder of the current digital employee by default.
   * - You can use `sourceTags` to label resources for subsequent management and to retrieve them.
   * - Before you invoke this operation, ensure that the method used to authenticate your identity (AK, BearerToken, or APP authentication) is correctly configured and that you have the `DEVELOPMENT_KB_MANAGE` permission.
   * 
   * @param request - CreateKnowledgeBaseTextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseTextResponse
   */
  async createKnowledgeBaseTextWithOptions(request: $_model.CreateKnowledgeBaseTextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseTextResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.knowledgeId)) {
      body["knowledgeId"] = request.knowledgeId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.textContent)) {
      body["textContent"] = request.textContent;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBaseText",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBaseText`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseTextResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseTextResponse({}));
  }

  /**
   * Adds plain text content to a specified enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This API operation uploads plain text information to an enterprise knowledge base. The caller must have the corresponding management permissions.
   * - The `textContent` field is required and specifies the plain text content to be uploaded.
   * - Optional parameters include the digital employee name (`operatingObjectName`) and resource description (`description`), which allow you to customize more details.
   * - If `directoryId` is provided, the uploaded text is attached to the specified knowledge base folder. If it is not provided, the text is attached to the root folder of the current digital employee by default.
   * - You can use `sourceTags` to label resources for subsequent management and to retrieve them.
   * - Before you invoke this operation, ensure that the method used to authenticate your identity (AK, BearerToken, or APP authentication) is correctly configured and that you have the `DEVELOPMENT_KB_MANAGE` permission.
   * 
   * @param request - CreateKnowledgeBaseTextRequest
   * @returns CreateKnowledgeBaseTextResponse
   */
  async createKnowledgeBaseText(request: $_model.CreateKnowledgeBaseTextRequest): Promise<$_model.CreateKnowledgeBaseTextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseTextWithOptions(request, headers, runtime);
  }

  /**
   * Creates an offline recording in an enterprise knowledge base.
   * 
   * @remarks
   * Creates an uploaded recording as an offline meeting resource in an enterprise knowledge base. The sourceType is fixed to VOICE_MEETING, the scope is fixed to TENANT, and the meeting mode is fixed to OFFLINE. You must specify the target enterprise knowledge base directory directoryId and have administrative permissions for the knowledge base. Personal directories, collaborative workspace directories, and directories of other tenants cannot be used as targets. Call GetSourceUploadSignature with scope=knowledge and PUT the file first, and then pass the returned fileUrl. OSS object keys supported by existing recording services are also compatible. The API itself does not transmit audio binaries. This API reuses the internal offline recording storage, metering and billing, and background transcription pipelines. The resource status returned upon creation does not indicate that transcription is complete. During the creation phase, a transcription task is submitted and the media duration is synchronously detected. The gateway timeout is 300,000 milliseconds. This API does not provide an idempotency key. If a request times out or the connection is disconnected, query the target knowledge base first to confirm whether the resource has been created to avoid duplicate resources or duplicate billing caused by direct retries. The identity is obtained from the unified authentication chain. Specifying the tenant, user, scope, sourceType, or settings in the request body is not accepted.
   * 
   * @param request - CreateKnowledgeBaseVoiceMeetingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKnowledgeBaseVoiceMeetingResponse
   */
  async createKnowledgeBaseVoiceMeetingWithOptions(request: $_model.CreateKnowledgeBaseVoiceMeetingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKnowledgeBaseVoiceMeetingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["fileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKnowledgeBaseVoiceMeeting",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createKnowledgeBaseVoiceMeeting`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKnowledgeBaseVoiceMeetingResponse>(await this.callApi(params, req, runtime), new $_model.CreateKnowledgeBaseVoiceMeetingResponse({}));
  }

  /**
   * Creates an offline recording in an enterprise knowledge base.
   * 
   * @remarks
   * Creates an uploaded recording as an offline meeting resource in an enterprise knowledge base. The sourceType is fixed to VOICE_MEETING, the scope is fixed to TENANT, and the meeting mode is fixed to OFFLINE. You must specify the target enterprise knowledge base directory directoryId and have administrative permissions for the knowledge base. Personal directories, collaborative workspace directories, and directories of other tenants cannot be used as targets. Call GetSourceUploadSignature with scope=knowledge and PUT the file first, and then pass the returned fileUrl. OSS object keys supported by existing recording services are also compatible. The API itself does not transmit audio binaries. This API reuses the internal offline recording storage, metering and billing, and background transcription pipelines. The resource status returned upon creation does not indicate that transcription is complete. During the creation phase, a transcription task is submitted and the media duration is synchronously detected. The gateway timeout is 300,000 milliseconds. This API does not provide an idempotency key. If a request times out or the connection is disconnected, query the target knowledge base first to confirm whether the resource has been created to avoid duplicate resources or duplicate billing caused by direct retries. The identity is obtained from the unified authentication chain. Specifying the tenant, user, scope, sourceType, or settings in the request body is not accepted.
   * 
   * @param request - CreateKnowledgeBaseVoiceMeetingRequest
   * @returns CreateKnowledgeBaseVoiceMeetingResponse
   */
  async createKnowledgeBaseVoiceMeeting(request: $_model.CreateKnowledgeBaseVoiceMeetingRequest): Promise<$_model.CreateKnowledgeBaseVoiceMeetingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createKnowledgeBaseVoiceMeetingWithOptions(request, headers, runtime);
  }

  /**
   * Creates personal knowledge from a DingTalk group chat.
   * 
   * @remarks
   * ## Request description
   * - Integrates a specified DingTalk group chat into the personal knowledge base of the current user.
   * - The resource type is fixed to ALI_DING, the scope is fixed to PERSONAL, and the owning user is parsed from the gateway authentication identity.
   * - historyStartTime is required and supports the YYYY-MM-DD or YYYY-MM-DD HH:MM:SS format.
   * - updateFrequency can be configured with a preset or a five-part cron expression for subsequent synchronization frequency.
   * - chatId must be unique within the target personal scope.
   * 
   * @param tmpReq - CreatePersonalAliDingChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalAliDingChatResponse
   */
  async createPersonalAliDingChatWithOptions(tmpReq: $_model.CreatePersonalAliDingChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalAliDingChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePersonalAliDingChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateFrequency)) {
      request.updateFrequencyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateFrequency, "updateFrequency", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.chatName)) {
      body["chatName"] = request.chatName;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.historyStartTime)) {
      body["historyStartTime"] = request.historyStartTime;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.updateFrequencyShrink)) {
      body["updateFrequency"] = request.updateFrequencyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalAliDingChat",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalAliDingChat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalAliDingChatResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalAliDingChatResponse({}));
  }

  /**
   * Creates personal knowledge from a DingTalk group chat.
   * 
   * @remarks
   * ## Request description
   * - Integrates a specified DingTalk group chat into the personal knowledge base of the current user.
   * - The resource type is fixed to ALI_DING, the scope is fixed to PERSONAL, and the owning user is parsed from the gateway authentication identity.
   * - historyStartTime is required and supports the YYYY-MM-DD or YYYY-MM-DD HH:MM:SS format.
   * - updateFrequency can be configured with a preset or a five-part cron expression for subsequent synchronization frequency.
   * - chatId must be unique within the target personal scope.
   * 
   * @param request - CreatePersonalAliDingChatRequest
   * @returns CreatePersonalAliDingChatResponse
   */
  async createPersonalAliDingChat(request: $_model.CreatePersonalAliDingChatRequest): Promise<$_model.CreatePersonalAliDingChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalAliDingChatWithOptions(request, headers, runtime);
  }

  /**
   * Uploads DingTalk meeting files to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload DingTalk meeting materials, such as audio and video files and Shanji links, to the "My Resources" section of a specified digital employee.
   * - The `source_type` is fixed to `ALI_DING_MEETING`, and the `scope` is fixed to `PERSONAL`.
   * - You must provide a public audio and video OSS URL (`ossUrl`) and the original Shanji link (`shanjiUrl`).
   * - Optionally, you can specify the target personal directory ID (`directoryId`). If not specified, the files are automatically bound to the default root directory of the current digital employee.
   * - You can add a resource description (`description`) and meeting notes (`notes`). The meeting notes can be used for auxiliary analysis.
   * - This operation requires appropriate authentication. It supports one of the following three authentication methods: AK, BearerToken, and APP.
   * 
   * @param request - CreatePersonalAliDingMeetingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalAliDingMeetingResponse
   */
  async createPersonalAliDingMeetingWithOptions(request: $_model.CreatePersonalAliDingMeetingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalAliDingMeetingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.shanjiUrl)) {
      body["shanjiUrl"] = request.shanjiUrl;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalAliDingMeeting",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalAliDingMeeting`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalAliDingMeetingResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalAliDingMeetingResponse({}));
  }

  /**
   * Uploads DingTalk meeting files to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload DingTalk meeting materials, such as audio and video files and Shanji links, to the "My Resources" section of a specified digital employee.
   * - The `source_type` is fixed to `ALI_DING_MEETING`, and the `scope` is fixed to `PERSONAL`.
   * - You must provide a public audio and video OSS URL (`ossUrl`) and the original Shanji link (`shanjiUrl`).
   * - Optionally, you can specify the target personal directory ID (`directoryId`). If not specified, the files are automatically bound to the default root directory of the current digital employee.
   * - You can add a resource description (`description`) and meeting notes (`notes`). The meeting notes can be used for auxiliary analysis.
   * - This operation requires appropriate authentication. It supports one of the following three authentication methods: AK, BearerToken, and APP.
   * 
   * @param request - CreatePersonalAliDingMeetingRequest
   * @returns CreatePersonalAliDingMeetingResponse
   */
  async createPersonalAliDingMeeting(request: $_model.CreatePersonalAliDingMeetingRequest): Promise<$_model.CreatePersonalAliDingMeetingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalAliDingMeetingWithOptions(request, headers, runtime);
  }

  /**
   * Uploads a DingTalk online document to the personal resources of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API is used to add a DingTalk online document to My Resources of a specified digital employee.
   * - Fixed parameters include `source_type=ONLINE_DOC`, `platform=ALI_DING`, and `scope=PERSONAL`.
   * - If `directoryId` is not provided, the document is attached to the root folder of the current digital employee by default. If it is provided, make sure that the folder belongs to the current user and exists under the current digital employee.
   * - When you invoke the API, metering is started and logs of Related operations are recorded.
   * - For security purposes, `tenant_id` and `user_id` are obtained only from the authentication identity. The values of these fields provided by the caller are ignored.
   * - If any validation fails or the system fails to execute the request, an exception is thrown through the service, which is transformed into a POP error code and returned to the caller.
   * 
   * @param request - CreatePersonalAlidingDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalAlidingDocResponse
   */
  async createPersonalAlidingDocWithOptions(request: $_model.CreatePersonalAlidingDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalAlidingDocResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalAlidingDoc",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalAliDingDoc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalAlidingDocResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalAlidingDocResponse({}));
  }

  /**
   * Uploads a DingTalk online document to the personal resources of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API is used to add a DingTalk online document to My Resources of a specified digital employee.
   * - Fixed parameters include `source_type=ONLINE_DOC`, `platform=ALI_DING`, and `scope=PERSONAL`.
   * - If `directoryId` is not provided, the document is attached to the root folder of the current digital employee by default. If it is provided, make sure that the folder belongs to the current user and exists under the current digital employee.
   * - When you invoke the API, metering is started and logs of Related operations are recorded.
   * - For security purposes, `tenant_id` and `user_id` are obtained only from the authentication identity. The values of these fields provided by the caller are ignored.
   * - If any validation fails or the system fails to execute the request, an exception is thrown through the service, which is transformed into a POP error code and returned to the caller.
   * 
   * @param request - CreatePersonalAlidingDocRequest
   * @returns CreatePersonalAlidingDocResponse
   */
  async createPersonalAlidingDoc(request: $_model.CreatePersonalAlidingDocRequest): Promise<$_model.CreatePersonalAlidingDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalAlidingDocWithOptions(request, headers, runtime);
  }

  /**
   * Adds the overall DingTalk knowledge base to the personal resources of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API creates a DingTalk knowledge base and mounts it to the personal resource directory of a specified digital employee.
   * - The `platform` parameter is fixed to `ALI_DING`, and the `directory_type` parameter is fixed to `PERSONAL`.
   * - If `directoryId` is provided, the system verifies whether the directory exists, belongs to the current tenant, and is of the personal type.
   * - During creation, the root directory of the knowledge base is initialized with the status set to `RUNNING`. Background tasks are dispatched based on the provided synchronization configuration to pull the remote directory tree and create child nodes.
   * - For security purposes, `tenant_id` and `user_id` are obtained only from the authenticated identity. These fields in the request body are ignored.
   * - The synchronization configuration is optional. If enabled, a cron expression must be provided. If not provided or disabled, scheduled synchronization is not performed by default.
   * - The knowledge base name can be customized. If not provided, it is automatically populated after background synchronization.
   * - Multi-value object binding is supported. Related information is serialized and stored in the knowledge base metadata.
   * 
   * @param tmpReq - CreatePersonalAlidingKnowledgeBaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalAlidingKnowledgeBaseResponse
   */
  async createPersonalAlidingKnowledgeBaseWithOptions(tmpReq: $_model.CreatePersonalAlidingKnowledgeBaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalAlidingKnowledgeBaseResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePersonalAlidingKnowledgeBaseShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    if (!$dara.isNull(tmpReq.syncConfig)) {
      request.syncConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.syncConfig, "syncConfig", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.kbName)) {
      body["kbName"] = request.kbName;
    }

    if (!$dara.isNull(request.kbUrl)) {
      body["kbUrl"] = request.kbUrl;
    }

    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.syncConfigShrink)) {
      body["syncConfig"] = request.syncConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalAlidingKnowledgeBase",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalAliDingKnowledgeBase`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalAlidingKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalAlidingKnowledgeBaseResponse({}));
  }

  /**
   * Adds the overall DingTalk knowledge base to the personal resources of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API creates a DingTalk knowledge base and mounts it to the personal resource directory of a specified digital employee.
   * - The `platform` parameter is fixed to `ALI_DING`, and the `directory_type` parameter is fixed to `PERSONAL`.
   * - If `directoryId` is provided, the system verifies whether the directory exists, belongs to the current tenant, and is of the personal type.
   * - During creation, the root directory of the knowledge base is initialized with the status set to `RUNNING`. Background tasks are dispatched based on the provided synchronization configuration to pull the remote directory tree and create child nodes.
   * - For security purposes, `tenant_id` and `user_id` are obtained only from the authenticated identity. These fields in the request body are ignored.
   * - The synchronization configuration is optional. If enabled, a cron expression must be provided. If not provided or disabled, scheduled synchronization is not performed by default.
   * - The knowledge base name can be customized. If not provided, it is automatically populated after background synchronization.
   * - Multi-value object binding is supported. Related information is serialized and stored in the knowledge base metadata.
   * 
   * @param request - CreatePersonalAlidingKnowledgeBaseRequest
   * @returns CreatePersonalAlidingKnowledgeBaseResponse
   */
  async createPersonalAlidingKnowledgeBase(request: $_model.CreatePersonalAlidingKnowledgeBaseRequest): Promise<$_model.CreatePersonalAlidingKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalAlidingKnowledgeBaseWithOptions(request, headers, runtime);
  }

  /**
   * Creates personal knowledge for a regular DingTalk group chat.
   * 
   * @remarks
   * ## Request description
   * - Integrates a specified regular DingTalk group chat into the personal knowledge base of the current user.
   * - The resource type is fixed to DINGTALK, the scope is fixed to PERSONAL, and the owning user is parsed from the gateway authentication identity.
   * - historyStartTime is required and supports the YYYY-MM-DD or YYYY-MM-DD HH:MM:SS format.
   * - updateFrequency can be configured with a preset or a five-part cron expression for the subsequent synchronization frequency.
   * - The same group chat can be created as different sources, and each source is isolated by sourceId.
   * 
   * @param tmpReq - CreatePersonalDingtalkChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalDingtalkChatResponse
   */
  async createPersonalDingtalkChatWithOptions(tmpReq: $_model.CreatePersonalDingtalkChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalDingtalkChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePersonalDingtalkChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateFrequency)) {
      request.updateFrequencyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateFrequency, "updateFrequency", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.chatName)) {
      body["chatName"] = request.chatName;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.historyStartTime)) {
      body["historyStartTime"] = request.historyStartTime;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.updateFrequencyShrink)) {
      body["updateFrequency"] = request.updateFrequencyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalDingtalkChat",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalDingtalkChat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalDingtalkChatResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalDingtalkChatResponse({}));
  }

  /**
   * Creates personal knowledge for a regular DingTalk group chat.
   * 
   * @remarks
   * ## Request description
   * - Integrates a specified regular DingTalk group chat into the personal knowledge base of the current user.
   * - The resource type is fixed to DINGTALK, the scope is fixed to PERSONAL, and the owning user is parsed from the gateway authentication identity.
   * - historyStartTime is required and supports the YYYY-MM-DD or YYYY-MM-DD HH:MM:SS format.
   * - updateFrequency can be configured with a preset or a five-part cron expression for the subsequent synchronization frequency.
   * - The same group chat can be created as different sources, and each source is isolated by sourceId.
   * 
   * @param request - CreatePersonalDingtalkChatRequest
   * @returns CreatePersonalDingtalkChatResponse
   */
  async createPersonalDingtalkChat(request: $_model.CreatePersonalDingtalkChatRequest): Promise<$_model.CreatePersonalDingtalkChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalDingtalkChatWithOptions(request, headers, runtime);
  }

  /**
   * Uploads a DingTalk meeting to the personal resource library of the current digital worker.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads a DingTalk meeting as a resource to the My Resources section of a specified digital worker.
   * - The source_type parameter is fixed to DINGTALK_MEETING, and the scope parameter is fixed to PERSONAL.
   * - If credentialId is not provided, the system default configurations are used.
   * - If directoryId is not specified, the resource is automatically attached to the default root folder of the current digital worker. If specified, it must be an existing personal folder of the invoker under the digital worker.
   * - The optional parameters description and notes are used to describe the resource and record meeting notes, respectively. The notes parameter is used for auxiliary analysis.
   * 
   * @deprecated OpenAPI CreatePersonalDingtalkMeeting is deprecated
   * 
   * @param request - CreatePersonalDingtalkMeetingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalDingtalkMeetingResponse
   */
  async createPersonalDingtalkMeetingWithOptions(request: $_model.CreatePersonalDingtalkMeetingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalDingtalkMeetingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.credentialId)) {
      body["credentialId"] = request.credentialId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.roomCode)) {
      body["roomCode"] = request.roomCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalDingtalkMeeting",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalDingtalkMeeting`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalDingtalkMeetingResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalDingtalkMeetingResponse({}));
  }

  /**
   * Uploads a DingTalk meeting to the personal resource library of the current digital worker.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads a DingTalk meeting as a resource to the My Resources section of a specified digital worker.
   * - The source_type parameter is fixed to DINGTALK_MEETING, and the scope parameter is fixed to PERSONAL.
   * - If credentialId is not provided, the system default configurations are used.
   * - If directoryId is not specified, the resource is automatically attached to the default root folder of the current digital worker. If specified, it must be an existing personal folder of the invoker under the digital worker.
   * - The optional parameters description and notes are used to describe the resource and record meeting notes, respectively. The notes parameter is used for auxiliary analysis.
   * 
   * @deprecated OpenAPI CreatePersonalDingtalkMeeting is deprecated
   * 
   * @param request - CreatePersonalDingtalkMeetingRequest
   * @returns CreatePersonalDingtalkMeetingResponse
   */
  // Deprecated
  async createPersonalDingtalkMeeting(request: $_model.CreatePersonalDingtalkMeetingRequest): Promise<$_model.CreatePersonalDingtalkMeetingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalDingtalkMeetingWithOptions(request, headers, runtime);
  }

  /**
   * Uploads a meeting to the personal knowledge base of the current user by using a standard DingTalk Minutes URL.
   * 
   * @remarks
   * ## Request description
   * - This API creates a meeting resource by using a standard DingTalk Minutes link. The collection method is fixed to the DWS corresponding to personal OAuth.
   * - `source_type` is fixed to `DINGTALK_MEETING`, and `scope` is fixed to `PERSONAL`.
   * - You must provide a standard DingTalk Minutes link or taskUuid (`shanjiUrl`).
   * - You can optionally specify the target personal folder ID (`directoryId`). If not specified, the default root folder of the current digital employee is used.
   * - You can add a resource description (`description`) and meeting notes (`notes`).
   * - This operation supports one of the following three authentication methods: AK, BearerToken, and APP.
   * 
   * @param request - CreatePersonalDingtalkMinutesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalDingtalkMinutesResponse
   */
  async createPersonalDingtalkMinutesWithOptions(request: $_model.CreatePersonalDingtalkMinutesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalDingtalkMinutesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.shanjiUrl)) {
      body["shanjiUrl"] = request.shanjiUrl;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalDingtalkMinutes",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalDingtalkMinutes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalDingtalkMinutesResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalDingtalkMinutesResponse({}));
  }

  /**
   * Uploads a meeting to the personal knowledge base of the current user by using a standard DingTalk Minutes URL.
   * 
   * @remarks
   * ## Request description
   * - This API creates a meeting resource by using a standard DingTalk Minutes link. The collection method is fixed to the DWS corresponding to personal OAuth.
   * - `source_type` is fixed to `DINGTALK_MEETING`, and `scope` is fixed to `PERSONAL`.
   * - You must provide a standard DingTalk Minutes link or taskUuid (`shanjiUrl`).
   * - You can optionally specify the target personal folder ID (`directoryId`). If not specified, the default root folder of the current digital employee is used.
   * - You can add a resource description (`description`) and meeting notes (`notes`).
   * - This operation supports one of the following three authentication methods: AK, BearerToken, and APP.
   * 
   * @param request - CreatePersonalDingtalkMinutesRequest
   * @returns CreatePersonalDingtalkMinutesResponse
   */
  async createPersonalDingtalkMinutes(request: $_model.CreatePersonalDingtalkMinutesRequest): Promise<$_model.CreatePersonalDingtalkMinutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalDingtalkMinutesWithOptions(request, headers, runtime);
  }

  /**
   * Creates a personal directory (category) under My Resources.
   * 
   * @remarks
   * ## Request description
   * - This operation creates a personal directory (category) under My Resources.
   * - If `parentDirectoryId` is not provided, the system automatically uses or creates the default root directory of the current digital employee as the parent directory.
   * - If `parentDirectoryId` is provided, it must be an existing personal directory of the current user under the current digital employee.
   * - The `tenant_id` and `user_id` are obtained only from the authenticated identity. If the caller passes these fields in the request body, they are ignored.
   * 
   * @param request - CreatePersonalDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalDirectoryResponse
   */
  async createPersonalDirectoryWithOptions(request: $_model.CreatePersonalDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.parentDirectoryId)) {
      body["parentDirectoryId"] = request.parentDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalDirectoryResponse({}));
  }

  /**
   * Creates a personal directory (category) under My Resources.
   * 
   * @remarks
   * ## Request description
   * - This operation creates a personal directory (category) under My Resources.
   * - If `parentDirectoryId` is not provided, the system automatically uses or creates the default root directory of the current digital employee as the parent directory.
   * - If `parentDirectoryId` is provided, it must be an existing personal directory of the current user under the current digital employee.
   * - The `tenant_id` and `user_id` are obtained only from the authenticated identity. If the caller passes these fields in the request body, they are ignored.
   * 
   * @param request - CreatePersonalDirectoryRequest
   * @returns CreatePersonalDirectoryResponse
   */
  async createPersonalDirectory(request: $_model.CreatePersonalDirectoryRequest): Promise<$_model.CreatePersonalDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Creates a single Lark group chat as a personal knowledge resource by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description
   * This API uses the Lark application connection managed by the user corresponding to the current OpenAPI identity. It pulls the name and historical messages of the specified group chat through the built-in CLI of the project, and creates them in the user\\"s personal knowledge base.
   * - chatId: The Lark group chat ID, which must start with oc_.
   * - directoryId (optional): The ID of the destination personal directory. If omitted, the default personal root directory of the current user is used.
   * - historyStartTime (optional): The start time of historical messages. The YYYY-MM-DD or YYYY-MM-DD HH:MM:SS format is supported.
   * - updateFrequency (optional): The scheduled synchronization configuration at the source level. Preset frequencies or a five-part cron expression are supported.
   * - description, operatingObjectName, notes, and sourceTags: Optional source metadata.
   * Security constraints: The source type is fixed to FEISHU, and the knowledge scope is fixed to PERSONAL. The Lark connector user is determined by the POP trusted identity, and credentials or user IDs passed by the caller are not accepted.
   * 
   * @param tmpReq - CreatePersonalFeishuChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalFeishuChatResponse
   */
  async createPersonalFeishuChatWithOptions(tmpReq: $_model.CreatePersonalFeishuChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalFeishuChatResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePersonalFeishuChatShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.updateFrequency)) {
      request.updateFrequencyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.updateFrequency, "updateFrequency", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.historyStartTime)) {
      body["historyStartTime"] = request.historyStartTime;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.updateFrequencyShrink)) {
      body["updateFrequency"] = request.updateFrequencyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalFeishuChat",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalFeishuChat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalFeishuChatResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalFeishuChatResponse({}));
  }

  /**
   * Creates a single Lark group chat as a personal knowledge resource by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description
   * This API uses the Lark application connection managed by the user corresponding to the current OpenAPI identity. It pulls the name and historical messages of the specified group chat through the built-in CLI of the project, and creates them in the user\\"s personal knowledge base.
   * - chatId: The Lark group chat ID, which must start with oc_.
   * - directoryId (optional): The ID of the destination personal directory. If omitted, the default personal root directory of the current user is used.
   * - historyStartTime (optional): The start time of historical messages. The YYYY-MM-DD or YYYY-MM-DD HH:MM:SS format is supported.
   * - updateFrequency (optional): The scheduled synchronization configuration at the source level. Preset frequencies or a five-part cron expression are supported.
   * - description, operatingObjectName, notes, and sourceTags: Optional source metadata.
   * Security constraints: The source type is fixed to FEISHU, and the knowledge scope is fixed to PERSONAL. The Lark connector user is determined by the POP trusted identity, and credentials or user IDs passed by the caller are not accepted.
   * 
   * @param request - CreatePersonalFeishuChatRequest
   * @returns CreatePersonalFeishuChatResponse
   */
  async createPersonalFeishuChat(request: $_model.CreatePersonalFeishuChatRequest): Promise<$_model.CreatePersonalFeishuChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalFeishuChatWithOptions(request, headers, runtime);
  }

  /**
   * Creates a personal knowledge resource from a single Lark online document by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description\\n\\nFixed to `ONLINE_DOC + FEISHU + PERSONAL`. The Lark connector user is determined by the trusted OpenAPI identity. If `directoryId` is omitted, the default personal root directory of the current user is used.
   * 
   * @param tmpReq - CreatePersonalFeishuDocRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalFeishuDocResponse
   */
  async createPersonalFeishuDocWithOptions(tmpReq: $_model.CreatePersonalFeishuDocRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalFeishuDocResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePersonalFeishuDocShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    if (!$dara.isNull(tmpReq.syncConfig)) {
      request.syncConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.syncConfig, "syncConfig", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.docUrl)) {
      body["docUrl"] = request.docUrl;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.syncConfigShrink)) {
      body["syncConfig"] = request.syncConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalFeishuDoc",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalFeishuDoc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalFeishuDocResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalFeishuDocResponse({}));
  }

  /**
   * Creates a personal knowledge resource from a single Lark online document by using the current user\\"s Lark authorization.
   * 
   * @remarks
   * ## Request description\\n\\nFixed to `ONLINE_DOC + FEISHU + PERSONAL`. The Lark connector user is determined by the trusted OpenAPI identity. If `directoryId` is omitted, the default personal root directory of the current user is used.
   * 
   * @param request - CreatePersonalFeishuDocRequest
   * @returns CreatePersonalFeishuDocResponse
   */
  async createPersonalFeishuDoc(request: $_model.CreatePersonalFeishuDocRequest): Promise<$_model.CreatePersonalFeishuDocResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalFeishuDocWithOptions(request, headers, runtime);
  }

  /**
   * Uploads Lark Minutes meeting files to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * This API is used to upload meeting records from Lark Minutes to the My Resources section of a specified digital employee. By providing required parameters such as the unique identifier of the Lark Minutes (minuteToken) and the credential ID (credentialId), you can migrate and save meeting content. If the target directory is not specified, the resource is bound to the root directory of the current digital employee by default.
   * - operatingObjectName: The name of the digital employee that performs the operation.
   * - name: The display name of the resource in the system after it is uploaded.
   * - minuteToken: The unique identifier of the meeting from the Lark Minutes platform.
   * - credentialId: The ID associated with specific authentication information, used to verify the validity of the request.
   * - directoryId (optional): The ID of the target personal directory where the resource is to be stored. If this field is omitted, the resource is automatically placed in the default location.
   * - description (optional): A short description or remark for the uploaded resource.
   * Precautions:
   * - Ensure the validity of the provided minuteToken and credentialId.
   * - When directoryId is specified, make sure it belongs to one of the available personal directories for the caller in the current digital employee environment.
   * 
   * @param request - CreatePersonalFeishuMinuteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalFeishuMinuteResponse
   */
  async createPersonalFeishuMinuteWithOptions(request: $_model.CreatePersonalFeishuMinuteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalFeishuMinuteResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.credentialId)) {
      body["credentialId"] = request.credentialId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.minuteToken)) {
      body["minuteToken"] = request.minuteToken;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalFeishuMinute",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalFeishuMinute`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalFeishuMinuteResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalFeishuMinuteResponse({}));
  }

  /**
   * Uploads Lark Minutes meeting files to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * This API is used to upload meeting records from Lark Minutes to the My Resources section of a specified digital employee. By providing required parameters such as the unique identifier of the Lark Minutes (minuteToken) and the credential ID (credentialId), you can migrate and save meeting content. If the target directory is not specified, the resource is bound to the root directory of the current digital employee by default.
   * - operatingObjectName: The name of the digital employee that performs the operation.
   * - name: The display name of the resource in the system after it is uploaded.
   * - minuteToken: The unique identifier of the meeting from the Lark Minutes platform.
   * - credentialId: The ID associated with specific authentication information, used to verify the validity of the request.
   * - directoryId (optional): The ID of the target personal directory where the resource is to be stored. If this field is omitted, the resource is automatically placed in the default location.
   * - description (optional): A short description or remark for the uploaded resource.
   * Precautions:
   * - Ensure the validity of the provided minuteToken and credentialId.
   * - When directoryId is specified, make sure it belongs to one of the available personal directories for the caller in the current digital employee environment.
   * 
   * @param request - CreatePersonalFeishuMinuteRequest
   * @returns CreatePersonalFeishuMinuteResponse
   */
  async createPersonalFeishuMinute(request: $_model.CreatePersonalFeishuMinuteRequest): Promise<$_model.CreatePersonalFeishuMinuteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalFeishuMinuteWithOptions(request, headers, runtime);
  }

  /**
   * Uploads a file to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API uploads a file to the "My Resources" section of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - An OSS persistence address (`filePath`) must be provided for the file. Other information such as the public access URL and original file name is optional.
   * - If the destination directory ID (`directoryId`) is not specified, the file is automatically attached to the default root directory of the current digital employee. If it is specified, ensure that the directory belongs to the personal directory of the invoker.
   * - Multiple authentication methods such as AK, BearerToken, and APP are supported to authenticate securely.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - CreatePersonalFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalFileResponse
   */
  async createPersonalFileWithOptions(request: $_model.CreatePersonalFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.fileExt)) {
      body["fileExt"] = request.fileExt;
    }

    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.filePath)) {
      body["filePath"] = request.filePath;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.fileRecordId)) {
      body["fileRecordId"] = request.fileRecordId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalFileResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalFileResponse({}));
  }

  /**
   * Uploads a file to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API uploads a file to the "My Resources" section of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - An OSS persistence address (`filePath`) must be provided for the file. Other information such as the public access URL and original file name is optional.
   * - If the destination directory ID (`directoryId`) is not specified, the file is automatically attached to the default root directory of the current digital employee. If it is specified, ensure that the directory belongs to the personal directory of the invoker.
   * - Multiple authentication methods such as AK, BearerToken, and APP are supported to authenticate securely.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - CreatePersonalFileRequest
   * @returns CreatePersonalFileResponse
   */
  async createPersonalFile(request: $_model.CreatePersonalFileRequest): Promise<$_model.CreatePersonalFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalFileWithOptions(request, headers, runtime);
  }

  /**
   * Collects a single public web page into the personal knowledge base of the current user.
   * 
   * @remarks
   * ## Request description\\n\\nThe type is fixed to PUBLIC_URL + PERSONAL, and the user is determined by the trusted OpenAPI identity. A creation request only indicates that the request is accepted. You can call the getSource operation to query the background collection status. If directoryId is omitted, the default personal root directory of the current user is used.
   * 
   * @param request - CreatePersonalPublicUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalPublicUrlResponse
   */
  async createPersonalPublicUrlWithOptions(request: $_model.CreatePersonalPublicUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalPublicUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notes)) {
      body["notes"] = request.notes;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.originalUrl)) {
      body["originalUrl"] = request.originalUrl;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalPublicUrl",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalPublicUrl`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalPublicUrlResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalPublicUrlResponse({}));
  }

  /**
   * Collects a single public web page into the personal knowledge base of the current user.
   * 
   * @remarks
   * ## Request description\\n\\nThe type is fixed to PUBLIC_URL + PERSONAL, and the user is determined by the trusted OpenAPI identity. A creation request only indicates that the request is accepted. You can call the getSource operation to query the background collection status. If directoryId is omitted, the default personal root directory of the current user is used.
   * 
   * @param request - CreatePersonalPublicUrlRequest
   * @returns CreatePersonalPublicUrlResponse
   */
  async createPersonalPublicUrl(request: $_model.CreatePersonalPublicUrlRequest): Promise<$_model.CreatePersonalPublicUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalPublicUrlWithOptions(request, headers, runtime);
  }

  /**
   * Uploads plain text content to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API adds plain text content to the personal resources of a specified digital employee.
   * - `source_type` is fixed to `TEXT`, and `scope` is fixed to `PERSONAL`.
   * - If `directoryId` is not provided, the content is bound to the root directory of the current digital employee by default. If provided, it must be an existing personal directory of the caller under the digital employee.
   * - `tenant_id` and `user_id` can only be obtained from the authentication identity information. Passing these parameters in the request body will be ignored.
   * - Metering is started and a corresponding `billing_id` is generated during the call.
   * - The text content is written to `unstructured_docs`, and an initial resource record is generated.
   * - Any validation or execution failure throws a `RobjectException`, which is converted into a POP error code by the global middleware and returned to the caller.
   * 
   * @param request - CreatePersonalTextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalTextResponse
   */
  async createPersonalTextWithOptions(request: $_model.CreatePersonalTextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalTextResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    if (!$dara.isNull(request.textContent)) {
      body["textContent"] = request.textContent;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalText",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalText`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalTextResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalTextResponse({}));
  }

  /**
   * Uploads plain text content to the personal resource library of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API adds plain text content to the personal resources of a specified digital employee.
   * - `source_type` is fixed to `TEXT`, and `scope` is fixed to `PERSONAL`.
   * - If `directoryId` is not provided, the content is bound to the root directory of the current digital employee by default. If provided, it must be an existing personal directory of the caller under the digital employee.
   * - `tenant_id` and `user_id` can only be obtained from the authentication identity information. Passing these parameters in the request body will be ignored.
   * - Metering is started and a corresponding `billing_id` is generated during the call.
   * - The text content is written to `unstructured_docs`, and an initial resource record is generated.
   * - Any validation or execution failure throws a `RobjectException`, which is converted into a POP error code by the global middleware and returned to the caller.
   * 
   * @param request - CreatePersonalTextRequest
   * @returns CreatePersonalTextResponse
   */
  async createPersonalText(request: $_model.CreatePersonalTextRequest): Promise<$_model.CreatePersonalTextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPersonalTextWithOptions(request, headers, runtime);
  }

  /**
   * Uploads an offline meeting audio file to the personal resources of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API operation uploads an audio file of an offline meeting to My Resources of a specified digital employee.
   * - The `source_type` parameter is fixed to `VOICE_MEETING`, the `scope` parameter is fixed to `PERSONAL`, and the `voice_meeting_type` parameter is fixed to `OFFLINE`.
   * - If `directoryId` is not provided in the request body, the resource is automatically bound to the default root directory. If `directoryId` is provided, it must be an existing personal directory of the current user under the current digital employee.
   * - Calling this API operation starts a background process to transcribe the audio file and returns the information about the newly created resource.
   * - For security purposes, `tenant_id` and `user_id` are obtained only from the authenticated identity. These fields are ignored even if they are included in the request body.
   * - Any validation or execution failure throws an `RobjectException`, which is converted into a POP error code by the global middleware.
   * 
   * @param request - CreatePersonalVoiceMeetingRequest
   * @param headers - CreatePersonalVoiceMeetingHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePersonalVoiceMeetingResponse
   */
  async createPersonalVoiceMeetingWithOptions(request: $_model.CreatePersonalVoiceMeetingRequest, headers: $_model.CreatePersonalVoiceMeetingHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePersonalVoiceMeetingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["fileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.requestId)) {
      realHeaders["requestId"] = String(headers.requestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePersonalVoiceMeeting",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createPersonalVoiceMeeting`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePersonalVoiceMeetingResponse>(await this.callApi(params, req, runtime), new $_model.CreatePersonalVoiceMeetingResponse({}));
  }

  /**
   * Uploads an offline meeting audio file to the personal resources of the current digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API operation uploads an audio file of an offline meeting to My Resources of a specified digital employee.
   * - The `source_type` parameter is fixed to `VOICE_MEETING`, the `scope` parameter is fixed to `PERSONAL`, and the `voice_meeting_type` parameter is fixed to `OFFLINE`.
   * - If `directoryId` is not provided in the request body, the resource is automatically bound to the default root directory. If `directoryId` is provided, it must be an existing personal directory of the current user under the current digital employee.
   * - Calling this API operation starts a background process to transcribe the audio file and returns the information about the newly created resource.
   * - For security purposes, `tenant_id` and `user_id` are obtained only from the authenticated identity. These fields are ignored even if they are included in the request body.
   * - Any validation or execution failure throws an `RobjectException`, which is converted into a POP error code by the global middleware.
   * 
   * @param request - CreatePersonalVoiceMeetingRequest
   * @returns CreatePersonalVoiceMeetingResponse
   */
  async createPersonalVoiceMeeting(request: $_model.CreatePersonalVoiceMeetingRequest): Promise<$_model.CreatePersonalVoiceMeetingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreatePersonalVoiceMeetingHeaders({ });
    return await this.createPersonalVoiceMeetingWithOptions(request, headers, runtime);
  }

  /**
   * Creates a scheduled task.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the DEVELOPMENT_KB_MANAGE feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (filePath).
   * - Optional parameters include the public access URL of the file and the original file name to enhance the completeness of the file information.
   * - If directoryId is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee by default.
   * - You can add tags to resources by using sourceTags for subsequent management and retrieval.
   * - This operation triggers a billing statement (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param tmpReq - CreateScheduledTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateScheduledTaskResponse
   */
  async createScheduledTaskWithOptions(tmpReq: $_model.CreateScheduledTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateScheduledTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreateScheduledTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.description)) {
      request.descriptionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.description, "description", "json");
    }

    if (!$dara.isNull(tmpReq.digitalEmployeeName)) {
      request.digitalEmployeeNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.digitalEmployeeName, "digitalEmployeeName", "json");
    }

    if (!$dara.isNull(tmpReq.segments)) {
      request.segmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.segments, "segments", "json");
    }

    if (!$dara.isNull(tmpReq.taskDetail)) {
      request.taskDetailShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskDetail, "taskDetail", "json");
    }

    if (!$dara.isNull(tmpReq.triggerConfig)) {
      request.triggerConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.triggerConfig, "triggerConfig", "json");
    }

    if (!$dara.isNull(tmpReq.visibleMemberUserIds)) {
      request.visibleMemberUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.visibleMemberUserIds, "visibleMemberUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoPreference)) {
      body["autoPreference"] = request.autoPreference;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.descriptionShrink)) {
      body["description"] = request.descriptionShrink;
    }

    if (!$dara.isNull(request.digitalEmployeeNameShrink)) {
      body["digitalEmployeeName"] = request.digitalEmployeeNameShrink;
    }

    if (!$dara.isNull(request.isOpen)) {
      body["isOpen"] = request.isOpen;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.outputMode)) {
      body["outputMode"] = request.outputMode;
    }

    if (!$dara.isNull(request.segmentsShrink)) {
      body["segments"] = request.segmentsShrink;
    }

    if (!$dara.isNull(request.taskDetailShrink)) {
      body["taskDetail"] = request.taskDetailShrink;
    }

    if (!$dara.isNull(request.triggerConfigShrink)) {
      body["triggerConfig"] = request.triggerConfigShrink;
    }

    if (!$dara.isNull(request.visibility)) {
      body["visibility"] = request.visibility;
    }

    if (!$dara.isNull(request.visibleMemberUserIdsShrink)) {
      body["visibleMemberUserIds"] = request.visibleMemberUserIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateScheduledTask",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createScheduledTask`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateScheduledTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateScheduledTaskResponse({}));
  }

  /**
   * Creates a scheduled task.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the DEVELOPMENT_KB_MANAGE feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (filePath).
   * - Optional parameters include the public access URL of the file and the original file name to enhance the completeness of the file information.
   * - If directoryId is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee by default.
   * - You can add tags to resources by using sourceTags for subsequent management and retrieval.
   * - This operation triggers a billing statement (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param request - CreateScheduledTaskRequest
   * @returns CreateScheduledTaskResponse
   */
  async createScheduledTask(request: $_model.CreateScheduledTaskRequest): Promise<$_model.CreateScheduledTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createScheduledTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates an enterprise knowledge base root directory or subdirectory in the current tenant, and configures digital employee associations and AI version summaries for standard enterprise root directories.
   * 
   * @remarks
   * Creating an enterprise knowledge base root directory requires the knowledge base management feature permission. Creating a subdirectory requires the management permission of the associated knowledge base. The newly added digital employee association and version summary fields are supported only for standard enterprise knowledge base root directories and cannot be submitted together with a non-null parentId. The directory creation and these configurations are atomically saved in the same operation. After the directory is created, you can use the returned directoryId to call GetKnowledgeBaseConfiguration or the intelligent index configuration API. This API does not have an idempotency key. If a timeout occurs, verify the creation result first to avoid duplicate creations.
   * 
   * @param tmpReq - CreateTenantDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTenantDirectoryResponse
   */
  async createTenantDirectoryWithOptions(tmpReq: $_model.CreateTenantDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTenantDirectoryResponse> {
    tmpReq.validate();
    let request = new $_model.CreateTenantDirectoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.operatingObjectNames)) {
      request.operatingObjectNamesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.operatingObjectNames, "operatingObjectNames", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.changeRecordEnabled)) {
      body["changeRecordEnabled"] = request.changeRecordEnabled;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.ooVisibilityMode)) {
      body["ooVisibilityMode"] = request.ooVisibilityMode;
    }

    if (!$dara.isNull(request.operatingObjectNamesShrink)) {
      body["operatingObjectNames"] = request.operatingObjectNamesShrink;
    }

    if (!$dara.isNull(request.parentId)) {
      body["parentId"] = request.parentId;
    }

    if (!$dara.isNull(request.path)) {
      body["path"] = request.path;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTenantDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createTenantDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTenantDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateTenantDirectoryResponse({}));
  }

  /**
   * Creates an enterprise knowledge base root directory or subdirectory in the current tenant, and configures digital employee associations and AI version summaries for standard enterprise root directories.
   * 
   * @remarks
   * Creating an enterprise knowledge base root directory requires the knowledge base management feature permission. Creating a subdirectory requires the management permission of the associated knowledge base. The newly added digital employee association and version summary fields are supported only for standard enterprise knowledge base root directories and cannot be submitted together with a non-null parentId. The directory creation and these configurations are atomically saved in the same operation. After the directory is created, you can use the returned directoryId to call GetKnowledgeBaseConfiguration or the intelligent index configuration API. This API does not have an idempotency key. If a timeout occurs, verify the creation result first to avoid duplicate creations.
   * 
   * @param request - CreateTenantDirectoryRequest
   * @returns CreateTenantDirectoryResponse
   */
  async createTenantDirectory(request: $_model.CreateTenantDirectoryRequest): Promise<$_model.CreateTenantDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTenantDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Creates a to-do item.
   * 
   * @remarks
   * Creates a to-do item. The sourceType parameter only accepts OPEN_API. The existence of assignees is not verified. The caller must ensure the correct mapping.
   * 
   * @param tmpReq - CreateTodoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTodoResponse
   */
  async createTodoWithOptions(tmpReq: $_model.CreateTodoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTodoResponse> {
    tmpReq.validate();
    let request = new $_model.CreateTodoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assigneeUserIds)) {
      request.assigneeUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assigneeUserIds, "assigneeUserIds", "json");
    }

    if (!$dara.isNull(tmpReq.questions)) {
      request.questionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.questions, "questions", "json");
    }

    if (!$dara.isNull(tmpReq.sourceContext)) {
      request.sourceContextShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceContext, "sourceContext", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.assigneeUserIdsShrink)) {
      body["assigneeUserIds"] = request.assigneeUserIdsShrink;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.priority)) {
      body["priority"] = request.priority;
    }

    if (!$dara.isNull(request.questionsShrink)) {
      body["questions"] = request.questionsShrink;
    }

    if (!$dara.isNull(request.sourceContextShrink)) {
      body["sourceContext"] = request.sourceContextShrink;
    }

    if (!$dara.isNull(request.sourceType)) {
      body["sourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTodo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createTodo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTodoResponse>(await this.callApi(params, req, runtime), new $_model.CreateTodoResponse({}));
  }

  /**
   * Creates a to-do item.
   * 
   * @remarks
   * Creates a to-do item. The sourceType parameter only accepts OPEN_API. The existence of assignees is not verified. The caller must ensure the correct mapping.
   * 
   * @param request - CreateTodoRequest
   * @returns CreateTodoResponse
   */
  async createTodo(request: $_model.CreateTodoRequest): Promise<$_model.CreateTodoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTodoWithOptions(request, headers, runtime);
  }

  /**
   * Creates a user and adds the user to a tenant.
   * 
   * @remarks
   * Creates a user.
   *     Business orchestration:
   *     1. Parses roleCodes into role_ids (validates system role enumerations).
   *     2. Checks whether the user already exists (used to return the isNewUser flag).
   *     3. Calls UserManagementService.add_tenant_member to create the user or add the user to the tenant (the password must be passed as an RSA ciphertext by the caller).
   *     4. Returns the creation result (including the isNewUser flag).
   *     Error codes:
   *     - ERR.User.DeactivatedInTenant: The user is deactivated in the tenant. Use updateUser to resume the user.
   *     - ERR.User.AlreadyInTenant: The user is already an active member of the tenant.
   *     - ERR.User.DisplayNameDuplicateInTenant: The display name is duplicated in the tenant.
   * 
   * @param tmpReq - CreateUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserResponse
   */
  async createUserWithOptions(tmpReq: $_model.CreateUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserResponse> {
    tmpReq.validate();
    let request = new $_model.CreateUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.roleCodes)) {
      request.roleCodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.roleCodes, "roleCodes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.passwordEncrypted)) {
      body["passwordEncrypted"] = request.passwordEncrypted;
    }

    if (!$dara.isNull(request.roleCodesShrink)) {
      body["roleCodes"] = request.roleCodesShrink;
    }

    if (!$dara.isNull(request.ssoProvider)) {
      body["ssoProvider"] = request.ssoProvider;
    }

    if (!$dara.isNull(request.wnAccountId)) {
      body["wnAccountId"] = request.wnAccountId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUser",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createUser`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserResponse({}));
  }

  /**
   * Creates a user and adds the user to a tenant.
   * 
   * @remarks
   * Creates a user.
   *     Business orchestration:
   *     1. Parses roleCodes into role_ids (validates system role enumerations).
   *     2. Checks whether the user already exists (used to return the isNewUser flag).
   *     3. Calls UserManagementService.add_tenant_member to create the user or add the user to the tenant (the password must be passed as an RSA ciphertext by the caller).
   *     4. Returns the creation result (including the isNewUser flag).
   *     Error codes:
   *     - ERR.User.DeactivatedInTenant: The user is deactivated in the tenant. Use updateUser to resume the user.
   *     - ERR.User.AlreadyInTenant: The user is already an active member of the tenant.
   *     - ERR.User.DisplayNameDuplicateInTenant: The display name is duplicated in the tenant.
   * 
   * @param request - CreateUserRequest
   * @returns CreateUserResponse
   */
  async createUser(request: $_model.CreateUserRequest): Promise<$_model.CreateUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createUserWithOptions(request, headers, runtime);
  }

  /**
   * Creates a new user group under the tenant to which the authenticated identity belongs.
   * 
   * @remarks
   * ## Operation description
   * You can use this operation to create a new user group in a specified tenant. The user group name must be unique under the same parent node. If the `parentId` parameter is not provided, the user group is created under the root node by default. Additionally, you can optionally add a description for the new user group.
   * ### Precautions
   * - As a common parameter, `tenantId` can be explicitly passed by using the `--tenant-id` option in winnexo-cli.
   * - After the user group is created, the returned details of the new user group include but are not limited to the user group ID, name, and level.
   * 
   * @param request - CreateUserGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserGroupResponse
   */
  async createUserGroupWithOptions(request: $_model.CreateUserGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.parentId)) {
      body["parentId"] = request.parentId;
    }

    if (!$dara.isNull(request.userGroupName)) {
      body["userGroupName"] = request.userGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserGroup",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createUserGroup`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserGroupResponse({}));
  }

  /**
   * Creates a new user group under the tenant to which the authenticated identity belongs.
   * 
   * @remarks
   * ## Operation description
   * You can use this operation to create a new user group in a specified tenant. The user group name must be unique under the same parent node. If the `parentId` parameter is not provided, the user group is created under the root node by default. Additionally, you can optionally add a description for the new user group.
   * ### Precautions
   * - As a common parameter, `tenantId` can be explicitly passed by using the `--tenant-id` option in winnexo-cli.
   * - After the user group is created, the returned details of the new user group include but are not limited to the user group ID, name, and level.
   * 
   * @param request - CreateUserGroupRequest
   * @returns CreateUserGroupResponse
   */
  async createUserGroup(request: $_model.CreateUserGroupRequest): Promise<$_model.CreateUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createUserGroupWithOptions(request, headers, runtime);
  }

  /**
   * Creates a WINNEXO user in the current tenant and assigns roles and user groups to the user.
   * 
   * @remarks
   * ## Request description
   * - This operation creates a WINNEXO user in the specified tenant and allows you to set system roles and user groups for the user at the same time.
   * - The `accountId` parameter serves as the logon account for the user and must be unique.
   * - The `displayName` parameter specifies the display name of the user, which must be unique within the tenant and cannot exceed 100 characters in length.
   * - The optional `roleCodes` parameter allows you to specify a list of roles for the user. By default, the `APPLICATION_USER` role is assigned.
   * - The `userGroupIds` parameter allows you to add up to 100 user group IDs to the new user. Make sure that these user groups belong to the same tenant.
   * - The password must be encrypted by using the RSA-OAEP-SHA256 algorithm and submitted in Base64 format.
   * - This API operation can be called over HTTPS and requires the request body to be in JSON format.
   * - For security authentication, AccessKey (AK), bearer token, and application authentication methods are supported.
   * 
   * @param tmpReq - CreateUserWithGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserWithGroupsResponse
   */
  async createUserWithGroupsWithOptions(tmpReq: $_model.CreateUserWithGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserWithGroupsResponse> {
    tmpReq.validate();
    let request = new $_model.CreateUserWithGroupsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.roleCodes)) {
      request.roleCodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.roleCodes, "roleCodes", "json");
    }

    if (!$dara.isNull(tmpReq.userGroupIds)) {
      request.userGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userGroupIds, "userGroupIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.passwordEncrypted)) {
      body["passwordEncrypted"] = request.passwordEncrypted;
    }

    if (!$dara.isNull(request.roleCodesShrink)) {
      body["roleCodes"] = request.roleCodesShrink;
    }

    if (!$dara.isNull(request.userGroupIdsShrink)) {
      body["userGroupIds"] = request.userGroupIdsShrink;
    }

    if (!$dara.isNull(request.wnAccountId)) {
      body["wnAccountId"] = request.wnAccountId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserWithGroups",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createUserWithGroups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserWithGroupsResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserWithGroupsResponse({}));
  }

  /**
   * Creates a WINNEXO user in the current tenant and assigns roles and user groups to the user.
   * 
   * @remarks
   * ## Request description
   * - This operation creates a WINNEXO user in the specified tenant and allows you to set system roles and user groups for the user at the same time.
   * - The `accountId` parameter serves as the logon account for the user and must be unique.
   * - The `displayName` parameter specifies the display name of the user, which must be unique within the tenant and cannot exceed 100 characters in length.
   * - The optional `roleCodes` parameter allows you to specify a list of roles for the user. By default, the `APPLICATION_USER` role is assigned.
   * - The `userGroupIds` parameter allows you to add up to 100 user group IDs to the new user. Make sure that these user groups belong to the same tenant.
   * - The password must be encrypted by using the RSA-OAEP-SHA256 algorithm and submitted in Base64 format.
   * - This API operation can be called over HTTPS and requires the request body to be in JSON format.
   * - For security authentication, AccessKey (AK), bearer token, and application authentication methods are supported.
   * 
   * @param request - CreateUserWithGroupsRequest
   * @returns CreateUserWithGroupsResponse
   */
  async createUserWithGroups(request: $_model.CreateUserWithGroupsRequest): Promise<$_model.CreateUserWithGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createUserWithGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Workflow work item and copies the template execution snapshot. Only the WORKFLOW type is accepted.
   * 
   * @remarks
   * Creates a Workflow work item and copies the template execution snapshot. Only the WORKFLOW type is accepted.
   * 
   * @param tmpReq - CreateWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkItemResponse
   */
  async createWorkItemWithOptions(tmpReq: $_model.CreateWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkItemResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkItemShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.attachments)) {
      request.attachmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.attachments, "attachments", "json");
    }

    if (!$dara.isNull(tmpReq.collaboratorUserIds)) {
      request.collaboratorUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.collaboratorUserIds, "collaboratorUserIds", "json");
    }

    if (!$dara.isNull(tmpReq.workflowTemplateIds)) {
      request.workflowTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.workflowTemplateIds, "workflowTemplateIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptanceCriteria)) {
      body["acceptanceCriteria"] = request.acceptanceCriteria;
    }

    if (!$dara.isNull(request.attachmentsShrink)) {
      body["attachments"] = request.attachmentsShrink;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.collaboratorUserIdsShrink)) {
      body["collaboratorUserIds"] = request.collaboratorUserIdsShrink;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.itemType)) {
      body["itemType"] = request.itemType;
    }

    if (!$dara.isNull(request.ownerUserId)) {
      body["ownerUserId"] = request.ownerUserId;
    }

    if (!$dara.isNull(request.priority)) {
      body["priority"] = request.priority;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    if (!$dara.isNull(request.workflowTemplateIdsShrink)) {
      body["workflowTemplateIds"] = request.workflowTemplateIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkItemResponse({}));
  }

  /**
   * Creates a Workflow work item and copies the template execution snapshot. Only the WORKFLOW type is accepted.
   * 
   * @remarks
   * Creates a Workflow work item and copies the template execution snapshot. Only the WORKFLOW type is accepted.
   * 
   * @param request - CreateWorkItemRequest
   * @returns CreateWorkItemResponse
   */
  async createWorkItem(request: $_model.CreateWorkItemRequest): Promise<$_model.CreateWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Creates a work item idempotently by business ID in a specified collaboration workspace, starts an actual run based on a workflow template, and returns the logical instance and the current execution view.
   * 
   * @remarks
   * Combines creation and scheduling without bypassing work item permissions or run admission controls.
   * 
   * @param tmpReq - CreateWorkflowInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkflowInstanceResponse
   */
  async createWorkflowInstanceWithOptions(tmpReq: $_model.CreateWorkflowInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkflowInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkflowInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.variables)) {
      request.variablesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.variables, "variables", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptanceCriteria)) {
      body["acceptanceCriteria"] = request.acceptanceCriteria;
    }

    if (!$dara.isNull(request.businessId)) {
      body["businessId"] = request.businessId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.initiator)) {
      body["initiator"] = request.initiator;
    }

    if (!$dara.isNull(request.priority)) {
      body["priority"] = request.priority;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    if (!$dara.isNull(request.variablesShrink)) {
      body["variables"] = request.variablesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkflowInstance",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createWorkflowInstance`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkflowInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkflowInstanceResponse({}));
  }

  /**
   * Creates a work item idempotently by business ID in a specified collaboration workspace, starts an actual run based on a workflow template, and returns the logical instance and the current execution view.
   * 
   * @remarks
   * Combines creation and scheduling without bypassing work item permissions or run admission controls.
   * 
   * @param request - CreateWorkflowInstanceRequest
   * @returns CreateWorkflowInstanceResponse
   */
  async createWorkflowInstance(request: $_model.CreateWorkflowInstanceRequest): Promise<$_model.CreateWorkflowInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkflowInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a new workflow template. Templates with the same name are not overwritten.
   * 
   * @remarks
   * Creates a new workflow template. Templates with the same name are not overwritten.
   * 
   * @param tmpReq - CreateWorkflowTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkflowTemplateResponse
   */
  async createWorkflowTemplateWithOptions(tmpReq: $_model.CreateWorkflowTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkflowTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWorkflowTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.definition)) {
      request.definitionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.definition, "definition", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.definitionShrink)) {
      body["definition"] = request.definitionShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkflowTemplate",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createWorkflowTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkflowTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkflowTemplateResponse({}));
  }

  /**
   * Creates a new workflow template. Templates with the same name are not overwritten.
   * 
   * @remarks
   * Creates a new workflow template. Templates with the same name are not overwritten.
   * 
   * @param request - CreateWorkflowTemplateRequest
   * @returns CreateWorkflowTemplateResponse
   */
  async createWorkflowTemplate(request: $_model.CreateWorkflowTemplateRequest): Promise<$_model.CreateWorkflowTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkflowTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Creates a draft of a workflow template.
   * 
   * @remarks
   * Generates an editable draft version of a workflow template for storage management administrators. If the selected version is a draft, it is returned as-is, which is idempotent and does not create a new version. If the selected version is committed, a replication of its content is used for content generation to produce a draft with the version number incremented by one. The effective version remains unchanged. You can subsequently pass the returned version to UpdateWorkflowTemplate to save or commit it.
   * 
   * @param request - CreateWorkflowTemplateDraftVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkflowTemplateDraftVersionResponse
   */
  async createWorkflowTemplateDraftVersionWithOptions(request: $_model.CreateWorkflowTemplateDraftVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkflowTemplateDraftVersionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkflowTemplateDraftVersion",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/createWorkflowTemplateDraftVersion`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkflowTemplateDraftVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkflowTemplateDraftVersionResponse({}));
  }

  /**
   * Creates a draft of a workflow template.
   * 
   * @remarks
   * Generates an editable draft version of a workflow template for storage management administrators. If the selected version is a draft, it is returned as-is, which is idempotent and does not create a new version. If the selected version is committed, a replication of its content is used for content generation to produce a draft with the version number incremented by one. The effective version remains unchanged. You can subsequently pass the returned version to UpdateWorkflowTemplate to save or commit it.
   * 
   * @param request - CreateWorkflowTemplateDraftVersionRequest
   * @returns CreateWorkflowTemplateDraftVersionResponse
   */
  async createWorkflowTemplateDraftVersion(request: $_model.CreateWorkflowTemplateDraftVersionRequest): Promise<$_model.CreateWorkflowTemplateDraftVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createWorkflowTemplateDraftVersionWithOptions(request, headers, runtime);
  }

  /**
   * 删除数字员工
   * 
   * @remarks
   * 按 ID 删除数字员工及其专属关联。此操作会物理删除记录，已删除的 ID 再次请求时返回资源不存在。调用者须为当前租户的有效成员，否则返回 ERR.Robject.Auth.PermissionDenied。
   * 
   * @param request - DeleteAgentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentResponse
   */
  async deleteAgentWithOptions(request: $_model.DeleteAgentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgent",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteAgent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentResponse({}));
  }

  /**
   * 删除数字员工
   * 
   * @remarks
   * 按 ID 删除数字员工及其专属关联。此操作会物理删除记录，已删除的 ID 再次请求时返回资源不存在。调用者须为当前租户的有效成员，否则返回 ERR.Robject.Auth.PermissionDenied。
   * 
   * @param request - DeleteAgentRequest
   * @returns DeleteAgentResponse
   */
  async deleteAgent(request: $_model.DeleteAgentRequest): Promise<$_model.DeleteAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentWithOptions(request, headers, runtime);
  }

  /**
   * 删除 CodeAgent Session
   * 
   * @remarks
   * 删除指定 Session 对应的 CodeAgent 沙箱资源。该操作只清理 CodeAgent 侧资源，不删除 WINNEXO 平台会话记录或聊天消息。
   * 
   * @param request - DeleteAgentSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgentSessionResponse
   */
  async deleteAgentSessionWithOptions(request: $_model.DeleteAgentSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgentSessionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.env)) {
      body["env"] = request.env;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgentSession",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteAgentSession`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgentSessionResponse({}));
  }

  /**
   * 删除 CodeAgent Session
   * 
   * @remarks
   * 删除指定 Session 对应的 CodeAgent 沙箱资源。该操作只清理 CodeAgent 侧资源，不删除 WINNEXO 平台会话记录或聊天消息。
   * 
   * @param request - DeleteAgentSessionRequest
   * @returns DeleteAgentSessionResponse
   */
  async deleteAgentSession(request: $_model.DeleteAgentSessionRequest): Promise<$_model.DeleteAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAgentSessionWithOptions(request, headers, runtime);
  }

  /**
   * Deletes multiple resource permissions within an application.
   * 
   * @remarks
   * Invokes the original atomic deletion capability after passing MANAGE verification on a per-application basis.
   * 
   * @param tmpReq - DeleteAppResourcePermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAppResourcePermissionsResponse
   */
  async deleteAppResourcePermissionsWithOptions(tmpReq: $_model.DeleteAppResourcePermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAppResourcePermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAppResourcePermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.items)) {
      request.itemsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.items, "items", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.itemsShrink)) {
      body["items"] = request.itemsShrink;
    }

    if (!$dara.isNull(request.resourceTenantId)) {
      body["resourceTenantId"] = request.resourceTenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAppResourcePermissions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteAppResourcePermissions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAppResourcePermissionsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAppResourcePermissionsResponse({}));
  }

  /**
   * Deletes multiple resource permissions within an application.
   * 
   * @remarks
   * Invokes the original atomic deletion capability after passing MANAGE verification on a per-application basis.
   * 
   * @param request - DeleteAppResourcePermissionsRequest
   * @returns DeleteAppResourcePermissionsResponse
   */
  async deleteAppResourcePermissions(request: $_model.DeleteAppResourcePermissionsRequest): Promise<$_model.DeleteAppResourcePermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAppResourcePermissionsWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a session.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload a file to the "My Resources" section of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - An OSS persistence address (`filePath`) must be provided for the file. Other information, such as the public access URL and original file name, is optional.
   * - If the target folder ID (`directoryId`) is not specified, the file is automatically attached to the default root folder of the current digital employee. If it is specified, ensure that the folder belongs to the personal folder of the invoker.
   * - Security authentication is supported. You can authenticate through multiple methods, such as AK, BearerToken, and APP.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - DeleteChatSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteChatSessionResponse
   */
  async deleteChatSessionWithOptions(request: $_model.DeleteChatSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteChatSessionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteChatSession",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteChatSession`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteChatSessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteChatSessionResponse({}));
  }

  /**
   * Deletes a session.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload a file to the "My Resources" section of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - An OSS persistence address (`filePath`) must be provided for the file. Other information, such as the public access URL and original file name, is optional.
   * - If the target folder ID (`directoryId`) is not specified, the file is automatically attached to the default root folder of the current digital employee. If it is specified, ensure that the folder belongs to the personal folder of the invoker.
   * - Security authentication is supported. You can authenticate through multiple methods, such as AK, BearerToken, and APP.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - DeleteChatSessionRequest
   * @returns DeleteChatSessionResponse
   */
  async deleteChatSession(request: $_model.DeleteChatSessionRequest): Promise<$_model.DeleteChatSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteChatSessionWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a specified source.
   * 
   * @remarks
   * ## Request description
   * - `tenantId` is derived only from the authenticated identity. Any value passed by the caller is ignored.
   * - `sourceId` is passed in the request body. The registered path is the flat `/openapi/deleteSource`, which does not contain the `{sourceId}` path template. Do not append the resource ID as a path segment. The gateway routes requests based on the exact flat URI and returns `InvalidAction.NotFound` if a path segment is appended.
   * - Deletion is an irreversible operation. The parsing results and bindings associated with the resource will also become invalid.
   * 
   * @param request - DeleteSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSourceResponse
   */
  async deleteSourceWithOptions(request: $_model.DeleteSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSourceResponse({}));
  }

  /**
   * Deletes a specified source.
   * 
   * @remarks
   * ## Request description
   * - `tenantId` is derived only from the authenticated identity. Any value passed by the caller is ignored.
   * - `sourceId` is passed in the request body. The registered path is the flat `/openapi/deleteSource`, which does not contain the `{sourceId}` path template. Do not append the resource ID as a path segment. The gateway routes requests based on the exact flat URI and returns `InvalidAction.NotFound` if a path segment is appended.
   * - Deletion is an irreversible operation. The parsing results and bindings associated with the resource will also become invalid.
   * 
   * @param request - DeleteSourceRequest
   * @returns DeleteSourceResponse
   */
  async deleteSource(request: $_model.DeleteSourceRequest): Promise<$_model.DeleteSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSourceWithOptions(request, headers, runtime);
  }

  /**
   * Deletes the enterprise knowledge base and its subdirectories.
   * 
   * @remarks
   * ## Request description
   * - This operation allows you to delete a specific enterprise knowledge base directory.
   * - You can set the `deleteMode` parameter to select different deletion strategies, including rejecting deletion (reject), recursive deletion (recursive), or moving the directory to the root directory (move_to_root).
   * - If `deleteMode` is not provided, the default behavior is to reject deletion.
   * - The enterprise directory boundary is verified before the deletion operation.
   * 
   * @param request - DeleteTenantDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTenantDirectoryResponse
   */
  async deleteTenantDirectoryWithOptions(request: $_model.DeleteTenantDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTenantDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deleteMode)) {
      body["deleteMode"] = request.deleteMode;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTenantDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteTenantDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTenantDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTenantDirectoryResponse({}));
  }

  /**
   * Deletes the enterprise knowledge base and its subdirectories.
   * 
   * @remarks
   * ## Request description
   * - This operation allows you to delete a specific enterprise knowledge base directory.
   * - You can set the `deleteMode` parameter to select different deletion strategies, including rejecting deletion (reject), recursive deletion (recursive), or moving the directory to the root directory (move_to_root).
   * - If `deleteMode` is not provided, the default behavior is to reject deletion.
   * - The enterprise directory boundary is verified before the deletion operation.
   * 
   * @param request - DeleteTenantDirectoryRequest
   * @returns DeleteTenantDirectoryResponse
   */
  async deleteTenantDirectory(request: $_model.DeleteTenantDirectoryRequest): Promise<$_model.DeleteTenantDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTenantDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a non-processing work item as a valid member and cascades the cleanup of to-do items, node topics, and runtimes.
   * 
   * @remarks
   * Deletes a non-processing work item as a valid member and cascades the cleanup of to-do items, node topics, and runtimes.
   * 
   * @param request - DeleteWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkItemResponse
   */
  async deleteWorkItemWithOptions(request: $_model.DeleteWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkItemResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkItemResponse({}));
  }

  /**
   * Deletes a non-processing work item as a valid member and cascades the cleanup of to-do items, node topics, and runtimes.
   * 
   * @remarks
   * Deletes a non-processing work item as a valid member and cascades the cleanup of to-do items, node topics, and runtimes.
   * 
   * @param request - DeleteWorkItemRequest
   * @returns DeleteWorkItemResponse
   */
  async deleteWorkItem(request: $_model.DeleteWorkItemRequest): Promise<$_model.DeleteWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Physically deletes a workflow template and its steps for active members without performing work item dependency validation.
   * 
   * @remarks
   * Physically deletes a workflow template and its steps for active members without performing work item dependency validation.
   * 
   * @param request - DeleteWorkflowTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkflowTemplateResponse
   */
  async deleteWorkflowTemplateWithOptions(request: $_model.DeleteWorkflowTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkflowTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkflowTemplate",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteWorkflowTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkflowTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkflowTemplateResponse({}));
  }

  /**
   * Physically deletes a workflow template and its steps for active members without performing work item dependency validation.
   * 
   * @remarks
   * Physically deletes a workflow template and its steps for active members without performing work item dependency validation.
   * 
   * @param request - DeleteWorkflowTemplateRequest
   * @returns DeleteWorkflowTemplateResponse
   */
  async deleteWorkflowTemplate(request: $_model.DeleteWorkflowTemplateRequest): Promise<$_model.DeleteWorkflowTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkflowTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a specified version of a workflow template.
   * 
   * @remarks
   * The workspace administrator deletes a specified version of a workflow template. Only inactive versions can be deleted. The system will deny requests to delete the active version or the last version of the template with a 409 error. A list of remaining versions is returned after the deletion.
   * 
   * @param request - DeleteWorkflowTemplateVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkflowTemplateVersionResponse
   */
  async deleteWorkflowTemplateVersionWithOptions(request: $_model.DeleteWorkflowTemplateVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkflowTemplateVersionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkflowTemplateVersion",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/deleteWorkflowTemplateVersion`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkflowTemplateVersionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkflowTemplateVersionResponse({}));
  }

  /**
   * Deletes a specified version of a workflow template.
   * 
   * @remarks
   * The workspace administrator deletes a specified version of a workflow template. Only inactive versions can be deleted. The system will deny requests to delete the active version or the last version of the template with a 409 error. A list of remaining versions is returned after the deletion.
   * 
   * @param request - DeleteWorkflowTemplateVersionRequest
   * @returns DeleteWorkflowTemplateVersionResponse
   */
  async deleteWorkflowTemplateVersion(request: $_model.DeleteWorkflowTemplateVersionRequest): Promise<$_model.DeleteWorkflowTemplateVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkflowTemplateVersionWithOptions(request, headers, runtime);
  }

  /**
   * Disables session sharing.
   * 
   * @remarks
   * Idempotently disables session sharing for sessions owned by the current caller. Previous sharing links are immediately invalidated.
   * 
   * @param request - DisableConversationShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableConversationShareResponse
   */
  async disableConversationShareWithOptions(request: $_model.DisableConversationShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableConversationShareResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableConversationShare",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/disableConversationShare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableConversationShareResponse>(await this.callApi(params, req, runtime), new $_model.DisableConversationShareResponse({}));
  }

  /**
   * Disables session sharing.
   * 
   * @remarks
   * Idempotently disables session sharing for sessions owned by the current caller. Previous sharing links are immediately invalidated.
   * 
   * @param request - DisableConversationShareRequest
   * @returns DisableConversationShareResponse
   */
  async disableConversationShare(request: $_model.DisableConversationShareRequest): Promise<$_model.DisableConversationShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableConversationShareWithOptions(request, headers, runtime);
  }

  /**
   * Disables sharing for an output item.
   * 
   * @remarks
   * Idempotently disables sharing for an output item owned by the current caller. Existing share links become invalid immediately. You can locate the output item by outputItemId, or precisely by sessionId and outputItemName.
   * 
   * @param request - DisableOutputItemShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableOutputItemShareResponse
   */
  async disableOutputItemShareWithOptions(request: $_model.DisableOutputItemShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableOutputItemShareResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.outputItemId)) {
      body["outputItemId"] = request.outputItemId;
    }

    if (!$dara.isNull(request.outputItemName)) {
      body["outputItemName"] = request.outputItemName;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableOutputItemShare",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/disableOutputItemShare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableOutputItemShareResponse>(await this.callApi(params, req, runtime), new $_model.DisableOutputItemShareResponse({}));
  }

  /**
   * Disables sharing for an output item.
   * 
   * @remarks
   * Idempotently disables sharing for an output item owned by the current caller. Existing share links become invalid immediately. You can locate the output item by outputItemId, or precisely by sessionId and outputItemName.
   * 
   * @param request - DisableOutputItemShareRequest
   * @returns DisableOutputItemShareResponse
   */
  async disableOutputItemShare(request: $_model.DisableOutputItemShareRequest): Promise<$_model.DisableOutputItemShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableOutputItemShareWithOptions(request, headers, runtime);
  }

  /**
   * Disables an API token.
   * 
   * @remarks
   * Disables the INSTANCE token of a user.
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is enforced).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls disable_token (ACTIVE → INACTIVE).
   *     4. Returns disabled=True.
   *     Idempotence: If no ACTIVE token exists, deactivate_all affects 0 rows and does not return an error.
   * 
   * @param request - DisableTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableTokenResponse
   */
  async disableTokenWithOptions(request: $_model.DisableTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableToken",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/disableToken`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableTokenResponse>(await this.callApi(params, req, runtime), new $_model.DisableTokenResponse({}));
  }

  /**
   * Disables an API token.
   * 
   * @remarks
   * Disables the INSTANCE token of a user.
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is enforced).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls disable_token (ACTIVE → INACTIVE).
   *     4. Returns disabled=True.
   *     Idempotence: If no ACTIVE token exists, deactivate_all affects 0 rows and does not return an error.
   * 
   * @param request - DisableTokenRequest
   * @returns DisableTokenResponse
   */
  async disableToken(request: $_model.DisableTokenRequest): Promise<$_model.DisableTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableTokenWithOptions(request, headers, runtime);
  }

  /**
   * Enables session sharing and retrieves the share link.
   * 
   * @remarks
   * Enables sharing for a session owned by the current calling user and returns the share link. The first time sharing is enabled, a snapshot of the currently shareable messages is taken. Subsequent enabling retains the original link.
   * 
   * @param tmpReq - EnableConversationShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableConversationShareResponse
   */
  async enableConversationShareWithOptions(tmpReq: $_model.EnableConversationShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableConversationShareResponse> {
    tmpReq.validate();
    let request = new $_model.EnableConversationShareShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.shareUserGroupIds)) {
      request.shareUserGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.shareUserGroupIds, "shareUserGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.shareUserIds)) {
      request.shareUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.shareUserIds, "shareUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.shareAccessType)) {
      body["shareAccessType"] = request.shareAccessType;
    }

    if (!$dara.isNull(request.shareUserGroupIdsShrink)) {
      body["shareUserGroupIds"] = request.shareUserGroupIdsShrink;
    }

    if (!$dara.isNull(request.shareUserIdsShrink)) {
      body["shareUserIds"] = request.shareUserIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableConversationShare",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/enableConversationShare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableConversationShareResponse>(await this.callApi(params, req, runtime), new $_model.EnableConversationShareResponse({}));
  }

  /**
   * Enables session sharing and retrieves the share link.
   * 
   * @remarks
   * Enables sharing for a session owned by the current calling user and returns the share link. The first time sharing is enabled, a snapshot of the currently shareable messages is taken. Subsequent enabling retains the original link.
   * 
   * @param request - EnableConversationShareRequest
   * @returns EnableConversationShareResponse
   */
  async enableConversationShare(request: $_model.EnableConversationShareRequest): Promise<$_model.EnableConversationShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableConversationShareWithOptions(request, headers, runtime);
  }

  /**
   * Enables sharing for an output item and retrieves the share link.
   * 
   * @remarks
   * Enables sharing for an output item owned by the current calling user and returns the share link. You can locate the output item by outputItemId, or precisely locate it by sessionId and outputItemName. If both methods are provided simultaneously, outputItemId takes precedence.
   * 
   * @param tmpReq - EnableOutputItemShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableOutputItemShareResponse
   */
  async enableOutputItemShareWithOptions(tmpReq: $_model.EnableOutputItemShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableOutputItemShareResponse> {
    tmpReq.validate();
    let request = new $_model.EnableOutputItemShareShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.shareUserGroupIds)) {
      request.shareUserGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.shareUserGroupIds, "shareUserGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.shareUserIds)) {
      request.shareUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.shareUserIds, "shareUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.outputItemId)) {
      body["outputItemId"] = request.outputItemId;
    }

    if (!$dara.isNull(request.outputItemName)) {
      body["outputItemName"] = request.outputItemName;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.shareAccessType)) {
      body["shareAccessType"] = request.shareAccessType;
    }

    if (!$dara.isNull(request.shareUserGroupIdsShrink)) {
      body["shareUserGroupIds"] = request.shareUserGroupIdsShrink;
    }

    if (!$dara.isNull(request.shareUserIdsShrink)) {
      body["shareUserIds"] = request.shareUserIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableOutputItemShare",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/enableOutputItemShare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableOutputItemShareResponse>(await this.callApi(params, req, runtime), new $_model.EnableOutputItemShareResponse({}));
  }

  /**
   * Enables sharing for an output item and retrieves the share link.
   * 
   * @remarks
   * Enables sharing for an output item owned by the current calling user and returns the share link. You can locate the output item by outputItemId, or precisely locate it by sessionId and outputItemName. If both methods are provided simultaneously, outputItemId takes precedence.
   * 
   * @param request - EnableOutputItemShareRequest
   * @returns EnableOutputItemShareResponse
   */
  async enableOutputItemShare(request: $_model.EnableOutputItemShareRequest): Promise<$_model.EnableOutputItemShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableOutputItemShareWithOptions(request, headers, runtime);
  }

  /**
   * Enables an API token.
   * 
   * @remarks
   * Enables the INSTANCE token for a user (idempotent).
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is required).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls enable_token:
   *        - If an ACTIVE token exists, returns idempotently (only the masked value is returned, and the plaintext is not issued again).
   *        - If an INACTIVE token exists, reactivates it (returns the plaintext).
   *        - If no token exists, creates one (returns the plaintext).
   *     Security constraint: The token plaintext is returned only once when the token is first enabled. Subsequent idempotent calls do not return the plaintext.
   * 
   * @param request - EnableTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableTokenResponse
   */
  async enableTokenWithOptions(request: $_model.EnableTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableToken",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/enableToken`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableTokenResponse>(await this.callApi(params, req, runtime), new $_model.EnableTokenResponse({}));
  }

  /**
   * Enables an API token.
   * 
   * @remarks
   * Enables the INSTANCE token for a user (idempotent).
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is required).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls enable_token:
   *        - If an ACTIVE token exists, returns idempotently (only the masked value is returned, and the plaintext is not issued again).
   *        - If an INACTIVE token exists, reactivates it (returns the plaintext).
   *        - If no token exists, creates one (returns the plaintext).
   *     Security constraint: The token plaintext is returned only once when the token is first enabled. Subsequent idempotent calls do not return the plaintext.
   * 
   * @param request - EnableTokenRequest
   * @returns EnableTokenResponse
   */
  async enableToken(request: $_model.EnableTokenRequest): Promise<$_model.EnableTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableTokenWithOptions(request, headers, runtime);
  }

  /**
   * Executes a scheduled task immediately.
   * 
   * @param request - ExecuteScheduledTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteScheduledTaskResponse
   */
  async executeScheduledTaskWithOptions(request: $_model.ExecuteScheduledTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteScheduledTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      body["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteScheduledTask",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/executeScheduledTask`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteScheduledTaskResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteScheduledTaskResponse({}));
  }

  /**
   * Executes a scheduled task immediately.
   * 
   * @param request - ExecuteScheduledTaskRequest
   * @returns ExecuteScheduledTaskResponse
   */
  async executeScheduledTask(request: $_model.ExecuteScheduledTaskRequest): Promise<$_model.ExecuteScheduledTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.executeScheduledTaskWithOptions(request, headers, runtime);
  }

  /**
   * Exports a simplified template definition that can be re-imported by valid members.
   * 
   * @remarks
   * Exports a simplified template definition that can be re-imported by valid members.
   * 
   * @param request - ExportWorkflowTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportWorkflowTemplateResponse
   */
  async exportWorkflowTemplateWithOptions(request: $_model.ExportWorkflowTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExportWorkflowTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportWorkflowTemplate",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/exportWorkflowTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportWorkflowTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ExportWorkflowTemplateResponse({}));
  }

  /**
   * Exports a simplified template definition that can be re-imported by valid members.
   * 
   * @remarks
   * Exports a simplified template definition that can be re-imported by valid members.
   * 
   * @param request - ExportWorkflowTemplateRequest
   * @returns ExportWorkflowTemplateResponse
   */
  async exportWorkflowTemplate(request: $_model.ExportWorkflowTemplateRequest): Promise<$_model.ExportWorkflowTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.exportWorkflowTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Generates a non-persistent template draft by calling a large language model (LLM) as a valid member and consumes the LLM quota of the tenant.
   * 
   * @remarks
   * Generates a non-persistent template draft by calling a large language model (LLM) as a valid member and consumes the LLM quota of the tenant.
   * 
   * @param tmpReq - GenerateWorkflowTemplateDraftRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GenerateWorkflowTemplateDraftResponse
   */
  async generateWorkflowTemplateDraftWithOptions(tmpReq: $_model.GenerateWorkflowTemplateDraftRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GenerateWorkflowTemplateDraftResponse> {
    tmpReq.validate();
    let request = new $_model.GenerateWorkflowTemplateDraftShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.previousDraft)) {
      request.previousDraftShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.previousDraft, "previousDraft", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.previousDraftShrink)) {
      body["previousDraft"] = request.previousDraftShrink;
    }

    if (!$dara.isNull(request.requirement)) {
      body["requirement"] = request.requirement;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GenerateWorkflowTemplateDraft",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/generateWorkflowTemplateDraft`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GenerateWorkflowTemplateDraftResponse>(await this.callApi(params, req, runtime), new $_model.GenerateWorkflowTemplateDraftResponse({}));
  }

  /**
   * Generates a non-persistent template draft by calling a large language model (LLM) as a valid member and consumes the LLM quota of the tenant.
   * 
   * @remarks
   * Generates a non-persistent template draft by calling a large language model (LLM) as a valid member and consumes the LLM quota of the tenant.
   * 
   * @param request - GenerateWorkflowTemplateDraftRequest
   * @returns GenerateWorkflowTemplateDraftResponse
   */
  async generateWorkflowTemplateDraft(request: $_model.GenerateWorkflowTemplateDraftRequest): Promise<$_model.GenerateWorkflowTemplateDraftResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.generateWorkflowTemplateDraftWithOptions(request, headers, runtime);
  }

  /**
   * Queries the workflow agent operation logs.
   * 
   * @remarks
   * Queries the operation logs of a workflow agent.
   * 
   * @param request - GetAgentWorkLogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgentWorkLogResponse
   */
  async getAgentWorkLogWithOptions(request: $_model.GetAgentWorkLogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgentWorkLogResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgentWorkLog",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getAgentWorkLog`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgentWorkLogResponse>(await this.callApi(params, req, runtime), new $_model.GetAgentWorkLogResponse({}));
  }

  /**
   * Queries the workflow agent operation logs.
   * 
   * @remarks
   * Queries the operation logs of a workflow agent.
   * 
   * @param request - GetAgentWorkLogRequest
   * @returns GetAgentWorkLogResponse
   */
  async getAgentWorkLog(request: $_model.GetAgentWorkLogRequest): Promise<$_model.GetAgentWorkLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAgentWorkLogWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves DingTalk meeting content for the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - For use only with the Winnexo lightweight workspace.
   * - Retrieves the title, meeting summary, to-do items, and full transcription based on the DingTalk meeting minutes ID.
   * - Does not download audio or video. The entire operation fails if any content fails to be read.
   * 
   * @param request - GetAliDingMinutesContentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAliDingMinutesContentResponse
   */
  async getAliDingMinutesContentWithOptions(request: $_model.GetAliDingMinutesContentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAliDingMinutesContentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.minutesId)) {
      body["minutesId"] = request.minutesId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAliDingMinutesContent",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getAliDingMinutesContent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAliDingMinutesContentResponse>(await this.callApi(params, req, runtime), new $_model.GetAliDingMinutesContentResponse({}));
  }

  /**
   * Retrieves DingTalk meeting content for the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - For use only with the Winnexo lightweight workspace.
   * - Retrieves the title, meeting summary, to-do items, and full transcription based on the DingTalk meeting minutes ID.
   * - Does not download audio or video. The entire operation fails if any content fails to be read.
   * 
   * @param request - GetAliDingMinutesContentRequest
   * @returns GetAliDingMinutesContentResponse
   */
  async getAliDingMinutesContent(request: $_model.GetAliDingMinutesContentRequest): Promise<$_model.GetAliDingMinutesContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAliDingMinutesContentWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the session details.
   * 
   * @remarks
   * ## Request description
   * - This API uploads a file to the My Resources section of a specified digital employee.
   * - The `source_type` parameter is fixed to `FILE`, the `scope` parameter is fixed to `PERSONAL`, and the `platform` parameter is fixed to `LOCAL`.
   * - You must provide an OSS persistence URL (`filePath`) for the file. Other information, such as the public access URL and original file name, is optional.
   * - If you do not specify a target folder ID (`directoryId`), the file is automatically attached to the default root folder of the current digital employee. If you specify a folder ID, make sure that the folder belongs to the personal folder of the invoker.
   * - This API supports security authentication and uses multiple methods (such as AK, BearerToken, and APP) to authenticate requests.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - GetChatSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetChatSessionResponse
   */
  async getChatSessionWithOptions(request: $_model.GetChatSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetChatSessionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.limit)) {
      query["limit"] = request.limit;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetChatSession",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getChatSession`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetChatSessionResponse>(await this.callApi(params, req, runtime), new $_model.GetChatSessionResponse({}));
  }

  /**
   * Retrieves the session details.
   * 
   * @remarks
   * ## Request description
   * - This API uploads a file to the My Resources section of a specified digital employee.
   * - The `source_type` parameter is fixed to `FILE`, the `scope` parameter is fixed to `PERSONAL`, and the `platform` parameter is fixed to `LOCAL`.
   * - You must provide an OSS persistence URL (`filePath`) for the file. Other information, such as the public access URL and original file name, is optional.
   * - If you do not specify a target folder ID (`directoryId`), the file is automatically attached to the default root folder of the current digital employee. If you specify a folder ID, make sure that the folder belongs to the personal folder of the invoker.
   * - This API supports security authentication and uses multiple methods (such as AK, BearerToken, and APP) to authenticate requests.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - GetChatSessionRequest
   * @returns GetChatSessionResponse
   */
  async getChatSession(request: $_model.GetChatSessionRequest): Promise<$_model.GetChatSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getChatSessionWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the content, preview URL, or short-term download URL of a file generated by a digital worker conversation.
   * 
   * @remarks
   * Retrieves the content, preview URL, or short-term download URL of a file generated by a digital worker conversation. Supports USER_OUTPUT_ITEM file references in workflow nodes. The caller must pass permission verification for the tenant, space member, and file source. You do not need to register the file as a work item artifact. This operation does not accept artifactId.
   * 
   * @param request - GetCollaborationGroupOutputItemPreviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCollaborationGroupOutputItemPreviewResponse
   */
  async getCollaborationGroupOutputItemPreviewWithOptions(request: $_model.GetCollaborationGroupOutputItemPreviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCollaborationGroupOutputItemPreviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.itemId)) {
      body["itemId"] = request.itemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCollaborationGroupOutputItemPreview",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getCollaborationGroupOutputItemPreview`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCollaborationGroupOutputItemPreviewResponse>(await this.callApi(params, req, runtime), new $_model.GetCollaborationGroupOutputItemPreviewResponse({}));
  }

  /**
   * Retrieves the content, preview URL, or short-term download URL of a file generated by a digital worker conversation.
   * 
   * @remarks
   * Retrieves the content, preview URL, or short-term download URL of a file generated by a digital worker conversation. Supports USER_OUTPUT_ITEM file references in workflow nodes. The caller must pass permission verification for the tenant, space member, and file source. You do not need to register the file as a work item artifact. This operation does not accept artifactId.
   * 
   * @param request - GetCollaborationGroupOutputItemPreviewRequest
   * @returns GetCollaborationGroupOutputItemPreviewResponse
   */
  async getCollaborationGroupOutputItemPreview(request: $_model.GetCollaborationGroupOutputItemPreviewRequest): Promise<$_model.GetCollaborationGroupOutputItemPreviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCollaborationGroupOutputItemPreviewWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the full schema that overlays the active schema with the personal draft.
   * 
   * @remarks
   * Retrieves the full schema YAML that overlays the active schema with the personal draft (personal token only).
   *     Business orchestration:
   *     1. Draft domain identity verification (personal token only. Deployment or system-level tokens are rejected) and semantic view permission verification.
   *     2. If no personal draft exists, the full active YAML is returned (underlying short path). If a draft exists, the overlaid full YAML is returned for editor display and pre-release preview.
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.GraphSchema.*: The graph does not exist.
   * 
   * @param request - GetGraphDraftAssembledRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGraphDraftAssembledResponse
   */
  async getGraphDraftAssembledWithOptions(request: $_model.GetGraphDraftAssembledRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGraphDraftAssembledResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGraphDraftAssembled",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getGraphDraftAssembled`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGraphDraftAssembledResponse>(await this.callApi(params, req, runtime), new $_model.GetGraphDraftAssembledResponse({}));
  }

  /**
   * Retrieves the full schema that overlays the active schema with the personal draft.
   * 
   * @remarks
   * Retrieves the full schema YAML that overlays the active schema with the personal draft (personal token only).
   *     Business orchestration:
   *     1. Draft domain identity verification (personal token only. Deployment or system-level tokens are rejected) and semantic view permission verification.
   *     2. If no personal draft exists, the full active YAML is returned (underlying short path). If a draft exists, the overlaid full YAML is returned for editor display and pre-release preview.
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.GraphSchema.*: The graph does not exist.
   * 
   * @param request - GetGraphDraftAssembledRequest
   * @returns GetGraphDraftAssembledResponse
   */
  async getGraphDraftAssembled(request: $_model.GetGraphDraftAssembledRequest): Promise<$_model.GetGraphDraftAssembledResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGraphDraftAssembledWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the active graph schema readable by the current user.
   * 
   * @remarks
   * Reads the active schema content and applies security trimming based on the READ permissions of the token user for semantic resources.
   * 
   * @param request - GetGraphSchemaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGraphSchemaResponse
   */
  async getGraphSchemaWithOptions(request: $_model.GetGraphSchemaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGraphSchemaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGraphSchema",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getGraphSchema`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGraphSchemaResponse>(await this.callApi(params, req, runtime), new $_model.GetGraphSchemaResponse({}));
  }

  /**
   * Retrieves the active graph schema readable by the current user.
   * 
   * @remarks
   * Reads the active schema content and applies security trimming based on the READ permissions of the token user for semantic resources.
   * 
   * @param request - GetGraphSchemaRequest
   * @returns GetGraphSchemaResponse
   */
  async getGraphSchema(request: $_model.GetGraphSchemaRequest): Promise<$_model.GetGraphSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGraphSchemaWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the complete schema of a graph from the management perspective.
   * 
   * @remarks
   * Retrieves the complete active schema of a graph from the management perspective through OpenAPI. This operation does not perform resource-level permission trimming and requires semantic view permissions at the entry point.
   *     The graphStatus and hasDraft fields reflect the personal draft and publishing status from the perspective of the current caller.
   *     Deployment or system-level tokens do not have personal identities, so hasDraft is always false.
   *     Error codes:
   *     - ERR.GraphSchema.GraphSchemaNotFound: The graph does not exist.
   * 
   * @param request - GetGraphSchemaDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGraphSchemaDetailResponse
   */
  async getGraphSchemaDetailWithOptions(request: $_model.GetGraphSchemaDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGraphSchemaDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGraphSchemaDetail",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getGraphSchemaDetail`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGraphSchemaDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetGraphSchemaDetailResponse({}));
  }

  /**
   * Retrieves the complete schema of a graph from the management perspective.
   * 
   * @remarks
   * Retrieves the complete active schema of a graph from the management perspective through OpenAPI. This operation does not perform resource-level permission trimming and requires semantic view permissions at the entry point.
   *     The graphStatus and hasDraft fields reflect the personal draft and publishing status from the perspective of the current caller.
   *     Deployment or system-level tokens do not have personal identities, so hasDraft is always false.
   *     Error codes:
   *     - ERR.GraphSchema.GraphSchemaNotFound: The graph does not exist.
   * 
   * @param request - GetGraphSchemaDetailRequest
   * @returns GetGraphSchemaDetailResponse
   */
  async getGraphSchemaDetail(request: $_model.GetGraphSchemaDetailRequest): Promise<$_model.GetGraphSchemaDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGraphSchemaDetailWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of materials in a collaboration space.
   * 
   * @remarks
   * Queries visible materials in a specified space in read-only mode. Unauthorized and invalid references are rejected, and the space directory is not initialized.
   * 
   * @param request - GetGroupSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGroupSourceResponse
   */
  async getGroupSourceWithOptions(request: $_model.GetGroupSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGroupSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGroupSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getGroupSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGroupSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetGroupSourceResponse({}));
  }

  /**
   * Retrieves the details of materials in a collaboration space.
   * 
   * @remarks
   * Queries visible materials in a specified space in read-only mode. Unauthorized and invalid references are rejected, and the space directory is not initialized.
   * 
   * @param request - GetGroupSourceRequest
   * @returns GetGroupSourceResponse
   */
  async getGroupSource(request: $_model.GetGroupSourceRequest): Promise<$_model.GetGroupSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGroupSourceWithOptions(request, headers, runtime);
  }

  /**
   * Queries the expiration time of the latest standard package instance created for a tenant.
   * 
   * @remarks
   * ## Request description
   * - This API queries the expiration time of the latest standard package instance created for a specified tenant.
   * - If no relevant standard package instance is found, the `found` field returns `False`.
   * - You can specify the tenant ID to query by using the `tenantId` parameter. By default, the tenant ID of the caller is used.
   * - The request method is POST, and the request must be sent over HTTPS.
   * - Valid authentication information, such as an AccessKey pair, bearer token, or application credential, is required to complete the request.
   * 
   * @param request - GetInstanceExpireTimeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceExpireTimeResponse
   */
  async getInstanceExpireTimeWithOptions(request: $_model.GetInstanceExpireTimeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceExpireTimeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstanceExpireTime",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getInstanceExpireTime`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceExpireTimeResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceExpireTimeResponse({}));
  }

  /**
   * Queries the expiration time of the latest standard package instance created for a tenant.
   * 
   * @remarks
   * ## Request description
   * - This API queries the expiration time of the latest standard package instance created for a specified tenant.
   * - If no relevant standard package instance is found, the `found` field returns `False`.
   * - You can specify the tenant ID to query by using the `tenantId` parameter. By default, the tenant ID of the caller is used.
   * - The request method is POST, and the request must be sent over HTTPS.
   * - Valid authentication information, such as an AccessKey pair, bearer token, or application credential, is required to complete the request.
   * 
   * @param request - GetInstanceExpireTimeRequest
   * @returns GetInstanceExpireTimeResponse
   */
  async getInstanceExpireTime(request: $_model.GetInstanceExpireTimeRequest): Promise<$_model.GetInstanceExpireTimeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInstanceExpireTimeWithOptions(request, headers, runtime);
  }

  /**
   * Queries the digital employee association mode, explicit association list, and AI version summary switch for a standard enterprise knowledge base.
   * 
   * @remarks
   * Requires the platform user identity of the current tenant and knowledge base management permissions for the target knowledge base. Read-only content permissions are insufficient to call this operation. Only the root folder of a standard enterprise self-managed knowledge base is supported. Personal spaces, group knowledge bases, any subdirectory, and special knowledge bases are not supported. This operation does not create configurations. If the Settings for ALL were not explicitly configured historically for the associate pattern, SPECIFIED is returned. The meaning of an empty list must be interpreted in conjunction with the pattern. The historical default value for the version summary is false. To modify these configurations, call UpdateTenantDirectory. To read LLM Wiki configurations, call GetKnowledgeBaseSmartIndexConfiguration.
   * 
   * @param request - GetKnowledgeBaseConfigurationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKnowledgeBaseConfigurationResponse
   */
  async getKnowledgeBaseConfigurationWithOptions(request: $_model.GetKnowledgeBaseConfigurationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetKnowledgeBaseConfigurationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKnowledgeBaseConfiguration",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getKnowledgeBaseConfiguration`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKnowledgeBaseConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.GetKnowledgeBaseConfigurationResponse({}));
  }

  /**
   * Queries the digital employee association mode, explicit association list, and AI version summary switch for a standard enterprise knowledge base.
   * 
   * @remarks
   * Requires the platform user identity of the current tenant and knowledge base management permissions for the target knowledge base. Read-only content permissions are insufficient to call this operation. Only the root folder of a standard enterprise self-managed knowledge base is supported. Personal spaces, group knowledge bases, any subdirectory, and special knowledge bases are not supported. This operation does not create configurations. If the Settings for ALL were not explicitly configured historically for the associate pattern, SPECIFIED is returned. The meaning of an empty list must be interpreted in conjunction with the pattern. The historical default value for the version summary is false. To modify these configurations, call UpdateTenantDirectory. To read LLM Wiki configurations, call GetKnowledgeBaseSmartIndexConfiguration.
   * 
   * @param request - GetKnowledgeBaseConfigurationRequest
   * @returns GetKnowledgeBaseConfigurationResponse
   */
  async getKnowledgeBaseConfiguration(request: $_model.GetKnowledgeBaseConfigurationRequest): Promise<$_model.GetKnowledgeBaseConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getKnowledgeBaseConfigurationWithOptions(request, headers, runtime);
  }

  /**
   * Queries the LLM Wiki (OKF) switch, execution plan, configuration version, artifact references, and task status for a standard enterprise knowledge base.
   * 
   * @remarks
   * Requires an active member identity in the current tenant. Target knowledge base management or users with visibility permissions to the knowledge base content can read it. Only the root folder of a standard enterprise knowledge base is supported. If not configured, it returns enabled=false, revision=0, and lifecycle=DISABLED, without creating a configuration, node, or bill. Read the revision before updating to use as the expectedRevision for UpdateKnowledgeBaseSmartIndexConfiguration. After updating, you can use this operation to query the asynchronous build and cleanup status.
   * 
   * @param request - GetKnowledgeBaseSmartIndexConfigurationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKnowledgeBaseSmartIndexConfigurationResponse
   */
  async getKnowledgeBaseSmartIndexConfigurationWithOptions(request: $_model.GetKnowledgeBaseSmartIndexConfigurationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetKnowledgeBaseSmartIndexConfigurationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKnowledgeBaseSmartIndexConfiguration",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getKnowledgeBaseSmartIndexConfiguration`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKnowledgeBaseSmartIndexConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.GetKnowledgeBaseSmartIndexConfigurationResponse({}));
  }

  /**
   * Queries the LLM Wiki (OKF) switch, execution plan, configuration version, artifact references, and task status for a standard enterprise knowledge base.
   * 
   * @remarks
   * Requires an active member identity in the current tenant. Target knowledge base management or users with visibility permissions to the knowledge base content can read it. Only the root folder of a standard enterprise knowledge base is supported. If not configured, it returns enabled=false, revision=0, and lifecycle=DISABLED, without creating a configuration, node, or bill. Read the revision before updating to use as the expectedRevision for UpdateKnowledgeBaseSmartIndexConfiguration. After updating, you can use this operation to query the asynchronous build and cleanup status.
   * 
   * @param request - GetKnowledgeBaseSmartIndexConfigurationRequest
   * @returns GetKnowledgeBaseSmartIndexConfigurationResponse
   */
  async getKnowledgeBaseSmartIndexConfiguration(request: $_model.GetKnowledgeBaseSmartIndexConfigurationRequest): Promise<$_model.GetKnowledgeBaseSmartIndexConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getKnowledgeBaseSmartIndexConfigurationWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a specific knowledge entry in the enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to retrieve the details of a specific knowledge entry in the enterprise knowledge base.
   * - To call this operation, you must have the DEVELOPMENT_KB_VIEW feature permission.
   * - The knowledge entry details include but are not limited to the knowledge type, name, and description.
   * - You must provide the sourceId parameter in the request to identify the knowledge entry to query.
   * - The tenantId parameter is optional. By default, the tenant ID of the caller is used.
   * - Authentication is supported through AK, BearerToken, or APP.
   * - Security constraint: tenant_id and user_id can only be derived from the authenticated identity.
   * 
   * @param request - GetKnowledgeBaseSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKnowledgeBaseSourceResponse
   */
  async getKnowledgeBaseSourceWithOptions(request: $_model.GetKnowledgeBaseSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetKnowledgeBaseSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKnowledgeBaseSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getKnowledgeBaseSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKnowledgeBaseSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetKnowledgeBaseSourceResponse({}));
  }

  /**
   * Queries the details of a specific knowledge entry in the enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to retrieve the details of a specific knowledge entry in the enterprise knowledge base.
   * - To call this operation, you must have the DEVELOPMENT_KB_VIEW feature permission.
   * - The knowledge entry details include but are not limited to the knowledge type, name, and description.
   * - You must provide the sourceId parameter in the request to identify the knowledge entry to query.
   * - The tenantId parameter is optional. By default, the tenant ID of the caller is used.
   * - Authentication is supported through AK, BearerToken, or APP.
   * - Security constraint: tenant_id and user_id can only be derived from the authenticated identity.
   * 
   * @param request - GetKnowledgeBaseSourceRequest
   * @returns GetKnowledgeBaseSourceResponse
   */
  async getKnowledgeBaseSource(request: $_model.GetKnowledgeBaseSourceRequest): Promise<$_model.GetKnowledgeBaseSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getKnowledgeBaseSourceWithOptions(request, headers, runtime);
  }

  /**
   * Queries the automatic memory collection switch.
   * 
   * @remarks
   * Manages memory for personal or specified writing collaboration workspaces based on the authenticated user. In workspace mode, the permissions of active members are inherited.
   * 
   * @param request - GetMemoryAutoExtractionSwitchRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryAutoExtractionSwitchResponse
   */
  async getMemoryAutoExtractionSwitchWithOptions(request: $_model.GetMemoryAutoExtractionSwitchRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryAutoExtractionSwitchResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.ownerType)) {
      body["ownerType"] = request.ownerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryAutoExtractionSwitch",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getMemoryAutoExtractionSwitch`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryAutoExtractionSwitchResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryAutoExtractionSwitchResponse({}));
  }

  /**
   * Queries the automatic memory collection switch.
   * 
   * @remarks
   * Manages memory for personal or specified writing collaboration workspaces based on the authenticated user. In workspace mode, the permissions of active members are inherited.
   * 
   * @param request - GetMemoryAutoExtractionSwitchRequest
   * @returns GetMemoryAutoExtractionSwitchResponse
   */
  async getMemoryAutoExtractionSwitch(request: $_model.GetMemoryAutoExtractionSwitchRequest): Promise<$_model.GetMemoryAutoExtractionSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryAutoExtractionSwitchWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a memory.
   * 
   * @remarks
   * Manages personal memories or memories in a specified writing collaboration workspace based on the authenticated user. The workspace mode inherits the permissions of active members.
   * 
   * @param request - GetMemoryDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryDetailResponse
   */
  async getMemoryDetailWithOptions(request: $_model.GetMemoryDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.ownerType)) {
      body["ownerType"] = request.ownerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryDetail",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getMemoryDetail`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryDetailResponse({}));
  }

  /**
   * Queries the details of a memory.
   * 
   * @remarks
   * Manages personal memories or memories in a specified writing collaboration workspace based on the authenticated user. The workspace mode inherits the permissions of active members.
   * 
   * @param request - GetMemoryDetailRequest
   * @returns GetMemoryDetailResponse
   */
  async getMemoryDetail(request: $_model.GetMemoryDetailRequest): Promise<$_model.GetMemoryDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryDetailWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of an instance node.
   * 
   * @remarks
   * Queries the complete details of an instance node.
   * 
   * @param request - GetNodeDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNodeDetailResponse
   */
  async getNodeDetailWithOptions(request: $_model.GetNodeDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetNodeDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNodeDetail",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getNodeDetail`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNodeDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetNodeDetailResponse({}));
  }

  /**
   * Queries the details of an instance node.
   * 
   * @remarks
   * Queries the complete details of an instance node.
   * 
   * @param request - GetNodeDetailRequest
   * @returns GetNodeDetailResponse
   */
  async getNodeDetail(request: $_model.GetNodeDetailRequest): Promise<$_model.GetNodeDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getNodeDetailWithOptions(request, headers, runtime);
  }

  /**
   * Queries personal scheduled task sessions.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the DEVELOPMENT_KB_MANAGE feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (filePath).
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of the file information.
   * - If directoryId is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee by default.
   * - You can use sourceTags to add tags to resources for subsequent management and retrieval.
   * - This operation triggers a billing bill (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param request - GetScheduledTaskConversationRecordsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetScheduledTaskConversationRecordsResponse
   */
  async getScheduledTaskConversationRecordsWithOptions(request: $_model.GetScheduledTaskConversationRecordsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetScheduledTaskConversationRecordsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.initiatorUserId)) {
      query["initiatorUserId"] = request.initiatorUserId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.page)) {
      query["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetScheduledTaskConversationRecords",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getScheduledTaskConversationRecords`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetScheduledTaskConversationRecordsResponse>(await this.callApi(params, req, runtime), new $_model.GetScheduledTaskConversationRecordsResponse({}));
  }

  /**
   * Queries personal scheduled task sessions.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the DEVELOPMENT_KB_MANAGE feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (filePath).
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of the file information.
   * - If directoryId is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee by default.
   * - You can use sourceTags to add tags to resources for subsequent management and retrieval.
   * - This operation triggers a billing bill (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param request - GetScheduledTaskConversationRecordsRequest
   * @returns GetScheduledTaskConversationRecordsResponse
   */
  async getScheduledTaskConversationRecords(request: $_model.GetScheduledTaskConversationRecordsRequest): Promise<$_model.GetScheduledTaskConversationRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getScheduledTaskConversationRecordsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the execution details of a scheduled task.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (`filePath`).
   * - Optional parameters include the public access URL and original file name of the file to enhance the integrity of the file information.
   * - If `directoryId` is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, it is bound to the default root directory of the current digital employee by default.
   * - You can add tags to resources by using `sourceTags` for subsequent management and retrieval.
   * - This operation triggers a billing bill (UNSTRUCTURED_PARSE). Make sure your account balance is sufficient.
   * 
   * @param request - GetScheduledTaskExecutionDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetScheduledTaskExecutionDetailResponse
   */
  async getScheduledTaskExecutionDetailWithOptions(request: $_model.GetScheduledTaskExecutionDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetScheduledTaskExecutionDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.executionId)) {
      query["executionId"] = request.executionId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetScheduledTaskExecutionDetail",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getScheduledTaskExecutionDetail`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetScheduledTaskExecutionDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetScheduledTaskExecutionDetailResponse({}));
  }

  /**
   * Retrieves the execution details of a scheduled task.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (`filePath`).
   * - Optional parameters include the public access URL and original file name of the file to enhance the integrity of the file information.
   * - If `directoryId` is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, it is bound to the default root directory of the current digital employee by default.
   * - You can add tags to resources by using `sourceTags` for subsequent management and retrieval.
   * - This operation triggers a billing bill (UNSTRUCTURED_PARSE). Make sure your account balance is sufficient.
   * 
   * @param request - GetScheduledTaskExecutionDetailRequest
   * @returns GetScheduledTaskExecutionDetailResponse
   */
  async getScheduledTaskExecutionDetail(request: $_model.GetScheduledTaskExecutionDetailRequest): Promise<$_model.GetScheduledTaskExecutionDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getScheduledTaskExecutionDetailWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the execution records of scheduled tasks.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API.
   * - When uploading a file, you must provide the OSS persistence address of the file (`filePath`).
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of the file information.
   * - If `directoryId` is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee.
   * - You can use `sourceTags` to add tags to resources for subsequent management and retrieval.
   * - This operation triggers a bill for UNSTRUCTURED_PARSE. Make sure that your account balance is sufficient.
   * 
   * @param request - GetScheduledTaskExecutionRecordsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetScheduledTaskExecutionRecordsResponse
   */
  async getScheduledTaskExecutionRecordsWithOptions(request: $_model.GetScheduledTaskExecutionRecordsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetScheduledTaskExecutionRecordsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      query["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.initiatorUserId)) {
      query["initiatorUserId"] = request.initiatorUserId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.page)) {
      query["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetScheduledTaskExecutionRecords",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getScheduledTaskExecutionRecords`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetScheduledTaskExecutionRecordsResponse>(await this.callApi(params, req, runtime), new $_model.GetScheduledTaskExecutionRecordsResponse({}));
  }

  /**
   * Retrieves the execution records of scheduled tasks.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API.
   * - When uploading a file, you must provide the OSS persistence address of the file (`filePath`).
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of the file information.
   * - If `directoryId` is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee.
   * - You can use `sourceTags` to add tags to resources for subsequent management and retrieval.
   * - This operation triggers a bill for UNSTRUCTURED_PARSE. Make sure that your account balance is sufficient.
   * 
   * @param request - GetScheduledTaskExecutionRecordsRequest
   * @returns GetScheduledTaskExecutionRecordsResponse
   */
  async getScheduledTaskExecutionRecords(request: $_model.GetScheduledTaskExecutionRecordsRequest): Promise<$_model.GetScheduledTaskExecutionRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getScheduledTaskExecutionRecordsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the push configuration options for scheduled tasks.
   * 
   * @remarks
   * Queries the channels and methods available to the current user for scheduled task push notifications.
   * 
   * @param request - GetScheduledTaskPushOptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetScheduledTaskPushOptionsResponse
   */
  async getScheduledTaskPushOptionsWithOptions(request: $_model.GetScheduledTaskPushOptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetScheduledTaskPushOptionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetScheduledTaskPushOptions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getScheduledTaskPushOptions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetScheduledTaskPushOptionsResponse>(await this.callApi(params, req, runtime), new $_model.GetScheduledTaskPushOptionsResponse({}));
  }

  /**
   * Retrieves the push configuration options for scheduled tasks.
   * 
   * @remarks
   * Queries the channels and methods available to the current user for scheduled task push notifications.
   * 
   * @param request - GetScheduledTaskPushOptionsRequest
   * @returns GetScheduledTaskPushOptionsResponse
   */
  async getScheduledTaskPushOptions(request: $_model.GetScheduledTaskPushOptionsRequest): Promise<$_model.GetScheduledTaskPushOptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getScheduledTaskPushOptionsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the understanding details of a scheduled task.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API.
   * - You must provide the OSS persistence address (`filePath`) of the file when uploading it.
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of file information.
   * - If you specify `directoryId`, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee.
   * - You can use `sourceTags` to add tags to resources for subsequent management and retrieval.
   * - This operation generates a bill for UNSTRUCTURED_PARSE. Make sure that your account balance is sufficient.
   * 
   * @deprecated OpenAPI GetScheduledTaskUnderstandDetail is deprecated
   * 
   * @param tmpReq - GetScheduledTaskUnderstandDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetScheduledTaskUnderstandDetailResponse
   */
  async getScheduledTaskUnderstandDetailWithOptions(tmpReq: $_model.GetScheduledTaskUnderstandDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetScheduledTaskUnderstandDetailResponse> {
    tmpReq.validate();
    let request = new $_model.GetScheduledTaskUnderstandDetailShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.digitalEmployeeName)) {
      request.digitalEmployeeNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.digitalEmployeeName, "digitalEmployeeName", "json");
    }

    if (!$dara.isNull(tmpReq.segments)) {
      request.segmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.segments, "segments", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      query["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.digitalEmployeeNameShrink)) {
      query["digitalEmployeeName"] = request.digitalEmployeeNameShrink;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.segmentsShrink)) {
      query["segments"] = request.segmentsShrink;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.userInput)) {
      query["userInput"] = request.userInput;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetScheduledTaskUnderstandDetail",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getScheduledTaskUnderstandDetail`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetScheduledTaskUnderstandDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetScheduledTaskUnderstandDetailResponse({}));
  }

  /**
   * Retrieves the understanding details of a scheduled task.
   * 
   * @remarks
   * ## Request description
   * - This operation uploads files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API.
   * - You must provide the OSS persistence address (`filePath`) of the file when uploading it.
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of file information.
   * - If you specify `directoryId`, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee.
   * - You can use `sourceTags` to add tags to resources for subsequent management and retrieval.
   * - This operation generates a bill for UNSTRUCTURED_PARSE. Make sure that your account balance is sufficient.
   * 
   * @deprecated OpenAPI GetScheduledTaskUnderstandDetail is deprecated
   * 
   * @param request - GetScheduledTaskUnderstandDetailRequest
   * @returns GetScheduledTaskUnderstandDetailResponse
   */
  // Deprecated
  async getScheduledTaskUnderstandDetail(request: $_model.GetScheduledTaskUnderstandDetailRequest): Promise<$_model.GetScheduledTaskUnderstandDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getScheduledTaskUnderstandDetailWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of a skill.
   * 
   * @remarks
   * ## Request description
   * Queries skill details by SkillCode or SkillName, including metadata, input parameter schema, and SKILL.md summary.
   * - **TenantId**: Optional common parameter. Passed through to the backend header by the gateway. If not provided, the default tenant of the current caller is used.
   * - **SkillCode**: Mutually exclusive with SkillName. If both are provided, SkillCode takes precedence.
   * - **SkillName**: Mutually exclusive with SkillCode. Returns `ERR.SkillHub.SkillNameAmbiguous` if the name is not unique within the tenant.
   * - **ViewMode**: Optional. `draft` (draft/edit view) or `published` (published view, default).
   * - **IncludeSkillFiles**: Optional. Specifies whether to return the complete skill file tree (SKILL.md / scripts / templates). Default value: `false`.
   * 
   * @param request - GetSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSkillResponse
   */
  async getSkillWithOptions(request: $_model.GetSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSkillResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.includeSkillFiles)) {
      body["includeSkillFiles"] = request.includeSkillFiles;
    }

    if (!$dara.isNull(request.skillCode)) {
      body["skillCode"] = request.skillCode;
    }

    if (!$dara.isNull(request.skillName)) {
      body["skillName"] = request.skillName;
    }

    if (!$dara.isNull(request.viewMode)) {
      body["viewMode"] = request.viewMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSkill",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getSkill`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSkillResponse>(await this.callApi(params, req, runtime), new $_model.GetSkillResponse({}));
  }

  /**
   * Retrieves the details of a skill.
   * 
   * @remarks
   * ## Request description
   * Queries skill details by SkillCode or SkillName, including metadata, input parameter schema, and SKILL.md summary.
   * - **TenantId**: Optional common parameter. Passed through to the backend header by the gateway. If not provided, the default tenant of the current caller is used.
   * - **SkillCode**: Mutually exclusive with SkillName. If both are provided, SkillCode takes precedence.
   * - **SkillName**: Mutually exclusive with SkillCode. Returns `ERR.SkillHub.SkillNameAmbiguous` if the name is not unique within the tenant.
   * - **ViewMode**: Optional. `draft` (draft/edit view) or `published` (published view, default).
   * - **IncludeSkillFiles**: Optional. Specifies whether to return the complete skill file tree (SKILL.md / scripts / templates). Default value: `false`.
   * 
   * @param request - GetSkillRequest
   * @returns GetSkillResponse
   */
  async getSkill(request: $_model.GetSkillRequest): Promise<$_model.GetSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSkillWithOptions(request, headers, runtime);
  }

  /**
   * Queries the execution result of a skill.
   * 
   * @remarks
   * ## Request description
   * Queries the current status and result of an asynchronous task by using RunId.
   * - **State machine**: Running (PENDING/RUNNING) → Succeeded, Failed, or Cancelled.
   * - **TenantId**: An optional common parameter passed through by the gateway. The backend verifies that the RunId belongs to the current tenant. Otherwise, ERR.SkillHub.RunNotFound is returned to prevent existence leakage.
   * - **IncludeLogs**: Optional. Specifies whether to return execution logs. Default value: false.
   * If the execution succeeds, Result.Content[] is an array of MCP-style content blocks (Text, File, or Image).
   * 
   * @param request - GetSkillRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSkillRunResponse
   */
  async getSkillRunWithOptions(request: $_model.GetSkillRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSkillRunResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.includeLogs)) {
      body["includeLogs"] = request.includeLogs;
    }

    if (!$dara.isNull(request.runId)) {
      body["runId"] = request.runId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSkillRun",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getSkillRun`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSkillRunResponse>(await this.callApi(params, req, runtime), new $_model.GetSkillRunResponse({}));
  }

  /**
   * Queries the execution result of a skill.
   * 
   * @remarks
   * ## Request description
   * Queries the current status and result of an asynchronous task by using RunId.
   * - **State machine**: Running (PENDING/RUNNING) → Succeeded, Failed, or Cancelled.
   * - **TenantId**: An optional common parameter passed through by the gateway. The backend verifies that the RunId belongs to the current tenant. Otherwise, ERR.SkillHub.RunNotFound is returned to prevent existence leakage.
   * - **IncludeLogs**: Optional. Specifies whether to return execution logs. Default value: false.
   * If the execution succeeds, Result.Content[] is an array of MCP-style content blocks (Text, File, or Image).
   * 
   * @param request - GetSkillRunRequest
   * @returns GetSkillRunResponse
   */
  async getSkillRun(request: $_model.GetSkillRunRequest): Promise<$_model.GetSkillRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSkillRunWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a specified knowledge resource and supports returning large detail fields on demand.
   * 
   * @remarks
   * ## Request description
   * - The `tenant_id` parameter is derived only from the authenticated identity. If passed in the request body, it is ignored.
   * - The response does not expose audit fields such as `creator` or `modifier`. The `unstructured_docs[].content` field is not returned by default to avoid large response payloads.
   * - You can obtain more detailed information, including `settings`, `notes`, `structuredTables`, and `unstructuredDocs`, by setting the `includeDetails` parameter to `True`.
   * 
   * @param request - GetSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSourceResponse
   */
  async getSourceWithOptions(request: $_model.GetSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.includeDetails)) {
      body["includeDetails"] = request.includeDetails;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetSourceResponse({}));
  }

  /**
   * Queries the details of a specified knowledge resource and supports returning large detail fields on demand.
   * 
   * @remarks
   * ## Request description
   * - The `tenant_id` parameter is derived only from the authenticated identity. If passed in the request body, it is ignored.
   * - The response does not expose audit fields such as `creator` or `modifier`. The `unstructured_docs[].content` field is not returned by default to avoid large response payloads.
   * - You can obtain more detailed information, including `settings`, `notes`, `structuredTables`, and `unstructuredDocs`, by setting the `includeDetails` parameter to `True`.
   * 
   * @param request - GetSourceRequest
   * @returns GetSourceResponse
   */
  async getSource(request: $_model.GetSourceRequest): Promise<$_model.GetSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSourceWithOptions(request, headers, runtime);
  }

  /**
   * Generates a signed URL for uploading files directly to OSS.
   * 
   * @remarks
   * ## Request description
   * This API allows the caller to obtain a signed URL for uploading files directly to Alibaba Cloud Object Storage Service (OSS) based on information such as the file name. By using this URL, users can upload files directly to the specified OSS location without routing through an intermediate server, thereby improving efficiency and security.
   * - **Security constraints**: The `tenant_id` and `user_id` are derived solely from the authenticated identity. Even if provided in the request body, they are ignored.
   * - **Default value**: If the `expires` parameter is not specified, the default expiration time is 3,600 seconds (1 hour).
   * - **Content-Type**: If `contentType` is not provided, the system attempts to automatically infer the file type.
   * - **Scope**: The `scope` parameter defines whether the data source belongs to a personal or enterprise knowledge base. By default, this parameter may not need to be set.
   * 
   * @param request - GetSourceUploadSignatureRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSourceUploadSignatureResponse
   */
  async getSourceUploadSignatureWithOptions(request: $_model.GetSourceUploadSignatureRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSourceUploadSignatureResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.expires)) {
      body["expires"] = request.expires;
    }

    if (!$dara.isNull(request.filename)) {
      body["filename"] = request.filename;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.scope)) {
      body["scope"] = request.scope;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSourceUploadSignature",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getSourceUploadSignature`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSourceUploadSignatureResponse>(await this.callApi(params, req, runtime), new $_model.GetSourceUploadSignatureResponse({}));
  }

  /**
   * Generates a signed URL for uploading files directly to OSS.
   * 
   * @remarks
   * ## Request description
   * This API allows the caller to obtain a signed URL for uploading files directly to Alibaba Cloud Object Storage Service (OSS) based on information such as the file name. By using this URL, users can upload files directly to the specified OSS location without routing through an intermediate server, thereby improving efficiency and security.
   * - **Security constraints**: The `tenant_id` and `user_id` are derived solely from the authenticated identity. Even if provided in the request body, they are ignored.
   * - **Default value**: If the `expires` parameter is not specified, the default expiration time is 3,600 seconds (1 hour).
   * - **Content-Type**: If `contentType` is not provided, the system attempts to automatically infer the file type.
   * - **Scope**: The `scope` parameter defines whether the data source belongs to a personal or enterprise knowledge base. By default, this parameter may not need to be set.
   * 
   * @param request - GetSourceUploadSignatureRequest
   * @returns GetSourceUploadSignatureResponse
   */
  async getSourceUploadSignature(request: $_model.GetSourceUploadSignatureRequest): Promise<$_model.GetSourceUploadSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSourceUploadSignatureWithOptions(request, headers, runtime);
  }

  /**
   * Queries to-do items.
   * 
   * @remarks
   * Queries to-do items without triggering the read status side effect. Specify one of the following parameters: todoId, workItemId, or messageId. The priority order is todoId > workItemId > messageId.
   * 
   * @param request - GetTodoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTodoResponse
   */
  async getTodoWithOptions(request: $_model.GetTodoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTodoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.messageId)) {
      body["messageId"] = request.messageId;
    }

    if (!$dara.isNull(request.todoId)) {
      body["todoId"] = request.todoId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTodo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getTodo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTodoResponse>(await this.callApi(params, req, runtime), new $_model.GetTodoResponse({}));
  }

  /**
   * Queries to-do items.
   * 
   * @remarks
   * Queries to-do items without triggering the read status side effect. Specify one of the following parameters: todoId, workItemId, or messageId. The priority order is todoId > workItemId > messageId.
   * 
   * @param request - GetTodoRequest
   * @returns GetTodoResponse
   */
  async getTodo(request: $_model.GetTodoRequest): Promise<$_model.GetTodoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTodoWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a to-do item.
   * 
   * @remarks
   * Queries the details of a to-do item. If the current caller is a pending assignee, the readAt field is automatically populated to mark the item as read.
   * 
   * @param request - GetTodoDetailRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTodoDetailResponse
   */
  async getTodoDetailWithOptions(request: $_model.GetTodoDetailRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTodoDetailResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.todoId)) {
      body["todoId"] = request.todoId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTodoDetail",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getTodoDetail`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTodoDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetTodoDetailResponse({}));
  }

  /**
   * Queries the details of a to-do item.
   * 
   * @remarks
   * Queries the details of a to-do item. If the current caller is a pending assignee, the readAt field is automatically populated to mark the item as read.
   * 
   * @param request - GetTodoDetailRequest
   * @returns GetTodoDetailResponse
   */
  async getTodoDetail(request: $_model.GetTodoDetailRequest): Promise<$_model.GetTodoDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTodoDetailWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves an API token and ensures that it is active.
   * 
   * @remarks
   * Retrieves the INSTANCE token for a user and ensures that it is in an active state (idempotent).
   *     Business logic:
   *     1. Obtains user_id from identity (caller_type=user is enforced).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls ensure_active_token:
   *        - If an ACTIVE token exists, returns the token in plaintext as-is (no reset, no key rotation).
   *        - If an INACTIVE token exists, automatically re-enables it and returns the plaintext.
   *        - If no token exists (or only expired RESET records exist), creates a new token and returns the plaintext.
   *     Difference from EnableToken: When an ACTIVE token already exists, EnableToken returns only the masked value. This operation guarantees that a usable plaintext credential is returned without destroying the existing token.
   * 
   * @param request - GetTokenEnsureEnableRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTokenEnsureEnableResponse
   */
  async getTokenEnsureEnableWithOptions(request: $_model.GetTokenEnsureEnableRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTokenEnsureEnableResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTokenEnsureEnable",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getTokenEnsureEnable`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTokenEnsureEnableResponse>(await this.callApi(params, req, runtime), new $_model.GetTokenEnsureEnableResponse({}));
  }

  /**
   * Retrieves an API token and ensures that it is active.
   * 
   * @remarks
   * Retrieves the INSTANCE token for a user and ensures that it is in an active state (idempotent).
   *     Business logic:
   *     1. Obtains user_id from identity (caller_type=user is enforced).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls ensure_active_token:
   *        - If an ACTIVE token exists, returns the token in plaintext as-is (no reset, no key rotation).
   *        - If an INACTIVE token exists, automatically re-enables it and returns the plaintext.
   *        - If no token exists (or only expired RESET records exist), creates a new token and returns the plaintext.
   *     Difference from EnableToken: When an ACTIVE token already exists, EnableToken returns only the masked value. This operation guarantees that a usable plaintext credential is returned without destroying the existing token.
   * 
   * @param request - GetTokenEnsureEnableRequest
   * @returns GetTokenEnsureEnableResponse
   */
  async getTokenEnsureEnable(request: $_model.GetTokenEnsureEnableRequest): Promise<$_model.GetTokenEnsureEnableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTokenEnsureEnableWithOptions(request, headers, runtime);
  }

  /**
   * Queries the token status of a user.
   * 
   * @remarks
   * Queries the INSTANCE token status of a user.
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is required).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Queries the ACTIVE INSTANCE token.
   *     4. If the token exists, returns enabled=True with the masked value and creation time.
   *     5. If the token does not exist, returns enabled=False.
   * 
   * @param request - GetTokenInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTokenInfoResponse
   */
  async getTokenInfoWithOptions(request: $_model.GetTokenInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTokenInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTokenInfo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getTokenInfo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTokenInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetTokenInfoResponse({}));
  }

  /**
   * Queries the token status of a user.
   * 
   * @remarks
   * Queries the INSTANCE token status of a user.
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is required).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Queries the ACTIVE INSTANCE token.
   *     4. If the token exists, returns enabled=True with the masked value and creation time.
   *     5. If the token does not exist, returns enabled=False.
   * 
   * @param request - GetTokenInfoRequest
   * @returns GetTokenInfoResponse
   */
  async getTokenInfo(request: $_model.GetTokenInfoRequest): Promise<$_model.GetTokenInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTokenInfoWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a user.
   * 
   * @remarks
   * Queries user details by using OpenAPI.
   * Service orchestration:
   * 1. Locate the user by wnUserId or accountId.
   * 2. Query the mapping information of the user in the current tenant, including the status, join time, and last logon time.
   * 3. Query the list of roles of the user in the current tenant.
   * 4. Query the list of user groups to which the user belongs in the current tenant.
   * 5. Assemble the response.
   * Error codes:
   * - ERR.User.NotFound: The user does not exist.
   * - ERR.User.NotInTenant: The user is not in the current tenant.
   * 
   * @param request - GetUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserResponse
   */
  async getUserWithOptions(request: $_model.GetUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.wnAccountId)) {
      query["wnAccountId"] = request.wnAccountId;
    }

    if (!$dara.isNull(request.wnUserId)) {
      query["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUser",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getUser`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserResponse>(await this.callApi(params, req, runtime), new $_model.GetUserResponse({}));
  }

  /**
   * Queries the details of a user.
   * 
   * @remarks
   * Queries user details by using OpenAPI.
   * Service orchestration:
   * 1. Locate the user by wnUserId or accountId.
   * 2. Query the mapping information of the user in the current tenant, including the status, join time, and last logon time.
   * 3. Query the list of roles of the user in the current tenant.
   * 4. Query the list of user groups to which the user belongs in the current tenant.
   * 5. Assemble the response.
   * Error codes:
   * - ERR.User.NotFound: The user does not exist.
   * - ERR.User.NotInTenant: The user is not in the current tenant.
   * 
   * @param request - GetUserRequest
   * @returns GetUserResponse
   */
  async getUser(request: $_model.GetUserRequest): Promise<$_model.GetUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUserWithOptions(request, headers, runtime);
  }

  /**
   * Queries the real-time credit consumption, limit, and remaining balance of the current logged-on user.
   * 
   * @remarks
   * ## Request description
   * - This API retrieves the credit usage details of the current logged-on user, including the credit limit, consumed credits, and remaining credits.
   * - The data is sourced from the real-time Redis cache to ensure the immediacy of the information.
   * - You can specify a tenant ID to query the credit usage of users under a specific tenant. By default, the default tenant of the caller is used.
   * - You can optionally provide RequestId as a request identifier, but it is not required.
   * 
   * @param request - GetUserCreditUsageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserCreditUsageResponse
   */
  async getUserCreditUsageWithOptions(request: $_model.GetUserCreditUsageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserCreditUsageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserCreditUsage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getUserCreditUsage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserCreditUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetUserCreditUsageResponse({}));
  }

  /**
   * Queries the real-time credit consumption, limit, and remaining balance of the current logged-on user.
   * 
   * @remarks
   * ## Request description
   * - This API retrieves the credit usage details of the current logged-on user, including the credit limit, consumed credits, and remaining credits.
   * - The data is sourced from the real-time Redis cache to ensure the immediacy of the information.
   * - You can specify a tenant ID to query the credit usage of users under a specific tenant. By default, the default tenant of the caller is used.
   * - You can optionally provide RequestId as a request identifier, but it is not required.
   * 
   * @param request - GetUserCreditUsageRequest
   * @returns GetUserCreditUsageResponse
   */
  async getUserCreditUsage(request: $_model.GetUserCreditUsageRequest): Promise<$_model.GetUserCreditUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUserCreditUsageWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a specified user group, including its parent group, child groups, and members.
   * 
   * @remarks
   * ## Request description
   * - This operation retrieves the details of a specified user group, including the basic information of the user group, parent user group information, list of direct child user groups, and list of direct members.
   * - `userGroupId` is a required parameter and must be provided in the request body.
   * - `tenantId` is an optional parameter and can be passed as a query string.
   * - The operation supports multiple authentication methods, including AK, BearerToken, and APP authentication.
   * - The content type for both the request and response is `application/json`.
   * - Make sure you have the required permissions, such as `winnexo:GetUserGroup`, to successfully call this operation.
   * 
   * @param request - GetUserGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserGroupResponse
   */
  async getUserGroupWithOptions(request: $_model.GetUserGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupId)) {
      body["userGroupId"] = request.userGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserGroup",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getUserGroup`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetUserGroupResponse({}));
  }

  /**
   * Queries the details of a specified user group, including its parent group, child groups, and members.
   * 
   * @remarks
   * ## Request description
   * - This operation retrieves the details of a specified user group, including the basic information of the user group, parent user group information, list of direct child user groups, and list of direct members.
   * - `userGroupId` is a required parameter and must be provided in the request body.
   * - `tenantId` is an optional parameter and can be passed as a query string.
   * - The operation supports multiple authentication methods, including AK, BearerToken, and APP authentication.
   * - The content type for both the request and response is `application/json`.
   * - Make sure you have the required permissions, such as `winnexo:GetUserGroup`, to successfully call this operation.
   * 
   * @param request - GetUserGroupRequest
   * @returns GetUserGroupResponse
   */
  async getUserGroup(request: $_model.GetUserGroupRequest): Promise<$_model.GetUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUserGroupWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the complete information of an authenticated user, including basic information and the tenant list.
   * 
   * @remarks
   * - This operation returns the detailed information of the current authenticated user.
   * - If the tenant information is invalid, the corresponding error message is returned.
   * - `tenantId` is an optional parameter. If it is not provided, the default tenant ID of the caller is used.
   * - The returned data includes the user profile (such as the username and avatar URL), role preference settings, and details of all affiliated tenants.
   * - Note that if the currently logged-on tenant is a system tenant (that is, `tenantId=10000`), it is explicitly identified in the response.
   * 
   * @param request - GetUserInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserInfoResponse
   */
  async getUserInfoWithOptions(request: $_model.GetUserInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserInfo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getUserInfo`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetUserInfoResponse({}));
  }

  /**
   * Retrieves the complete information of an authenticated user, including basic information and the tenant list.
   * 
   * @remarks
   * - This operation returns the detailed information of the current authenticated user.
   * - If the tenant information is invalid, the corresponding error message is returned.
   * - `tenantId` is an optional parameter. If it is not provided, the default tenant ID of the caller is used.
   * - The returned data includes the user profile (such as the username and avatar URL), role preference settings, and details of all affiliated tenants.
   * - Note that if the currently logged-on tenant is a system tenant (that is, `tenantId=10000`), it is explicitly identified in the response.
   * 
   * @param request - GetUserInfoRequest
   * @returns GetUserInfoResponse
   */
  async getUserInfo(request: $_model.GetUserInfoRequest): Promise<$_model.GetUserInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUserInfoWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of a work item visible to valid members in the current collaboration space.
   * 
   * @remarks
   * Retrieves the details of a work item visible to valid members in the current collaboration space.
   * 
   * @param request - GetWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkItemResponse
   */
  async getWorkItemWithOptions(request: $_model.GetWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkItemResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkItemResponse({}));
  }

  /**
   * Retrieves the details of a work item visible to valid members in the current collaboration space.
   * 
   * @remarks
   * Retrieves the details of a work item visible to valid members in the current collaboration space.
   * 
   * @param request - GetWorkItemRequest
   * @returns GetWorkItemResponse
   */
  async getWorkItem(request: $_model.GetWorkItemRequest): Promise<$_model.GetWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Redirects to the short-term signed download URL of an artifact with an HTTP 302 status code after validating the caller\\"s work item permissions.
   * 
   * @remarks
   * Redirects to the short-term signed download URL of an artifact with an HTTP 302 status code after validating the caller\\"s work item permissions.
   * 
   * @param request - GetWorkItemArtifactAccessRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkItemArtifactAccessResponse
   */
  async getWorkItemArtifactAccessWithOptions(request: $_model.GetWorkItemArtifactAccessRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkItemArtifactAccessResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.artifactId)) {
      query["artifactId"] = request.artifactId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      query["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.workItemId)) {
      query["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkItemArtifactAccess",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkItemArtifactAccess`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkItemArtifactAccessResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkItemArtifactAccessResponse({}));
  }

  /**
   * Redirects to the short-term signed download URL of an artifact with an HTTP 302 status code after validating the caller\\"s work item permissions.
   * 
   * @remarks
   * Redirects to the short-term signed download URL of an artifact with an HTTP 302 status code after validating the caller\\"s work item permissions.
   * 
   * @param request - GetWorkItemArtifactAccessRequest
   * @returns GetWorkItemArtifactAccessResponse
   */
  async getWorkItemArtifactAccess(request: $_model.GetWorkItemArtifactAccessRequest): Promise<$_model.GetWorkItemArtifactAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkItemArtifactAccessWithOptions(request, headers, runtime);
  }

  /**
   * Validates the caller\\"s permissions for the work item and redirects to the short-term preview URL of the specified attachment with an HTTP 302 status code.
   * 
   * @remarks
   * Validates the caller\\"s permissions for the work item and redirects to the short-term preview URL of the specified attachment with an HTTP 302 status code.
   * 
   * @param request - GetWorkItemAttachmentAccessRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkItemAttachmentAccessResponse
   */
  async getWorkItemAttachmentAccessWithOptions(request: $_model.GetWorkItemAttachmentAccessRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkItemAttachmentAccessResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.attachmentId)) {
      query["attachmentId"] = request.attachmentId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      query["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.workItemId)) {
      query["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkItemAttachmentAccess",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkItemAttachmentAccess`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkItemAttachmentAccessResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkItemAttachmentAccessResponse({}));
  }

  /**
   * Validates the caller\\"s permissions for the work item and redirects to the short-term preview URL of the specified attachment with an HTTP 302 status code.
   * 
   * @remarks
   * Validates the caller\\"s permissions for the work item and redirects to the short-term preview URL of the specified attachment with an HTTP 302 status code.
   * 
   * @param request - GetWorkItemAttachmentAccessRequest
   * @returns GetWorkItemAttachmentAccessResponse
   */
  async getWorkItemAttachmentAccess(request: $_model.GetWorkItemAttachmentAccessRequest): Promise<$_model.GetWorkItemAttachmentAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkItemAttachmentAccessWithOptions(request, headers, runtime);
  }

  /**
   * Queries the complete audit event records of a work item.
   * 
   * @param request - GetWorkItemAuditRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkItemAuditResponse
   */
  async getWorkItemAuditWithOptions(request: $_model.GetWorkItemAuditRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkItemAuditResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkItemAudit",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkItemAudit`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkItemAuditResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkItemAuditResponse({}));
  }

  /**
   * Queries the complete audit event records of a work item.
   * 
   * @param request - GetWorkItemAuditRequest
   * @returns GetWorkItemAuditResponse
   */
  async getWorkItemAudit(request: $_model.GetWorkItemAuditRequest): Promise<$_model.GetWorkItemAuditResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkItemAuditWithOptions(request, headers, runtime);
  }

  /**
   * Queries the run summaries of each node in a work item.
   * 
   * @remarks
   * Queries the run summaries of each node in a work item.
   * 
   * @param request - GetWorkItemRunSummariesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkItemRunSummariesResponse
   */
  async getWorkItemRunSummariesWithOptions(request: $_model.GetWorkItemRunSummariesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkItemRunSummariesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.nodeKey)) {
      body["nodeKey"] = request.nodeKey;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkItemRunSummaries",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkItemRunSummaries`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkItemRunSummariesResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkItemRunSummariesResponse({}));
  }

  /**
   * Queries the run summaries of each node in a work item.
   * 
   * @remarks
   * Queries the run summaries of each node in a work item.
   * 
   * @param request - GetWorkItemRunSummariesRequest
   * @returns GetWorkItemRunSummariesResponse
   */
  async getWorkItemRunSummaries(request: $_model.GetWorkItemRunSummariesRequest): Promise<$_model.GetWorkItemRunSummariesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkItemRunSummariesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the current running, review, and pause statuses of a work item, along with the actual active nodes and execution progress, by using the stable logical instance ID.
   * 
   * @remarks
   * Reads the instance based on the current member and work item visibility.
   * 
   * @param request - GetWorkflowInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkflowInstanceResponse
   */
  async getWorkflowInstanceWithOptions(request: $_model.GetWorkflowInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkflowInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkflowInstance",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkflowInstance`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkflowInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkflowInstanceResponse({}));
  }

  /**
   * Queries the current running, review, and pause statuses of a work item, along with the actual active nodes and execution progress, by using the stable logical instance ID.
   * 
   * @remarks
   * Reads the instance based on the current member and work item visibility.
   * 
   * @param request - GetWorkflowInstanceRequest
   * @returns GetWorkflowInstanceResponse
   */
  async getWorkflowInstance(request: $_model.GetWorkflowInstanceRequest): Promise<$_model.GetWorkflowInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkflowInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Queries the current and effective configurations of a workflow node.
   * 
   * @param request - GetWorkflowNodeConfigurationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkflowNodeConfigurationResponse
   */
  async getWorkflowNodeConfigurationWithOptions(request: $_model.GetWorkflowNodeConfigurationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkflowNodeConfigurationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkflowNodeConfiguration",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkflowNodeConfiguration`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkflowNodeConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkflowNodeConfigurationResponse({}));
  }

  /**
   * Queries the current and effective configurations of a workflow node.
   * 
   * @param request - GetWorkflowNodeConfigurationRequest
   * @returns GetWorkflowNodeConfigurationResponse
   */
  async getWorkflowNodeConfiguration(request: $_model.GetWorkflowNodeConfigurationRequest): Promise<$_model.GetWorkflowNodeConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkflowNodeConfigurationWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the current configuration of a workflow template in a collaboration space.
   * 
   * @remarks
   * Retrieves the current configuration of a workflow template in a collaboration space.
   * 
   * @param request - GetWorkflowTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkflowTemplateResponse
   */
  async getWorkflowTemplateWithOptions(request: $_model.GetWorkflowTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkflowTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkflowTemplate",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/getWorkflowTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkflowTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkflowTemplateResponse({}));
  }

  /**
   * Retrieves the current configuration of a workflow template in a collaboration space.
   * 
   * @remarks
   * Retrieves the current configuration of a workflow template in a collaboration space.
   * 
   * @param request - GetWorkflowTemplateRequest
   * @returns GetWorkflowTemplateResponse
   */
  async getWorkflowTemplate(request: $_model.GetWorkflowTemplateRequest): Promise<$_model.GetWorkflowTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkflowTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Grants authorization to an authorized user or user group to use a digital worker.
   * 
   * @remarks
   * Grants authorization to an authorized user or user group to use a specified digital worker.
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Validates mutual exclusivity in the request body: either userIds or userGroupIds must be specified.
   *     3. Delegates execution to AgentAuthorizationAuthorizedService.grant_authorization.
   *     4. Performs pre-checks: MANAGE permission and agent existence. The AuthorizedService layer executes this, performing authentication before proceeding to expose the existence.
   *     5. Updates existing authorization records, including expire_date and permissions.
   * 
   * @param tmpReq - GrantAgentUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GrantAgentUsersResponse
   */
  async grantAgentUsersWithOptions(tmpReq: $_model.GrantAgentUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GrantAgentUsersResponse> {
    tmpReq.validate();
    let request = new $_model.GrantAgentUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.permissions)) {
      request.permissionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.permissions, "permissions", "json");
    }

    if (!$dara.isNull(tmpReq.userGroupIds)) {
      request.userGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userGroupIds, "userGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.userIds)) {
      request.userIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIds, "userIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.expireDate)) {
      body["expireDate"] = request.expireDate;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.permissionsShrink)) {
      body["permissions"] = request.permissionsShrink;
    }

    if (!$dara.isNull(request.userGroupIdsShrink)) {
      body["userGroupIds"] = request.userGroupIdsShrink;
    }

    if (!$dara.isNull(request.userIdsShrink)) {
      body["userIds"] = request.userIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GrantAgentUsers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/grantAgentUsers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GrantAgentUsersResponse>(await this.callApi(params, req, runtime), new $_model.GrantAgentUsersResponse({}));
  }

  /**
   * Grants authorization to an authorized user or user group to use a digital worker.
   * 
   * @remarks
   * Grants authorization to an authorized user or user group to use a specified digital worker.
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Validates mutual exclusivity in the request body: either userIds or userGroupIds must be specified.
   *     3. Delegates execution to AgentAuthorizationAuthorizedService.grant_authorization.
   *     4. Performs pre-checks: MANAGE permission and agent existence. The AuthorizedService layer executes this, performing authentication before proceeding to expose the existence.
   *     5. Updates existing authorization records, including expire_date and permissions.
   * 
   * @param request - GrantAgentUsersRequest
   * @returns GrantAgentUsersResponse
   */
  async grantAgentUsers(request: $_model.GrantAgentUsersRequest): Promise<$_model.GrantAgentUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.grantAgentUsersWithOptions(request, headers, runtime);
  }

  /**
   * Imports a portable template in JSON format and creates a new template, regardless of whether a template with the same name already exists.
   * 
   * @remarks
   * Imports a portable template in JSON format and creates a new template, regardless of whether a template with the same name already exists.
   * 
   * @param tmpReq - ImportWorkflowTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportWorkflowTemplateResponse
   */
  async importWorkflowTemplateWithOptions(tmpReq: $_model.ImportWorkflowTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ImportWorkflowTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.ImportWorkflowTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.template)) {
      request.templateShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.template, "template", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateShrink)) {
      body["template"] = request.templateShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportWorkflowTemplate",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/importWorkflowTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportWorkflowTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ImportWorkflowTemplateResponse({}));
  }

  /**
   * Imports a portable template in JSON format and creates a new template, regardless of whether a template with the same name already exists.
   * 
   * @remarks
   * Imports a portable template in JSON format and creates a new template, regardless of whether a template with the same name already exists.
   * 
   * @param request - ImportWorkflowTemplateRequest
   * @returns ImportWorkflowTemplateResponse
   */
  async importWorkflowTemplate(request: $_model.ImportWorkflowTemplateRequest): Promise<$_model.ImportWorkflowTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.importWorkflowTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Queries currently active service notices.
   * 
   * @remarks
   * ## Request description
   * Performs a paging query to retrieve published platform announcements that are active within the current database time window. The identity used to invoke the operation must be an actual user with the announcement viewing permission in the system O&M tenant.
   * 
   * @param request - ListActiveAnnouncementsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListActiveAnnouncementsResponse
   */
  async listActiveAnnouncementsWithOptions(request: $_model.ListActiveAnnouncementsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListActiveAnnouncementsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      body["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListActiveAnnouncements",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listActiveAnnouncements`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListActiveAnnouncementsResponse>(await this.callApi(params, req, runtime), new $_model.ListActiveAnnouncementsResponse({}));
  }

  /**
   * Queries currently active service notices.
   * 
   * @remarks
   * ## Request description
   * Performs a paging query to retrieve published platform announcements that are active within the current database time window. The identity used to invoke the operation must be an actual user with the announcement viewing permission in the system O&M tenant.
   * 
   * @param request - ListActiveAnnouncementsRequest
   * @returns ListActiveAnnouncementsResponse
   */
  async listActiveAnnouncements(request: $_model.ListActiveAnnouncementsRequest): Promise<$_model.ListActiveAnnouncementsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listActiveAnnouncementsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the enterprise knowledge base list for a tenant or drills down to view its contents.
   * 
   * @remarks
   * ## Request description
   * - This operation supports two modes. If directoryId is empty or set to \\"root\\", it returns the top-level list of the knowledge base. If directoryId has a specific value, it performs a drill-down operation and returns the subdirectories and resources under the specified directory.
   * - tenantId is a common parameter. If you do not specify this parameter, the tenant ID of the caller is used by default.
   * - In drill-down mode (when directoryId is not empty), you can use the sourceTypes parameter to filter resources of specific types.
   * - You can customize the sort field (sortField) and sort order (sortOrder). Invalid values are reset to the default settings.
   * - The search feature applies only when retrieving the top-level list and supports only fuzzy matching for names or descriptions.
   * - For security purposes, tenant_id is strictly obtained from the authentication identity and cannot be passed in the request body.
   * 
   * @param tmpReq - ListAdminKnowledgeBasesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAdminKnowledgeBasesResponse
   */
  async listAdminKnowledgeBasesWithOptions(tmpReq: $_model.ListAdminKnowledgeBasesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAdminKnowledgeBasesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAdminKnowledgeBasesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.sourceTypes)) {
      request.sourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceTypes, "sourceTypes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceTypesShrink)) {
      body["sourceTypes"] = request.sourceTypesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAdminKnowledgeBases",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAdminKnowledgeBases`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAdminKnowledgeBasesResponse>(await this.callApi(params, req, runtime), new $_model.ListAdminKnowledgeBasesResponse({}));
  }

  /**
   * Queries the enterprise knowledge base list for a tenant or drills down to view its contents.
   * 
   * @remarks
   * ## Request description
   * - This operation supports two modes. If directoryId is empty or set to \\"root\\", it returns the top-level list of the knowledge base. If directoryId has a specific value, it performs a drill-down operation and returns the subdirectories and resources under the specified directory.
   * - tenantId is a common parameter. If you do not specify this parameter, the tenant ID of the caller is used by default.
   * - In drill-down mode (when directoryId is not empty), you can use the sourceTypes parameter to filter resources of specific types.
   * - You can customize the sort field (sortField) and sort order (sortOrder). Invalid values are reset to the default settings.
   * - The search feature applies only when retrieving the top-level list and supports only fuzzy matching for names or descriptions.
   * - For security purposes, tenant_id is strictly obtained from the authentication identity and cannot be passed in the request body.
   * 
   * @param request - ListAdminKnowledgeBasesRequest
   * @returns ListAdminKnowledgeBasesResponse
   */
  async listAdminKnowledgeBases(request: $_model.ListAdminKnowledgeBasesRequest): Promise<$_model.ListAdminKnowledgeBasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAdminKnowledgeBasesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the full list of digital employees for a tenant.
   * 
   * @remarks
   * Queries the full list of digital employees under a tenant, including deactivated ones.
   * Business logic:
   * 1. Constructs an AuthContext from the identity.
   * 2. Delegates to AgentAuthorizationAuthorizedService.list_agents to perform permission verification (APPLICATION_AGENT_VIEW).
   * 3. Returns the rich fields of all digital employees in the tenant (operatingObjectName, displayName, authMode, and isActive).
   * 4. System-level tokens are automatically allowed through ctx.skip_permission.
   * Differences from listAuthorizedAgents: This operation returns all digital employees in the tenant (including deactivated ones and without authorization filtering), and carries rich fields such as displayName and isActive for display on the management end.
   * 
   * @param request - ListAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgentsResponse
   */
  async listAgentsWithOptions(request: $_model.ListAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAgents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListAgentsResponse({}));
  }

  /**
   * Queries the full list of digital employees for a tenant.
   * 
   * @remarks
   * Queries the full list of digital employees under a tenant, including deactivated ones.
   * Business logic:
   * 1. Constructs an AuthContext from the identity.
   * 2. Delegates to AgentAuthorizationAuthorizedService.list_agents to perform permission verification (APPLICATION_AGENT_VIEW).
   * 3. Returns the rich fields of all digital employees in the tenant (operatingObjectName, displayName, authMode, and isActive).
   * 4. System-level tokens are automatically allowed through ctx.skip_permission.
   * Differences from listAuthorizedAgents: This operation returns all digital employees in the tenant (including deactivated ones and without authorization filtering), and carries rich fields such as displayName and isActive for display on the management end.
   * 
   * @param request - ListAgentsRequest
   * @returns ListAgentsResponse
   */
  async listAgents(request: $_model.ListAgentsRequest): Promise<$_model.ListAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAgentsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves DingTalk group chat records in the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - Only for use in the Winnexo lightweight workspace.
   * - Uses the existing time, direction, and pageSize time watermark protocol to read messages in a specified group chat.
   * - Does not add start and end time ranges. The response does not include DWS raw objects, attachment locators, or temporary download URLs.
   * 
   * @param request - ListAliDingGroupMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAliDingGroupMessagesResponse
   */
  async listAliDingGroupMessagesWithOptions(request: $_model.ListAliDingGroupMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAliDingGroupMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chatId)) {
      body["chatId"] = request.chatId;
    }

    if (!$dara.isNull(request.direction)) {
      body["direction"] = request.direction;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.time)) {
      body["time"] = request.time;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAliDingGroupMessages",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAliDingGroupMessages`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAliDingGroupMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListAliDingGroupMessagesResponse({}));
  }

  /**
   * Retrieves DingTalk group chat records in the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - Only for use in the Winnexo lightweight workspace.
   * - Uses the existing time, direction, and pageSize time watermark protocol to read messages in a specified group chat.
   * - Does not add start and end time ranges. The response does not include DWS raw objects, attachment locators, or temporary download URLs.
   * 
   * @param request - ListAliDingGroupMessagesRequest
   * @returns ListAliDingGroupMessagesResponse
   */
  async listAliDingGroupMessages(request: $_model.ListAliDingGroupMessagesRequest): Promise<$_model.ListAliDingGroupMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAliDingGroupMessagesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of DingTalk meeting minutes for the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - For use only with the Winnexo lightweight workspace.
   * - Queries DingTalk meeting transcripts that the current platform user has permission to access, based on the startTime and endTime provided by the caller.
   * - The time must include a time zone. The API does not use recentDays and does not determine the time range on behalf of the caller.
   * 
   * @param request - ListAliDingMinutesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAliDingMinutesResponse
   */
  async listAliDingMinutesWithOptions(request: $_model.ListAliDingMinutesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAliDingMinutesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cursor)) {
      body["cursor"] = request.cursor;
    }

    if (!$dara.isNull(request.endTime)) {
      body["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      body["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAliDingMinutes",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAliDingMinutes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAliDingMinutesResponse>(await this.callApi(params, req, runtime), new $_model.ListAliDingMinutesResponse({}));
  }

  /**
   * Retrieves a list of DingTalk meeting minutes for the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - For use only with the Winnexo lightweight workspace.
   * - Queries DingTalk meeting transcripts that the current platform user has permission to access, based on the startTime and endTime provided by the caller.
   * - The time must include a time zone. The API does not use recentDays and does not determine the time range on behalf of the caller.
   * 
   * @param request - ListAliDingMinutesRequest
   * @returns ListAliDingMinutesResponse
   */
  async listAliDingMinutes(request: $_model.ListAliDingMinutesRequest): Promise<$_model.ListAliDingMinutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAliDingMinutesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the resource authorization records within an application.
   * 
   * @remarks
   * Paginates authorization records by secure application prefix after APP/MANAGE authorization.
   * 
   * @param tmpReq - ListAppResourcePermissionRecordsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppResourcePermissionRecordsResponse
   */
  async listAppResourcePermissionRecordsWithOptions(tmpReq: $_model.ListAppResourcePermissionRecordsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppResourcePermissionRecordsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAppResourcePermissionRecordsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.permissions)) {
      request.permissionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.permissions, "permissions", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.granteeId)) {
      body["granteeId"] = request.granteeId;
    }

    if (!$dara.isNull(request.granteeTenantId)) {
      body["granteeTenantId"] = request.granteeTenantId;
    }

    if (!$dara.isNull(request.granteeType)) {
      body["granteeType"] = request.granteeType;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.permissionsShrink)) {
      body["permissions"] = request.permissionsShrink;
    }

    if (!$dara.isNull(request.resourceKeyPrefix)) {
      body["resourceKeyPrefix"] = request.resourceKeyPrefix;
    }

    if (!$dara.isNull(request.resourceTenantId)) {
      body["resourceTenantId"] = request.resourceTenantId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAppResourcePermissionRecords",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAppResourcePermissionRecords`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppResourcePermissionRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListAppResourcePermissionRecordsResponse({}));
  }

  /**
   * Queries the resource authorization records within an application.
   * 
   * @remarks
   * Paginates authorization records by secure application prefix after APP/MANAGE authorization.
   * 
   * @param request - ListAppResourcePermissionRecordsRequest
   * @returns ListAppResourcePermissionRecordsResponse
   */
  async listAppResourcePermissionRecords(request: $_model.ListAppResourcePermissionRecordsRequest): Promise<$_model.ListAppResourcePermissionRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAppResourcePermissionRecordsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the effective resource permissions within a user application.
   * 
   * @remarks
   * Enforces the application prefix. The VIEW permission is required for querying your own resources, and the MANAGE permission is required for querying resources on behalf of others.
   * 
   * @param tmpReq - ListAppResourceUserPermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAppResourceUserPermissionsResponse
   */
  async listAppResourceUserPermissionsWithOptions(tmpReq: $_model.ListAppResourceUserPermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAppResourceUserPermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAppResourceUserPermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.permissions)) {
      request.permissionsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.permissions, "permissions", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.permissionsShrink)) {
      body["permissions"] = request.permissionsShrink;
    }

    if (!$dara.isNull(request.resourceKeyPrefix)) {
      body["resourceKeyPrefix"] = request.resourceKeyPrefix;
    }

    if (!$dara.isNull(request.resourceTenantId)) {
      body["resourceTenantId"] = request.resourceTenantId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.targetUserId)) {
      body["targetUserId"] = request.targetUserId;
    }

    if (!$dara.isNull(request.targetUserTenantId)) {
      body["targetUserTenantId"] = request.targetUserTenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAppResourceUserPermissions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAppResourceUserPermissions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAppResourceUserPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAppResourceUserPermissionsResponse({}));
  }

  /**
   * Queries the effective resource permissions within a user application.
   * 
   * @remarks
   * Enforces the application prefix. The VIEW permission is required for querying your own resources, and the MANAGE permission is required for querying resources on behalf of others.
   * 
   * @param request - ListAppResourceUserPermissionsRequest
   * @returns ListAppResourceUserPermissionsResponse
   */
  async listAppResourceUserPermissions(request: $_model.ListAppResourceUserPermissionsRequest): Promise<$_model.ListAppResourceUserPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAppResourceUserPermissionsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of agent names for which the caller has the specified permissions.
   * 
   * @remarks
   * Queries a list of agent names for which the current caller (or a specified target user) has the specified permissions (USE or MANAGE).
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Delegates the query to AgentAuthorizationAuthorizedService.list_authorized_agents.
   *     3. Returns all active agents in the tenant when skip_permission is set to True.
   *     4. Filters results for regular users based on authorization records and auth_mode.
   *     5. Requires the APPLICATION_AGENT_VIEW permission when targetUserId is passed to query on behalf of another user, and restricts the query to the current tenant.
   *        Throws a USER_NOT_IN_TENANT error if the target user is not a member of the current tenant, instead of silently returning an empty list.
   * 
   * @param request - ListAuthorizedAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedAgentsResponse
   */
  async listAuthorizedAgentsWithOptions(request: $_model.ListAuthorizedAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedAgentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.permission)) {
      body["permission"] = request.permission;
    }

    if (!$dara.isNull(request.targetUserId)) {
      body["targetUserId"] = request.targetUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedAgents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAuthorizedAgents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedAgentsResponse({}));
  }

  /**
   * Queries a list of agent names for which the caller has the specified permissions.
   * 
   * @remarks
   * Queries a list of agent names for which the current caller (or a specified target user) has the specified permissions (USE or MANAGE).
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Delegates the query to AgentAuthorizationAuthorizedService.list_authorized_agents.
   *     3. Returns all active agents in the tenant when skip_permission is set to True.
   *     4. Filters results for regular users based on authorization records and auth_mode.
   *     5. Requires the APPLICATION_AGENT_VIEW permission when targetUserId is passed to query on behalf of another user, and restricts the query to the current tenant.
   *        Throws a USER_NOT_IN_TENANT error if the target user is not a member of the current tenant, instead of silently returning an empty list.
   * 
   * @param request - ListAuthorizedAgentsRequest
   * @returns ListAuthorizedAgentsResponse
   */
  async listAuthorizedAgents(request: $_model.ListAuthorizedAgentsRequest): Promise<$_model.ListAuthorizedAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAuthorizedAgentsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of authorized users and user groups for a digital worker.
   * 
   * @remarks
   * Queries the list of authorized users and user groups for a specific digital worker.
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Delegates the query to AgentAuthorizationAuthorizedService.list_authorized_users.
   *     3. Permission verification is handled by the AuthorizedService layer with @require_permission(APPLICATION_AGENT_VIEW).
   *     4. When auth_mode is ALL_USERS, only records with MANAGE permissions are displayed.
   * 
   * @param request - ListAuthorizedUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedUsersResponse
   */
  async listAuthorizedUsersWithOptions(request: $_model.ListAuthorizedUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.granteeType)) {
      body["granteeType"] = request.granteeType;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.permission)) {
      body["permission"] = request.permission;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedUsers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAuthorizedUsers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedUsersResponse({}));
  }

  /**
   * Queries the list of authorized users and user groups for a digital worker.
   * 
   * @remarks
   * Queries the list of authorized users and user groups for a specific digital worker.
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Delegates the query to AgentAuthorizationAuthorizedService.list_authorized_users.
   *     3. Permission verification is handled by the AuthorizedService layer with @require_permission(APPLICATION_AGENT_VIEW).
   *     4. When auth_mode is ALL_USERS, only records with MANAGE permissions are displayed.
   * 
   * @param request - ListAuthorizedUsersRequest
   * @returns ListAuthorizedUsersResponse
   */
  async listAuthorizedUsers(request: $_model.ListAuthorizedUsersRequest): Promise<$_model.ListAuthorizedUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAuthorizedUsersWithOptions(request, headers, runtime);
  }

  /**
   * Enumerates the available organization synchronization configurations.
   * 
   * @remarks
   * Enumerates all available organization synchronization configurations under the current tenant.
   *     Returns a list of configs in a unified format, covering four platform types:
   *     - **wecom**: Retrieves active WeCom SSO configurations from SsoProviderRegistry.
   *     - **saml**: Retrieves active SAML SSO configurations from SsoProviderRegistry, using idpEntityId as the corpId.
   *     - **oauth2**: Retrieves active OAuth2 SSO configurations from SsoProviderRegistry, using clientId as the corpId.
   *     - **custom**: Queries the database for purely custom organizations registered under the tenant.
   *     The client distinguishes processing logic based on the returned platformType. The corpId is a required parameter for subsequent synchronization API operations.
   * 
   * @param request - ListAvailableConfigsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAvailableConfigsResponse
   */
  async listAvailableConfigsWithOptions(request: $_model.ListAvailableConfigsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAvailableConfigsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAvailableConfigs",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listAvailableConfigs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAvailableConfigsResponse>(await this.callApi(params, req, runtime), new $_model.ListAvailableConfigsResponse({}));
  }

  /**
   * Enumerates the available organization synchronization configurations.
   * 
   * @remarks
   * Enumerates all available organization synchronization configurations under the current tenant.
   *     Returns a list of configs in a unified format, covering four platform types:
   *     - **wecom**: Retrieves active WeCom SSO configurations from SsoProviderRegistry.
   *     - **saml**: Retrieves active SAML SSO configurations from SsoProviderRegistry, using idpEntityId as the corpId.
   *     - **oauth2**: Retrieves active OAuth2 SSO configurations from SsoProviderRegistry, using clientId as the corpId.
   *     - **custom**: Queries the database for purely custom organizations registered under the tenant.
   *     The client distinguishes processing logic based on the returned platformType. The corpId is a required parameter for subsequent synchronization API operations.
   * 
   * @param request - ListAvailableConfigsRequest
   * @returns ListAvailableConfigsResponse
   */
  async listAvailableConfigs(request: $_model.ListAvailableConfigsRequest): Promise<$_model.ListAvailableConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAvailableConfigsWithOptions(request, headers, runtime);
  }

  /**
   * Queries and filters a list of bills by using OpenAPI with multiple filter conditions.
   * 
   * @remarks
   * ## Operation description
   * - This operation queries a list of bills based on specified conditions.
   * - You can filter bills by tenant, user, operation type, status, time range, business source, and other conditions.
   * - Returns paginated bill data. The default number of entries per page is 20.
   * - You can specify whether to filter out bills with zero credit consumption. By default, these bills are filtered out.
   * - You must provide necessary authentication information, such as an AccessKey pair, bearer token, or application authentication, when you make a request.
   * 
   * @param request - ListBillingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBillingResponse
   */
  async listBillingWithOptions(request: $_model.ListBillingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListBillingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizId)) {
      body["bizId"] = request.bizId;
    }

    if (!$dara.isNull(request.bizType)) {
      body["bizType"] = request.bizType;
    }

    if (!$dara.isNull(request.endTime)) {
      body["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ignoreZero)) {
      body["ignoreZero"] = request.ignoreZero;
    }

    if (!$dara.isNull(request.operation)) {
      body["operation"] = request.operation;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      body["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBilling",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listBilling`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBillingResponse>(await this.callApi(params, req, runtime), new $_model.ListBillingResponse({}));
  }

  /**
   * Queries and filters a list of bills by using OpenAPI with multiple filter conditions.
   * 
   * @remarks
   * ## Operation description
   * - This operation queries a list of bills based on specified conditions.
   * - You can filter bills by tenant, user, operation type, status, time range, business source, and other conditions.
   * - Returns paginated bill data. The default number of entries per page is 20.
   * - You can specify whether to filter out bills with zero credit consumption. By default, these bills are filtered out.
   * - You must provide necessary authentication information, such as an AccessKey pair, bearer token, or application authentication, when you make a request.
   * 
   * @param request - ListBillingRequest
   * @returns ListBillingResponse
   */
  async listBilling(request: $_model.ListBillingRequest): Promise<$_model.ListBillingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listBillingWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the text and multimedia content of group chats in message order.
   * 
   * @remarks
   * Reads the connected DingTalk, AliDing, or WeCom group chat sources, paginated in ascending order by send time and message record ID. Each message includes the original text, as well as document content, image descriptions, or audio and video transcriptions arranged in the order they appear within the message. The caller must have read permissions for the source. Reading does not trigger attachment parsing. Pagination provides a real-time view, and historical backfilling may change pagination positions. Attachment content is provided by the Document Agent. For unparsed items, found=false and the local processing status are returned. Upstream failures return errors.
   * 
   * @param request - ListChatMessageContentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListChatMessageContentsResponse
   */
  async listChatMessageContentsWithOptions(request: $_model.ListChatMessageContentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListChatMessageContentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxCharsPerAttachment)) {
      body["maxCharsPerAttachment"] = request.maxCharsPerAttachment;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListChatMessageContents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listChatMessageContents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListChatMessageContentsResponse>(await this.callApi(params, req, runtime), new $_model.ListChatMessageContentsResponse({}));
  }

  /**
   * Retrieves the text and multimedia content of group chats in message order.
   * 
   * @remarks
   * Reads the connected DingTalk, AliDing, or WeCom group chat sources, paginated in ascending order by send time and message record ID. Each message includes the original text, as well as document content, image descriptions, or audio and video transcriptions arranged in the order they appear within the message. The caller must have read permissions for the source. Reading does not trigger attachment parsing. Pagination provides a real-time view, and historical backfilling may change pagination positions. Attachment content is provided by the Document Agent. For unparsed items, found=false and the local processing status are returned. Upstream failures return errors.
   * 
   * @param request - ListChatMessageContentsRequest
   * @returns ListChatMessageContentsResponse
   */
  async listChatMessageContents(request: $_model.ListChatMessageContentsRequest): Promise<$_model.ListChatMessageContentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listChatMessageContentsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the chat sessions of the current user in descending order of creation time.
   * 
   * @remarks
   * ## Request description
   * - This API supports filtering and sorting by multiple parameters, including tenant ID, page size, pagination token, keyword search, digital employee name, and update time range.
   * - By default, the results are sorted in descending order by the `UpdatedAt` field.
   * - If an invalid `NextToken` is provided or the `PageSize` exceeds the allowed range (1-100), the API returns a 400 error.
   * 
   * @param request - ListChatSessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListChatSessionsResponse
   */
  async listChatSessionsWithOptions(request: $_model.ListChatSessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListChatSessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      query["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.page)) {
      query["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListChatSessions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listChatSessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListChatSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListChatSessionsResponse({}));
  }

  /**
   * Lists the chat sessions of the current user in descending order of creation time.
   * 
   * @remarks
   * ## Request description
   * - This API supports filtering and sorting by multiple parameters, including tenant ID, page size, pagination token, keyword search, digital employee name, and update time range.
   * - By default, the results are sorted in descending order by the `UpdatedAt` field.
   * - If an invalid `NextToken` is provided or the `PageSize` exceeds the allowed range (1-100), the API returns a 400 error.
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
   * Queries the member list of a collaboration workspace by using paging.
   * 
   * @remarks
   * Queries active members of a specified workspace by using paging and supports searching by member display name. The caller must be an active member of the workspace in the current tenant. The isActive field indicates the enabling status of the tenant account and does not represent the employment status.
   * 
   * @param request - ListCollaborationGroupMembersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCollaborationGroupMembersResponse
   */
  async listCollaborationGroupMembersWithOptions(request: $_model.ListCollaborationGroupMembersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCollaborationGroupMembersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCollaborationGroupMembers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listCollaborationGroupMembers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCollaborationGroupMembersResponse>(await this.callApi(params, req, runtime), new $_model.ListCollaborationGroupMembersResponse({}));
  }

  /**
   * Queries the member list of a collaboration workspace by using paging.
   * 
   * @remarks
   * Queries active members of a specified workspace by using paging and supports searching by member display name. The caller must be an active member of the workspace in the current tenant. The isActive field indicates the enabling status of the tenant account and does not represent the employment status.
   * 
   * @param request - ListCollaborationGroupMembersRequest
   * @returns ListCollaborationGroupMembersResponse
   */
  async listCollaborationGroupMembers(request: $_model.ListCollaborationGroupMembersRequest): Promise<$_model.ListCollaborationGroupMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCollaborationGroupMembersWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the list of collaboration spaces visible to the current user.
   * 
   * @remarks
   * Performs a paging query for the collaboration spaces that the user who invokes the operation has validly joined in the current tenant. Supports searching by space name. Only ACTIVE spaces are returned. An identity used to invoke the operation that is associated with a platform user is required, and deployment credentials without a user identity are not supported.
   * 
   * @param request - ListCollaborationGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCollaborationGroupsResponse
   */
  async listCollaborationGroupsWithOptions(request: $_model.ListCollaborationGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCollaborationGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCollaborationGroups",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listCollaborationGroups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCollaborationGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListCollaborationGroupsResponse({}));
  }

  /**
   * Performs a paging query for the list of collaboration spaces visible to the current user.
   * 
   * @remarks
   * Performs a paging query for the collaboration spaces that the user who invokes the operation has validly joined in the current tenant. Supports searching by space name. Only ACTIVE spaces are returned. An identity used to invoke the operation that is associated with a platform user is required, and deployment credentials without a user identity are not supported.
   * 
   * @param request - ListCollaborationGroupsRequest
   * @returns ListCollaborationGroupsResponse
   */
  async listCollaborationGroups(request: $_model.ListCollaborationGroupsRequest): Promise<$_model.ListCollaborationGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCollaborationGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the personal draft changes in a semantic graph.
   * 
   * @remarks
   * Queries the personal draft changes of the current user in a specified graph by using OpenAPI (personal token only).
   *     Business orchestration:
   *     1. Draft domain identity verification (personal token only; deployment or system-level tokens are rejected) and semantic view permission verification.
   *     2. Returns the active drafts of the current user, including online change risks. In permission revocation scenarios, the underlying system automatically cleans up drafts without permissions (existing behavior).
   *     Online risk aggregation (riskCode and riskMessage) is serialized as a JSON string.
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.GraphSchema.*: The graph does not exist.
   * 
   * @param request - ListGraphDraftResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGraphDraftResourcesResponse
   */
  async listGraphDraftResourcesWithOptions(request: $_model.ListGraphDraftResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGraphDraftResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGraphDraftResources",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listGraphDraftResources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGraphDraftResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListGraphDraftResourcesResponse({}));
  }

  /**
   * Queries the personal draft changes in a semantic graph.
   * 
   * @remarks
   * Queries the personal draft changes of the current user in a specified graph by using OpenAPI (personal token only).
   *     Business orchestration:
   *     1. Draft domain identity verification (personal token only; deployment or system-level tokens are rejected) and semantic view permission verification.
   *     2. Returns the active drafts of the current user, including online change risks. In permission revocation scenarios, the underlying system automatically cleans up drafts without permissions (existing behavior).
   *     Online risk aggregation (riskCode and riskMessage) is serialized as a JSON string.
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.GraphSchema.*: The graph does not exist.
   * 
   * @param request - ListGraphDraftResourcesRequest
   * @returns ListGraphDraftResourcesResponse
   */
  async listGraphDraftResources(request: $_model.ListGraphDraftResourcesRequest): Promise<$_model.ListGraphDraftResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGraphDraftResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of graphs in the management view.
   * 
   * @remarks
   * Lists graphs from the management perspective in OpenAPI, including those in draft or publishing status.
   * Returns tenant-level active graphs. The graphStatus parameter has three states: PUBLISHED, DEVELOPING (the current user has an active draft), and
   * PUBLISHING (the current user is publishing). Deployment or system-level tokens do not have personal identities, so hasDraft is always false.
   * The keyword parameter matches graphName or displayName in a case-insensitive manner. If semanticTags is specified, graphs that match any of the specified tags are retained.
   * 
   * @param tmpReq - ListGraphSchemasRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGraphSchemasResponse
   */
  async listGraphSchemasWithOptions(tmpReq: $_model.ListGraphSchemasRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGraphSchemasResponse> {
    tmpReq.validate();
    let request = new $_model.ListGraphSchemasShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.semanticTags)) {
      request.semanticTagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.semanticTags, "semanticTags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.semanticTagsShrink)) {
      body["semanticTags"] = request.semanticTagsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGraphSchemas",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listGraphSchemas`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGraphSchemasResponse>(await this.callApi(params, req, runtime), new $_model.ListGraphSchemasResponse({}));
  }

  /**
   * Queries the list of graphs in the management view.
   * 
   * @remarks
   * Lists graphs from the management perspective in OpenAPI, including those in draft or publishing status.
   * Returns tenant-level active graphs. The graphStatus parameter has three states: PUBLISHED, DEVELOPING (the current user has an active draft), and
   * PUBLISHING (the current user is publishing). Deployment or system-level tokens do not have personal identities, so hasDraft is always false.
   * The keyword parameter matches graphName or displayName in a case-insensitive manner. If semanticTags is specified, graphs that match any of the specified tags are retained.
   * 
   * @param request - ListGraphSchemasRequest
   * @returns ListGraphSchemasResponse
   */
  async listGraphSchemas(request: $_model.ListGraphSchemasRequest): Promise<$_model.ListGraphSchemasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGraphSchemasWithOptions(request, headers, runtime);
  }

  /**
   * Queries the graphs available for semantic queries for a tenant.
   * 
   * @remarks
   * Lists the published graphs under an identity tenant.
   *     The CLI mapping is ``winnexo graph list``. ``tenantId`` is a required common parameter and is not included in the request body.
   *     The returned ``graphName`` can be directly used in ``querySemanticKnowledge``. This query is consistent with the existing frontend graph list and does not filter by digital employee permissions. Specific semantic queries still verify the agent USE permission.
   *     Database exceptions are directly routed to unified 5xx error handling and are not disguised as a successful empty list.
   * 
   * @param request - ListGraphsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGraphsResponse
   */
  async listGraphsWithOptions(request: $_model.ListGraphsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGraphsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGraphs",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listGraphs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGraphsResponse>(await this.callApi(params, req, runtime), new $_model.ListGraphsResponse({}));
  }

  /**
   * Queries the graphs available for semantic queries for a tenant.
   * 
   * @remarks
   * Lists the published graphs under an identity tenant.
   *     The CLI mapping is ``winnexo graph list``. ``tenantId`` is a required common parameter and is not included in the request body.
   *     The returned ``graphName`` can be directly used in ``querySemanticKnowledge``. This query is consistent with the existing frontend graph list and does not filter by digital employee permissions. Specific semantic queries still verify the agent USE permission.
   *     Database exceptions are directly routed to unified 5xx error handling and are not disguised as a successful empty list.
   * 
   * @param request - ListGraphsRequest
   * @returns ListGraphsResponse
   */
  async listGraphs(request: $_model.ListGraphsRequest): Promise<$_model.ListGraphsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGraphsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the directories in a collaboration workspace.
   * 
   * @remarks
   * Valid members can list the root directory and all its descendant directories, including visible referenced directories marked as read-only. The results are not paginated and do not include resources. For the first query, the existing service is used to initialize the internal root directory.
   * 
   * @param request - ListGroupDirectoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGroupDirectoriesResponse
   */
  async listGroupDirectoriesWithOptions(request: $_model.ListGroupDirectoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGroupDirectoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGroupDirectories",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listGroupDirectories`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGroupDirectoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListGroupDirectoriesResponse({}));
  }

  /**
   * Lists the directories in a collaboration workspace.
   * 
   * @remarks
   * Valid members can list the root directory and all its descendant directories, including visible referenced directories marked as read-only. The results are not paginated and do not include resources. For the first query, the existing service is used to initialize the internal root directory.
   * 
   * @param request - ListGroupDirectoriesRequest
   * @returns ListGroupDirectoriesResponse
   */
  async listGroupDirectories(request: $_model.ListGroupDirectoriesRequest): Promise<$_model.ListGroupDirectoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGroupDirectoriesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query for the folder and resource contents in a collaboration workspace with paging.
   * 
   * @remarks
   * Corresponds to the list-resources operation of a workspace. Valid members query direct child directories and resources based on the visibility scope of the directory. The results are paginated in a unified manner, with directories listed first, and include read-only references. If the directory is omitted or set to /root, the existing root initialization is used. If sourceTypes has a value, only resources are returned. The sourceStatus parameter follows the existing behavior where physical directories are retained and direct reference directories are not returned.
   * 
   * @param tmpReq - ListGroupDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListGroupDirectoryResponse
   */
  async listGroupDirectoryWithOptions(tmpReq: $_model.ListGroupDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListGroupDirectoryResponse> {
    tmpReq.validate();
    let request = new $_model.ListGroupDirectoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.sourceTypes)) {
      request.sourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceTypes, "sourceTypes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceStatus)) {
      body["sourceStatus"] = request.sourceStatus;
    }

    if (!$dara.isNull(request.sourceTypesShrink)) {
      body["sourceTypes"] = request.sourceTypesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListGroupDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listGroupDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListGroupDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.ListGroupDirectoryResponse({}));
  }

  /**
   * Performs a paged query for the folder and resource contents in a collaboration workspace with paging.
   * 
   * @remarks
   * Corresponds to the list-resources operation of a workspace. Valid members query direct child directories and resources based on the visibility scope of the directory. The results are paginated in a unified manner, with directories listed first, and include read-only references. If the directory is omitted or set to /root, the existing root initialization is used. If sourceTypes has a value, only resources are returned. The sourceStatus parameter follows the existing behavior where physical directories are retained and direct reference directories are not returned.
   * 
   * @param request - ListGroupDirectoryRequest
   * @returns ListGroupDirectoryResponse
   */
  async listGroupDirectory(request: $_model.ListGroupDirectoryRequest): Promise<$_model.ListGroupDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listGroupDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * 查询 IM 群关联的 Winnexo 会话历史
   * 
   * @remarks
   * 按 Winnexo 会话 ID 查询已绑定 IM 群的站内可见消息。调用方须具备对应协作空间的成员权限，可读取完整历史或从最新消息向更早的消息翻页。
   * 
   * @param request - ListImGroupConversationMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListImGroupConversationMessagesResponse
   */
  async listImGroupConversationMessagesWithOptions(request: $_model.ListImGroupConversationMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListImGroupConversationMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.conversationId)) {
      query["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.cursor)) {
      query["cursor"] = request.cursor;
    }

    if (!$dara.isNull(request.limit)) {
      query["limit"] = request.limit;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListImGroupConversationMessages",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listImGroupConversationMessages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListImGroupConversationMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListImGroupConversationMessagesResponse({}));
  }

  /**
   * 查询 IM 群关联的 Winnexo 会话历史
   * 
   * @remarks
   * 按 Winnexo 会话 ID 查询已绑定 IM 群的站内可见消息。调用方须具备对应协作空间的成员权限，可读取完整历史或从最新消息向更早的消息翻页。
   * 
   * @param request - ListImGroupConversationMessagesRequest
   * @returns ListImGroupConversationMessagesResponse
   */
  async listImGroupConversationMessages(request: $_model.ListImGroupConversationMessagesRequest): Promise<$_model.ListImGroupConversationMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listImGroupConversationMessagesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the nodes of an instance.
   * 
   * @remarks
   * Queries the nodes of an instance.
   * 
   * @param request - ListInstanceNodesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceNodesResponse
   */
  async listInstanceNodesWithOptions(request: $_model.ListInstanceNodesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceNodesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstanceNodes",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listInstanceNodes`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceNodesResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceNodesResponse({}));
  }

  /**
   * Queries the nodes of an instance.
   * 
   * @remarks
   * Queries the nodes of an instance.
   * 
   * @param request - ListInstanceNodesRequest
   * @returns ListInstanceNodesResponse
   */
  async listInstanceNodes(request: $_model.ListInstanceNodesRequest): Promise<$_model.ListInstanceNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceNodesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the category directory tree of an enterprise knowledge base and supports sorting by specified fields.
   * 
   * @remarks
   * ## Request description
   * - This API retrieves the category list (subdirectory tree) of an enterprise knowledge base. You must have the knowledge base view permission.
   * - If the directoryId parameter is not provided, all category trees under the root directory of the enterprise knowledge base are returned. If directoryId is provided, the subdirectory tree with this directory as the root is returned.
   * - You can use the sortField and sortOrder parameters to sort the results. By default, the results are sorted in descending order of creation time.
   * - Security constraints: The tenant_id and user_id parameters are obtained only from the authenticated identity, and the caller must have the DEVELOPMENT_KB_VIEW feature permission.
   * 
   * @param request - ListKnowledgeBaseDirectoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKnowledgeBaseDirectoriesResponse
   */
  async listKnowledgeBaseDirectoriesWithOptions(request: $_model.ListKnowledgeBaseDirectoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListKnowledgeBaseDirectoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKnowledgeBaseDirectories",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listKnowledgeBaseDirectories`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKnowledgeBaseDirectoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListKnowledgeBaseDirectoriesResponse({}));
  }

  /**
   * Queries the category directory tree of an enterprise knowledge base and supports sorting by specified fields.
   * 
   * @remarks
   * ## Request description
   * - This API retrieves the category list (subdirectory tree) of an enterprise knowledge base. You must have the knowledge base view permission.
   * - If the directoryId parameter is not provided, all category trees under the root directory of the enterprise knowledge base are returned. If directoryId is provided, the subdirectory tree with this directory as the root is returned.
   * - You can use the sortField and sortOrder parameters to sort the results. By default, the results are sorted in descending order of creation time.
   * - Security constraints: The tenant_id and user_id parameters are obtained only from the authenticated identity, and the caller must have the DEVELOPMENT_KB_VIEW feature permission.
   * 
   * @param request - ListKnowledgeBaseDirectoriesRequest
   * @returns ListKnowledgeBaseDirectoriesResponse
   */
  async listKnowledgeBaseDirectories(request: $_model.ListKnowledgeBaseDirectoriesRequest): Promise<$_model.ListKnowledgeBaseDirectoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listKnowledgeBaseDirectoriesWithOptions(request, headers, runtime);
  }

  /**
   * Queries enterprise knowledge base resources by bound object.
   * 
   * @remarks
   * Queries bound sources precisely by the graphName, objectType, and objectId triplet. The target object must exist and be readable by the current user. The identity is derived from the unified authentication chain. Specifying a user, tenant, or scope in the request body is not accepted.
   * Queries only TENANT resources visible to the current user within the current tenant. The knowledge base root, directory ancestors, and source content ACLs must all pass validation. Uses content visibility semantics. It does not require knowledge base management permissions and does not bypass content ACLs due to management permissions. For multi-directory bindings, only legally readable directories are displayed.
   * Does not return group, orphaned, or internally hidden knowledge assets. Binding filtering, resource permissions, hidden filtering, and deduplication all occur before total count calculation and pagination. The totalCount does not include invisible resources. Multiple bindings of the same source are counted only once, regardless of the processing status.
   * Returns sources, totalCount, page, and pageSize upon success. Returns an empty list and 0 if no matches are found. Returns an empty list and the actual authorized total count for out-of-bounds pages. Returns only basic resource fields. It does not return settings, signed URLs, or other object bindings. Pagination is based on real-time queries and does not provide cross-request snapshots.
   * 
   * @param request - ListKnowledgeBaseSourcesByObjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKnowledgeBaseSourcesByObjectResponse
   */
  async listKnowledgeBaseSourcesByObjectWithOptions(request: $_model.ListKnowledgeBaseSourcesByObjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListKnowledgeBaseSourcesByObjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.objectId)) {
      body["objectId"] = request.objectId;
    }

    if (!$dara.isNull(request.objectType)) {
      body["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKnowledgeBaseSourcesByObject",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listKnowledgeBaseSourcesByObject`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKnowledgeBaseSourcesByObjectResponse>(await this.callApi(params, req, runtime), new $_model.ListKnowledgeBaseSourcesByObjectResponse({}));
  }

  /**
   * Queries enterprise knowledge base resources by bound object.
   * 
   * @remarks
   * Queries bound sources precisely by the graphName, objectType, and objectId triplet. The target object must exist and be readable by the current user. The identity is derived from the unified authentication chain. Specifying a user, tenant, or scope in the request body is not accepted.
   * Queries only TENANT resources visible to the current user within the current tenant. The knowledge base root, directory ancestors, and source content ACLs must all pass validation. Uses content visibility semantics. It does not require knowledge base management permissions and does not bypass content ACLs due to management permissions. For multi-directory bindings, only legally readable directories are displayed.
   * Does not return group, orphaned, or internally hidden knowledge assets. Binding filtering, resource permissions, hidden filtering, and deduplication all occur before total count calculation and pagination. The totalCount does not include invisible resources. Multiple bindings of the same source are counted only once, regardless of the processing status.
   * Returns sources, totalCount, page, and pageSize upon success. Returns an empty list and 0 if no matches are found. Returns an empty list and the actual authorized total count for out-of-bounds pages. Returns only basic resource fields. It does not return settings, signed URLs, or other object bindings. Pagination is based on real-time queries and does not provide cross-request snapshots.
   * 
   * @param request - ListKnowledgeBaseSourcesByObjectRequest
   * @returns ListKnowledgeBaseSourcesByObjectResponse
   */
  async listKnowledgeBaseSourcesByObject(request: $_model.ListKnowledgeBaseSourcesByObjectRequest): Promise<$_model.ListKnowledgeBaseSourcesByObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listKnowledgeBaseSourcesByObjectWithOptions(request, headers, runtime);
  }

  /**
   * 分页查询可管理的数字员工
   * 
   * @remarks
   * 查询当前调用者有权管理的数字员工。支持按关键词、启停状态和图谱筛选，并按技术名及数字员工 ID 排序。可选字段的 null 按省略处理，分页沿用默认值。调用者须为当前租户的有效成员，否则返回 ERR.Robject.Auth.PermissionDenied。
   * 
   * @param request - ListManagedAgentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListManagedAgentsResponse
   */
  async listManagedAgentsWithOptions(request: $_model.ListManagedAgentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListManagedAgentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.isActive)) {
      body["isActive"] = request.isActive;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListManagedAgents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listManagedAgents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListManagedAgentsResponse>(await this.callApi(params, req, runtime), new $_model.ListManagedAgentsResponse({}));
  }

  /**
   * 分页查询可管理的数字员工
   * 
   * @remarks
   * 查询当前调用者有权管理的数字员工。支持按关键词、启停状态和图谱筛选，并按技术名及数字员工 ID 排序。可选字段的 null 按省略处理，分页沿用默认值。调用者须为当前租户的有效成员，否则返回 ERR.Robject.Auth.PermissionDenied。
   * 
   * @param request - ListManagedAgentsRequest
   * @returns ListManagedAgentsResponse
   */
  async listManagedAgents(request: $_model.ListManagedAgentsRequest): Promise<$_model.ListManagedAgentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listManagedAgentsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the exact object type subscriptions of a digital worker.
   * 
   * @remarks
   * Queries subscriptions based on three independent dimensions: graphName, operatingObjectName, and objectType. Supports primary objects and explicit first-level associated objects. Uses opaque cursor pagination and is not limited by the 1,000-item display window of the subscription panel.
   * 
   * @param request - ListOperatingObjectFavoritesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOperatingObjectFavoritesResponse
   */
  async listOperatingObjectFavoritesWithOptions(request: $_model.ListOperatingObjectFavoritesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOperatingObjectFavoritesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.objectType)) {
      body["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOperatingObjectFavorites",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listOperatingObjectFavorites`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOperatingObjectFavoritesResponse>(await this.callApi(params, req, runtime), new $_model.ListOperatingObjectFavoritesResponse({}));
  }

  /**
   * Performs a paging query for the exact object type subscriptions of a digital worker.
   * 
   * @remarks
   * Queries subscriptions based on three independent dimensions: graphName, operatingObjectName, and objectType. Supports primary objects and explicit first-level associated objects. Uses opaque cursor pagination and is not limited by the 1,000-item display window of the subscription panel.
   * 
   * @param request - ListOperatingObjectFavoritesRequest
   * @returns ListOperatingObjectFavoritesResponse
   */
  async listOperatingObjectFavorites(request: $_model.ListOperatingObjectFavoritesRequest): Promise<$_model.ListOperatingObjectFavoritesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOperatingObjectFavoritesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query of the visible outputs and the latest published file versions for the current user or a specified collaboration workspace. Supports filtering by session, label, and business ID. The paging and total count are calculated based on the primary output records.
   * 
   * @remarks
   * If collaborationGroupId is not provided, queries the personal outputs of the current caller. If provided, queries the outputs of the specified collaboration workspace and verifies the real-time access permissions of the current workspace members and source resources. The caller identity and tenant permissions are determined by the authentication context.
   * The sessionId parameter requires an exact match for a regular session, skill session, or node execution session. The tags parameter requires all specified labels to match simultaneously. The bizId parameter requires an exact match for the business ID of the file registration or associated workflow instance. The new conditions are combined with the existing operatingObjectName, itemType, keyword, and sharedOnly conditions using the AND operator, and are executed before counting and paging.
   * Tags and business IDs are derived from file registrations or workflow instance associations. Unregistered tags or business IDs are not inferred from titles. Pagination defaults to page 1 with 20 items per page, up to a maximum of 100 items, sorted in descending order by update time. The response structure remains compatible with the original API operation.
   * For versioned files, the latest published version is returned by default without expanding historical versions. This API operation does not currently support querying specific versions. Pagination and the total count are still based on the primary output records, deduplicated by outputId, and are not counted by the number of files or historical versions.
   * For versioned files, fileInfo.path is a time-sensitive download link attached to the published version and content revisions selected during the query. Downloads do not perform an automatic switchover to other versions published later. Invoke this API operation again to obtain a new link after the current one expires. Historical files that have not yet formed a published version may not return download information.
   * 
   * @param tmpReq - ListOutputFilesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOutputFilesResponse
   */
  async listOutputFilesWithOptions(tmpReq: $_model.ListOutputFilesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOutputFilesResponse> {
    tmpReq.validate();
    let request = new $_model.ListOutputFilesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizId)) {
      body["bizId"] = request.bizId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.itemType)) {
      body["itemType"] = request.itemType;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.sharedOnly)) {
      body["sharedOnly"] = request.sharedOnly;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      body["tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.taskExecutionId)) {
      body["taskExecutionId"] = request.taskExecutionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOutputFiles",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listOutputFiles`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOutputFilesResponse>(await this.callApi(params, req, runtime), new $_model.ListOutputFilesResponse({}));
  }

  /**
   * Performs a paged query of the visible outputs and the latest published file versions for the current user or a specified collaboration workspace. Supports filtering by session, label, and business ID. The paging and total count are calculated based on the primary output records.
   * 
   * @remarks
   * If collaborationGroupId is not provided, queries the personal outputs of the current caller. If provided, queries the outputs of the specified collaboration workspace and verifies the real-time access permissions of the current workspace members and source resources. The caller identity and tenant permissions are determined by the authentication context.
   * The sessionId parameter requires an exact match for a regular session, skill session, or node execution session. The tags parameter requires all specified labels to match simultaneously. The bizId parameter requires an exact match for the business ID of the file registration or associated workflow instance. The new conditions are combined with the existing operatingObjectName, itemType, keyword, and sharedOnly conditions using the AND operator, and are executed before counting and paging.
   * Tags and business IDs are derived from file registrations or workflow instance associations. Unregistered tags or business IDs are not inferred from titles. Pagination defaults to page 1 with 20 items per page, up to a maximum of 100 items, sorted in descending order by update time. The response structure remains compatible with the original API operation.
   * For versioned files, the latest published version is returned by default without expanding historical versions. This API operation does not currently support querying specific versions. Pagination and the total count are still based on the primary output records, deduplicated by outputId, and are not counted by the number of files or historical versions.
   * For versioned files, fileInfo.path is a time-sensitive download link attached to the published version and content revisions selected during the query. Downloads do not perform an automatic switchover to other versions published later. Invoke this API operation again to obtain a new link after the current one expires. Historical files that have not yet formed a published version may not return download information.
   * 
   * @param request - ListOutputFilesRequest
   * @returns ListOutputFilesResponse
   */
  async listOutputFiles(request: $_model.ListOutputFilesRequest): Promise<$_model.ListOutputFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOutputFilesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the subdirectories and resources under the resource directory of a specified digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API is used to drill down and query the subdirectories and resources under the "My Resources" directory.
   * - When directoryId is set to \\"root\\", the service automatically parses and returns the content under the default root directory of the current digital employee. If a specific directory ID is provided, the subdirectories and resources under that directory are returned.
   * - Security constraint: tenant_id and user_id can only be derived from the authenticated identity information. These fields provided by the caller in the request body will be ignored.
   * - You can use the sourceTypes parameter to filter resources of specific types. When this parameter is specified, only resources that match the type conditions are returned, and subdirectories are excluded.
   * - Sorting is supported by name (name), creation time (gmt_create), or modification time (gmt_modified) in ascending or descending order.
   * - Pagination allows you to customize the number of items displayed per page (up to 100) and the current page number.
   * 
   * @param tmpReq - ListPersonalDirectoryContentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPersonalDirectoryContentsResponse
   */
  async listPersonalDirectoryContentsWithOptions(tmpReq: $_model.ListPersonalDirectoryContentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPersonalDirectoryContentsResponse> {
    tmpReq.validate();
    let request = new $_model.ListPersonalDirectoryContentsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.sourceTypes)) {
      request.sourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceTypes, "sourceTypes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceTypesShrink)) {
      body["sourceTypes"] = request.sourceTypesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPersonalDirectoryContents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listPersonalDirectoryContents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPersonalDirectoryContentsResponse>(await this.callApi(params, req, runtime), new $_model.ListPersonalDirectoryContentsResponse({}));
  }

  /**
   * Queries the subdirectories and resources under the resource directory of a specified digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API is used to drill down and query the subdirectories and resources under the "My Resources" directory.
   * - When directoryId is set to \\"root\\", the service automatically parses and returns the content under the default root directory of the current digital employee. If a specific directory ID is provided, the subdirectories and resources under that directory are returned.
   * - Security constraint: tenant_id and user_id can only be derived from the authenticated identity information. These fields provided by the caller in the request body will be ignored.
   * - You can use the sourceTypes parameter to filter resources of specific types. When this parameter is specified, only resources that match the type conditions are returned, and subdirectories are excluded.
   * - Sorting is supported by name (name), creation time (gmt_create), or modification time (gmt_modified) in ascending or descending order.
   * - Pagination allows you to customize the number of items displayed per page (up to 100) and the current page number.
   * 
   * @param request - ListPersonalDirectoryContentsRequest
   * @returns ListPersonalDirectoryContentsResponse
   */
  async listPersonalDirectoryContents(request: $_model.ListPersonalDirectoryContentsRequest): Promise<$_model.ListPersonalDirectoryContentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPersonalDirectoryContentsWithOptions(request, headers, runtime);
  }

  /**
   * Queries personal resources by bound object.
   * 
   * @remarks
   * Queries the bound sources based on the graphName, objectType, and objectId triplet. The target object must exist and be readable by the current user. The identity is derived from the unified authentication chain. The request body does not accept specified users, tenants, or scopes.
   * Queries only PERSONAL resources created by the current user within the current tenant and located under their valid personal directory tree. The directory root does not depend on the name. All directory ancestors must belong to the same tenant, have the same owner, and be of the personal type.
   * Does not return group, orphaned, or internally hidden knowledge assets. Binding filtering, resource permissions, hidden filtering, and deduplication occur before the total count calculation and pagination. The totalCount does not include invisible resources. Multiple bindings of the same source are counted only once, regardless of the processing status.
   * Returns sources, totalCount, page, and pageSize upon success. Returns an empty list and 0 if no match is found. Returns an empty list and the actual authorized total count for out-of-bounds pages. Returns only basic resource fields. Does not return settings, signed URLs, or other object bindings. Pagination is a real-time query and does not provide cross-request snapshots.
   * 
   * @param request - ListPersonalSourcesByObjectRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPersonalSourcesByObjectResponse
   */
  async listPersonalSourcesByObjectWithOptions(request: $_model.ListPersonalSourcesByObjectRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPersonalSourcesByObjectResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.objectId)) {
      body["objectId"] = request.objectId;
    }

    if (!$dara.isNull(request.objectType)) {
      body["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPersonalSourcesByObject",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listPersonalSourcesByObject`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPersonalSourcesByObjectResponse>(await this.callApi(params, req, runtime), new $_model.ListPersonalSourcesByObjectResponse({}));
  }

  /**
   * Queries personal resources by bound object.
   * 
   * @remarks
   * Queries the bound sources based on the graphName, objectType, and objectId triplet. The target object must exist and be readable by the current user. The identity is derived from the unified authentication chain. The request body does not accept specified users, tenants, or scopes.
   * Queries only PERSONAL resources created by the current user within the current tenant and located under their valid personal directory tree. The directory root does not depend on the name. All directory ancestors must belong to the same tenant, have the same owner, and be of the personal type.
   * Does not return group, orphaned, or internally hidden knowledge assets. Binding filtering, resource permissions, hidden filtering, and deduplication occur before the total count calculation and pagination. The totalCount does not include invisible resources. Multiple bindings of the same source are counted only once, regardless of the processing status.
   * Returns sources, totalCount, page, and pageSize upon success. Returns an empty list and 0 if no match is found. Returns an empty list and the actual authorized total count for out-of-bounds pages. Returns only basic resource fields. Does not return settings, signed URLs, or other object bindings. Pagination is a real-time query and does not provide cross-request snapshots.
   * 
   * @param request - ListPersonalSourcesByObjectRequest
   * @returns ListPersonalSourcesByObjectResponse
   */
  async listPersonalSourcesByObject(request: $_model.ListPersonalSourcesByObjectRequest): Promise<$_model.ListPersonalSourcesByObjectResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPersonalSourcesByObjectWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of built-in system roles.
   * 
   * @remarks
   * Queries the list of built-in system roles.
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Delegates to UserManagementAuthorizedService.list_system_roles to perform permission verification (PLATFORM_USER_VIEW).
   *     3. Renders role names and descriptions based on the Accept-Language header in the request.
   *     4. Returns a fixed list of 7 built-in system roles.
   *     The returned roleCode field can be directly used for the roleCodes parameter in createUser or updateUser.
   * 
   * @param request - ListRolesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRolesResponse
   */
  async listRolesWithOptions(request: $_model.ListRolesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRolesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRoles",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listRoles`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListRolesResponse({}));
  }

  /**
   * Queries the list of built-in system roles.
   * 
   * @remarks
   * Queries the list of built-in system roles.
   *     Business logic:
   *     1. Constructs an AuthContext from the identity.
   *     2. Delegates to UserManagementAuthorizedService.list_system_roles to perform permission verification (PLATFORM_USER_VIEW).
   *     3. Renders role names and descriptions based on the Accept-Language header in the request.
   *     4. Returns a fixed list of 7 built-in system roles.
   *     The returned roleCode field can be directly used for the roleCodes parameter in createUser or updateUser.
   * 
   * @param request - ListRolesRequest
   * @returns ListRolesResponse
   */
  async listRoles(request: $_model.ListRolesRequest): Promise<$_model.ListRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRolesWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of scheduled tasks.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (`filePath`).
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of the file information.
   * - If `directoryId` is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee by default.
   * - You can use `sourceTags` to add tags to resources for subsequent management and retrieval.
   * - This operation triggers a billing statement (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param tmpReq - ListScheduledTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListScheduledTasksResponse
   */
  async listScheduledTasksWithOptions(tmpReq: $_model.ListScheduledTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListScheduledTasksResponse> {
    tmpReq.validate();
    let request = new $_model.ListScheduledTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.visibilities)) {
      request.visibilitiesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.visibilities, "visibilities", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      query["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.creatorOnly)) {
      query["creatorOnly"] = request.creatorOnly;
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

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.page)) {
      query["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.visibilitiesShrink)) {
      query["visibilities"] = request.visibilitiesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListScheduledTasks",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listScheduledTasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListScheduledTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListScheduledTasksResponse({}));
  }

  /**
   * Queries a list of scheduled tasks.
   * 
   * @remarks
   * ## Request description
   * - This API operation is used to upload files to the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` feature permission to call this API operation.
   * - When uploading a file, you must provide the OSS persistence address of the file (`filePath`).
   * - Optional parameters include the public access URL and original file name of the file to enhance the completeness of the file information.
   * - If `directoryId` is specified, the file is placed in the corresponding enterprise knowledge base directory. Otherwise, the file is bound to the default root directory of the current digital employee by default.
   * - You can use `sourceTags` to add tags to resources for subsequent management and retrieval.
   * - This operation triggers a billing statement (UNSTRUCTURED_PARSE). Make sure that your account balance is sufficient.
   * 
   * @param request - ListScheduledTasksRequest
   * @returns ListScheduledTasksResponse
   */
  async listScheduledTasks(request: $_model.ListScheduledTasksRequest): Promise<$_model.ListScheduledTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listScheduledTasksWithOptions(request, headers, runtime);
  }

  /**
   * Lists the skills visible to the current tenant.
   * 
   * @remarks
   * ## Request description
   * Retrieves a list of all skills visible to the current tenant. Supports filtering by digital employee bindings, skill sources, tags, and keywords, and supports pagination.
   * ### Request parameters
   * - **TenantId**: Optional. Common parameter. Passed through to the backend header by the gateway. If not specified, the default tenant of the current caller is used.
   * - **FilterType**: Optional. The skill filtering dimension. Valid values: `ALL` (all published skills), `BUILTIN` (published built-in skills), `CUSTOM` (published custom skills), and `DRAFT` (drafts, including published skills with unpublished modifications). Default value: `ALL`.
   * - **Tags**: Optional. Filters by tags. A match occurs if any tag in the array is hit.
   * - **Keyword**: Optional. Performs a fuzzy match by skill name or description.
   * - **Page**: Optional. The page number. Minimum value: 1. Default value: 1.
   * - **PageSize**: Optional. The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * - **OperatingObjectName**: Optional. The name of the digital employee. If specified, filters by binding relationship. Must be used together with `BindStatus`.
   * - **BindStatus**: Optional. The binding status. Valid values: `BOUND` (bound) and `UNBOUND` (unbound global skills).
   * ### Response parameters
   * The response includes the skill list `items`, the total count `total`, the current page number `page`, and the number of entries per page `pageSize`.
   * 
   * @param tmpReq - ListSkillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSkillsResponse
   */
  async listSkillsWithOptions(tmpReq: $_model.ListSkillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSkillsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSkillsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bindStatus)) {
      body["bindStatus"] = request.bindStatus;
    }

    if (!$dara.isNull(request.filterType)) {
      body["filterType"] = request.filterType;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      body["tags"] = request.tagsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSkills",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listSkills`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSkillsResponse>(await this.callApi(params, req, runtime), new $_model.ListSkillsResponse({}));
  }

  /**
   * Lists the skills visible to the current tenant.
   * 
   * @remarks
   * ## Request description
   * Retrieves a list of all skills visible to the current tenant. Supports filtering by digital employee bindings, skill sources, tags, and keywords, and supports pagination.
   * ### Request parameters
   * - **TenantId**: Optional. Common parameter. Passed through to the backend header by the gateway. If not specified, the default tenant of the current caller is used.
   * - **FilterType**: Optional. The skill filtering dimension. Valid values: `ALL` (all published skills), `BUILTIN` (published built-in skills), `CUSTOM` (published custom skills), and `DRAFT` (drafts, including published skills with unpublished modifications). Default value: `ALL`.
   * - **Tags**: Optional. Filters by tags. A match occurs if any tag in the array is hit.
   * - **Keyword**: Optional. Performs a fuzzy match by skill name or description.
   * - **Page**: Optional. The page number. Minimum value: 1. Default value: 1.
   * - **PageSize**: Optional. The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * - **OperatingObjectName**: Optional. The name of the digital employee. If specified, filters by binding relationship. Must be used together with `BindStatus`.
   * - **BindStatus**: Optional. The binding status. Valid values: `BOUND` (bound) and `UNBOUND` (unbound global skills).
   * ### Response parameters
   * The response includes the skill list `items`, the total count `total`, the current page number `page`, and the number of entries per page `pageSize`.
   * 
   * @param request - ListSkillsRequest
   * @returns ListSkillsResponse
   */
  async listSkills(request: $_model.ListSkillsRequest): Promise<$_model.ListSkillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSkillsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves sources and usage statistics through paged query and paging.
   * 
   * @remarks
   * Performs a paged query with paging to retrieve sources and usage statistics. Returns only the data for the current query purpose without other report sections. For enterprises, only knowledge base super administrators are allowed. For a single workspace, storage management administrators or the SUPER_ADMIN of the current tenant platform are allowed. For all workspaces, only the platform SUPER_ADMIN is allowed. This feature is not available for individual users, and group credentials cannot be used across workspaces. The time refers to the reporting and ingestion time, which is left-closed and right-open, with a maximum span of 366 days. Knowledge bases are filtered based on the current attach. The three API operations do not guarantee the same snapshot across requests.
   * 
   * @param tmpReq - ListSourceUsageStatisticsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSourceUsageStatisticsResponse
   */
  async listSourceUsageStatisticsWithOptions(tmpReq: $_model.ListSourceUsageStatisticsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSourceUsageStatisticsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSourceUsageStatisticsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.knowledgeBaseIds)) {
      request.knowledgeBaseIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeBaseIds, "knowledgeBaseIds", "json");
    }

    if (!$dara.isNull(tmpReq.sourceIds)) {
      request.sourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceIds, "sourceIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.endTime)) {
      body["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      body["eventType"] = request.eventType;
    }

    if (!$dara.isNull(request.knowledgeBaseIdsShrink)) {
      body["knowledgeBaseIds"] = request.knowledgeBaseIdsShrink;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.scopeType)) {
      body["scopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.sortBy)) {
      body["sortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceIdsShrink)) {
      body["sourceIds"] = request.sourceIdsShrink;
    }

    if (!$dara.isNull(request.sourceName)) {
      body["sourceName"] = request.sourceName;
    }

    if (!$dara.isNull(request.startTime)) {
      body["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSourceUsageStatistics",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listSourceUsageStatistics`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSourceUsageStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.ListSourceUsageStatisticsResponse({}));
  }

  /**
   * Retrieves sources and usage statistics through paged query and paging.
   * 
   * @remarks
   * Performs a paged query with paging to retrieve sources and usage statistics. Returns only the data for the current query purpose without other report sections. For enterprises, only knowledge base super administrators are allowed. For a single workspace, storage management administrators or the SUPER_ADMIN of the current tenant platform are allowed. For all workspaces, only the platform SUPER_ADMIN is allowed. This feature is not available for individual users, and group credentials cannot be used across workspaces. The time refers to the reporting and ingestion time, which is left-closed and right-open, with a maximum span of 366 days. Knowledge bases are filtered based on the current attach. The three API operations do not guarantee the same snapshot across requests.
   * 
   * @param request - ListSourceUsageStatisticsRequest
   * @returns ListSourceUsageStatisticsResponse
   */
  async listSourceUsageStatistics(request: $_model.ListSourceUsageStatisticsRequest): Promise<$_model.ListSourceUsageStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSourceUsageStatisticsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of knowledge bases.
   * 
   * @remarks
   * ## Request description
   * - This API uses paging to query the folder contents and resources in an enterprise knowledge base.
   * - You can filter and perform sorting on results by using parameters such as directoryId, page, pageSize, sortField, and sortOrder.
   * - The sourceTypes parameter allows you to filter by resource type. Separate multiple types with commas.
   * - If you do not specify directoryId or set it to root, the system queries the root folder list of the knowledge base by default.
   * - The default sorting field is name, and the default sorting order is ascending (asc).
   * 
   * @param request - ListTenantDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTenantDirectoryResponse
   */
  async listTenantDirectoryWithOptions(request: $_model.ListTenantDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTenantDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceTypes)) {
      body["sourceTypes"] = request.sourceTypes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTenantDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listTenantDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTenantDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.ListTenantDirectoryResponse({}));
  }

  /**
   * Retrieves the list of knowledge bases.
   * 
   * @remarks
   * ## Request description
   * - This API uses paging to query the folder contents and resources in an enterprise knowledge base.
   * - You can filter and perform sorting on results by using parameters such as directoryId, page, pageSize, sortField, and sortOrder.
   * - The sourceTypes parameter allows you to filter by resource type. Separate multiple types with commas.
   * - If you do not specify directoryId or set it to root, the system queries the root folder list of the knowledge base by default.
   * - The default sorting field is name, and the default sorting order is ascending (asc).
   * 
   * @param request - ListTenantDirectoryRequest
   * @returns ListTenantDirectoryResponse
   */
  async listTenantDirectory(request: $_model.ListTenantDirectoryRequest): Promise<$_model.ListTenantDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTenantDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the to-do list.
   * 
   * @remarks
   * Performs a paging query for the to-do list of the current user. Filters within a group use union, and filters across groups use intersection. If no filters are specified, all items are returned.
   * 
   * @param tmpReq - ListTodosRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTodosResponse
   */
  async listTodosWithOptions(tmpReq: $_model.ListTodosRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTodosResponse> {
    tmpReq.validate();
    let request = new $_model.ListTodosShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.priorities)) {
      request.prioritiesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.priorities, "priorities", "json");
    }

    if (!$dara.isNull(tmpReq.readStatus)) {
      request.readStatusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.readStatus, "readStatus", "json");
    }

    if (!$dara.isNull(tmpReq.sourceTypes)) {
      request.sourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceTypes, "sourceTypes", "json");
    }

    if (!$dara.isNull(tmpReq.statuses)) {
      request.statusesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.statuses, "statuses", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.prioritiesShrink)) {
      body["priorities"] = request.prioritiesShrink;
    }

    if (!$dara.isNull(request.readStatusShrink)) {
      body["readStatus"] = request.readStatusShrink;
    }

    if (!$dara.isNull(request.sortBy)) {
      body["sortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.sourceTypesShrink)) {
      body["sourceTypes"] = request.sourceTypesShrink;
    }

    if (!$dara.isNull(request.statusesShrink)) {
      body["statuses"] = request.statusesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTodos",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listTodos`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTodosResponse>(await this.callApi(params, req, runtime), new $_model.ListTodosResponse({}));
  }

  /**
   * Performs a paging query for the to-do list.
   * 
   * @remarks
   * Performs a paging query for the to-do list of the current user. Filters within a group use union, and filters across groups use intersection. If no filters are specified, all items are returned.
   * 
   * @param request - ListTodosRequest
   * @returns ListTodosResponse
   */
  async listTodos(request: $_model.ListTodosRequest): Promise<$_model.ListTodosResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTodosWithOptions(request, headers, runtime);
  }

  /**
   * Returns the multi-level user group tree of the current tenant.
   * 
   * @remarks
   * ## Request description
   * This API operation queries the complete user group hierarchy under a specified tenant, including the basic information of each user group and its list of direct child user groups. You can use the `tenantId` parameter to specify the ID of the tenant to query. If this parameter is not provided, the tenant ID of the caller is used by default.
   * ### Important notes
   * - This operation returns only the number of direct members and the number of direct child user groups. It does not include information about indirect members or child groups.
   * - The external synchronization status field is empty when data is normal. It is populated with relevant information only when data is out of sync between an external system (such as WeCom) and the internal system.
   * 
   * @param request - ListUserGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserGroupsResponse
   */
  async listUserGroupsWithOptions(request: $_model.ListUserGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserGroups",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listUserGroups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListUserGroupsResponse({}));
  }

  /**
   * Returns the multi-level user group tree of the current tenant.
   * 
   * @remarks
   * ## Request description
   * This API operation queries the complete user group hierarchy under a specified tenant, including the basic information of each user group and its list of direct child user groups. You can use the `tenantId` parameter to specify the ID of the tenant to query. If this parameter is not provided, the tenant ID of the caller is used by default.
   * ### Important notes
   * - This operation returns only the number of direct members and the number of direct child user groups. It does not include information about indirect members or child groups.
   * - The external synchronization status field is empty when data is normal. It is populated with relevant information only when data is out of sync between an external system (such as WeCom) and the internal system.
   * 
   * @param request - ListUserGroupsRequest
   * @returns ListUserGroupsResponse
   */
  async listUserGroups(request: $_model.ListUserGroupsRequest): Promise<$_model.ListUserGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUserGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the content of the knowledge base directory visible to the current OpenAPI user.
   * 
   * @remarks
   * ## Request description
   * - This operation returns the subdirectories and READY resources of a specified directory based on the frontend criteria of the enterprise knowledge base.
   * - The user identity and directory visibility scope are derived from the OpenAPI authentication context.
   * - If sourceTypes is specified, only resources are returned. keyword searches only the current directory level.
   * 
   * @param request - ListUserVisibleKnowledgeBaseContentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserVisibleKnowledgeBaseContentsResponse
   */
  async listUserVisibleKnowledgeBaseContentsWithOptions(request: $_model.ListUserVisibleKnowledgeBaseContentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserVisibleKnowledgeBaseContentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceTypes)) {
      body["sourceTypes"] = request.sourceTypes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserVisibleKnowledgeBaseContents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listUserVisibleKnowledgeBaseContents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserVisibleKnowledgeBaseContentsResponse>(await this.callApi(params, req, runtime), new $_model.ListUserVisibleKnowledgeBaseContentsResponse({}));
  }

  /**
   * Queries the content of the knowledge base directory visible to the current OpenAPI user.
   * 
   * @remarks
   * ## Request description
   * - This operation returns the subdirectories and READY resources of a specified directory based on the frontend criteria of the enterprise knowledge base.
   * - The user identity and directory visibility scope are derived from the OpenAPI authentication context.
   * - If sourceTypes is specified, only resources are returned. keyword searches only the current directory level.
   * 
   * @param request - ListUserVisibleKnowledgeBaseContentsRequest
   * @returns ListUserVisibleKnowledgeBaseContentsResponse
   */
  async listUserVisibleKnowledgeBaseContents(request: $_model.ListUserVisibleKnowledgeBaseContentsRequest): Promise<$_model.ListUserVisibleKnowledgeBaseContentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUserVisibleKnowledgeBaseContentsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of enterprise knowledge bases visible to the current OpenAPI user.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the visible enterprise knowledge bases for the platform user mapped by the OpenAPI authentication identity.
   * - Both the tenant and user identities are determined by the authentication context. Callers cannot expand the visibility scope through business parameters.
   * - `tenantId` is an optional common parameter. `keyword` can be used to filter by knowledge base name or description.
   * 
   * @param request - ListUserVisibleKnowledgeBasesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserVisibleKnowledgeBasesResponse
   */
  async listUserVisibleKnowledgeBasesWithOptions(request: $_model.ListUserVisibleKnowledgeBasesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserVisibleKnowledgeBasesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserVisibleKnowledgeBases",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listUserVisibleKnowledgeBases`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserVisibleKnowledgeBasesResponse>(await this.callApi(params, req, runtime), new $_model.ListUserVisibleKnowledgeBasesResponse({}));
  }

  /**
   * Queries the list of enterprise knowledge bases visible to the current OpenAPI user.
   * 
   * @remarks
   * ## Request description
   * - This operation queries the visible enterprise knowledge bases for the platform user mapped by the OpenAPI authentication identity.
   * - Both the tenant and user identities are determined by the authentication context. Callers cannot expand the visibility scope through business parameters.
   * - `tenantId` is an optional common parameter. `keyword` can be used to filter by knowledge base name or description.
   * 
   * @param request - ListUserVisibleKnowledgeBasesRequest
   * @returns ListUserVisibleKnowledgeBasesResponse
   */
  async listUserVisibleKnowledgeBases(request: $_model.ListUserVisibleKnowledgeBasesRequest): Promise<$_model.ListUserVisibleKnowledgeBasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUserVisibleKnowledgeBasesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query for the tenant member list.
   * 
   * @remarks
   * Performs a paged query for the tenant member list by using OpenAPI.
   *     Business orchestration:
   *     1. Parse the filter conditions (roleCodes to role_ids).
   *     2. Invoke UserTenantMappingRepository.query_paged_tenant_members to perform a paged query.
   *     3. Convert role_id in the result to roleCode and assemble the response.
   *     Error codes:
   *     - A fault is thrown when an invalid roleCode parameter is provided.
   * 
   * @param tmpReq - ListUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersResponse
   */
  async listUsersWithOptions(tmpReq: $_model.ListUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersResponse> {
    tmpReq.validate();
    let request = new $_model.ListUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.accountIds)) {
      request.accountIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.accountIds, "accountIds", "json");
    }

    if (!$dara.isNull(tmpReq.roleCodes)) {
      request.roleCodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.roleCodes, "roleCodes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountIdsShrink)) {
      body["accountIds"] = request.accountIdsShrink;
    }

    if (!$dara.isNull(request.isActive)) {
      body["isActive"] = request.isActive;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.roleCodesShrink)) {
      body["roleCodes"] = request.roleCodesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listUsers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersResponse({}));
  }

  /**
   * Performs a paged query for the tenant member list.
   * 
   * @remarks
   * Performs a paged query for the tenant member list by using OpenAPI.
   *     Business orchestration:
   *     1. Parse the filter conditions (roleCodes to role_ids).
   *     2. Invoke UserTenantMappingRepository.query_paged_tenant_members to perform a paged query.
   *     3. Convert role_id in the result to roleCode and assemble the response.
   *     Error codes:
   *     - A fault is thrown when an invalid roleCode parameter is provided.
   * 
   * @param request - ListUsersRequest
   * @returns ListUsersResponse
   */
  async listUsers(request: $_model.ListUsersRequest): Promise<$_model.ListUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUsersWithOptions(request, headers, runtime);
  }

  /**
   * Queries the subdirectories and resources under a specified knowledge base directory visible to a digital employee.
   * 
   * @remarks
   * ## Request description
   * - This operation queries all subdirectories and resources under a specified knowledge base directory for a specific digital employee.
   * - The user must have the USE permission on the target digital employee, and the digital employee must have access to the directory and its subdirectories specified in the request.
   * - You must provide the digital employee name (operatingObjectName) and the ID of the directory to query (directoryId) in the request. Other parameters such as pagination information and sorting methods are optional.
   * - The response includes a list of subdirectories and resources under the directory, and supports pagination by page number.
   * - The sourceStatus field is fixed to filter resources in the READY state.
   * - For security purposes, tenant_id and user_id are obtained only from the authenticated identity. Even if the caller passes them in the request body, they are ignored.
   * 
   * @param tmpReq - ListVisibleKnowledgeBaseContentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVisibleKnowledgeBaseContentsResponse
   */
  async listVisibleKnowledgeBaseContentsWithOptions(tmpReq: $_model.ListVisibleKnowledgeBaseContentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListVisibleKnowledgeBaseContentsResponse> {
    tmpReq.validate();
    let request = new $_model.ListVisibleKnowledgeBaseContentsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.sourceTypes)) {
      request.sourceTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceTypes, "sourceTypes", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortField)) {
      body["sortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.sourceTypesShrink)) {
      body["sourceTypes"] = request.sourceTypesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVisibleKnowledgeBaseContents",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listVisibleKnowledgeBaseContents`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVisibleKnowledgeBaseContentsResponse>(await this.callApi(params, req, runtime), new $_model.ListVisibleKnowledgeBaseContentsResponse({}));
  }

  /**
   * Queries the subdirectories and resources under a specified knowledge base directory visible to a digital employee.
   * 
   * @remarks
   * ## Request description
   * - This operation queries all subdirectories and resources under a specified knowledge base directory for a specific digital employee.
   * - The user must have the USE permission on the target digital employee, and the digital employee must have access to the directory and its subdirectories specified in the request.
   * - You must provide the digital employee name (operatingObjectName) and the ID of the directory to query (directoryId) in the request. Other parameters such as pagination information and sorting methods are optional.
   * - The response includes a list of subdirectories and resources under the directory, and supports pagination by page number.
   * - The sourceStatus field is fixed to filter resources in the READY state.
   * - For security purposes, tenant_id and user_id are obtained only from the authenticated identity. Even if the caller passes them in the request body, they are ignored.
   * 
   * @param request - ListVisibleKnowledgeBaseContentsRequest
   * @returns ListVisibleKnowledgeBaseContentsResponse
   */
  async listVisibleKnowledgeBaseContents(request: $_model.ListVisibleKnowledgeBaseContentsRequest): Promise<$_model.ListVisibleKnowledgeBaseContentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listVisibleKnowledgeBaseContentsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the top-level directories of the enterprise knowledge base accessible to a digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API operation retrieves the list of top-level directories in the knowledge base that are visible to a specified digital employee (operation object) within the enterprise.
   * 
   * @param request - ListVisibleKnowledgeBasesRequest
   * @param headers - ListVisibleKnowledgeBasesHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVisibleKnowledgeBasesResponse
   */
  async listVisibleKnowledgeBasesWithOptions(request: $_model.ListVisibleKnowledgeBasesRequest, headers: $_model.ListVisibleKnowledgeBasesHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.ListVisibleKnowledgeBasesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.requestId)) {
      realHeaders["requestId"] = String(headers.requestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVisibleKnowledgeBases",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listVisibleKnowledgeBases`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVisibleKnowledgeBasesResponse>(await this.callApi(params, req, runtime), new $_model.ListVisibleKnowledgeBasesResponse({}));
  }

  /**
   * Queries the top-level directories of the enterprise knowledge base accessible to a digital employee.
   * 
   * @remarks
   * ## Request description
   * - This API operation retrieves the list of top-level directories in the knowledge base that are visible to a specified digital employee (operation object) within the enterprise.
   * 
   * @param request - ListVisibleKnowledgeBasesRequest
   * @returns ListVisibleKnowledgeBasesResponse
   */
  async listVisibleKnowledgeBases(request: $_model.ListVisibleKnowledgeBasesRequest): Promise<$_model.ListVisibleKnowledgeBasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.ListVisibleKnowledgeBasesHeaders({ });
    return await this.listVisibleKnowledgeBasesWithOptions(request, headers, runtime);
  }

  /**
   * Lists all historical artifacts of a work item that authorized members can access.
   * 
   * @remarks
   * Lists all historical artifacts of a work item that authorized members can access.
   * 
   * @param request - ListWorkItemArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkItemArtifactsResponse
   */
  async listWorkItemArtifactsWithOptions(request: $_model.ListWorkItemArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkItemArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkItemArtifacts",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listWorkItemArtifacts`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkItemArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkItemArtifactsResponse({}));
  }

  /**
   * Lists all historical artifacts of a work item that authorized members can access.
   * 
   * @remarks
   * Lists all historical artifacts of a work item that authorized members can access.
   * 
   * @param request - ListWorkItemArtifactsRequest
   * @returns ListWorkItemArtifactsResponse
   */
  async listWorkItemArtifacts(request: $_model.ListWorkItemArtifactsRequest): Promise<$_model.ListWorkItemArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkItemArtifactsWithOptions(request, headers, runtime);
  }

  /**
   * Queries work items visible to valid members in the current workspace with pagination. Both page/pageSize and nextToken/maxResults are supported, but tokens take precedence.
   * 
   * @remarks
   * Queries work items visible to valid members in the current workspace with pagination. Both page/pageSize and nextToken/maxResults are supported, but tokens take precedence.
   * 
   * @param tmpReq - ListWorkItemsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkItemsResponse
   */
  async listWorkItemsWithOptions(tmpReq: $_model.ListWorkItemsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkItemsResponse> {
    tmpReq.validate();
    let request = new $_model.ListWorkItemsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.businessStatuses)) {
      request.businessStatusesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.businessStatuses, "businessStatuses", "json");
    }

    if (!$dara.isNull(tmpReq.itemTypes)) {
      request.itemTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.itemTypes, "itemTypes", "json");
    }

    if (!$dara.isNull(tmpReq.priorities)) {
      request.prioritiesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.priorities, "priorities", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessStatusesShrink)) {
      body["businessStatuses"] = request.businessStatusesShrink;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.itemTypesShrink)) {
      body["itemTypes"] = request.itemTypesShrink;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.prioritiesShrink)) {
      body["priorities"] = request.prioritiesShrink;
    }

    if (!$dara.isNull(request.scope)) {
      body["scope"] = request.scope;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkItems",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listWorkItems`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkItemsResponse({}));
  }

  /**
   * Queries work items visible to valid members in the current workspace with pagination. Both page/pageSize and nextToken/maxResults are supported, but tokens take precedence.
   * 
   * @remarks
   * Queries work items visible to valid members in the current workspace with pagination. Both page/pageSize and nextToken/maxResults are supported, but tokens take precedence.
   * 
   * @param request - ListWorkItemsRequest
   * @returns ListWorkItemsResponse
   */
  async listWorkItems(request: $_model.ListWorkItemsRequest): Promise<$_model.ListWorkItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkItemsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query for workflow instances visible to the current invoker in a specified collaboration space. Supports paging and filtering by status, external requirement ID, initiator, and keyword, as well as sorting conditions.
   * 
   * @remarks
   * Reuses the detail projection to avoid mixing the work item list with the instance status.
   * 
   * @param request - ListWorkflowInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkflowInstancesResponse
   */
  async listWorkflowInstancesWithOptions(request: $_model.ListWorkflowInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkflowInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessId)) {
      body["businessId"] = request.businessId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.initiator)) {
      body["initiator"] = request.initiator;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sortBy)) {
      body["sortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["sortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkflowInstances",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listWorkflowInstances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkflowInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkflowInstancesResponse({}));
  }

  /**
   * Performs a paged query for workflow instances visible to the current invoker in a specified collaboration space. Supports paging and filtering by status, external requirement ID, initiator, and keyword, as well as sorting conditions.
   * 
   * @remarks
   * Reuses the detail projection to avoid mixing the work item list with the instance status.
   * 
   * @param request - ListWorkflowInstancesRequest
   * @returns ListWorkflowInstancesResponse
   */
  async listWorkflowInstances(request: $_model.ListWorkflowInstancesRequest): Promise<$_model.ListWorkflowInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkflowInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the versions of a workflow template.
   * 
   * @remarks
   * Retrieves all versions of a workflow template for authorized members. Returns draft and submitted versions in descending order by version number and marks the single effective version.
   * 
   * @param request - ListWorkflowTemplateVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkflowTemplateVersionsResponse
   */
  async listWorkflowTemplateVersionsWithOptions(request: $_model.ListWorkflowTemplateVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkflowTemplateVersionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkflowTemplateVersions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listWorkflowTemplateVersions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkflowTemplateVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkflowTemplateVersionsResponse({}));
  }

  /**
   * Queries the versions of a workflow template.
   * 
   * @remarks
   * Retrieves all versions of a workflow template for authorized members. Returns draft and submitted versions in descending order by version number and marks the single effective version.
   * 
   * @param request - ListWorkflowTemplateVersionsRequest
   * @returns ListWorkflowTemplateVersionsResponse
   */
  async listWorkflowTemplateVersions(request: $_model.ListWorkflowTemplateVersionsRequest): Promise<$_model.ListWorkflowTemplateVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkflowTemplateVersionsWithOptions(request, headers, runtime);
  }

  /**
   * Lists valid templates in the current collaboration space with pagination. Both page/pageSize and nextToken/maxResults are supported, and tokens take precedence.
   * 
   * @remarks
   * Searches for valid templates in the current collaboration workspace with pagination for valid members. Both page/pageSize and nextToken/maxResults are supported, but the token takes precedence.
   * 
   * @param request - ListWorkflowTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkflowTemplatesResponse
   */
  async listWorkflowTemplatesWithOptions(request: $_model.ListWorkflowTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkflowTemplatesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkflowTemplates",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/listWorkflowTemplates`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkflowTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkflowTemplatesResponse({}));
  }

  /**
   * Lists valid templates in the current collaboration space with pagination. Both page/pageSize and nextToken/maxResults are supported, and tokens take precedence.
   * 
   * @remarks
   * Searches for valid templates in the current collaboration workspace with pagination for valid members. Both page/pageSize and nextToken/maxResults are supported, but the token takes precedence.
   * 
   * @param request - ListWorkflowTemplatesRequest
   * @returns ListWorkflowTemplatesResponse
   */
  async listWorkflowTemplates(request: $_model.ListWorkflowTemplatesRequest): Promise<$_model.ListWorkflowTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkflowTemplatesWithOptions(request, headers, runtime);
  }

  /**
   * Marks to-do items as read.
   * 
   * @remarks
   * Marks to-do items as read for the current user. The markAllRead parameter takes precedence over todoIds. If both are empty, no error is returned.
   * 
   * @param tmpReq - MarkTodosReadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MarkTodosReadResponse
   */
  async markTodosReadWithOptions(tmpReq: $_model.MarkTodosReadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MarkTodosReadResponse> {
    tmpReq.validate();
    let request = new $_model.MarkTodosReadShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.todoIds)) {
      request.todoIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.todoIds, "todoIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.markAllRead)) {
      body["markAllRead"] = request.markAllRead;
    }

    if (!$dara.isNull(request.todoIdsShrink)) {
      body["todoIds"] = request.todoIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MarkTodosRead",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/markTodosRead`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MarkTodosReadResponse>(await this.callApi(params, req, runtime), new $_model.MarkTodosReadResponse({}));
  }

  /**
   * Marks to-do items as read.
   * 
   * @remarks
   * Marks to-do items as read for the current user. The markAllRead parameter takes precedence over todoIds. If both are empty, no error is returned.
   * 
   * @param request - MarkTodosReadRequest
   * @returns MarkTodosReadResponse
   */
  async markTodosRead(request: $_model.MarkTodosReadRequest): Promise<$_model.MarkTodosReadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.markTodosReadWithOptions(request, headers, runtime);
  }

  /**
   * Moves a resource in a collaboration workspace.
   * 
   * @remarks
   * Only active members who created the resource or storage management administrators can shift a resource within the physical folder tree of the same workspace. The source and target must be valid and distinct folder IDs, and the resource must reside in the source folder. Referenced resources are read-only. The sourceId is preserved and not re-parsed. A successful local attach does not guarantee downstream path synchronization. Duplicate requests may report that the resource is not in the source folder. Query the location first.
   * 
   * @param request - MoveGroupResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveGroupResourceResponse
   */
  async moveGroupResourceWithOptions(request: $_model.MoveGroupResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MoveGroupResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sourceDirectoryId)) {
      body["sourceDirectoryId"] = request.sourceDirectoryId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.targetDirectoryId)) {
      body["targetDirectoryId"] = request.targetDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveGroupResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/moveGroupResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveGroupResourceResponse>(await this.callApi(params, req, runtime), new $_model.MoveGroupResourceResponse({}));
  }

  /**
   * Moves a resource in a collaboration workspace.
   * 
   * @remarks
   * Only active members who created the resource or storage management administrators can shift a resource within the physical folder tree of the same workspace. The source and target must be valid and distinct folder IDs, and the resource must reside in the source folder. Referenced resources are read-only. The sourceId is preserved and not re-parsed. A successful local attach does not guarantee downstream path synchronization. Duplicate requests may report that the resource is not in the source folder. Query the location first.
   * 
   * @param request - MoveGroupResourceRequest
   * @returns MoveGroupResourceResponse
   */
  async moveGroupResource(request: $_model.MoveGroupResourceRequest): Promise<$_model.MoveGroupResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.moveGroupResourceWithOptions(request, headers, runtime);
  }

  /**
   * Moves a specified resource between directories in an enterprise knowledge base. Management permissions are required.
   * 
   * @remarks
   * ## Request description
   * - **Authentication process**:
   *   1. Basic authentication is uniformly handled by the root router (`request.state.openapi_identity`).
   *   2. This handler verifies the `DEVELOPMENT_KB_MANAGE` feature permission.
   * - **Procedure**:
   *   1. Check that the source directory and the target directory are not the same.
   *   2. Confirm that the target directory exists.
   *   3. Verify that the resource to be moved is located in the source directory.
   *   4. Update the directory binding relationship of the resource.
   *   5. Make a best-effort attempt to update `source.settings["knowledge_id"]` to the target knowledge base ID.
   *   6. Make a best-effort attempt to notify DocumentAgent to synchronize `knowledge_id` and `update_time`.
   * - **Security constraints**:
   *   - `tenant_id` and `user_id` must be derived from the authenticated identity.
   *   - The caller must have knowledge base management permissions.
   * 
   * @param request - MoveKnowledgeBaseResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveKnowledgeBaseResourceResponse
   */
  async moveKnowledgeBaseResourceWithOptions(request: $_model.MoveKnowledgeBaseResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MoveKnowledgeBaseResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.knowledgeId)) {
      body["knowledgeId"] = request.knowledgeId;
    }

    if (!$dara.isNull(request.sourceDirectoryId)) {
      body["sourceDirectoryId"] = request.sourceDirectoryId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.targetDirectoryId)) {
      body["targetDirectoryId"] = request.targetDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveKnowledgeBaseResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/moveKnowledgeBaseResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveKnowledgeBaseResourceResponse>(await this.callApi(params, req, runtime), new $_model.MoveKnowledgeBaseResourceResponse({}));
  }

  /**
   * Moves a specified resource between directories in an enterprise knowledge base. Management permissions are required.
   * 
   * @remarks
   * ## Request description
   * - **Authentication process**:
   *   1. Basic authentication is uniformly handled by the root router (`request.state.openapi_identity`).
   *   2. This handler verifies the `DEVELOPMENT_KB_MANAGE` feature permission.
   * - **Procedure**:
   *   1. Check that the source directory and the target directory are not the same.
   *   2. Confirm that the target directory exists.
   *   3. Verify that the resource to be moved is located in the source directory.
   *   4. Update the directory binding relationship of the resource.
   *   5. Make a best-effort attempt to update `source.settings["knowledge_id"]` to the target knowledge base ID.
   *   6. Make a best-effort attempt to notify DocumentAgent to synchronize `knowledge_id` and `update_time`.
   * - **Security constraints**:
   *   - `tenant_id` and `user_id` must be derived from the authenticated identity.
   *   - The caller must have knowledge base management permissions.
   * 
   * @param request - MoveKnowledgeBaseResourceRequest
   * @returns MoveKnowledgeBaseResourceResponse
   */
  async moveKnowledgeBaseResource(request: $_model.MoveKnowledgeBaseResourceRequest): Promise<$_model.MoveKnowledgeBaseResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.moveKnowledgeBaseResourceWithOptions(request, headers, runtime);
  }

  /**
   * Moves a specified resource between the personal directories of a user.
   * 
   * @remarks
   * ## Request description
   * - **The source directory and the destination directory cannot be the same**. Otherwise, the `ERR.Robject.UserDirectory.InvalidOperation` error is returned.
   * - **The destination directory must exist**. Otherwise, the `ERR.Robject.UserDirectory.DirectoryNotFound` error is returned.
   * - **The resource to be moved must exist in the source directory**. Otherwise, the `ERR.Robject.UserDirectory.ResourceNotInDirectory` error is returned.
   * - After the resource is moved, the system attempts to notify DocumentAgent to update the new path (source_path) of the resource. This step is best-effort. Even if it fails, the overall success status of the operation is not affected, and only an error log is recorded.
   * - For security purposes, the value of tenant_id can only be obtained from the authenticated identity information.
   * 
   * @param request - MoveResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveResourceResponse
   */
  async moveResourceWithOptions(request: $_model.MoveResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MoveResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceDirectoryId)) {
      body["sourceDirectoryId"] = request.sourceDirectoryId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.targetDirectoryId)) {
      body["targetDirectoryId"] = request.targetDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/moveResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveResourceResponse>(await this.callApi(params, req, runtime), new $_model.MoveResourceResponse({}));
  }

  /**
   * Moves a specified resource between the personal directories of a user.
   * 
   * @remarks
   * ## Request description
   * - **The source directory and the destination directory cannot be the same**. Otherwise, the `ERR.Robject.UserDirectory.InvalidOperation` error is returned.
   * - **The destination directory must exist**. Otherwise, the `ERR.Robject.UserDirectory.DirectoryNotFound` error is returned.
   * - **The resource to be moved must exist in the source directory**. Otherwise, the `ERR.Robject.UserDirectory.ResourceNotInDirectory` error is returned.
   * - After the resource is moved, the system attempts to notify DocumentAgent to update the new path (source_path) of the resource. This step is best-effort. Even if it fails, the overall success status of the operation is not affected, and only an error log is recorded.
   * - For security purposes, the value of tenant_id can only be obtained from the authenticated identity information.
   * 
   * @param request - MoveResourceRequest
   * @returns MoveResourceResponse
   */
  async moveResource(request: $_model.MoveResourceRequest): Promise<$_model.MoveResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.moveResourceWithOptions(request, headers, runtime);
  }

  /**
   * Takes service notices offline.
   * 
   * @remarks
   * ## Request description
   * Idempotently takes a platform announcement offline based on the announcement ID. Returns changed=true when a PUBLISHED announcement is taken offline for the first time. Returns changed=false if the announcement is already offline or expired.
   * The caller identity must belong to the system O&M tenant and have announcement management permissions.
   * 
   * @param request - OfflineAnnouncementRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OfflineAnnouncementResponse
   */
  async offlineAnnouncementWithOptions(request: $_model.OfflineAnnouncementRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OfflineAnnouncementResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.announcementId)) {
      body["announcementId"] = request.announcementId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OfflineAnnouncement",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/offlineAnnouncement`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OfflineAnnouncementResponse>(await this.callApi(params, req, runtime), new $_model.OfflineAnnouncementResponse({}));
  }

  /**
   * Takes service notices offline.
   * 
   * @remarks
   * ## Request description
   * Idempotently takes a platform announcement offline based on the announcement ID. Returns changed=true when a PUBLISHED announcement is taken offline for the first time. Returns changed=false if the announcement is already offline or expired.
   * The caller identity must belong to the system O&M tenant and have announcement management permissions.
   * 
   * @param request - OfflineAnnouncementRequest
   * @returns OfflineAnnouncementResponse
   */
  async offlineAnnouncement(request: $_model.OfflineAnnouncementRequest): Promise<$_model.OfflineAnnouncementResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.offlineAnnouncementWithOptions(request, headers, runtime);
  }

  /**
   * Pauses the entire workflow bound to a work item by an active member.
   * 
   * @remarks
   * Pauses the entire workflow bound to a work item by an active member.
   * 
   * @param request - PauseWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PauseWorkItemResponse
   */
  async pauseWorkItemWithOptions(request: $_model.PauseWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PauseWorkItemResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PauseWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/pauseWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PauseWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.PauseWorkItemResponse({}));
  }

  /**
   * Pauses the entire workflow bound to a work item by an active member.
   * 
   * @remarks
   * Pauses the entire workflow bound to a work item by an active member.
   * 
   * @param request - PauseWorkItemRequest
   * @returns PauseWorkItemResponse
   */
  async pauseWorkItem(request: $_model.PauseWorkItemRequest): Promise<$_model.PauseWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.pauseWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Previews the resources in a collaboration workspace.
   * 
   * @remarks
   * Valid members can preview physical or referenced resources in a specified workspace. Read access is denied for cross-workspace, unreferenced, or invisible resources.
   * 
   * @param request - PreviewGroupSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewGroupSourceResponse
   */
  async previewGroupSourceWithOptions(request: $_model.PreviewGroupSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewGroupSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewGroupSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/previewGroupSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewGroupSourceResponse>(await this.callApi(params, req, runtime), new $_model.PreviewGroupSourceResponse({}));
  }

  /**
   * Previews the resources in a collaboration workspace.
   * 
   * @remarks
   * Valid members can preview physical or referenced resources in a specified workspace. Read access is denied for cross-workspace, unreferenced, or invisible resources.
   * 
   * @param request - PreviewGroupSourceRequest
   * @returns PreviewGroupSourceResponse
   */
  async previewGroupSource(request: $_model.PreviewGroupSourceRequest): Promise<$_model.PreviewGroupSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewGroupSourceWithOptions(request, headers, runtime);
  }

  /**
   * Previews the content of a specified knowledge item in an enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation previews the content of a specified knowledge item in an enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_VIEW` feature permission to call this API operation.
   * - `sourceId` is a required parameter used to identify the knowledge item to preview.
   * - The optional `tenantId` parameter allows you to specify a tenant ID. If not provided, the default tenant ID of the caller is used.
   * - Multiple preview types are supported, including but not limited to images, audio, video, and text.
   * 
   * @param request - PreviewKnowledgeBaseSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewKnowledgeBaseSourceResponse
   */
  async previewKnowledgeBaseSourceWithOptions(request: $_model.PreviewKnowledgeBaseSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewKnowledgeBaseSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewKnowledgeBaseSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/previewKnowledgeBaseSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewKnowledgeBaseSourceResponse>(await this.callApi(params, req, runtime), new $_model.PreviewKnowledgeBaseSourceResponse({}));
  }

  /**
   * Previews the content of a specified knowledge item in an enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation previews the content of a specified knowledge item in an enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_VIEW` feature permission to call this API operation.
   * - `sourceId` is a required parameter used to identify the knowledge item to preview.
   * - The optional `tenantId` parameter allows you to specify a tenant ID. If not provided, the default tenant ID of the caller is used.
   * - Multiple preview types are supported, including but not limited to images, audio, video, and text.
   * 
   * @param request - PreviewKnowledgeBaseSourceRequest
   * @returns PreviewKnowledgeBaseSourceResponse
   */
  async previewKnowledgeBaseSource(request: $_model.PreviewKnowledgeBaseSourceRequest): Promise<$_model.PreviewKnowledgeBaseSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewKnowledgeBaseSourceWithOptions(request, headers, runtime);
  }

  /**
   * Previews an output file or a non-file output.
   * 
   * @remarks
   * Previews the output that the current calling user has permission to access based on the output item ID. Supports managed versions, archived history, unversioned history, and non-file outputs such as emails and slide decks. If a short-term preview or download URL is returned, you must call the API again after it expires.
   * 
   * @param request - PreviewOutputFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewOutputFileResponse
   */
  async previewOutputFileWithOptions(request: $_model.PreviewOutputFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewOutputFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.outputItemId)) {
      body["outputItemId"] = request.outputItemId;
    }

    if (!$dara.isNull(request.versionId)) {
      body["versionId"] = request.versionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewOutputFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/previewOutputFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewOutputFileResponse>(await this.callApi(params, req, runtime), new $_model.PreviewOutputFileResponse({}));
  }

  /**
   * Previews an output file or a non-file output.
   * 
   * @remarks
   * Previews the output that the current calling user has permission to access based on the output item ID. Supports managed versions, archived history, unversioned history, and non-file outputs such as emails and slide decks. If a short-term preview or download URL is returned, you must call the API again after it expires.
   * 
   * @param request - PreviewOutputFileRequest
   * @returns PreviewOutputFileResponse
   */
  async previewOutputFile(request: $_model.PreviewOutputFileRequest): Promise<$_model.PreviewOutputFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewOutputFileWithOptions(request, headers, runtime);
  }

  /**
   * Allows a user to preview specified knowledge content in their personal directory.
   * 
   * @remarks
   * ## Request description
   * - This operation allows users to preview only resources in their own personal directories.
   * - The authentication process includes basic authentication and data source ownership verification to ensure that requesters can access only knowledge in their personal directories.
   * - When making a request, you must provide the unique identifier of the knowledge, `sourceId`. The system queries and returns the corresponding preview information based on this ID and the tenant information of the user.
   * - Multiple preview types are supported, such as images, audio, and video. The system returns the corresponding preview URL or direct content display based on the type.
   * 
   * @param request - PreviewPersonalSourceRequest
   * @param headers - PreviewPersonalSourceHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewPersonalSourceResponse
   */
  async previewPersonalSourceWithOptions(request: $_model.PreviewPersonalSourceRequest, headers: $_model.PreviewPersonalSourceHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewPersonalSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.requestId)) {
      realHeaders["requestId"] = String(headers.requestId);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewPersonalSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/previewPersonalSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewPersonalSourceResponse>(await this.callApi(params, req, runtime), new $_model.PreviewPersonalSourceResponse({}));
  }

  /**
   * Allows a user to preview specified knowledge content in their personal directory.
   * 
   * @remarks
   * ## Request description
   * - This operation allows users to preview only resources in their own personal directories.
   * - The authentication process includes basic authentication and data source ownership verification to ensure that requesters can access only knowledge in their personal directories.
   * - When making a request, you must provide the unique identifier of the knowledge, `sourceId`. The system queries and returns the corresponding preview information based on this ID and the tenant information of the user.
   * - Multiple preview types are supported, such as images, audio, and video. The system returns the corresponding preview URL or direct content display based on the type.
   * 
   * @param request - PreviewPersonalSourceRequest
   * @returns PreviewPersonalSourceResponse
   */
  async previewPersonalSource(request: $_model.PreviewPersonalSourceRequest): Promise<$_model.PreviewPersonalSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.PreviewPersonalSourceHeaders({ });
    return await this.previewPersonalSourceWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query on primary object data by operating object name, and supports filtering, paging, and search.
   * 
   * @remarks
   * ## Request description
   * - This API performs a paged query for related primary object data based on a specified operating object name, such as `customer_1`, and supports paging.
   * - Supports keyword search and provides Settings to specify whether to return only objects marked as favorites.
   * - Complex filter conditions can be used to further refine results, including logical operators such as equal to, not equal to, greater than, and less than.
   * - If the primary object type is not configured, an empty result set is returned.
   * - The data included in the request undergoes authentication and filtering to ensure security and accuracy.
   * 
   * @param request - QueryPrimaryObjectDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPrimaryObjectDataResponse
   */
  async queryPrimaryObjectDataWithOptions(request: $_model.QueryPrimaryObjectDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPrimaryObjectDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.onlyFavorites)) {
      body["onlyFavorites"] = request.onlyFavorites;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPrimaryObjectData",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/queryPrimaryObjectData`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPrimaryObjectDataResponse>(await this.callApi(params, req, runtime), new $_model.QueryPrimaryObjectDataResponse({}));
  }

  /**
   * Performs a paged query on primary object data by operating object name, and supports filtering, paging, and search.
   * 
   * @remarks
   * ## Request description
   * - This API performs a paged query for related primary object data based on a specified operating object name, such as `customer_1`, and supports paging.
   * - Supports keyword search and provides Settings to specify whether to return only objects marked as favorites.
   * - Complex filter conditions can be used to further refine results, including logical operators such as equal to, not equal to, greater than, and less than.
   * - If the primary object type is not configured, an empty result set is returned.
   * - The data included in the request undergoes authentication and filtering to ensure security and accuracy.
   * 
   * @param request - QueryPrimaryObjectDataRequest
   * @returns QueryPrimaryObjectDataResponse
   */
  async queryPrimaryObjectData(request: $_model.QueryPrimaryObjectDataRequest): Promise<$_model.QueryPrimaryObjectDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryPrimaryObjectDataWithOptions(request, headers, runtime);
  }

  /**
   * Queries semantic knowledge related to user questions.
   * 
   * @remarks
   * Exposes only the schema_knowledge semantic recall capability of smart-query.
   *     The CLI maps to ``winnexo semantic query``. The ``tenantId`` is passed as a common parameter, and the ``userId``
   *     is read only from the token identity. Overriding it in the request body is prohibited. The service verifies the ownership of ``graphName + agentName``,
   *     the active graph, the enabled status of the agent, and the USE permissions of the current user. If an agent with the same name exists across graphs, the operation fails,
   *     and ``outputs=[schema_knowledge]`` is fixed.
   * 
   * @param request - QuerySemanticKnowledgeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySemanticKnowledgeResponse
   */
  async querySemanticKnowledgeWithOptions(request: $_model.QuerySemanticKnowledgeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySemanticKnowledgeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentName)) {
      body["agentName"] = request.agentName;
    }

    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySemanticKnowledge",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/querySemanticKnowledge`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySemanticKnowledgeResponse>(await this.callApi(params, req, runtime), new $_model.QuerySemanticKnowledgeResponse({}));
  }

  /**
   * Queries semantic knowledge related to user questions.
   * 
   * @remarks
   * Exposes only the schema_knowledge semantic recall capability of smart-query.
   *     The CLI maps to ``winnexo semantic query``. The ``tenantId`` is passed as a common parameter, and the ``userId``
   *     is read only from the token identity. Overriding it in the request body is prohibited. The service verifies the ownership of ``graphName + agentName``,
   *     the active graph, the enabled status of the agent, and the USE permissions of the current user. If an agent with the same name exists across graphs, the operation fails,
   *     and ``outputs=[schema_knowledge]`` is fixed.
   * 
   * @param request - QuerySemanticKnowledgeRequest
   * @returns QuerySemanticKnowledgeResponse
   */
  async querySemanticKnowledge(request: $_model.QuerySemanticKnowledgeRequest): Promise<$_model.QuerySemanticKnowledgeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.querySemanticKnowledgeWithOptions(request, headers, runtime);
  }

  /**
   * Queries the overview of source retrieval and usage.
   * 
   * @remarks
   * Queries the overview of source retrieve and usage. Returns only the data for the current query purpose without other report sections. For enterprises, only knowledge base super administrators are allowed. For a single workspace, workspace administrators responsible for storage management or the SUPER_ADMIN of the current tenant platform are allowed. For all workspaces, only the platform SUPER_ADMIN is allowed. This feature is not available for individual users, and group credentials cannot be used across workspaces. The time range is based on the ingestion time, inclusive of the start time and exclusive of the end time, with a maximum span of 366 days. Knowledge bases are filtered based on the current attach. The three API operations do not guarantee the same snapshot across requests.
   * 
   * @param tmpReq - QuerySourceUsageSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySourceUsageSummaryResponse
   */
  async querySourceUsageSummaryWithOptions(tmpReq: $_model.QuerySourceUsageSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySourceUsageSummaryResponse> {
    tmpReq.validate();
    let request = new $_model.QuerySourceUsageSummaryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.knowledgeBaseIds)) {
      request.knowledgeBaseIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeBaseIds, "knowledgeBaseIds", "json");
    }

    if (!$dara.isNull(tmpReq.sourceIds)) {
      request.sourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceIds, "sourceIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.endTime)) {
      body["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      body["eventType"] = request.eventType;
    }

    if (!$dara.isNull(request.knowledgeBaseIdsShrink)) {
      body["knowledgeBaseIds"] = request.knowledgeBaseIdsShrink;
    }

    if (!$dara.isNull(request.scopeType)) {
      body["scopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.sourceIdsShrink)) {
      body["sourceIds"] = request.sourceIdsShrink;
    }

    if (!$dara.isNull(request.sourceName)) {
      body["sourceName"] = request.sourceName;
    }

    if (!$dara.isNull(request.startTime)) {
      body["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySourceUsageSummary",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/querySourceUsageSummary`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySourceUsageSummaryResponse>(await this.callApi(params, req, runtime), new $_model.QuerySourceUsageSummaryResponse({}));
  }

  /**
   * Queries the overview of source retrieval and usage.
   * 
   * @remarks
   * Queries the overview of source retrieve and usage. Returns only the data for the current query purpose without other report sections. For enterprises, only knowledge base super administrators are allowed. For a single workspace, workspace administrators responsible for storage management or the SUPER_ADMIN of the current tenant platform are allowed. For all workspaces, only the platform SUPER_ADMIN is allowed. This feature is not available for individual users, and group credentials cannot be used across workspaces. The time range is based on the ingestion time, inclusive of the start time and exclusive of the end time, with a maximum span of 366 days. Knowledge bases are filtered based on the current attach. The three API operations do not guarantee the same snapshot across requests.
   * 
   * @param request - QuerySourceUsageSummaryRequest
   * @returns QuerySourceUsageSummaryResponse
   */
  async querySourceUsageSummary(request: $_model.QuerySourceUsageSummaryRequest): Promise<$_model.QuerySourceUsageSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.querySourceUsageSummaryWithOptions(request, headers, runtime);
  }

  /**
   * Queries the retrieval and usage trends of sources over time.
   * 
   * @remarks
   * Queries the source retrieve and usage time trends. Returns only the data for the current query purpose without attaching other report sections. For enterprises, only knowledge base super administrators are allowed. For a single workspace, storage management administrators or the SUPER_ADMIN of the current tenant platform are allowed. For all workspaces, only the platform SUPER_ADMIN is allowed. This feature is not available for individual users, and group credentials cannot be used across workspaces. The time refers to the reported ingestion time, which is left-closed and right-open, with a maximum span of 366 days. Knowledge bases are filtered based on current bindings. The three APIs do not guarantee the same snapshot across requests.
   * 
   * @param tmpReq - QuerySourceUsageTrendRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySourceUsageTrendResponse
   */
  async querySourceUsageTrendWithOptions(tmpReq: $_model.QuerySourceUsageTrendRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySourceUsageTrendResponse> {
    tmpReq.validate();
    let request = new $_model.QuerySourceUsageTrendShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.knowledgeBaseIds)) {
      request.knowledgeBaseIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeBaseIds, "knowledgeBaseIds", "json");
    }

    if (!$dara.isNull(tmpReq.sourceIds)) {
      request.sourceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sourceIds, "sourceIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.endTime)) {
      body["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      body["eventType"] = request.eventType;
    }

    if (!$dara.isNull(request.granularity)) {
      body["granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.knowledgeBaseIdsShrink)) {
      body["knowledgeBaseIds"] = request.knowledgeBaseIdsShrink;
    }

    if (!$dara.isNull(request.scopeType)) {
      body["scopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.sourceIdsShrink)) {
      body["sourceIds"] = request.sourceIdsShrink;
    }

    if (!$dara.isNull(request.sourceName)) {
      body["sourceName"] = request.sourceName;
    }

    if (!$dara.isNull(request.startTime)) {
      body["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.timeZone)) {
      body["timeZone"] = request.timeZone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySourceUsageTrend",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/querySourceUsageTrend`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySourceUsageTrendResponse>(await this.callApi(params, req, runtime), new $_model.QuerySourceUsageTrendResponse({}));
  }

  /**
   * Queries the retrieval and usage trends of sources over time.
   * 
   * @remarks
   * Queries the source retrieve and usage time trends. Returns only the data for the current query purpose without attaching other report sections. For enterprises, only knowledge base super administrators are allowed. For a single workspace, storage management administrators or the SUPER_ADMIN of the current tenant platform are allowed. For all workspaces, only the platform SUPER_ADMIN is allowed. This feature is not available for individual users, and group credentials cannot be used across workspaces. The time refers to the reported ingestion time, which is left-closed and right-open, with a maximum span of 366 days. Knowledge bases are filtered based on current bindings. The three APIs do not guarantee the same snapshot across requests.
   * 
   * @param request - QuerySourceUsageTrendRequest
   * @returns QuerySourceUsageTrendResponse
   */
  async querySourceUsageTrend(request: $_model.QuerySourceUsageTrendRequest): Promise<$_model.QuerySourceUsageTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.querySourceUsageTrendWithOptions(request, headers, runtime);
  }

  /**
   * Queries the organization synchronization results.
   * 
   * @remarks
   * Queries the execution status and results of an organization synchronization task by task ID.
   *     Task status transitions: PENDING → RUNNING → COMPLETED / FAILED / TIMEOUT / CANCELED.
   *     Recommended client polling interval: 3 to 5 seconds.
   * 
   * @param request - QuerySyncResultRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySyncResultResponse
   */
  async querySyncResultWithOptions(request: $_model.QuerySyncResultRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySyncResultResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      body["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySyncResult",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/querySyncResult`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySyncResultResponse>(await this.callApi(params, req, runtime), new $_model.QuerySyncResultResponse({}));
  }

  /**
   * Queries the organization synchronization results.
   * 
   * @remarks
   * Queries the execution status and results of an organization synchronization task by task ID.
   *     Task status transitions: PENDING → RUNNING → COMPLETED / FAILED / TIMEOUT / CANCELED.
   *     Recommended client polling interval: 3 to 5 seconds.
   * 
   * @param request - QuerySyncResultRequest
   * @returns QuerySyncResultResponse
   */
  async querySyncResult(request: $_model.QuerySyncResultRequest): Promise<$_model.QuerySyncResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.querySyncResultWithOptions(request, headers, runtime);
  }

  /**
   * Queries the grouped view of the work item feed for valid members by using server-side cursor pagination.
   * 
   * @remarks
   * Queries the grouped view of the work item feed for valid members by using server-side cursor pagination.
   * 
   * @param tmpReq - QueryWorkItemFeedRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryWorkItemFeedResponse
   */
  async queryWorkItemFeedWithOptions(tmpReq: $_model.QueryWorkItemFeedRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryWorkItemFeedResponse> {
    tmpReq.validate();
    let request = new $_model.QueryWorkItemFeedShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.businessStatuses)) {
      request.businessStatusesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.businessStatuses, "businessStatuses", "json");
    }

    if (!$dara.isNull(tmpReq.itemTypes)) {
      request.itemTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.itemTypes, "itemTypes", "json");
    }

    if (!$dara.isNull(tmpReq.priorities)) {
      request.prioritiesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.priorities, "priorities", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessStatusesShrink)) {
      body["businessStatuses"] = request.businessStatusesShrink;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.cursor)) {
      body["cursor"] = request.cursor;
    }

    if (!$dara.isNull(request.itemTypesShrink)) {
      body["itemTypes"] = request.itemTypesShrink;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.prioritiesShrink)) {
      body["priorities"] = request.prioritiesShrink;
    }

    if (!$dara.isNull(request.scope)) {
      body["scope"] = request.scope;
    }

    if (!$dara.isNull(request.sourceTaskId)) {
      body["sourceTaskId"] = request.sourceTaskId;
    }

    if (!$dara.isNull(request.view)) {
      body["view"] = request.view;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryWorkItemFeed",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/queryWorkItemFeed`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryWorkItemFeedResponse>(await this.callApi(params, req, runtime), new $_model.QueryWorkItemFeedResponse({}));
  }

  /**
   * Queries the grouped view of the work item feed for valid members by using server-side cursor pagination.
   * 
   * @remarks
   * Queries the grouped view of the work item feed for valid members by using server-side cursor pagination.
   * 
   * @param request - QueryWorkItemFeedRequest
   * @returns QueryWorkItemFeedResponse
   */
  async queryWorkItemFeed(request: $_model.QueryWorkItemFeedRequest): Promise<$_model.QueryWorkItemFeedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryWorkItemFeedWithOptions(request, headers, runtime);
  }

  /**
   * Generates next-step recommendations for a session.
   * 
   * @remarks
   * ## Request description
   * Invokes an LLM to generate 0 to 3 next-step recommendations, such as follow-up questions or recommended skills to execute, based on the most recent N messages in a session and the skills attached to the agent.
   * - `sessionId`: The session ID. This parameter is required. You can only specify a session that the current authentication user has permissions to access.
   * - `recentMessageCount`: The number of recent messages used to assemble the contextual information. Valid values: 1 to 30. Default value: 10, which is approximately 5 rounds of user and assistant conversations.
   * - `customPrompt`: The custom recommendation instruction, which can be up to 10,000 characters in length. This instruction is injected into the default recommendation template before the output format constraints. The output is still subject to the JSON format and type constraints of the template.
   * - `outputType`: The output type filter. Valid values: followUpOnly for follow-up recommendations only (default), skillOnly for skill recommendations only, and both for generating both types.
   * Unlike internal endpoints, OpenAPI API calls are not restricted by the next-step recommendation toggle in user personal settings and always execute recommendation generation.
   * 
   * @param request - RecommendNextActionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RecommendNextActionsResponse
   */
  async recommendNextActionsWithOptions(request: $_model.RecommendNextActionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RecommendNextActionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customPrompt)) {
      body["customPrompt"] = request.customPrompt;
    }

    if (!$dara.isNull(request.outputType)) {
      body["outputType"] = request.outputType;
    }

    if (!$dara.isNull(request.recentMessageCount)) {
      body["recentMessageCount"] = request.recentMessageCount;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RecommendNextActions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/recommendNextActions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RecommendNextActionsResponse>(await this.callApi(params, req, runtime), new $_model.RecommendNextActionsResponse({}));
  }

  /**
   * Generates next-step recommendations for a session.
   * 
   * @remarks
   * ## Request description
   * Invokes an LLM to generate 0 to 3 next-step recommendations, such as follow-up questions or recommended skills to execute, based on the most recent N messages in a session and the skills attached to the agent.
   * - `sessionId`: The session ID. This parameter is required. You can only specify a session that the current authentication user has permissions to access.
   * - `recentMessageCount`: The number of recent messages used to assemble the contextual information. Valid values: 1 to 30. Default value: 10, which is approximately 5 rounds of user and assistant conversations.
   * - `customPrompt`: The custom recommendation instruction, which can be up to 10,000 characters in length. This instruction is injected into the default recommendation template before the output format constraints. The output is still subject to the JSON format and type constraints of the template.
   * - `outputType`: The output type filter. Valid values: followUpOnly for follow-up recommendations only (default), skillOnly for skill recommendations only, and both for generating both types.
   * Unlike internal endpoints, OpenAPI API calls are not restricted by the next-step recommendation toggle in user personal settings and always execute recommendation generation.
   * 
   * @param request - RecommendNextActionsRequest
   * @returns RecommendNextActionsResponse
   */
  async recommendNextActions(request: $_model.RecommendNextActionsRequest): Promise<$_model.RecommendNextActionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.recommendNextActionsWithOptions(request, headers, runtime);
  }

  /**
   * Registers permissions for in-app resources in batches.
   * 
   * @remarks
   * Checks the MANAGE permissions for all applications and then performs an atomic batch registration.
   * 
   * @param tmpReq - RegisterAppResourcePermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RegisterAppResourcePermissionsResponse
   */
  async registerAppResourcePermissionsWithOptions(tmpReq: $_model.RegisterAppResourcePermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RegisterAppResourcePermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.RegisterAppResourcePermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.items)) {
      request.itemsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.items, "items", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.itemsShrink)) {
      body["items"] = request.itemsShrink;
    }

    if (!$dara.isNull(request.resourceTenantId)) {
      body["resourceTenantId"] = request.resourceTenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RegisterAppResourcePermissions",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/registerAppResourcePermissions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RegisterAppResourcePermissionsResponse>(await this.callApi(params, req, runtime), new $_model.RegisterAppResourcePermissionsResponse({}));
  }

  /**
   * Registers permissions for in-app resources in batches.
   * 
   * @remarks
   * Checks the MANAGE permissions for all applications and then performs an atomic batch registration.
   * 
   * @param request - RegisterAppResourcePermissionsRequest
   * @returns RegisterAppResourcePermissionsResponse
   */
  async registerAppResourcePermissions(request: $_model.RegisterAppResourcePermissionsRequest): Promise<$_model.RegisterAppResourcePermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.registerAppResourcePermissionsWithOptions(request, headers, runtime);
  }

  /**
   * Removes a user from a tenant.
   * 
   * @remarks
   * Removes a user from a tenant through OpenAPI.
   *     Business orchestration:
   *     1. Obtain the tenant_id from the identity.
   *     2. Call delete_user_from_tenant (which includes built-in protection for the last super administrator).
   *     3. Return a success response.
   *     This operation performs the following actions:
   *     - Removes all role associations of the user within the tenant.
   *     - Removes all user group associations of the user within the tenant.
   *     - Revokes all digital employee usage authorizations of the user within the tenant.
   *     - Deletes the user-tenant mapping.
   * 
   * @param request - RemoveUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUserResponse
   */
  async removeUserWithOptions(request: $_model.RemoveUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUserResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.wnUserId)) {
      query["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUser",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/removeUser`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUserResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUserResponse({}));
  }

  /**
   * Removes a user from a tenant.
   * 
   * @remarks
   * Removes a user from a tenant through OpenAPI.
   *     Business orchestration:
   *     1. Obtain the tenant_id from the identity.
   *     2. Call delete_user_from_tenant (which includes built-in protection for the last super administrator).
   *     3. Return a success response.
   *     This operation performs the following actions:
   *     - Removes all role associations of the user within the tenant.
   *     - Removes all user group associations of the user within the tenant.
   *     - Revokes all digital employee usage authorizations of the user within the tenant.
   *     - Deletes the user-tenant mapping.
   * 
   * @param request - RemoveUserRequest
   * @returns RemoveUserResponse
   */
  async removeUser(request: $_model.RemoveUserRequest): Promise<$_model.RemoveUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeUserWithOptions(request, headers, runtime);
  }

  /**
   * Removes direct membership of multiple users from a specified user group.
   * 
   * @remarks
   * ## Request description
   * - This API operation removes the direct membership of one or more users from a specified user group by using the user group ID and user IDs.
   * - The `userIds` parameter accepts an array of integers, which represents the list of platform user IDs to be removed.
   * - If a user to be removed is not a direct member of the user group, the final result count is not affected.
   * - After the API operation is called, the actual number of removed members and the number of members before the request are returned.
   * - This operation requires the corresponding permissions and is recorded in ActionTrail.
   * 
   * @param tmpReq - RemoveUserGroupMembersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUserGroupMembersResponse
   */
  async removeUserGroupMembersWithOptions(tmpReq: $_model.RemoveUserGroupMembersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUserGroupMembersResponse> {
    tmpReq.validate();
    let request = new $_model.RemoveUserGroupMembersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userIds)) {
      request.userIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIds, "userIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupId)) {
      body["userGroupId"] = request.userGroupId;
    }

    if (!$dara.isNull(request.userIdsShrink)) {
      body["userIds"] = request.userIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUserGroupMembers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/removeUserGroupMembers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUserGroupMembersResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUserGroupMembersResponse({}));
  }

  /**
   * Removes direct membership of multiple users from a specified user group.
   * 
   * @remarks
   * ## Request description
   * - This API operation removes the direct membership of one or more users from a specified user group by using the user group ID and user IDs.
   * - The `userIds` parameter accepts an array of integers, which represents the list of platform user IDs to be removed.
   * - If a user to be removed is not a direct member of the user group, the final result count is not affected.
   * - After the API operation is called, the actual number of removed members and the number of members before the request are returned.
   * - This operation requires the corresponding permissions and is recorded in ActionTrail.
   * 
   * @param request - RemoveUserGroupMembersRequest
   * @returns RemoveUserGroupMembersResponse
   */
  async removeUserGroupMembers(request: $_model.RemoveUserGroupMembersRequest): Promise<$_model.RemoveUserGroupMembersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.removeUserGroupMembersWithOptions(request, headers, runtime);
  }

  /**
   * Modifies the name of a specified data source in an enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation allows users with the required permissions to modify the name of a specific data source in an enterprise knowledge base.
   * - You must provide the ID of the data source to be modified (``sourceId``) and the new name (``newName``).
   * - The modification operation only updates the name field of the data source and does not trigger other processing workflows.
   * - After the system successfully executes the operation, it publishes a ``SOURCE_CHANGED`` event for the frontend to refresh the display, and attempts to notify DocumentAgent for synchronization of the latest source_name information. However, a failed step does not affect the completion status of the main workflow.
   * - If the provided ``sourceId`` does not exist, the error code ``ERR.Robject.Source.NotFound`` is returned.
   * - To invoke this API, you must have the ``DEVELOPMENT_KB_MANAGE`` feature permission.
   * - The system supports identity verification. You can authenticate through AccessKey, Bearer token, or APP methods.
   * 
   * @param request - RenameKnowledgeBaseSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenameKnowledgeBaseSourceResponse
   */
  async renameKnowledgeBaseSourceWithOptions(request: $_model.RenameKnowledgeBaseSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RenameKnowledgeBaseSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.newName)) {
      body["newName"] = request.newName;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenameKnowledgeBaseSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/renameKnowledgeBaseSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenameKnowledgeBaseSourceResponse>(await this.callApi(params, req, runtime), new $_model.RenameKnowledgeBaseSourceResponse({}));
  }

  /**
   * Modifies the name of a specified data source in an enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation allows users with the required permissions to modify the name of a specific data source in an enterprise knowledge base.
   * - You must provide the ID of the data source to be modified (``sourceId``) and the new name (``newName``).
   * - The modification operation only updates the name field of the data source and does not trigger other processing workflows.
   * - After the system successfully executes the operation, it publishes a ``SOURCE_CHANGED`` event for the frontend to refresh the display, and attempts to notify DocumentAgent for synchronization of the latest source_name information. However, a failed step does not affect the completion status of the main workflow.
   * - If the provided ``sourceId`` does not exist, the error code ``ERR.Robject.Source.NotFound`` is returned.
   * - To invoke this API, you must have the ``DEVELOPMENT_KB_MANAGE`` feature permission.
   * - The system supports identity verification. You can authenticate through AccessKey, Bearer token, or APP methods.
   * 
   * @param request - RenameKnowledgeBaseSourceRequest
   * @returns RenameKnowledgeBaseSourceResponse
   */
  async renameKnowledgeBaseSource(request: $_model.RenameKnowledgeBaseSourceRequest): Promise<$_model.RenameKnowledgeBaseSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.renameKnowledgeBaseSourceWithOptions(request, headers, runtime);
  }

  /**
   * Updates the name of a specified data source. This is a lightweight operation.
   * 
   * @remarks
   * ## Request description
   * - This API only updates the `name` field of the data source and does not trigger `process_source`.
   * - Upon success, a `SOURCE_CHANGED` event is published for the frontend to refresh the display.
   * - The system makes a best-effort attempt to notify DocumentAgent to synchronize the new `source_name`. Even if the synchronization fails, the main process is not blocked.
   * - If the specified data source does not exist, an `ERR.Robject.Source.NotFound` error is thrown and uniformly converted to a POP error code by the global middleware.
   * - Security constraint: `tenant_id` and `user_id` must be derived from the authenticated identity.
   * 
   * @param request - RenameSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenameSourceResponse
   */
  async renameSourceWithOptions(request: $_model.RenameSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RenameSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.newName)) {
      body["newName"] = request.newName;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenameSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/renameSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenameSourceResponse>(await this.callApi(params, req, runtime), new $_model.RenameSourceResponse({}));
  }

  /**
   * Updates the name of a specified data source. This is a lightweight operation.
   * 
   * @remarks
   * ## Request description
   * - This API only updates the `name` field of the data source and does not trigger `process_source`.
   * - Upon success, a `SOURCE_CHANGED` event is published for the frontend to refresh the display.
   * - The system makes a best-effort attempt to notify DocumentAgent to synchronize the new `source_name`. Even if the synchronization fails, the main process is not blocked.
   * - If the specified data source does not exist, an `ERR.Robject.Source.NotFound` error is thrown and uniformly converted to a POP error code by the global middleware.
   * - Security constraint: `tenant_id` and `user_id` must be derived from the authenticated identity.
   * 
   * @param request - RenameSourceRequest
   * @returns RenameSourceResponse
   */
  async renameSource(request: $_model.RenameSourceRequest): Promise<$_model.RenameSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.renameSourceWithOptions(request, headers, runtime);
  }

  /**
   * Reparses materials in a collaboration workspace.
   * 
   * @remarks
   * Valid members who are the creator or a storage management administrator can reparse physical materials. References are read-only. This operation is asynchronous by default. The forceSync parameter only makes the request wait for completion and does not force a re-fetch. If the online document is unchanged, the operation may return immediately.
   * 
   * @param request - ReparseGroupSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReparseGroupSourceResponse
   */
  async reparseGroupSourceWithOptions(request: $_model.ReparseGroupSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReparseGroupSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReparseGroupSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/reparseGroupSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReparseGroupSourceResponse>(await this.callApi(params, req, runtime), new $_model.ReparseGroupSourceResponse({}));
  }

  /**
   * Reparses materials in a collaboration workspace.
   * 
   * @remarks
   * Valid members who are the creator or a storage management administrator can reparse physical materials. References are read-only. This operation is asynchronous by default. The forceSync parameter only makes the request wait for completion and does not force a re-fetch. If the online document is unchanged, the operation may return immediately.
   * 
   * @param request - ReparseGroupSourceRequest
   * @returns ReparseGroupSourceResponse
   */
  async reparseGroupSource(request: $_model.ReparseGroupSourceRequest): Promise<$_model.ReparseGroupSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.reparseGroupSourceWithOptions(request, headers, runtime);
  }

  /**
   * Reparses a resource.
   * 
   * @remarks
   * ## Request description
   * This API reparses a specified data source and supports synchronous or asynchronous execution. You must provide the data source ID in the request and can optionally specify whether to synchronously wait for the parsing to complete. By default, the request is processed asynchronously in a queue. You can also specify the tenant ID by using the `tenantId` parameter, but this parameter is optional.
   * - **forceSync**: If set to `true`, the system synchronously waits for the reparsing operation to complete. Default value: `false`, which indicates that the request is processed asynchronously.
   * - If the service returns `None`, it is converted into a `SourceNotFound` exception. Other exceptions are handled by the global exception chain of OpenAPI.
   * 
   * @param request - ReparseSourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReparseSourceResponse
   */
  async reparseSourceWithOptions(request: $_model.ReparseSourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReparseSourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReparseSource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/reparseSource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReparseSourceResponse>(await this.callApi(params, req, runtime), new $_model.ReparseSourceResponse({}));
  }

  /**
   * Reparses a resource.
   * 
   * @remarks
   * ## Request description
   * This API reparses a specified data source and supports synchronous or asynchronous execution. You must provide the data source ID in the request and can optionally specify whether to synchronously wait for the parsing to complete. By default, the request is processed asynchronously in a queue. You can also specify the tenant ID by using the `tenantId` parameter, but this parameter is optional.
   * - **forceSync**: If set to `true`, the system synchronously waits for the reparsing operation to complete. Default value: `false`, which indicates that the request is processed asynchronously.
   * - If the service returns `None`, it is converted into a `SourceNotFound` exception. Other exceptions are handled by the global exception chain of OpenAPI.
   * 
   * @param request - ReparseSourceRequest
   * @returns ReparseSourceResponse
   */
  async reparseSource(request: $_model.ReparseSourceRequest): Promise<$_model.ReparseSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.reparseSourceWithOptions(request, headers, runtime);
  }

  /**
   * Replaces a material file in a collaboration workspace.
   * 
   * @remarks
   * Valid members who are the creator or storage management administrators can replace physical group materials. References are read-only. Upload the new file first and then commit the upload result. This applies only to FILE types. The source ID is retained and parse is triggered. This operation is asynchronous by default. A no-op result may occur after the write operation, returning an execute error instead of a not-found error.
   * 
   * @param request - ReplaceGroupSourceFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceGroupSourceFileResponse
   */
  async replaceGroupSourceFileWithOptions(request: $_model.ReplaceGroupSourceFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceGroupSourceFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.filePath)) {
      body["filePath"] = request.filePath;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.fileRecordId)) {
      body["fileRecordId"] = request.fileRecordId;
    }

    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceGroupSourceFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceGroupSourceFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceGroupSourceFileResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceGroupSourceFileResponse({}));
  }

  /**
   * Replaces a material file in a collaboration workspace.
   * 
   * @remarks
   * Valid members who are the creator or storage management administrators can replace physical group materials. References are read-only. Upload the new file first and then commit the upload result. This applies only to FILE types. The source ID is retained and parse is triggered. This operation is asynchronous by default. A no-op result may occur after the write operation, returning an execute error instead of a not-found error.
   * 
   * @param request - ReplaceGroupSourceFileRequest
   * @returns ReplaceGroupSourceFileResponse
   */
  async replaceGroupSourceFile(request: $_model.ReplaceGroupSourceFileRequest): Promise<$_model.ReplaceGroupSourceFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceGroupSourceFileWithOptions(request, headers, runtime);
  }

  /**
   * Sets the administrator of a single enterprise knowledge base.
   * 
   * @remarks
   * Replaces all mutable user and user group administrators of the knowledge base. Omitting the parameter or passing an empty array clears the corresponding mutable principals. The creator of a standard enterprise knowledge base is retained. Only the root folder of the knowledge base is supported. For help library configurations, only platform super administrators or knowledge base super administrators are allowed.
   * 
   * @param tmpReq - ReplaceKnowledgeBaseAdminsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceKnowledgeBaseAdminsResponse
   */
  async replaceKnowledgeBaseAdminsWithOptions(tmpReq: $_model.ReplaceKnowledgeBaseAdminsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceKnowledgeBaseAdminsResponse> {
    tmpReq.validate();
    let request = new $_model.ReplaceKnowledgeBaseAdminsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userGroupIds)) {
      request.userGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userGroupIds, "userGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.userIds)) {
      request.userIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIds, "userIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.userGroupIdsShrink)) {
      body["userGroupIds"] = request.userGroupIdsShrink;
    }

    if (!$dara.isNull(request.userIdsShrink)) {
      body["userIds"] = request.userIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceKnowledgeBaseAdmins",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceKnowledgeBaseAdmins`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceKnowledgeBaseAdminsResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceKnowledgeBaseAdminsResponse({}));
  }

  /**
   * Sets the administrator of a single enterprise knowledge base.
   * 
   * @remarks
   * Replaces all mutable user and user group administrators of the knowledge base. Omitting the parameter or passing an empty array clears the corresponding mutable principals. The creator of a standard enterprise knowledge base is retained. Only the root folder of the knowledge base is supported. For help library configurations, only platform super administrators or knowledge base super administrators are allowed.
   * 
   * @param request - ReplaceKnowledgeBaseAdminsRequest
   * @returns ReplaceKnowledgeBaseAdminsResponse
   */
  async replaceKnowledgeBaseAdmins(request: $_model.ReplaceKnowledgeBaseAdminsRequest): Promise<$_model.ReplaceKnowledgeBaseAdminsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceKnowledgeBaseAdminsWithOptions(request, headers, runtime);
  }

  /**
   * Replaces a specified FILE resource in an enterprise knowledge base and triggers re-parsing.
   * 
   * @remarks
   * ## Request description
   * This API allows you to update a specific FILE-type data source in a self-managed enterprise knowledge base and triggers the system to re-parse the data source by providing a new file path and a public access URL. It supports synchronous or asynchronous execution. In synchronous mode, the client waits until the parsing process is complete.
   * - The **forceSync** parameter specifies whether to process the request synchronously. The default value is `false`, which means asynchronous processing.
   * - If **fileName** is not provided or is empty, the newly uploaded file retains the original file name.
   * - You must ensure that the provided **filePath** and **filePublicUrl** are valid and point to the same file entity.
   * 
   * @param request - ReplaceKnowledgeBaseSourceFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceKnowledgeBaseSourceFileResponse
   */
  async replaceKnowledgeBaseSourceFileWithOptions(request: $_model.ReplaceKnowledgeBaseSourceFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceKnowledgeBaseSourceFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.filePath)) {
      body["filePath"] = request.filePath;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.fileRecordId)) {
      body["fileRecordId"] = request.fileRecordId;
    }

    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceKnowledgeBaseSourceFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceKnowledgeBaseSourceFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceKnowledgeBaseSourceFileResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceKnowledgeBaseSourceFileResponse({}));
  }

  /**
   * Replaces a specified FILE resource in an enterprise knowledge base and triggers re-parsing.
   * 
   * @remarks
   * ## Request description
   * This API allows you to update a specific FILE-type data source in a self-managed enterprise knowledge base and triggers the system to re-parse the data source by providing a new file path and a public access URL. It supports synchronous or asynchronous execution. In synchronous mode, the client waits until the parsing process is complete.
   * - The **forceSync** parameter specifies whether to process the request synchronously. The default value is `false`, which means asynchronous processing.
   * - If **fileName** is not provided or is empty, the newly uploaded file retains the original file name.
   * - You must ensure that the provided **filePath** and **filePublicUrl** are valid and point to the same file entity.
   * 
   * @param request - ReplaceKnowledgeBaseSourceFileRequest
   * @returns ReplaceKnowledgeBaseSourceFileResponse
   */
  async replaceKnowledgeBaseSourceFile(request: $_model.ReplaceKnowledgeBaseSourceFileRequest): Promise<$_model.ReplaceKnowledgeBaseSourceFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceKnowledgeBaseSourceFileWithOptions(request, headers, runtime);
  }

  /**
   * Replaces all object bindings for enterprise knowledge base resources.
   * 
   * @remarks
   * Only TENANT resources can be modified: the current user must have administrative ACLs for all enterprise knowledge bases that are actually bound to the resource. Write permissions cannot be obtained by verifying only a single knowledge base.
   * The identity is obtained from the unified authentication chain. Users, tenants, or scopes in the request body are not accepted. The resource must be within the current tenant. This operation does not support GROUP, mixed personal and enterprise directory bindings, broken-link directories, or internal assets of system or external knowledge bases.
   * The objectBindings parameter performs a full replacement and supports up to 20 items. An empty array clears all bindings, and the clear operation also checks the write permissions of the resource. A non-empty list verifies the object type, object existence, and the current user\\"s object row read permissions grouped by graphName. Multiple graphs are supported, and normalized object bindings are returned.
   * The local binding replacement is completed in the same transaction, and then DocumentAgent is synchronously notified to update semantics.object_bindings. The gateway timeout is 300,000 milliseconds. If the synchronization fails, an error is returned, and the local bindings may have already been committed. You can retry with the same binding list. This operation does not provide cross-service transactions.
   * 
   * @param tmpReq - ReplaceKnowledgeBaseSourceObjectBindingsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceKnowledgeBaseSourceObjectBindingsResponse
   */
  async replaceKnowledgeBaseSourceObjectBindingsWithOptions(tmpReq: $_model.ReplaceKnowledgeBaseSourceObjectBindingsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceKnowledgeBaseSourceObjectBindingsResponse> {
    tmpReq.validate();
    let request = new $_model.ReplaceKnowledgeBaseSourceObjectBindingsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceKnowledgeBaseSourceObjectBindings",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceKnowledgeBaseSourceObjectBindings`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceKnowledgeBaseSourceObjectBindingsResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceKnowledgeBaseSourceObjectBindingsResponse({}));
  }

  /**
   * Replaces all object bindings for enterprise knowledge base resources.
   * 
   * @remarks
   * Only TENANT resources can be modified: the current user must have administrative ACLs for all enterprise knowledge bases that are actually bound to the resource. Write permissions cannot be obtained by verifying only a single knowledge base.
   * The identity is obtained from the unified authentication chain. Users, tenants, or scopes in the request body are not accepted. The resource must be within the current tenant. This operation does not support GROUP, mixed personal and enterprise directory bindings, broken-link directories, or internal assets of system or external knowledge bases.
   * The objectBindings parameter performs a full replacement and supports up to 20 items. An empty array clears all bindings, and the clear operation also checks the write permissions of the resource. A non-empty list verifies the object type, object existence, and the current user\\"s object row read permissions grouped by graphName. Multiple graphs are supported, and normalized object bindings are returned.
   * The local binding replacement is completed in the same transaction, and then DocumentAgent is synchronously notified to update semantics.object_bindings. The gateway timeout is 300,000 milliseconds. If the synchronization fails, an error is returned, and the local bindings may have already been committed. You can retry with the same binding list. This operation does not provide cross-service transactions.
   * 
   * @param request - ReplaceKnowledgeBaseSourceObjectBindingsRequest
   * @returns ReplaceKnowledgeBaseSourceObjectBindingsResponse
   */
  async replaceKnowledgeBaseSourceObjectBindings(request: $_model.ReplaceKnowledgeBaseSourceObjectBindingsRequest): Promise<$_model.ReplaceKnowledgeBaseSourceObjectBindingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceKnowledgeBaseSourceObjectBindingsWithOptions(request, headers, runtime);
  }

  /**
   * Overwrites or clears manual memory.
   * 
   * @remarks
   * Manages personal or specified collaborative writing workspace memory based on the authenticated user. In workspace mode, the permissions of active members are inherited.
   * 
   * @param request - ReplaceManualMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceManualMemoryResponse
   */
  async replaceManualMemoryWithOptions(request: $_model.ReplaceManualMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceManualMemoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.ownerType)) {
      body["ownerType"] = request.ownerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceManualMemory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceManualMemory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceManualMemoryResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceManualMemoryResponse({}));
  }

  /**
   * Overwrites or clears manual memory.
   * 
   * @remarks
   * Manages personal or specified collaborative writing workspace memory based on the authenticated user. In workspace mode, the permissions of active members are inherited.
   * 
   * @param request - ReplaceManualMemoryRequest
   * @returns ReplaceManualMemoryResponse
   */
  async replaceManualMemory(request: $_model.ReplaceManualMemoryRequest): Promise<$_model.ReplaceManualMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceManualMemoryWithOptions(request, headers, runtime);
  }

  /**
   * Replaces all object bindings for a specified data source.
   * 
   * @remarks
   * ## Request description
   * This API fully replaces the object bindings of a specific data source (deleting existing bindings first, and then inserting new ones). If an empty list is passed, all bindings are cleared.
   * - **Security constraints**: `tenant_id` and `user_id` must be derived from the authenticated identity.
   * - **Error handling**: If the specified data source does not exist, an `ERR.Robject.InvalidParameter` error is thrown and converted to a POP error code by the global middleware.
   * - **Synchronous notification**: After a successful replacement, a best-effort synchronous notification is sent to DocumentAgent to update `semantics.object_bindings`. However, failures are only logged and do not block the main process.
   * 
   * @deprecated OpenAPI ReplaceObjectBindings is deprecated
   * 
   * @param tmpReq - ReplaceObjectBindingsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceObjectBindingsResponse
   */
  async replaceObjectBindingsWithOptions(tmpReq: $_model.ReplaceObjectBindingsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceObjectBindingsResponse> {
    tmpReq.validate();
    let request = new $_model.ReplaceObjectBindingsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceObjectBindings",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceObjectBindings`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceObjectBindingsResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceObjectBindingsResponse({}));
  }

  /**
   * Replaces all object bindings for a specified data source.
   * 
   * @remarks
   * ## Request description
   * This API fully replaces the object bindings of a specific data source (deleting existing bindings first, and then inserting new ones). If an empty list is passed, all bindings are cleared.
   * - **Security constraints**: `tenant_id` and `user_id` must be derived from the authenticated identity.
   * - **Error handling**: If the specified data source does not exist, an `ERR.Robject.InvalidParameter` error is thrown and converted to a POP error code by the global middleware.
   * - **Synchronous notification**: After a successful replacement, a best-effort synchronous notification is sent to DocumentAgent to update `semantics.object_bindings`. However, failures are only logged and do not block the main process.
   * 
   * @deprecated OpenAPI ReplaceObjectBindings is deprecated
   * 
   * @param request - ReplaceObjectBindingsRequest
   * @returns ReplaceObjectBindingsResponse
   */
  // Deprecated
  async replaceObjectBindings(request: $_model.ReplaceObjectBindingsRequest): Promise<$_model.ReplaceObjectBindingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceObjectBindingsWithOptions(request, headers, runtime);
  }

  /**
   * Replaces all object bindings for a personal resource.
   * 
   * @remarks
   * Only PERSONAL resources can be modified. The current user must be both the creator of the resource and the owner of all actual bound directories, and the directory ownership must match the resource scope. Identity is obtained from the unified authentication chain. Users, tenants, or scopes in the request body are not accepted. The resource must be within the current tenant. This operation does not support GROUP, mixed personal and enterprise directory bindings, broken-link directories, or internal assets of system or external knowledge bases. The objectBindings parameter performs a full replacement and supports up to 20 items. An empty array clears all bindings, and the clear operation also checks the write permissions of the resource. A non-empty list validates the object type, object existence, and the current user\\"s object row read permissions grouped by graphName. Multiple graphs are supported, and normalized object bindings are returned. Local binding replacement is completed in the same transaction, followed by a synchronous notification to DocumentAgent to update semantics.object_bindings. The gateway timeout is 300,000 milliseconds. If the synchronization fails, an error is returned, and the local bindings may have already been committed. You can retry with the same binding list. This operation does not provide cross-service transactions.
   * 
   * @param tmpReq - ReplacePersonalSourceObjectBindingsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplacePersonalSourceObjectBindingsResponse
   */
  async replacePersonalSourceObjectBindingsWithOptions(tmpReq: $_model.ReplacePersonalSourceObjectBindingsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplacePersonalSourceObjectBindingsResponse> {
    tmpReq.validate();
    let request = new $_model.ReplacePersonalSourceObjectBindingsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectBindings)) {
      request.objectBindingsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectBindings, "objectBindings", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.objectBindingsShrink)) {
      body["objectBindings"] = request.objectBindingsShrink;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplacePersonalSourceObjectBindings",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replacePersonalSourceObjectBindings`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplacePersonalSourceObjectBindingsResponse>(await this.callApi(params, req, runtime), new $_model.ReplacePersonalSourceObjectBindingsResponse({}));
  }

  /**
   * Replaces all object bindings for a personal resource.
   * 
   * @remarks
   * Only PERSONAL resources can be modified. The current user must be both the creator of the resource and the owner of all actual bound directories, and the directory ownership must match the resource scope. Identity is obtained from the unified authentication chain. Users, tenants, or scopes in the request body are not accepted. The resource must be within the current tenant. This operation does not support GROUP, mixed personal and enterprise directory bindings, broken-link directories, or internal assets of system or external knowledge bases. The objectBindings parameter performs a full replacement and supports up to 20 items. An empty array clears all bindings, and the clear operation also checks the write permissions of the resource. A non-empty list validates the object type, object existence, and the current user\\"s object row read permissions grouped by graphName. Multiple graphs are supported, and normalized object bindings are returned. Local binding replacement is completed in the same transaction, followed by a synchronous notification to DocumentAgent to update semantics.object_bindings. The gateway timeout is 300,000 milliseconds. If the synchronization fails, an error is returned, and the local bindings may have already been committed. You can retry with the same binding list. This operation does not provide cross-service transactions.
   * 
   * @param request - ReplacePersonalSourceObjectBindingsRequest
   * @returns ReplacePersonalSourceObjectBindingsResponse
   */
  async replacePersonalSourceObjectBindings(request: $_model.ReplacePersonalSourceObjectBindingsRequest): Promise<$_model.ReplacePersonalSourceObjectBindingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replacePersonalSourceObjectBindingsWithOptions(request, headers, runtime);
  }

  /**
   * Replaces a personal file resource created by the user and triggers the system to reparse the file.
   * 
   * @remarks
   * ## Request description
   * - This API operation replaces a personal FILE resource created by the current platform user and triggers the system to reparse the file.
   * - The `tenant_id`, operator, and creator constraints read only the authenticated identity. Requests are rejected if a platform user is missing to prevent bypassing ownership verification.
   * - If the server returns `None`, it is converted to a `NotFound` exception. Other exceptions are handled by the OpenAPI global exception chain.
   * - This operation supports synchronous or asynchronous waiting for the reparsing to complete. By default, it uses asynchronous queuing, which is controlled by the `forceSync` parameter.
   * 
   * @param request - ReplaceSourceFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReplaceSourceFileResponse
   */
  async replaceSourceFileWithOptions(request: $_model.ReplaceSourceFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReplaceSourceFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.filePath)) {
      body["filePath"] = request.filePath;
    }

    if (!$dara.isNull(request.filePublicUrl)) {
      body["filePublicUrl"] = request.filePublicUrl;
    }

    if (!$dara.isNull(request.fileRecordId)) {
      body["fileRecordId"] = request.fileRecordId;
    }

    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReplaceSourceFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/replaceSourceFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReplaceSourceFileResponse>(await this.callApi(params, req, runtime), new $_model.ReplaceSourceFileResponse({}));
  }

  /**
   * Replaces a personal file resource created by the user and triggers the system to reparse the file.
   * 
   * @remarks
   * ## Request description
   * - This API operation replaces a personal FILE resource created by the current platform user and triggers the system to reparse the file.
   * - The `tenant_id`, operator, and creator constraints read only the authenticated identity. Requests are rejected if a platform user is missing to prevent bypassing ownership verification.
   * - If the server returns `None`, it is converted to a `NotFound` exception. Other exceptions are handled by the OpenAPI global exception chain.
   * - This operation supports synchronous or asynchronous waiting for the reparsing to complete. By default, it uses asynchronous queuing, which is controlled by the `forceSync` parameter.
   * 
   * @param request - ReplaceSourceFileRequest
   * @returns ReplaceSourceFileResponse
   */
  async replaceSourceFile(request: $_model.ReplaceSourceFileRequest): Promise<$_model.ReplaceSourceFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.replaceSourceFileWithOptions(request, headers, runtime);
  }

  /**
   * Reruns a workflow node.
   * 
   * @remarks
   * Reruns a failed workflow node.
   * 
   * @param request - RerunNodeAIRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RerunNodeAIResponse
   */
  async rerunNodeAIWithOptions(request: $_model.RerunNodeAIRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RerunNodeAIResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RerunNodeAI",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/rerunNodeAI`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RerunNodeAIResponse>(await this.callApi(params, req, runtime), new $_model.RerunNodeAIResponse({}));
  }

  /**
   * Reruns a workflow node.
   * 
   * @remarks
   * Reruns a failed workflow node.
   * 
   * @param request - RerunNodeAIRequest
   * @returns RerunNodeAIResponse
   */
  async rerunNodeAI(request: $_model.RerunNodeAIRequest): Promise<$_model.RerunNodeAIResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.rerunNodeAIWithOptions(request, headers, runtime);
  }

  /**
   * Reruns a workflow from a specified node of a work item.
   * 
   * @remarks
   * Reruns a workflow from a specified node of a work item. This operation retains the existing business permissions and status validations. Acceptance of the command does not indicate that the asynchronous execution is complete.
   * 
   * @param request - RerunWorkflowNodeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RerunWorkflowNodeResponse
   */
  async rerunWorkflowNodeWithOptions(request: $_model.RerunWorkflowNodeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RerunWorkflowNodeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.nodeKey)) {
      body["nodeKey"] = request.nodeKey;
    }

    if (!$dara.isNull(request.planId)) {
      body["planId"] = request.planId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RerunWorkflowNode",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/rerunWorkflowNode`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RerunWorkflowNodeResponse>(await this.callApi(params, req, runtime), new $_model.RerunWorkflowNodeResponse({}));
  }

  /**
   * Reruns a workflow from a specified node of a work item.
   * 
   * @remarks
   * Reruns a workflow from a specified node of a work item. This operation retains the existing business permissions and status validations. Acceptance of the command does not indicate that the asynchronous execution is complete.
   * 
   * @param request - RerunWorkflowNodeRequest
   * @returns RerunWorkflowNodeResponse
   */
  async rerunWorkflowNode(request: $_model.RerunWorkflowNodeRequest): Promise<$_model.RerunWorkflowNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.rerunWorkflowNodeWithOptions(request, headers, runtime);
  }

  /**
   * Resets a user password.
   * 
   * @remarks
   * Resets a user password through OpenAPI.
   *     Service orchestration:
   *     1. Call UserManagementService.reset_member_password and pass in password_encrypted (required).
   *        → The service internally performs RSA decryption, complexity validation, bcrypt hashing, and data writing.
   *     2. Return the reset result.
   *     Error codes:
   *     - ERR.User.NotFound: The user does not exist.
   *     - ERR.User.NotInTenant: The user does not belong to the current tenant.
   *     - ERR.User.WinnexoPasswordRequired: The user has no password credentials (not of the WINNEXO type).
   * 
   * @param request - ResetPasswordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetPasswordResponse
   */
  async resetPasswordWithOptions(request: $_model.ResetPasswordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetPasswordResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.passwordEncrypted)) {
      body["passwordEncrypted"] = request.passwordEncrypted;
    }

    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetPassword",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/resetPassword`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetPasswordResponse({}));
  }

  /**
   * Resets a user password.
   * 
   * @remarks
   * Resets a user password through OpenAPI.
   *     Service orchestration:
   *     1. Call UserManagementService.reset_member_password and pass in password_encrypted (required).
   *        → The service internally performs RSA decryption, complexity validation, bcrypt hashing, and data writing.
   *     2. Return the reset result.
   *     Error codes:
   *     - ERR.User.NotFound: The user does not exist.
   *     - ERR.User.NotInTenant: The user does not belong to the current tenant.
   *     - ERR.User.WinnexoPasswordRequired: The user has no password credentials (not of the WINNEXO type).
   * 
   * @param request - ResetPasswordRequest
   * @returns ResetPasswordResponse
   */
  async resetPassword(request: $_model.ResetPasswordRequest): Promise<$_model.ResetPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetPasswordWithOptions(request, headers, runtime);
  }

  /**
   * Resets an API token.
   * 
   * @remarks
   * Resets the token of a user.
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is required).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls reset_token:
   *        - Changes the old ACTIVE token to RESET (permanently invalidated).
   *        - Generates a new ACTIVE token.
   *     4. Returns the new token in plaintext and the masked value.
   *     Note: After the reset, the old token is permanently invalidated and cannot be recovered. The new token in plaintext is returned only in this response.
   * 
   * @param request - ResetTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetTokenResponse
   */
  async resetTokenWithOptions(request: $_model.ResetTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetToken",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/resetToken`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetTokenResponse>(await this.callApi(params, req, runtime), new $_model.ResetTokenResponse({}));
  }

  /**
   * Resets an API token.
   * 
   * @remarks
   * Resets the token of a user.
   *     Business logic:
   *     1. Retrieves user_id from identity (caller_type=user is required).
   *     2. Constructs an AuthContext and delegates permission verification to UserTokenAuthorizedService.
   *     3. Calls reset_token:
   *        - Changes the old ACTIVE token to RESET (permanently invalidated).
   *        - Generates a new ACTIVE token.
   *     4. Returns the new token in plaintext and the masked value.
   *     Note: After the reset, the old token is permanently invalidated and cannot be recovered. The new token in plaintext is returned only in this response.
   * 
   * @param request - ResetTokenRequest
   * @returns ResetTokenResponse
   */
  async resetToken(request: $_model.ResetTokenRequest): Promise<$_model.ResetTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetTokenWithOptions(request, headers, runtime);
  }

  /**
   * Resets the workflow node configuration to the default values.
   * 
   * @remarks
   * Resets the workflow node configuration to the default values.
   * 
   * @param request - ResetWorkflowNodeConfigurationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetWorkflowNodeConfigurationResponse
   */
  async resetWorkflowNodeConfigurationWithOptions(request: $_model.ResetWorkflowNodeConfigurationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetWorkflowNodeConfigurationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetWorkflowNodeConfiguration",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/resetWorkflowNodeConfiguration`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetWorkflowNodeConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.ResetWorkflowNodeConfigurationResponse({}));
  }

  /**
   * Resets the workflow node configuration to the default values.
   * 
   * @remarks
   * Resets the workflow node configuration to the default values.
   * 
   * @param request - ResetWorkflowNodeConfigurationRequest
   * @returns ResetWorkflowNodeConfigurationResponse
   */
  async resetWorkflowNodeConfiguration(request: $_model.ResetWorkflowNodeConfigurationRequest): Promise<$_model.ResetWorkflowNodeConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetWorkflowNodeConfigurationWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the short-term signed download URL for a work item artifact in valid member resolution.
   * 
   * @remarks
   * The short-term signed download URL for a work item artifact in valid member resolution.
   * 
   * @param request - ResolveWorkItemArtifactAccessRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResolveWorkItemArtifactAccessResponse
   */
  async resolveWorkItemArtifactAccessWithOptions(request: $_model.ResolveWorkItemArtifactAccessRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResolveWorkItemArtifactAccessResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactId)) {
      body["artifactId"] = request.artifactId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResolveWorkItemArtifactAccess",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/resolveWorkItemArtifactAccess`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResolveWorkItemArtifactAccessResponse>(await this.callApi(params, req, runtime), new $_model.ResolveWorkItemArtifactAccessResponse({}));
  }

  /**
   * Retrieves the short-term signed download URL for a work item artifact in valid member resolution.
   * 
   * @remarks
   * The short-term signed download URL for a work item artifact in valid member resolution.
   * 
   * @param request - ResolveWorkItemArtifactAccessRequest
   * @returns ResolveWorkItemArtifactAccessResponse
   */
  async resolveWorkItemArtifactAccess(request: $_model.ResolveWorkItemArtifactAccessRequest): Promise<$_model.ResolveWorkItemArtifactAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resolveWorkItemArtifactAccessWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the short-term preview URL for an input attachment of a work item in valid member parsing.
   * 
   * @remarks
   * Retrieves the short-term preview URL for an input attachment of a work item in valid member parsing.
   * 
   * @param request - ResolveWorkItemAttachmentAccessRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResolveWorkItemAttachmentAccessResponse
   */
  async resolveWorkItemAttachmentAccessWithOptions(request: $_model.ResolveWorkItemAttachmentAccessRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResolveWorkItemAttachmentAccessResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachmentId)) {
      body["attachmentId"] = request.attachmentId;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResolveWorkItemAttachmentAccess",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/resolveWorkItemAttachmentAccess`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResolveWorkItemAttachmentAccessResponse>(await this.callApi(params, req, runtime), new $_model.ResolveWorkItemAttachmentAccessResponse({}));
  }

  /**
   * Retrieves the short-term preview URL for an input attachment of a work item in valid member parsing.
   * 
   * @remarks
   * Retrieves the short-term preview URL for an input attachment of a work item in valid member parsing.
   * 
   * @param request - ResolveWorkItemAttachmentAccessRequest
   * @returns ResolveWorkItemAttachmentAccessResponse
   */
  async resolveWorkItemAttachmentAccess(request: $_model.ResolveWorkItemAttachmentAccessRequest): Promise<$_model.ResolveWorkItemAttachmentAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resolveWorkItemAttachmentAccessWithOptions(request, headers, runtime);
  }

  /**
   * Resumes a work item from the pause point of the current plan.
   * 
   * @remarks
   * Resumes a work item from the pause point of the current plan.
   * 
   * @param request - ResumeWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResumeWorkItemResponse
   */
  async resumeWorkItemWithOptions(request: $_model.ResumeWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResumeWorkItemResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResumeWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/resumeWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResumeWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.ResumeWorkItemResponse({}));
  }

  /**
   * Resumes a work item from the pause point of the current plan.
   * 
   * @remarks
   * Resumes a work item from the pause point of the current plan.
   * 
   * @param request - ResumeWorkItemRequest
   * @returns ResumeWorkItemResponse
   */
  async resumeWorkItem(request: $_model.ResumeWorkItemRequest): Promise<$_model.ResumeWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resumeWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Retries all failed data sources in the specified directory and its subdirectories.
   * 
   * @remarks
   * ## Operation description
   * This API retrieves and retries data sources with a FAILED status in the specified user\\"s personal directory, including all its subdirectories. The request returns immediately, and the actual retry task is executed asynchronously in the background. Note that only resources created by and accessible to the current logged-in user can be retried.
   * ### Security and permissions
   * - This operation requires appropriate RAM permissions.
   * - You can only operate on resources within the tenant to which the current user belongs.
   * - Ensure that tenantId and userId are from verified identity information.
   * ### Precautions
   * - directoryId is a required parameter that specifies the target directory to check and retry failed data sources.
   * - If tenantId is not provided, the caller\\"s tenant ID is used by default.
   * - The API supports multiple authentication methods, including AK, BearerToken, and APP authentication.
   * 
   * @param request - RetryDirectoryFailedSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryDirectoryFailedSourcesResponse
   */
  async retryDirectoryFailedSourcesWithOptions(request: $_model.RetryDirectoryFailedSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryDirectoryFailedSourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryDirectoryFailedSources",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/retryDirectoryFailedSources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryDirectoryFailedSourcesResponse>(await this.callApi(params, req, runtime), new $_model.RetryDirectoryFailedSourcesResponse({}));
  }

  /**
   * Retries all failed data sources in the specified directory and its subdirectories.
   * 
   * @remarks
   * ## Operation description
   * This API retrieves and retries data sources with a FAILED status in the specified user\\"s personal directory, including all its subdirectories. The request returns immediately, and the actual retry task is executed asynchronously in the background. Note that only resources created by and accessible to the current logged-in user can be retried.
   * ### Security and permissions
   * - This operation requires appropriate RAM permissions.
   * - You can only operate on resources within the tenant to which the current user belongs.
   * - Ensure that tenantId and userId are from verified identity information.
   * ### Precautions
   * - directoryId is a required parameter that specifies the target directory to check and retry failed data sources.
   * - If tenantId is not provided, the caller\\"s tenant ID is used by default.
   * - The API supports multiple authentication methods, including AK, BearerToken, and APP authentication.
   * 
   * @param request - RetryDirectoryFailedSourcesRequest
   * @returns RetryDirectoryFailedSourcesResponse
   */
  async retryDirectoryFailedSources(request: $_model.RetryDirectoryFailedSourcesRequest): Promise<$_model.RetryDirectoryFailedSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryDirectoryFailedSourcesWithOptions(request, headers, runtime);
  }

  /**
   * Retries all failed data sources in a specified directory.
   * 
   * @remarks
   * ## Request description
   * This API retrieves and retries all data sources in the FAILED state under a specified enterprise knowledge base directory, including its subdirectories. The request returns immediately, and the actual retry operation is executed asynchronously in the background.
   * - **Authentication**: In addition to basic authentication, the `DEVELOPMENT_KB_MANAGE` permission is required.
   * - **Security constraints**: Only callers with the corresponding tenant and user identity are allowed access, and KB management permissions are required. Administrators can initiate retries for failed resources of any user.
   * - **Parameters**:
   *   - `directoryId` (Required): The ID of the enterprise knowledge base directory to check and retry failed data sources.
   *   - `tenantId` (Optional): The tenant ID. By default, the default tenant of the caller is used.
   * - **Response**: Upon success, returns the number and details of data sources that have been enqueued for retry.
   * 
   * @param request - RetryKnowledgeBaseFailedSourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryKnowledgeBaseFailedSourcesResponse
   */
  async retryKnowledgeBaseFailedSourcesWithOptions(request: $_model.RetryKnowledgeBaseFailedSourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RetryKnowledgeBaseFailedSourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryKnowledgeBaseFailedSources",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/retryKnowledgeBaseFailedSources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryKnowledgeBaseFailedSourcesResponse>(await this.callApi(params, req, runtime), new $_model.RetryKnowledgeBaseFailedSourcesResponse({}));
  }

  /**
   * Retries all failed data sources in a specified directory.
   * 
   * @remarks
   * ## Request description
   * This API retrieves and retries all data sources in the FAILED state under a specified enterprise knowledge base directory, including its subdirectories. The request returns immediately, and the actual retry operation is executed asynchronously in the background.
   * - **Authentication**: In addition to basic authentication, the `DEVELOPMENT_KB_MANAGE` permission is required.
   * - **Security constraints**: Only callers with the corresponding tenant and user identity are allowed access, and KB management permissions are required. Administrators can initiate retries for failed resources of any user.
   * - **Parameters**:
   *   - `directoryId` (Required): The ID of the enterprise knowledge base directory to check and retry failed data sources.
   *   - `tenantId` (Optional): The tenant ID. By default, the default tenant of the caller is used.
   * - **Response**: Upon success, returns the number and details of data sources that have been enqueued for retry.
   * 
   * @param request - RetryKnowledgeBaseFailedSourcesRequest
   * @returns RetryKnowledgeBaseFailedSourcesResponse
   */
  async retryKnowledgeBaseFailedSources(request: $_model.RetryKnowledgeBaseFailedSourcesRequest): Promise<$_model.RetryKnowledgeBaseFailedSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.retryKnowledgeBaseFailedSourcesWithOptions(request, headers, runtime);
  }

  /**
   * Revokes a single semantic resource draft.
   * 
   * @remarks
   * Revokes a single semantic resource draft through OpenAPI (personal token only).
   *     Workflow:
   *     1. Verifies identity in the draft domain (personal tokens only; deployment or system-level tokens are rejected) and checks semantic management permissions.
   *     2. If graphName is provided, verifies the consistency of draft ownership to prevent accidental deletion across graphs. If the draft no longer exists, returns reverted=false (idempotent semantics, no error is reported).
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.Robject.Global.InvalidParameter: The draftChangeId does not belong to the specified graph.
   * 
   * @param request - RevertGraphDraftResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevertGraphDraftResourceResponse
   */
  async revertGraphDraftResourceWithOptions(request: $_model.RevertGraphDraftResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevertGraphDraftResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.draftChangeId)) {
      body["draftChangeId"] = request.draftChangeId;
    }

    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevertGraphDraftResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/revertGraphDraftResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevertGraphDraftResourceResponse>(await this.callApi(params, req, runtime), new $_model.RevertGraphDraftResourceResponse({}));
  }

  /**
   * Revokes a single semantic resource draft.
   * 
   * @remarks
   * Revokes a single semantic resource draft through OpenAPI (personal token only).
   *     Workflow:
   *     1. Verifies identity in the draft domain (personal tokens only; deployment or system-level tokens are rejected) and checks semantic management permissions.
   *     2. If graphName is provided, verifies the consistency of draft ownership to prevent accidental deletion across graphs. If the draft no longer exists, returns reverted=false (idempotent semantics, no error is reported).
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.Robject.Global.InvalidParameter: The draftChangeId does not belong to the specified graph.
   * 
   * @param request - RevertGraphDraftResourceRequest
   * @returns RevertGraphDraftResourceResponse
   */
  async revertGraphDraftResource(request: $_model.RevertGraphDraftResourceRequest): Promise<$_model.RevertGraphDraftResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revertGraphDraftResourceWithOptions(request, headers, runtime);
  }

  /**
   * Revokes the permissions of users or user groups to use a digital employee.
   * 
   * @remarks
   * Revokes the permissions of users or user groups to use a specified digital employee.
   *     Business logic:
   *     1. Construct an AuthContext from the identity.
   *     2. Perform mutually exclusive validation on the request body: specify either userIds or userGroupIds.
   *     3. Delegate the execution to AgentAuthorizationAuthorizedService.revoke_authorization.
   *     4. Perform pre-validation: check the MANAGE permission and agent existence. This is executed by the AuthorizedService layer, which authenticates the request before exposing the existence of the agent.
   *     5. After the direct authorization of a user is revoked, the user may still retain authorization through a user group.
   * 
   * @param tmpReq - RevokeAgentUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeAgentUsersResponse
   */
  async revokeAgentUsersWithOptions(tmpReq: $_model.RevokeAgentUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeAgentUsersResponse> {
    tmpReq.validate();
    let request = new $_model.RevokeAgentUsersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userGroupIds)) {
      request.userGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userGroupIds, "userGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.userIds)) {
      request.userIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIds, "userIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.userGroupIdsShrink)) {
      body["userGroupIds"] = request.userGroupIdsShrink;
    }

    if (!$dara.isNull(request.userIdsShrink)) {
      body["userIds"] = request.userIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeAgentUsers",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/revokeAgentUsers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeAgentUsersResponse>(await this.callApi(params, req, runtime), new $_model.RevokeAgentUsersResponse({}));
  }

  /**
   * Revokes the permissions of users or user groups to use a digital employee.
   * 
   * @remarks
   * Revokes the permissions of users or user groups to use a specified digital employee.
   *     Business logic:
   *     1. Construct an AuthContext from the identity.
   *     2. Perform mutually exclusive validation on the request body: specify either userIds or userGroupIds.
   *     3. Delegate the execution to AgentAuthorizationAuthorizedService.revoke_authorization.
   *     4. Perform pre-validation: check the MANAGE permission and agent existence. This is executed by the AuthorizedService layer, which authenticates the request before exposing the existence of the agent.
   *     5. After the direct authorization of a user is revoked, the user may still retain authorization through a user group.
   * 
   * @param request - RevokeAgentUsersRequest
   * @returns RevokeAgentUsersResponse
   */
  async revokeAgentUsers(request: $_model.RevokeAgentUsersRequest): Promise<$_model.RevokeAgentUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revokeAgentUsersWithOptions(request, headers, runtime);
  }

  /**
   * Triggers the asynchronous execution of a skill and immediately returns the run ID.
   * 
   * @remarks
   * ## Request description
   * This operation supports only the asynchronous mode. After a request is submitted, the system immediately returns `RunId` and `Status=Running`. The client polls for the final result by using `GetSkillRun`.
   * - **TenantId**: an optional common parameter. The gateway passes this parameter through to the backend header.
   * - **SkillCode** or **SkillName**: specify one of the two parameters. **SkillCode** takes precedence. If **SkillName** is not unique, `ERR.SkillHub.SkillNameAmbiguous` is returned.
   * - **Arguments**: required. The input parameter object of the skill. The structure is described by the inputConfig returned by `GetSkill`.
   * - **ClientToken**: an optional idempotency key. In the current version, this parameter is only recorded in the task metadata and is not used for strict idempotent deduplication.
   * Note: The synchronous mode (Async=false), Stream, and CallbackUrl are not supported in the first phase and will be available in subsequent versions.
   * 
   * @param tmpReq - RunSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RunSkillResponse
   */
  async runSkillWithOptions(tmpReq: $_model.RunSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RunSkillResponse> {
    tmpReq.validate();
    let request = new $_model.RunSkillShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.arguments)) {
      request.argumentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.arguments, "arguments", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.argumentsShrink)) {
      body["arguments"] = request.argumentsShrink;
    }

    if (!$dara.isNull(request.clientToken)) {
      body["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    if (!$dara.isNull(request.skillCode)) {
      body["skillCode"] = request.skillCode;
    }

    if (!$dara.isNull(request.skillName)) {
      body["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RunSkill",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/runSkill`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RunSkillResponse>(await this.callApi(params, req, runtime), new $_model.RunSkillResponse({}));
  }

  /**
   * Triggers the asynchronous execution of a skill and immediately returns the run ID.
   * 
   * @remarks
   * ## Request description
   * This operation supports only the asynchronous mode. After a request is submitted, the system immediately returns `RunId` and `Status=Running`. The client polls for the final result by using `GetSkillRun`.
   * - **TenantId**: an optional common parameter. The gateway passes this parameter through to the backend header.
   * - **SkillCode** or **SkillName**: specify one of the two parameters. **SkillCode** takes precedence. If **SkillName** is not unique, `ERR.SkillHub.SkillNameAmbiguous` is returned.
   * - **Arguments**: required. The input parameter object of the skill. The structure is described by the inputConfig returned by `GetSkill`.
   * - **ClientToken**: an optional idempotency key. In the current version, this parameter is only recorded in the task metadata and is not used for strict idempotent deduplication.
   * Note: The synchronous mode (Async=false), Stream, and CallbackUrl are not supported in the first phase and will be available in subsequent versions.
   * 
   * @param request - RunSkillRequest
   * @returns RunSkillResponse
   */
  async runSkill(request: $_model.RunSkillRequest): Promise<$_model.RunSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.runSkillWithOptions(request, headers, runtime);
  }

  /**
   * Saves personal semantic drafts in batches.
   * 
   * @remarks
   * Saves personal semantic drafts in batches through OpenAPI (personal tokens only).
   *     Business orchestration:
   *     1. Identity verification in the draft domain (only personal tokens are allowed, and deployment or system-level tokens are rejected) and permission verification for semantic management.
   *     2. saveMode dispatch: FULL_YAML (default) performs differential saving of the full YAML for the entire graph, including discarding invalid drafts and verifying write permissions for the order collection. PARTIAL_YAML performs partial YAML saving within the scope specified by draftChangeIds.
   *     3. The diff baseline is always read from the online active version by the backend (the input base parameter is not trusted).
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.Robject.Global.InvalidParameter: The saveMode parameter is invalid, or draftChangeIds is not provided for PARTIAL_YAML.
   *     - ERR.GraphSchema.*: The graph does not exist, YAML structure verification fails, or the self-managed physical table contract is invalid.
   *     - ERR.Robject.Global.BusinessStateConflict: The involved resources are being published.
   *     - ERR.Robject.Permission.*: Write permission verification for the order collection fails.
   * 
   * @param tmpReq - SaveGraphDraftBatchDefineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveGraphDraftBatchDefineResponse
   */
  async saveGraphDraftBatchDefineWithOptions(tmpReq: $_model.SaveGraphDraftBatchDefineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SaveGraphDraftBatchDefineResponse> {
    tmpReq.validate();
    let request = new $_model.SaveGraphDraftBatchDefineShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.draftChangeIds)) {
      request.draftChangeIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.draftChangeIds, "draftChangeIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.draftChangeIdsShrink)) {
      body["draftChangeIds"] = request.draftChangeIdsShrink;
    }

    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.saveMode)) {
      body["saveMode"] = request.saveMode;
    }

    if (!$dara.isNull(request.yamlEdit)) {
      body["yamlEdit"] = request.yamlEdit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveGraphDraftBatchDefine",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/saveGraphDraftBatchDefine`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveGraphDraftBatchDefineResponse>(await this.callApi(params, req, runtime), new $_model.SaveGraphDraftBatchDefineResponse({}));
  }

  /**
   * Saves personal semantic drafts in batches.
   * 
   * @remarks
   * Saves personal semantic drafts in batches through OpenAPI (personal tokens only).
   *     Business orchestration:
   *     1. Identity verification in the draft domain (only personal tokens are allowed, and deployment or system-level tokens are rejected) and permission verification for semantic management.
   *     2. saveMode dispatch: FULL_YAML (default) performs differential saving of the full YAML for the entire graph, including discarding invalid drafts and verifying write permissions for the order collection. PARTIAL_YAML performs partial YAML saving within the scope specified by draftChangeIds.
   *     3. The diff baseline is always read from the online active version by the backend (the input base parameter is not trusted).
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.Robject.Global.InvalidParameter: The saveMode parameter is invalid, or draftChangeIds is not provided for PARTIAL_YAML.
   *     - ERR.GraphSchema.*: The graph does not exist, YAML structure verification fails, or the self-managed physical table contract is invalid.
   *     - ERR.Robject.Global.BusinessStateConflict: The involved resources are being published.
   *     - ERR.Robject.Permission.*: Write permission verification for the order collection fails.
   * 
   * @param request - SaveGraphDraftBatchDefineRequest
   * @returns SaveGraphDraftBatchDefineResponse
   */
  async saveGraphDraftBatchDefine(request: $_model.SaveGraphDraftBatchDefineRequest): Promise<$_model.SaveGraphDraftBatchDefineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.saveGraphDraftBatchDefineWithOptions(request, headers, runtime);
  }

  /**
   * Saves a single semantic resource draft.
   * 
   * @remarks
   * Saves a single semantic resource draft (personal token only).
   *     Business orchestration:
   *     1. Verifies the draft domain identity (only personal tokens are supported; deployment or system-level tokens are rejected) and semantic management permissions.
   *     2. Delegates the save operation to the personal draft service (the source is fixed to YAML), which includes underlying resource-level write permission verification. If the content is identical to the online version, the database write is skipped, and the summary field returns null.
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.Robject.Global.InvalidParameter: The resourceType or elementType combination is invalid.
   *     - ERR.GraphSchema.*: The graph does not exist, or resource naming and ownership verification failed.
   *     - ERR.Robject.Global.ResourceNotFound: The resource does not exist, or other underlying verification failed.
   * 
   * @param request - SaveGraphDraftResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveGraphDraftResourceResponse
   */
  async saveGraphDraftResourceWithOptions(request: $_model.SaveGraphDraftResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SaveGraphDraftResourceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.elementType)) {
      body["elementType"] = request.elementType;
    }

    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    if (!$dara.isNull(request.resourceName)) {
      body["resourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.yamlEdit)) {
      body["yamlEdit"] = request.yamlEdit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveGraphDraftResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/saveGraphDraftResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveGraphDraftResourceResponse>(await this.callApi(params, req, runtime), new $_model.SaveGraphDraftResourceResponse({}));
  }

  /**
   * Saves a single semantic resource draft.
   * 
   * @remarks
   * Saves a single semantic resource draft (personal token only).
   *     Business orchestration:
   *     1. Verifies the draft domain identity (only personal tokens are supported; deployment or system-level tokens are rejected) and semantic management permissions.
   *     2. Delegates the save operation to the personal draft service (the source is fixed to YAML), which includes underlying resource-level write permission verification. If the content is identical to the online version, the database write is skipped, and the summary field returns null.
   *     Error codes:
   *     - ERR.User.TokenUserOnly: Personal drafts support only user tokens.
   *     - ERR.Robject.Global.InvalidParameter: The resourceType or elementType combination is invalid.
   *     - ERR.GraphSchema.*: The graph does not exist, or resource naming and ownership verification failed.
   *     - ERR.Robject.Global.ResourceNotFound: The resource does not exist, or other underlying verification failed.
   * 
   * @param request - SaveGraphDraftResourceRequest
   * @returns SaveGraphDraftResourceResponse
   */
  async saveGraphDraftResource(request: $_model.SaveGraphDraftResourceRequest): Promise<$_model.SaveGraphDraftResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.saveGraphDraftResourceWithOptions(request, headers, runtime);
  }

  /**
   * Saves group deliverables to collaboration group materials in batches.
   * 
   * @remarks
   * ## Request description
   * - Saves specified group deliverables to the material directory of the same collaboration group.
   * - Supports two modes: link (maintains deliverable association) and copy (creates an independent snapshot).
   * - The caller must be a platform user and a member of the target group. The caller can archive group deliverables visible to them, including those created by other members.
   * - If directoryId is not provided, the default material directory of the target group is used.
   * - A single batch can process up to 50 deliverables. All entries are validated together before saving. If any entry does not exist, is invisible, or cannot be operated on, the entire batch fails.
   * - After passing the unified validation, entries are saved one by one. The response results maintain the same order as itemIds. The failure of a single entry does not affect other entries.
   * 
   * @param tmpReq - SaveGroupOutputFileToGroupResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveGroupOutputFileToGroupResourceResponse
   */
  async saveGroupOutputFileToGroupResourceWithOptions(tmpReq: $_model.SaveGroupOutputFileToGroupResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SaveGroupOutputFileToGroupResourceResponse> {
    tmpReq.validate();
    let request = new $_model.SaveGroupOutputFileToGroupResourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.itemIds)) {
      request.itemIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.itemIds, "itemIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.itemIdsShrink)) {
      body["itemIds"] = request.itemIdsShrink;
    }

    if (!$dara.isNull(request.mode)) {
      body["mode"] = request.mode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveGroupOutputFileToGroupResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/saveGroupOutputFileToGroupResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveGroupOutputFileToGroupResourceResponse>(await this.callApi(params, req, runtime), new $_model.SaveGroupOutputFileToGroupResourceResponse({}));
  }

  /**
   * Saves group deliverables to collaboration group materials in batches.
   * 
   * @remarks
   * ## Request description
   * - Saves specified group deliverables to the material directory of the same collaboration group.
   * - Supports two modes: link (maintains deliverable association) and copy (creates an independent snapshot).
   * - The caller must be a platform user and a member of the target group. The caller can archive group deliverables visible to them, including those created by other members.
   * - If directoryId is not provided, the default material directory of the target group is used.
   * - A single batch can process up to 50 deliverables. All entries are validated together before saving. If any entry does not exist, is invisible, or cannot be operated on, the entire batch fails.
   * - After passing the unified validation, entries are saved one by one. The response results maintain the same order as itemIds. The failure of a single entry does not affect other entries.
   * 
   * @param request - SaveGroupOutputFileToGroupResourceRequest
   * @returns SaveGroupOutputFileToGroupResourceResponse
   */
  async saveGroupOutputFileToGroupResource(request: $_model.SaveGroupOutputFileToGroupResourceRequest): Promise<$_model.SaveGroupOutputFileToGroupResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.saveGroupOutputFileToGroupResourceWithOptions(request, headers, runtime);
  }

  /**
   * Saves group deliverables in batches to the personal knowledge base of the current operator.
   * 
   * @remarks
   * ## Request description
   * - Saves the specified group deliverables to the personal knowledge base of the current operator.
   * - Supports two modes: link (maintains deliverable association) and copy (creates an independent snapshot).
   * - The caller must be a member of the target group associated with a platform user. Regular members can only archive deliverables they created. Group administrators can archive deliverables created by other members that are visible to them. Personal ownership is always determined by the gateway authentication identity.
   * - If directoryId is not provided, the default personal directory of the current operator is used.
   * - A single batch can process up to 50 deliverables. All entries are validated together before saving. If any entry does not exist, is invisible, or cannot be operated on, the entire batch fails.
   * - After passing the unified validation, entries are saved one by one. The response results maintain the same order as itemIds. The failure of a single entry does not affect other entries.
   * 
   * @param tmpReq - SaveGroupOutputFileToPersonalResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveGroupOutputFileToPersonalResourceResponse
   */
  async saveGroupOutputFileToPersonalResourceWithOptions(tmpReq: $_model.SaveGroupOutputFileToPersonalResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SaveGroupOutputFileToPersonalResourceResponse> {
    tmpReq.validate();
    let request = new $_model.SaveGroupOutputFileToPersonalResourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.itemIds)) {
      request.itemIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.itemIds, "itemIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.itemIdsShrink)) {
      body["itemIds"] = request.itemIdsShrink;
    }

    if (!$dara.isNull(request.mode)) {
      body["mode"] = request.mode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveGroupOutputFileToPersonalResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/saveGroupOutputFileToPersonalResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveGroupOutputFileToPersonalResourceResponse>(await this.callApi(params, req, runtime), new $_model.SaveGroupOutputFileToPersonalResourceResponse({}));
  }

  /**
   * Saves group deliverables in batches to the personal knowledge base of the current operator.
   * 
   * @remarks
   * ## Request description
   * - Saves the specified group deliverables to the personal knowledge base of the current operator.
   * - Supports two modes: link (maintains deliverable association) and copy (creates an independent snapshot).
   * - The caller must be a member of the target group associated with a platform user. Regular members can only archive deliverables they created. Group administrators can archive deliverables created by other members that are visible to them. Personal ownership is always determined by the gateway authentication identity.
   * - If directoryId is not provided, the default personal directory of the current operator is used.
   * - A single batch can process up to 50 deliverables. All entries are validated together before saving. If any entry does not exist, is invisible, or cannot be operated on, the entire batch fails.
   * - After passing the unified validation, entries are saved one by one. The response results maintain the same order as itemIds. The failure of a single entry does not affect other entries.
   * 
   * @param request - SaveGroupOutputFileToPersonalResourceRequest
   * @returns SaveGroupOutputFileToPersonalResourceResponse
   */
  async saveGroupOutputFileToPersonalResource(request: $_model.SaveGroupOutputFileToPersonalResourceRequest): Promise<$_model.SaveGroupOutputFileToPersonalResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.saveGroupOutputFileToPersonalResourceWithOptions(request, headers, runtime);
  }

  /**
   * Saves a batch of output details as personal resources, supporting link or copy modes.
   * 
   * @remarks
   * ## Request description
   * - This API saves a batch of output details as personal resources for a user.
   * - Two save modes are supported: `link` and `copy`. If `link` is selected, edits to the output are synchronized to the resource. If `copy` is selected, a snapshot is created with no limit on the number of copies.
   * - The `tenant_id` and `user_id` are derived exclusively from the authenticated identity.
   * - If the `operating_object` values in the batch are inconsistent and `directoryId` is not provided, the entire batch request fails upfront.
   * - The processing result of a single record does not affect the results of other records. Failure information for individual records is returned in the response.
   * - A batch operation supports up to 50 records.
   * - For upfront failures of the entire batch, the global exception middleware returns a POP-compatible error format.
   * 
   * @param tmpReq - SaveOutputFileToResourceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveOutputFileToResourceResponse
   */
  async saveOutputFileToResourceWithOptions(tmpReq: $_model.SaveOutputFileToResourceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SaveOutputFileToResourceResponse> {
    tmpReq.validate();
    let request = new $_model.SaveOutputFileToResourceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.itemIds)) {
      request.itemIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.itemIds, "itemIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.itemIdsShrink)) {
      body["itemIds"] = request.itemIdsShrink;
    }

    if (!$dara.isNull(request.mode)) {
      body["mode"] = request.mode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveOutputFileToResource",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/saveOutputFileToResource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveOutputFileToResourceResponse>(await this.callApi(params, req, runtime), new $_model.SaveOutputFileToResourceResponse({}));
  }

  /**
   * Saves a batch of output details as personal resources, supporting link or copy modes.
   * 
   * @remarks
   * ## Request description
   * - This API saves a batch of output details as personal resources for a user.
   * - Two save modes are supported: `link` and `copy`. If `link` is selected, edits to the output are synchronized to the resource. If `copy` is selected, a snapshot is created with no limit on the number of copies.
   * - The `tenant_id` and `user_id` are derived exclusively from the authenticated identity.
   * - If the `operating_object` values in the batch are inconsistent and `directoryId` is not provided, the entire batch request fails upfront.
   * - The processing result of a single record does not affect the results of other records. Failure information for individual records is returned in the response.
   * - A batch operation supports up to 50 records.
   * - For upfront failures of the entire batch, the global exception middleware returns a POP-compatible error format.
   * 
   * @param request - SaveOutputFileToResourceRequest
   * @returns SaveOutputFileToResourceResponse
   */
  async saveOutputFileToResource(request: $_model.SaveOutputFileToResourceRequest): Promise<$_model.SaveOutputFileToResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.saveOutputFileToResourceWithOptions(request, headers, runtime);
  }

  /**
   * Idempotently schedules work items for valid members and materializes a fixed plan.
   * 
   * @remarks
   * Idempotently schedules work items for valid members and materializes a fixed plan.
   * 
   * @param request - ScheduleWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ScheduleWorkItemResponse
   */
  async scheduleWorkItemWithOptions(request: $_model.ScheduleWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ScheduleWorkItemResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.idempotencyKey)) {
      body["idempotencyKey"] = request.idempotencyKey;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ScheduleWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/scheduleWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ScheduleWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.ScheduleWorkItemResponse({}));
  }

  /**
   * Idempotently schedules work items for valid members and materializes a fixed plan.
   * 
   * @remarks
   * Idempotently schedules work items for valid members and materializes a fixed plan.
   * 
   * @param request - ScheduleWorkItemRequest
   * @returns ScheduleWorkItemResponse
   */
  async scheduleWorkItem(request: $_model.ScheduleWorkItemRequest): Promise<$_model.ScheduleWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.scheduleWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Searches DingTalk group chats in the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - Only for use in the Winnexo lightweight workspace.
   * - Searches DingTalk group chats visible to the current platform user by keyword with pagination.
   * - The response does not include DWS raw objects.
   * 
   * @param request - SearchAliDingGroupChatsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchAliDingGroupChatsResponse
   */
  async searchAliDingGroupChatsWithOptions(request: $_model.SearchAliDingGroupChatsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SearchAliDingGroupChatsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cursor)) {
      body["cursor"] = request.cursor;
    }

    if (!$dara.isNull(request.excludeMuted)) {
      body["excludeMuted"] = request.excludeMuted;
    }

    if (!$dara.isNull(request.keyword)) {
      body["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchAliDingGroupChats",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/searchAliDingGroupChats`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchAliDingGroupChatsResponse>(await this.callApi(params, req, runtime), new $_model.SearchAliDingGroupChatsResponse({}));
  }

  /**
   * Searches DingTalk group chats in the Winnexo lightweight workspace.
   * 
   * @remarks
   * ## Request description
   * - Only for use in the Winnexo lightweight workspace.
   * - Searches DingTalk group chats visible to the current platform user by keyword with pagination.
   * - The response does not include DWS raw objects.
   * 
   * @param request - SearchAliDingGroupChatsRequest
   * @returns SearchAliDingGroupChatsResponse
   */
  async searchAliDingGroupChats(request: $_model.SearchAliDingGroupChatsRequest): Promise<$_model.SearchAliDingGroupChatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.searchAliDingGroupChatsWithOptions(request, headers, runtime);
  }

  /**
   * Asynchronously sends a session message.
   * 
   * @remarks
   * Asynchronously sends a session message.
   * 
   * @param tmpReq - SendAsyncChatMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendAsyncChatMessageResponse
   */
  async sendAsyncChatMessageWithOptions(tmpReq: $_model.SendAsyncChatMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SendAsyncChatMessageResponse> {
    tmpReq.validate();
    let request = new $_model.SendAsyncChatMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contextItems)) {
      request.contextItemsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contextItems, "contextItems", "json");
    }

    if (!$dara.isNull(tmpReq.digitalEmployeeName)) {
      request.digitalEmployeeNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.digitalEmployeeName, "digitalEmployeeName", "json");
    }

    if (!$dara.isNull(tmpReq.files)) {
      request.filesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.files, "files", "json");
    }

    if (!$dara.isNull(tmpReq.mcpCredentialParameters)) {
      request.mcpCredentialParametersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mcpCredentialParameters, "mcpCredentialParameters", "json");
    }

    if (!$dara.isNull(tmpReq.segments)) {
      request.segmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.segments, "segments", "json");
    }

    if (!$dara.isNull(tmpReq.taskExecution)) {
      request.taskExecutionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskExecution, "taskExecution", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoPreference)) {
      body["autoPreference"] = request.autoPreference;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.contextItemsShrink)) {
      body["contextItems"] = request.contextItemsShrink;
    }

    if (!$dara.isNull(request.digitalEmployeeNameShrink)) {
      body["digitalEmployeeName"] = request.digitalEmployeeNameShrink;
    }

    if (!$dara.isNull(request.directChat)) {
      body["directChat"] = request.directChat;
    }

    if (!$dara.isNull(request.directMaxHistoryRounds)) {
      body["directMaxHistoryRounds"] = request.directMaxHistoryRounds;
    }

    if (!$dara.isNull(request.enableWebSearch)) {
      body["enableWebSearch"] = request.enableWebSearch;
    }

    if (!$dara.isNull(request.filesShrink)) {
      body["files"] = request.filesShrink;
    }

    if (!$dara.isNull(request.locale)) {
      body["locale"] = request.locale;
    }

    if (!$dara.isNull(request.mcpCredentialParametersShrink)) {
      body["mcpCredentialParameters"] = request.mcpCredentialParametersShrink;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.reuseLastSession)) {
      body["reuseLastSession"] = request.reuseLastSession;
    }

    if (!$dara.isNull(request.segmentsShrink)) {
      body["segments"] = request.segmentsShrink;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.stream)) {
      body["stream"] = request.stream;
    }

    if (!$dara.isNull(request.taskExecutionShrink)) {
      body["taskExecution"] = request.taskExecutionShrink;
    }

    if (!$dara.isNull(request.thinkingEnabled)) {
      body["thinkingEnabled"] = request.thinkingEnabled;
    }

    if (!$dara.isNull(request.thinkingLevel)) {
      body["thinkingLevel"] = request.thinkingLevel;
    }

    if (!$dara.isNull(request.workMode)) {
      body["workMode"] = request.workMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendAsyncChatMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/sendAsyncChatMessage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendAsyncChatMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendAsyncChatMessageResponse({}));
  }

  /**
   * Asynchronously sends a session message.
   * 
   * @remarks
   * Asynchronously sends a session message.
   * 
   * @param request - SendAsyncChatMessageRequest
   * @returns SendAsyncChatMessageResponse
   */
  async sendAsyncChatMessage(request: $_model.SendAsyncChatMessageRequest): Promise<$_model.SendAsyncChatMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sendAsyncChatMessageWithOptions(request, headers, runtime);
  }

  /**
   * Sends a message.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload a file to My Resources of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - The file must be provided with an OSS persistence address (`filePath`). Other information such as the public access URL and original file name is optional.
   * - If the target folder ID (`directoryId`) is not specified, the file is automatically attached to the default root folder of the current digital employee. If specified, ensure that the folder belongs to the invoker\\"s personal folder.
   * - Security authentication is supported through multiple authentication methods (AK, BearerToken, and APP) to authenticate requests.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param tmpReq - SendChatMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendChatMessageResponse
   */
  async *sendChatMessageWithSSE(tmpReq: $_model.SendChatMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.SendChatMessageResponse, any, unknown> {
    tmpReq.validate();
    let request = new $_model.SendChatMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contextItems)) {
      request.contextItemsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contextItems, "contextItems", "json");
    }

    if (!$dara.isNull(tmpReq.digitalEmployeeName)) {
      request.digitalEmployeeNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.digitalEmployeeName, "digitalEmployeeName", "json");
    }

    if (!$dara.isNull(tmpReq.files)) {
      request.filesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.files, "files", "json");
    }

    if (!$dara.isNull(tmpReq.mcpCredentialParameters)) {
      request.mcpCredentialParametersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mcpCredentialParameters, "mcpCredentialParameters", "json");
    }

    if (!$dara.isNull(tmpReq.segments)) {
      request.segmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.segments, "segments", "json");
    }

    if (!$dara.isNull(tmpReq.taskExecution)) {
      request.taskExecutionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskExecution, "taskExecution", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoPreference)) {
      body["autoPreference"] = request.autoPreference;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.contextItemsShrink)) {
      body["contextItems"] = request.contextItemsShrink;
    }

    if (!$dara.isNull(request.digitalEmployeeNameShrink)) {
      body["digitalEmployeeName"] = request.digitalEmployeeNameShrink;
    }

    if (!$dara.isNull(request.directChat)) {
      body["directChat"] = request.directChat;
    }

    if (!$dara.isNull(request.directMaxHistoryRounds)) {
      body["directMaxHistoryRounds"] = request.directMaxHistoryRounds;
    }

    if (!$dara.isNull(request.enableWebSearch)) {
      body["enableWebSearch"] = request.enableWebSearch;
    }

    if (!$dara.isNull(request.filesShrink)) {
      body["files"] = request.filesShrink;
    }

    if (!$dara.isNull(request.locale)) {
      body["locale"] = request.locale;
    }

    if (!$dara.isNull(request.mcpCredentialParametersShrink)) {
      body["mcpCredentialParameters"] = request.mcpCredentialParametersShrink;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.reuseLastSession)) {
      body["reuseLastSession"] = request.reuseLastSession;
    }

    if (!$dara.isNull(request.segmentsShrink)) {
      body["segments"] = request.segmentsShrink;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.stream)) {
      body["stream"] = request.stream;
    }

    if (!$dara.isNull(request.taskExecutionShrink)) {
      body["taskExecution"] = request.taskExecutionShrink;
    }

    if (!$dara.isNull(request.thinkingEnabled)) {
      body["thinkingEnabled"] = request.thinkingEnabled;
    }

    if (!$dara.isNull(request.thinkingLevel)) {
      body["thinkingLevel"] = request.thinkingLevel;
    }

    if (!$dara.isNull(request.workMode)) {
      body["workMode"] = request.workMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendChatMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/sendChatMessage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.SendChatMessageResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.SendChatMessageResponse({}));
      }

    }
  }

  /**
   * Sends a message.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload a file to My Resources of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - The file must be provided with an OSS persistence address (`filePath`). Other information such as the public access URL and original file name is optional.
   * - If the target folder ID (`directoryId`) is not specified, the file is automatically attached to the default root folder of the current digital employee. If specified, ensure that the folder belongs to the invoker\\"s personal folder.
   * - Security authentication is supported through multiple authentication methods (AK, BearerToken, and APP) to authenticate requests.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param tmpReq - SendChatMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendChatMessageResponse
   */
  async sendChatMessageWithOptions(tmpReq: $_model.SendChatMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SendChatMessageResponse> {
    tmpReq.validate();
    let request = new $_model.SendChatMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contextItems)) {
      request.contextItemsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contextItems, "contextItems", "json");
    }

    if (!$dara.isNull(tmpReq.digitalEmployeeName)) {
      request.digitalEmployeeNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.digitalEmployeeName, "digitalEmployeeName", "json");
    }

    if (!$dara.isNull(tmpReq.files)) {
      request.filesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.files, "files", "json");
    }

    if (!$dara.isNull(tmpReq.mcpCredentialParameters)) {
      request.mcpCredentialParametersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mcpCredentialParameters, "mcpCredentialParameters", "json");
    }

    if (!$dara.isNull(tmpReq.segments)) {
      request.segmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.segments, "segments", "json");
    }

    if (!$dara.isNull(tmpReq.taskExecution)) {
      request.taskExecutionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskExecution, "taskExecution", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoPreference)) {
      body["autoPreference"] = request.autoPreference;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.contextItemsShrink)) {
      body["contextItems"] = request.contextItemsShrink;
    }

    if (!$dara.isNull(request.digitalEmployeeNameShrink)) {
      body["digitalEmployeeName"] = request.digitalEmployeeNameShrink;
    }

    if (!$dara.isNull(request.directChat)) {
      body["directChat"] = request.directChat;
    }

    if (!$dara.isNull(request.directMaxHistoryRounds)) {
      body["directMaxHistoryRounds"] = request.directMaxHistoryRounds;
    }

    if (!$dara.isNull(request.enableWebSearch)) {
      body["enableWebSearch"] = request.enableWebSearch;
    }

    if (!$dara.isNull(request.filesShrink)) {
      body["files"] = request.filesShrink;
    }

    if (!$dara.isNull(request.locale)) {
      body["locale"] = request.locale;
    }

    if (!$dara.isNull(request.mcpCredentialParametersShrink)) {
      body["mcpCredentialParameters"] = request.mcpCredentialParametersShrink;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.reuseLastSession)) {
      body["reuseLastSession"] = request.reuseLastSession;
    }

    if (!$dara.isNull(request.segmentsShrink)) {
      body["segments"] = request.segmentsShrink;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.stream)) {
      body["stream"] = request.stream;
    }

    if (!$dara.isNull(request.taskExecutionShrink)) {
      body["taskExecution"] = request.taskExecutionShrink;
    }

    if (!$dara.isNull(request.thinkingEnabled)) {
      body["thinkingEnabled"] = request.thinkingEnabled;
    }

    if (!$dara.isNull(request.thinkingLevel)) {
      body["thinkingLevel"] = request.thinkingLevel;
    }

    if (!$dara.isNull(request.workMode)) {
      body["workMode"] = request.workMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendChatMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/sendChatMessage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendChatMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendChatMessageResponse({}));
  }

  /**
   * Sends a message.
   * 
   * @remarks
   * ## Request description
   * - This API is used to upload a file to My Resources of a specified digital employee.
   * - `source_type` is fixed to `FILE`, `scope` is fixed to `PERSONAL`, and `platform` is fixed to `LOCAL`.
   * - The file must be provided with an OSS persistence address (`filePath`). Other information such as the public access URL and original file name is optional.
   * - If the target folder ID (`directoryId`) is not specified, the file is automatically attached to the default root folder of the current digital employee. If specified, ensure that the folder belongs to the invoker\\"s personal folder.
   * - Security authentication is supported through multiple authentication methods (AK, BearerToken, and APP) to authenticate requests.
   * - The operation type is write (`write`), and operation logs are recorded for subsequent auditing.
   * 
   * @param request - SendChatMessageRequest
   * @returns SendChatMessageResponse
   */
  async sendChatMessage(request: $_model.SendChatMessageRequest): Promise<$_model.SendChatMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sendChatMessageWithOptions(request, headers, runtime);
  }

  /**
   * Sends a user message to a work item topic.
   * 
   * @remarks
   * Sends a text message to an existing free exploration session within the current tenant and a specified collaboration space. Returns a message submission receipt immediately, and the AI reply is generated asynchronously in the background. The caller must be associated with a platform user and have the permission to send messages to topics. You must specify at least one of workItemId and conversationId. If both are specified, they must point to the same session. This operation does not create a new session and does not support workflow node topics or Master topics.
   * 
   * @param request - SendWorkItemMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendWorkItemMessageResponse
   */
  async sendWorkItemMessageWithOptions(request: $_model.SendWorkItemMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SendWorkItemMessageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendWorkItemMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/sendWorkItemMessage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendWorkItemMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendWorkItemMessageResponse({}));
  }

  /**
   * Sends a user message to a work item topic.
   * 
   * @remarks
   * Sends a text message to an existing free exploration session within the current tenant and a specified collaboration space. Returns a message submission receipt immediately, and the AI reply is generated asynchronously in the background. The caller must be associated with a platform user and have the permission to send messages to topics. You must specify at least one of workItemId and conversationId. If both are specified, they must point to the same session. This operation does not create a new session and does not support workflow node topics or Master topics.
   * 
   * @param request - SendWorkItemMessageRequest
   * @returns SendWorkItemMessageResponse
   */
  async sendWorkItemMessage(request: $_model.SendWorkItemMessageRequest): Promise<$_model.SendWorkItemMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sendWorkItemMessageWithOptions(request, headers, runtime);
  }

  /**
   * Sets the visibility scope of an enterprise knowledge base.
   * 
   * @remarks
   * Configures the Settings for the read access scope of a knowledge base, folder, or resource. To invoke this operation, you must have knowledge base management permissions on the target knowledge base, because knowledge base management permissions do not automatically grant read access to the content.
   * 
   * @param tmpReq - SetKnowledgeBaseVisibilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetKnowledgeBaseVisibilityResponse
   */
  async setKnowledgeBaseVisibilityWithOptions(tmpReq: $_model.SetKnowledgeBaseVisibilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetKnowledgeBaseVisibilityResponse> {
    tmpReq.validate();
    let request = new $_model.SetKnowledgeBaseVisibilityShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.userGroupIds)) {
      request.userGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userGroupIds, "userGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.userIds)) {
      request.userIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userIds, "userIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cascadeMode)) {
      body["cascadeMode"] = request.cascadeMode;
    }

    if (!$dara.isNull(request.targetId)) {
      body["targetId"] = request.targetId;
    }

    if (!$dara.isNull(request.targetType)) {
      body["targetType"] = request.targetType;
    }

    if (!$dara.isNull(request.userGroupIdsShrink)) {
      body["userGroupIds"] = request.userGroupIdsShrink;
    }

    if (!$dara.isNull(request.userIdsShrink)) {
      body["userIds"] = request.userIdsShrink;
    }

    if (!$dara.isNull(request.visibilityMode)) {
      body["visibilityMode"] = request.visibilityMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetKnowledgeBaseVisibility",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/setKnowledgeBaseVisibility`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetKnowledgeBaseVisibilityResponse>(await this.callApi(params, req, runtime), new $_model.SetKnowledgeBaseVisibilityResponse({}));
  }

  /**
   * Sets the visibility scope of an enterprise knowledge base.
   * 
   * @remarks
   * Configures the Settings for the read access scope of a knowledge base, folder, or resource. To invoke this operation, you must have knowledge base management permissions on the target knowledge base, because knowledge base management permissions do not automatically grant read access to the content.
   * 
   * @param request - SetKnowledgeBaseVisibilityRequest
   * @returns SetKnowledgeBaseVisibilityResponse
   */
  async setKnowledgeBaseVisibility(request: $_model.SetKnowledgeBaseVisibilityRequest): Promise<$_model.SetKnowledgeBaseVisibilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setKnowledgeBaseVisibilityWithOptions(request, headers, runtime);
  }

  /**
   * Sets the personal pin status of a work item for a member.
   * 
   * @remarks
   * Sets the personal pin status of a work item for a member.
   * 
   * @param request - SetWorkItemPinnedRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetWorkItemPinnedResponse
   */
  async setWorkItemPinnedWithOptions(request: $_model.SetWorkItemPinnedRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetWorkItemPinnedResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.pinned)) {
      body["pinned"] = request.pinned;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetWorkItemPinned",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/setWorkItemPinned`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetWorkItemPinnedResponse>(await this.callApi(params, req, runtime), new $_model.SetWorkItemPinnedResponse({}));
  }

  /**
   * Sets the personal pin status of a work item for a member.
   * 
   * @remarks
   * Sets the personal pin status of a work item for a member.
   * 
   * @param request - SetWorkItemPinnedRequest
   * @returns SetWorkItemPinnedResponse
   */
  async setWorkItemPinned(request: $_model.SetWorkItemPinnedRequest): Promise<$_model.SetWorkItemPinnedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setWorkItemPinnedWithOptions(request, headers, runtime);
  }

  /**
   * Configures the effective version Settings of a workflow template. Only commit versions are allowed, and each template can have only one effective version. Before taking effect, the version is revalidated by the storage management administrator against current workspace members, digital workers, and capabilities. Existing work items use their own execute snapshots and remain unaffected.
   * 
   * @remarks
   * Configures the effective version Settings of a workflow template. Only commit versions are allowed, and each template can have only one effective version. Before taking effect, the version is revalidated by the storage management administrator against current workspace members, digital workers, and capabilities. Existing work items use their own execute snapshots and remain unaffected
   * 
   * @param request - SetWorkflowTemplateEffectiveVersionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetWorkflowTemplateEffectiveVersionResponse
   */
  async setWorkflowTemplateEffectiveVersionWithOptions(request: $_model.SetWorkflowTemplateEffectiveVersionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SetWorkflowTemplateEffectiveVersionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetWorkflowTemplateEffectiveVersion",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/setWorkflowTemplateEffectiveVersion`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetWorkflowTemplateEffectiveVersionResponse>(await this.callApi(params, req, runtime), new $_model.SetWorkflowTemplateEffectiveVersionResponse({}));
  }

  /**
   * Configures the effective version Settings of a workflow template. Only commit versions are allowed, and each template can have only one effective version. Before taking effect, the version is revalidated by the storage management administrator against current workspace members, digital workers, and capabilities. Existing work items use their own execute snapshots and remain unaffected.
   * 
   * @remarks
   * Configures the effective version Settings of a workflow template. Only commit versions are allowed, and each template can have only one effective version. Before taking effect, the version is revalidated by the storage management administrator against current workspace members, digital workers, and capabilities. Existing work items use their own execute snapshots and remain unaffected
   * 
   * @param request - SetWorkflowTemplateEffectiveVersionRequest
   * @returns SetWorkflowTemplateEffectiveVersionResponse
   */
  async setWorkflowTemplateEffectiveVersion(request: $_model.SetWorkflowTemplateEffectiveVersionRequest): Promise<$_model.SetWorkflowTemplateEffectiveVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.setWorkflowTemplateEffectiveVersionWithOptions(request, headers, runtime);
  }

  /**
   * Stops conversation generation.
   * 
   * @param request - StopChatMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopChatMessageResponse
   */
  async stopChatMessageWithOptions(request: $_model.StopChatMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StopChatMessageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopChatMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/stopChatMessage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopChatMessageResponse>(await this.callApi(params, req, runtime), new $_model.StopChatMessageResponse({}));
  }

  /**
   * Stops conversation generation.
   * 
   * @param request - StopChatMessageRequest
   * @returns StopChatMessageResponse
   */
  async stopChatMessage(request: $_model.StopChatMessageRequest): Promise<$_model.StopChatMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.stopChatMessageWithOptions(request, headers, runtime);
  }

  /**
   * Subscribes to the session message stream.
   * 
   * @remarks
   * Subscribes to the session message stream.
   * 
   * @param request - StreamChatMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StreamChatMessageResponse
   */
  async *streamChatMessageWithSSE(messageId: string, request: $_model.StreamChatMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.StreamChatMessageResponse, any, unknown> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.lastEventId)) {
      query["lastEventId"] = request.lastEventId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StreamChatMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/streamChatMessage/${$dara.URL.percentEncode(messageId)}`,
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
        yield $dara.cast<$_model.StreamChatMessageResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.StreamChatMessageResponse({}));
      }

    }
  }

  /**
   * Subscribes to the session message stream.
   * 
   * @remarks
   * Subscribes to the session message stream.
   * 
   * @param request - StreamChatMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StreamChatMessageResponse
   */
  async streamChatMessageWithOptions(messageId: string, request: $_model.StreamChatMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StreamChatMessageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.lastEventId)) {
      query["lastEventId"] = request.lastEventId;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StreamChatMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/streamChatMessage/${$dara.URL.percentEncode(messageId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StreamChatMessageResponse>(await this.callApi(params, req, runtime), new $_model.StreamChatMessageResponse({}));
  }

  /**
   * Subscribes to the session message stream.
   * 
   * @remarks
   * Subscribes to the session message stream.
   * 
   * @param request - StreamChatMessageRequest
   * @returns StreamChatMessageResponse
   */
  async streamChatMessage(messageId: string, request: $_model.StreamChatMessageRequest): Promise<$_model.StreamChatMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.streamChatMessageWithOptions(messageId, request, headers, runtime);
  }

  /**
   * Submits answers to a to-do task.
   * 
   * @remarks
   * Submits answers to a to-do task. Repeated submissions by the same user are idempotent and return the first result. If another user completes the task first, a 409 AlreadyCompleted error is returned.
   * 
   * @param tmpReq - SubmitTodoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitTodoResponse
   */
  async submitTodoWithOptions(tmpReq: $_model.SubmitTodoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitTodoResponse> {
    tmpReq.validate();
    let request = new $_model.SubmitTodoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.answers)) {
      request.answersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.answers, "answers", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.answersShrink)) {
      body["answers"] = request.answersShrink;
    }

    if (!$dara.isNull(request.todoId)) {
      body["todoId"] = request.todoId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitTodo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/submitTodo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitTodoResponse>(await this.callApi(params, req, runtime), new $_model.SubmitTodoResponse({}));
  }

  /**
   * Submits answers to a to-do task.
   * 
   * @remarks
   * Submits answers to a to-do task. Repeated submissions by the same user are idempotent and return the first result. If another user completes the task first, a 409 AlreadyCompleted error is returned.
   * 
   * @param request - SubmitTodoRequest
   * @returns SubmitTodoResponse
   */
  async submitTodo(request: $_model.SubmitTodoRequest): Promise<$_model.SubmitTodoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.submitTodoWithOptions(request, headers, runtime);
  }

  /**
   * 异步提交工作流节点消息
   * 
   * @remarks
   * 向指定工作流节点已有可写会话提交一条文本消息，入队后返回回执。调用者须具有节点查看权限及话题发送权限。可继续查询节点详情查看后台执行过程。
   * 
   * @param request - SubmitWorkflowNodeMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitWorkflowNodeMessageResponse
   */
  async submitWorkflowNodeMessageWithOptions(request: $_model.SubmitWorkflowNodeMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitWorkflowNodeMessageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitWorkflowNodeMessage",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/submitWorkflowNodeMessage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitWorkflowNodeMessageResponse>(await this.callApi(params, req, runtime), new $_model.SubmitWorkflowNodeMessageResponse({}));
  }

  /**
   * 异步提交工作流节点消息
   * 
   * @remarks
   * 向指定工作流节点已有可写会话提交一条文本消息，入队后返回回执。调用者须具有节点查看权限及话题发送权限。可继续查询节点详情查看后台执行过程。
   * 
   * @param request - SubmitWorkflowNodeMessageRequest
   * @returns SubmitWorkflowNodeMessageResponse
   */
  async submitWorkflowNodeMessage(request: $_model.SubmitWorkflowNodeMessageRequest): Promise<$_model.SubmitWorkflowNodeMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.submitWorkflowNodeMessageWithOptions(request, headers, runtime);
  }

  /**
   * Pushes organization structure synchronization.
   * 
   * @remarks
   * Receives the department tree and member relationships pushed by the client and creates an asynchronous synchronization task.
   *     Processing flow:
   *     1. Validates platformType (only saml, oauth2, and custom are allowed).
   *     2. Validates the data volume limit (departments + members <= 50000).
   *     3. Validates the compatibility between syncMembers and platformType.
   *     4. SAML/OAuth2 scenarios: parses or automatically derives ssoSettingsId.
   *     5. Custom scenario: validates that corpId is registered through createCustomOrg.
   *     6. Delegates task creation to OrgSyncAuthorizedService (includes permission validation).
   *     7. Returns taskId for polling.
   * 
   * @param tmpReq - SyncOrgStructureRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncOrgStructureResponse
   */
  async syncOrgStructureWithOptions(tmpReq: $_model.SyncOrgStructureRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SyncOrgStructureResponse> {
    tmpReq.validate();
    let request = new $_model.SyncOrgStructureShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.departments)) {
      request.departmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.departments, "departments", "json");
    }

    if (!$dara.isNull(tmpReq.members)) {
      request.membersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.members, "members", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.corpId)) {
      body["corpId"] = request.corpId;
    }

    if (!$dara.isNull(request.departmentsShrink)) {
      body["departments"] = request.departmentsShrink;
    }

    if (!$dara.isNull(request.membersShrink)) {
      body["members"] = request.membersShrink;
    }

    if (!$dara.isNull(request.platformType)) {
      body["platformType"] = request.platformType;
    }

    if (!$dara.isNull(request.ssoSettingsId)) {
      body["ssoSettingsId"] = request.ssoSettingsId;
    }

    if (!$dara.isNull(request.syncMembers)) {
      body["syncMembers"] = request.syncMembers;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncOrgStructure",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/syncOrgStructure`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncOrgStructureResponse>(await this.callApi(params, req, runtime), new $_model.SyncOrgStructureResponse({}));
  }

  /**
   * Pushes organization structure synchronization.
   * 
   * @remarks
   * Receives the department tree and member relationships pushed by the client and creates an asynchronous synchronization task.
   *     Processing flow:
   *     1. Validates platformType (only saml, oauth2, and custom are allowed).
   *     2. Validates the data volume limit (departments + members <= 50000).
   *     3. Validates the compatibility between syncMembers and platformType.
   *     4. SAML/OAuth2 scenarios: parses or automatically derives ssoSettingsId.
   *     5. Custom scenario: validates that corpId is registered through createCustomOrg.
   *     6. Delegates task creation to OrgSyncAuthorizedService (includes permission validation).
   *     7. Returns taskId for polling.
   * 
   * @param request - SyncOrgStructureRequest
   * @returns SyncOrgStructureResponse
   */
  async syncOrgStructure(request: $_model.SyncOrgStructureRequest): Promise<$_model.SyncOrgStructureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.syncOrgStructureWithOptions(request, headers, runtime);
  }

  /**
   * Terminates a workflow instance.
   * 
   * @remarks
   * Terminates the current workflow instance.
   * 
   * @param request - TerminateInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TerminateInstanceResponse
   */
  async terminateInstanceWithOptions(request: $_model.TerminateInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TerminateInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TerminateInstance",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/terminateInstance`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TerminateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.TerminateInstanceResponse({}));
  }

  /**
   * Terminates a workflow instance.
   * 
   * @remarks
   * Terminates the current workflow instance.
   * 
   * @param request - TerminateInstanceRequest
   * @returns TerminateInstanceResponse
   */
  async terminateInstance(request: $_model.TerminateInstanceRequest): Promise<$_model.TerminateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.terminateInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Follows or unfollows a specified primary object.
   * 
   * @remarks
   * ## Request description
   * - **Precheck**:
   *   1. When adding a follow: The system checks whether the primary object is already followed to prevent duplicates, and authenticates whether the primary object exists.
   *   2. When unfollowing: This is an idempotent operation. It returns `success=true` regardless of whether the user previously followed the object.
   * - **Security**: Supports three authentication methods: AK, BearerToken, and APP.
   * - **Request frequency limit**: You can send a maximum of 100 requests per second.
   * - **Response logging**: Enables the response log record feature.
   * - **Tenant relevance**: This API is associated with a specific tenant and uses the tenant ID of the user who invokes the API by default.
   * - **Operation type**: Write operation.
   * - **Backend service**: Requests are forwarded to an internal service for processing with a timeout of 3 seconds.
   * 
   * @param tmpReq - TogglePrimaryObjectFavoriteRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TogglePrimaryObjectFavoriteResponse
   */
  async togglePrimaryObjectFavoriteWithOptions(tmpReq: $_model.TogglePrimaryObjectFavoriteRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TogglePrimaryObjectFavoriteResponse> {
    tmpReq.validate();
    let request = new $_model.TogglePrimaryObjectFavoriteShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.objectIds)) {
      request.objectIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.objectIds, "objectIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.objectIdsShrink)) {
      body["objectIds"] = request.objectIdsShrink;
    }

    if (!$dara.isNull(request.objectType)) {
      body["objectType"] = request.objectType;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TogglePrimaryObjectFavorite",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/togglePrimaryObjectFavorite`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TogglePrimaryObjectFavoriteResponse>(await this.callApi(params, req, runtime), new $_model.TogglePrimaryObjectFavoriteResponse({}));
  }

  /**
   * Follows or unfollows a specified primary object.
   * 
   * @remarks
   * ## Request description
   * - **Precheck**:
   *   1. When adding a follow: The system checks whether the primary object is already followed to prevent duplicates, and authenticates whether the primary object exists.
   *   2. When unfollowing: This is an idempotent operation. It returns `success=true` regardless of whether the user previously followed the object.
   * - **Security**: Supports three authentication methods: AK, BearerToken, and APP.
   * - **Request frequency limit**: You can send a maximum of 100 requests per second.
   * - **Response logging**: Enables the response log record feature.
   * - **Tenant relevance**: This API is associated with a specific tenant and uses the tenant ID of the user who invokes the API by default.
   * - **Operation type**: Write operation.
   * - **Backend service**: Requests are forwarded to an internal service for processing with a timeout of 3 seconds.
   * 
   * @param request - TogglePrimaryObjectFavoriteRequest
   * @returns TogglePrimaryObjectFavoriteResponse
   */
  async togglePrimaryObjectFavorite(request: $_model.TogglePrimaryObjectFavoriteRequest): Promise<$_model.TogglePrimaryObjectFavoriteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.togglePrimaryObjectFavoriteWithOptions(request, headers, runtime);
  }

  /**
   * Transcribes speech to text.
   * 
   * @remarks
   * ## Request description
   * This API is used for automatic speech recognition (ASR) and adopts the **file transfer upload** mode (`fileTransfer`). Audio files are not transmitted through the request body of this API. Instead, they are first uploaded to Object Storage Service (OSS), and then the OSS URL is passed to the backend through the `FileUrl` request parameter. The backend retrieves the audio bytes from the URL and calls the ASR model to transcribe the audio into text.
   * ### Call methods
   * - **Recommended**: Use the `TranscribeChatVoiceAdvance` method generated by the SDK and pass the local audio file stream. The SDK automatically completes the transfer upload and populates the `FileUrl` parameter.
   * - **Direct upload**: Upload the audio file to an OSS URL accessible by the server, and then directly call this API and pass the `FileUrl` parameter.
   * ### Request parameters
   * - **FileUrl**: Required. The OSS URL of the audio file. When you use the Advance method, the SDK automatically populates this parameter. You do not need to manually assign a value.
   * - **FileName**: Required. The original file name, including the extension, such as `meeting.mp3`. The OSS URL generated by the transfer upload does not contain the original file name. The backend determines the audio format based on this parameter, so it must be explicitly passed.
   * - **ContentType**: Optional. The MIME type of the audio, such as `audio/mpeg`. If this parameter is not passed, the format is determined based on the file name extension.
   * - Supported audio formats: MP3, WAV, M4A, MP4, WebM, OGG, OGA, Opus, FLAC, and AMR. Maximum size: 25 MB.
   * ### Response parameters
   * Returns the recognized text content in the `text` field.
   * ### Prerequisites
   * The tenant must have configured a speech recognition model (model_audio_flash). If the model is not configured, the `ERR.Robject.Chat.VoiceAudioNotConfigured` error is returned.
   * 
   * @param request - TranscribeChatVoiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TranscribeChatVoiceResponse
   */
  async transcribeChatVoiceWithOptions(request: $_model.TranscribeChatVoiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TranscribeChatVoiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.fileContentBase64)) {
      body["fileContentBase64"] = request.fileContentBase64;
    }

    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["fileUrl"] = request.fileUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TranscribeChatVoice",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/transcribeChatVoice`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TranscribeChatVoiceResponse>(await this.callApi(params, req, runtime), new $_model.TranscribeChatVoiceResponse({}));
  }

  /**
   * Transcribes speech to text.
   * 
   * @remarks
   * ## Request description
   * This API is used for automatic speech recognition (ASR) and adopts the **file transfer upload** mode (`fileTransfer`). Audio files are not transmitted through the request body of this API. Instead, they are first uploaded to Object Storage Service (OSS), and then the OSS URL is passed to the backend through the `FileUrl` request parameter. The backend retrieves the audio bytes from the URL and calls the ASR model to transcribe the audio into text.
   * ### Call methods
   * - **Recommended**: Use the `TranscribeChatVoiceAdvance` method generated by the SDK and pass the local audio file stream. The SDK automatically completes the transfer upload and populates the `FileUrl` parameter.
   * - **Direct upload**: Upload the audio file to an OSS URL accessible by the server, and then directly call this API and pass the `FileUrl` parameter.
   * ### Request parameters
   * - **FileUrl**: Required. The OSS URL of the audio file. When you use the Advance method, the SDK automatically populates this parameter. You do not need to manually assign a value.
   * - **FileName**: Required. The original file name, including the extension, such as `meeting.mp3`. The OSS URL generated by the transfer upload does not contain the original file name. The backend determines the audio format based on this parameter, so it must be explicitly passed.
   * - **ContentType**: Optional. The MIME type of the audio, such as `audio/mpeg`. If this parameter is not passed, the format is determined based on the file name extension.
   * - Supported audio formats: MP3, WAV, M4A, MP4, WebM, OGG, OGA, Opus, FLAC, and AMR. Maximum size: 25 MB.
   * ### Response parameters
   * Returns the recognized text content in the `text` field.
   * ### Prerequisites
   * The tenant must have configured a speech recognition model (model_audio_flash). If the model is not configured, the `ERR.Robject.Chat.VoiceAudioNotConfigured` error is returned.
   * 
   * @param request - TranscribeChatVoiceRequest
   * @returns TranscribeChatVoiceResponse
   */
  async transcribeChatVoice(request: $_model.TranscribeChatVoiceRequest): Promise<$_model.TranscribeChatVoiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.transcribeChatVoiceWithOptions(request, headers, runtime);
  }

  async transcribeChatVoiceAdvance(request: $_model.TranscribeChatVoiceAdvanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TranscribeChatVoiceResponse> {
    // Step 0: init client
    if ($dara.isNull(this._credential)) {
      throw new $OpenApi.ClientError({
        code: "InvalidCredentials",
        message: "Please set up the credentials correctly. If you are setting them through environment variables, please ensure that ALIBABA_CLOUD_ACCESS_KEY_ID and ALIBABA_CLOUD_ACCESS_KEY_SECRET are set correctly. See https://help.aliyun.com/zh/sdk/developer-reference/configure-the-alibaba-cloud-accesskey-environment-variable-on-linux-macos-and-windows-systems for more details.",
      });
    }

    let credentialModel = await this._credential.getCredential();
    let accessKeyId = credentialModel.accessKeyId;
    let accessKeySecret = credentialModel.accessKeySecret;
    let securityToken = credentialModel.securityToken;
    let credentialType = credentialModel.type;
    let openPlatformEndpoint = this._openPlatformEndpoint;
    if ($dara.isNull(openPlatformEndpoint) || openPlatformEndpoint == "") {
      openPlatformEndpoint = "openplatform.aliyuncs.com";
    }

    if ($dara.isNull(credentialType)) {
      credentialType = "access_key";
    }

    let authConfig = new $OpenApiUtil.Config({
      accessKeyId: accessKeyId,
      accessKeySecret: accessKeySecret,
      securityToken: securityToken,
      type: credentialType,
      endpoint: openPlatformEndpoint,
      protocol: this._protocol,
      regionId: this._regionId,
    });
    let authClient = new OpenApi(authConfig);
    let authRequest = {
      Product: "WinNexo",
      RegionId: this._regionId,
    };
    let authReq = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(authRequest),
    });
    let authParams = new $OpenApiUtil.Params({
      action: "AuthorizeFileUpload",
      version: "2019-12-19",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let authResponse : {[key: string]: any} = { };
    let fileObj = new $dara.FileField({ });
    let ossHeader : {[key: string]: any} = { };
    let tmpBody : {[key: string]: any} = { };
    let useAccelerate : boolean = false;
    let authResponseBody : {[key: string ]: string} = { };
    let transcribeChatVoiceReq = new $_model.TranscribeChatVoiceRequest({ });
    OpenApiUtil.convert(request, transcribeChatVoiceReq);
    if (!$dara.isNull(request.fileUrlObject)) {
      authResponse = await authClient.callApi(authParams, authReq, runtime);
      tmpBody = authResponse["body"];
      useAccelerate = Boolean(tmpBody["UseAccelerate"]);
      authResponseBody = OpenApiUtil.stringifyMapValue(tmpBody);
      fileObj = new $dara.FileField({
        filename: authResponseBody["ObjectKey"],
        content: request.fileUrlObject,
        contentType: "",
      });
      ossHeader = {
        host: authResponseBody["Endpoint"],
        OSSAccessKeyId: authResponseBody["AccessKeyId"],
        policy: authResponseBody["EncodedPolicy"],
        Signature: authResponseBody["Signature"],
        key: authResponseBody["ObjectKey"],
        file: fileObj,
        success_action_status: "201",
      };
      await this._uploadOSSObject(authResponseBody["Bucket"], ossHeader, useAccelerate, runtime);
      transcribeChatVoiceReq.fileUrl = `http://${authResponseBody["Bucket"]}.${authResponseBody["Endpoint"]}/${authResponseBody["ObjectKey"]}`;
    }

    let transcribeChatVoiceResp = await this.transcribeChatVoiceWithOptions(transcribeChatVoiceReq, headers, runtime);
    return transcribeChatVoiceResp;
  }

  /**
   * Transfers a to-do task.
   * 
   * @remarks
   * Transfers a to-do task to specified users. The operator is excluded from the target users, and atomic validation is performed for the entire task.
   * 
   * @param tmpReq - TransferTodoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TransferTodoResponse
   */
  async transferTodoWithOptions(tmpReq: $_model.TransferTodoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TransferTodoResponse> {
    tmpReq.validate();
    let request = new $_model.TransferTodoShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.targetUserIds)) {
      request.targetUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.targetUserIds, "targetUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      body["comment"] = request.comment;
    }

    if (!$dara.isNull(request.targetUserIdsShrink)) {
      body["targetUserIds"] = request.targetUserIdsShrink;
    }

    if (!$dara.isNull(request.todoId)) {
      body["todoId"] = request.todoId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TransferTodo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/transferTodo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TransferTodoResponse>(await this.callApi(params, req, runtime), new $_model.TransferTodoResponse({}));
  }

  /**
   * Transfers a to-do task.
   * 
   * @remarks
   * Transfers a to-do task to specified users. The operator is excluded from the target users, and atomic validation is performed for the entire task.
   * 
   * @param request - TransferTodoRequest
   * @returns TransferTodoResponse
   */
  async transferTodo(request: $_model.TransferTodoRequest): Promise<$_model.TransferTodoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.transferTodoWithOptions(request, headers, runtime);
  }

  /**
   * Updates the authorization mode of usage permissions for a digital employee.
   * 
   * @remarks
   * Switches the authorization mode of usage permissions for a digital employee.
   * Business logic:
   * 1. Constructs an AuthContext from the identity.
   * 2. Delegates the execution to AgentAuthorizationAuthorizedService.update_auth_mode.
   * 3. Pre-checks: MANAGE permission and agent existence. This is executed by the AuthorizedService layer, which performs authentication before exposing the existence of the agent.
   * 4. SPECIFIED_USERS: Explicit authorization is required for usage.
   * 5. ALL_USERS: All users can use the digital employee without authorization. Management permissions remain unaffected.
   * 
   * @param request - UpdateAgentAuthModeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgentAuthModeResponse
   */
  async updateAgentAuthModeWithOptions(request: $_model.UpdateAgentAuthModeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgentAuthModeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authMode)) {
      body["authMode"] = request.authMode;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAgentAuthMode",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateAgentAuthMode`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgentAuthModeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgentAuthModeResponse({}));
  }

  /**
   * Updates the authorization mode of usage permissions for a digital employee.
   * 
   * @remarks
   * Switches the authorization mode of usage permissions for a digital employee.
   * Business logic:
   * 1. Constructs an AuthContext from the identity.
   * 2. Delegates the execution to AgentAuthorizationAuthorizedService.update_auth_mode.
   * 3. Pre-checks: MANAGE permission and agent existence. This is executed by the AuthorizedService layer, which performs authentication before exposing the existence of the agent.
   * 4. SPECIFIED_USERS: Explicit authorization is required for usage.
   * 5. ALL_USERS: All users can use the digital employee without authorization. Management permissions remain unaffected.
   * 
   * @param request - UpdateAgentAuthModeRequest
   * @returns UpdateAgentAuthModeResponse
   */
  async updateAgentAuthMode(request: $_model.UpdateAgentAuthModeRequest): Promise<$_model.UpdateAgentAuthModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAgentAuthModeWithOptions(request, headers, runtime);
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates a session.
   * 
   * @param request - UpdateChatSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateChatSessionResponse
   */
  async updateChatSessionWithOptions(request: $_model.UpdateChatSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateChatSessionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateChatSession",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateChatSession`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateChatSessionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateChatSessionResponse({}));
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates a session.
   * 
   * @param request - UpdateChatSessionRequest
   * @returns UpdateChatSessionResponse
   */
  async updateChatSession(request: $_model.UpdateChatSessionRequest): Promise<$_model.UpdateChatSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateChatSessionWithOptions(request, headers, runtime);
  }

  /**
   * Updates the basic information of a user\\"s personal directory.
   * 
   * @remarks
   * ## Request description
   * This API operation updates the personal directory information of a specified user, including the name, description, and parent directory. When making a request, ensure that the directory corresponding to the provided directoryId exists and belongs to the current user. Additionally, if the name or path of the directory is changed, the system automatically and recursively updates the paths of all subdirectories to maintain consistency. Note that when adjusting the parent directory, you must ensure the validity of the new parent directory. Specifically, the new parent directory cannot be the directory itself or cause a circular reference.
   * - **Security constraints**: The tenant_id and user_id must be derived from the authenticated identity.
   * - **Permission requirements**: Performing this operation requires the corresponding Resource Access Management (RAM) permissions.
   * - **Request parameters**:
   *   - directoryId: Required. The unique identifier of the directory to be updated.
   *   - name: Optional. The new name of the directory.
   *   - description: Optional. The new description of the directory.
   *   - parentId: Optional. The ID of the new parent directory.
   *   - path: Optional. If specified, the paths of the current directory and all its subdirectories are updated in a cascading manner.
   * 
   * @param request - UpdateDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDirectoryResponse
   */
  async updateDirectoryWithOptions(request: $_model.UpdateDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.parentId)) {
      body["parentId"] = request.parentId;
    }

    if (!$dara.isNull(request.path)) {
      body["path"] = request.path;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDirectoryResponse({}));
  }

  /**
   * Updates the basic information of a user\\"s personal directory.
   * 
   * @remarks
   * ## Request description
   * This API operation updates the personal directory information of a specified user, including the name, description, and parent directory. When making a request, ensure that the directory corresponding to the provided directoryId exists and belongs to the current user. Additionally, if the name or path of the directory is changed, the system automatically and recursively updates the paths of all subdirectories to maintain consistency. Note that when adjusting the parent directory, you must ensure the validity of the new parent directory. Specifically, the new parent directory cannot be the directory itself or cause a circular reference.
   * - **Security constraints**: The tenant_id and user_id must be derived from the authenticated identity.
   * - **Permission requirements**: Performing this operation requires the corresponding Resource Access Management (RAM) permissions.
   * - **Request parameters**:
   *   - directoryId: Required. The unique identifier of the directory to be updated.
   *   - name: Optional. The new name of the directory.
   *   - description: Optional. The new description of the directory.
   *   - parentId: Optional. The ID of the new parent directory.
   *   - path: Optional. If specified, the paths of the current directory and all its subdirectories are updated in a cascading manner.
   * 
   * @param request - UpdateDirectoryRequest
   * @returns UpdateDirectoryResponse
   */
  async updateDirectory(request: $_model.UpdateDirectoryRequest): Promise<$_model.UpdateDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Updates the basic information of a semantic graph.
   * 
   * @remarks
   * Quickly updates the metadata (displayName or businessProfile) of a graph and synchronously updates the active record.
   *     You must specify at least one of displayName and businessProfile. Otherwise, the ERR.GraphSchema.QuickUpdateNoFieldsToUpdate error is returned.
   *     Error codes:
   *     - ERR.GraphSchema.QuickUpdateNoFieldsToUpdate: No updatable fields are specified.
   *     - ERR.GraphSchema.GraphNameInvalid: The graph name is invalid.
   *     - ERR.GraphSchema.GraphSchemaNotFound: The graph does not exist.
   *     - ERR.GraphSchema.DisplayNameInvalid: The display name is invalid or duplicate.
   * 
   * @param request - UpdateGraphInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGraphInfoResponse
   */
  async updateGraphInfoWithOptions(request: $_model.UpdateGraphInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGraphInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessProfile)) {
      body["businessProfile"] = request.businessProfile;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.graphName)) {
      body["graphName"] = request.graphName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGraphInfo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateGraphInfo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGraphInfoResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGraphInfoResponse({}));
  }

  /**
   * Updates the basic information of a semantic graph.
   * 
   * @remarks
   * Quickly updates the metadata (displayName or businessProfile) of a graph and synchronously updates the active record.
   *     You must specify at least one of displayName and businessProfile. Otherwise, the ERR.GraphSchema.QuickUpdateNoFieldsToUpdate error is returned.
   *     Error codes:
   *     - ERR.GraphSchema.QuickUpdateNoFieldsToUpdate: No updatable fields are specified.
   *     - ERR.GraphSchema.GraphNameInvalid: The graph name is invalid.
   *     - ERR.GraphSchema.GraphSchemaNotFound: The graph does not exist.
   *     - ERR.GraphSchema.DisplayNameInvalid: The display name is invalid or duplicate.
   * 
   * @param request - UpdateGraphInfoRequest
   * @returns UpdateGraphInfoResponse
   */
  async updateGraphInfo(request: $_model.UpdateGraphInfoRequest): Promise<$_model.UpdateGraphInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGraphInfoWithOptions(request, headers, runtime);
  }

  /**
   * Modifies a material directory in a collaboration workspace.
   * 
   * @remarks
   * Only the folder creator or a workspace administrator with storage management permissions who is an active member can modify the folder. Internal root folders and referenced folders cannot be modified. An empty character string clears the description, while null or an omitted value leaves it unchanged. At least one of the name or description parameters must be non-null.
   * 
   * @param request - UpdateGroupDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGroupDirectoryResponse
   */
  async updateGroupDirectoryWithOptions(request: $_model.UpdateGroupDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGroupDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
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
      action: "UpdateGroupDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateGroupDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGroupDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGroupDirectoryResponse({}));
  }

  /**
   * Modifies a material directory in a collaboration workspace.
   * 
   * @remarks
   * Only the folder creator or a workspace administrator with storage management permissions who is an active member can modify the folder. Internal root folders and referenced folders cannot be modified. An empty character string clears the description, while null or an omitted value leaves it unchanged. At least one of the name or description parameters must be non-null.
   * 
   * @param request - UpdateGroupDirectoryRequest
   * @returns UpdateGroupDirectoryResponse
   */
  async updateGroupDirectory(request: $_model.UpdateGroupDirectoryRequest): Promise<$_model.UpdateGroupDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGroupDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Modifies the body of a collaboration workspace material.
   * 
   * @remarks
   * Valid members who are the creator or workspace administrators with storage management permissions can edit physical materials. References are read-only. TEXT and local txt/md formats are generally supported. Leading and trailing whitespaces are removed from TEXT. Existing materials with skip_parse continue to follow the parsing exemption and local file name extension rules.
   * 
   * @param request - UpdateGroupSourceContentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGroupSourceContentResponse
   */
  async updateGroupSourceContentWithOptions(request: $_model.UpdateGroupSourceContentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGroupSourceContentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGroupSourceContent",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateGroupSourceContent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGroupSourceContentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGroupSourceContentResponse({}));
  }

  /**
   * Modifies the body of a collaboration workspace material.
   * 
   * @remarks
   * Valid members who are the creator or workspace administrators with storage management permissions can edit physical materials. References are read-only. TEXT and local txt/md formats are generally supported. Leading and trailing whitespaces are removed from TEXT. Existing materials with skip_parse continue to follow the parsing exemption and local file name extension rules.
   * 
   * @param request - UpdateGroupSourceContentRequest
   * @returns UpdateGroupSourceContentResponse
   */
  async updateGroupSourceContent(request: $_model.UpdateGroupSourceContentRequest): Promise<$_model.UpdateGroupSourceContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateGroupSourceContentWithOptions(request, headers, runtime);
  }

  /**
   * Updates the information of a specified enterprise knowledge base directory, including the name, description, and parent directory.
   * 
   * @remarks
   * ## Operation description
   * - This operation modifies a directory in the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` permission to call this operation.
   * - The tenantId parameter is optional. If you do not specify this parameter, the tenant ID of the caller is used by default.
   * - You must specify the directoryId of the directory to be modified. The name, description, and parentDirectoryId parameters are optional. If you do not specify these parameters, the corresponding fields remain unchanged.
   * - If you specify a new parentDirectoryId, the system checks whether the new parent directory belongs to the current tenant and whether the change causes circular references.
   * - For security, this operation supports multiple authentication methods, such as AK, BearerToken, and APP. It also supports Resource Access Management (RAM) permission control and operation auditing.
   * 
   * @param request - UpdateKnowledgeBaseDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKnowledgeBaseDirectoryResponse
   */
  async updateKnowledgeBaseDirectoryWithOptions(request: $_model.UpdateKnowledgeBaseDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKnowledgeBaseDirectoryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.parentDirectoryId)) {
      body["parentDirectoryId"] = request.parentDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKnowledgeBaseDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateKnowledgeBaseDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKnowledgeBaseDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKnowledgeBaseDirectoryResponse({}));
  }

  /**
   * Updates the information of a specified enterprise knowledge base directory, including the name, description, and parent directory.
   * 
   * @remarks
   * ## Operation description
   * - This operation modifies a directory in the enterprise knowledge base.
   * - You must have the `DEVELOPMENT_KB_MANAGE` permission to call this operation.
   * - The tenantId parameter is optional. If you do not specify this parameter, the tenant ID of the caller is used by default.
   * - You must specify the directoryId of the directory to be modified. The name, description, and parentDirectoryId parameters are optional. If you do not specify these parameters, the corresponding fields remain unchanged.
   * - If you specify a new parentDirectoryId, the system checks whether the new parent directory belongs to the current tenant and whether the change causes circular references.
   * - For security, this operation supports multiple authentication methods, such as AK, BearerToken, and APP. It also supports Resource Access Management (RAM) permission control and operation auditing.
   * 
   * @param request - UpdateKnowledgeBaseDirectoryRequest
   * @returns UpdateKnowledgeBaseDirectoryResponse
   */
  async updateKnowledgeBaseDirectory(request: $_model.UpdateKnowledgeBaseDirectoryRequest): Promise<$_model.UpdateKnowledgeBaseDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateKnowledgeBaseDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Saves the LLM Wiki (OKF) switch and automatic execution schedule for a standard enterprise knowledge base, and returns the saved configuration and task status.
   * 
   * @remarks
   * Requires an active member identity in the current tenant and knowledge base management permissions for the target knowledge base. Invoke GetKnowledgeBaseSmartIndexConfiguration first to obtain the revision, and use expectedRevision to prevent concurrent overwrites. This operation performs a full save. Omitting cronExpression changes the schedule to manual. To retain the original schedule, you must commit both cronExpression and timezone. Switching from disabled to enabled creates a new artifact directory, an asynchronous full build task, and a bill. If the quota pre-check fails, the system will deny the enabling request. Keeping it enabled only updates the schedule and does not proactively trigger new builds. You cannot toggle the switch when you execute the task. If artifacts exist when disabled, asynchronous cleanup is initiated, and you cannot re-enable it until cleanup is complete. A successful save does not indicate that the build or billing is complete. The revision increments by 1 after each successful save. In case of a timeout, read the actual result first and do not blindly replay requests with old versions.
   * 
   * @param request - UpdateKnowledgeBaseSmartIndexConfigurationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKnowledgeBaseSmartIndexConfigurationResponse
   */
  async updateKnowledgeBaseSmartIndexConfigurationWithOptions(request: $_model.UpdateKnowledgeBaseSmartIndexConfigurationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKnowledgeBaseSmartIndexConfigurationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cronExpression)) {
      body["cronExpression"] = request.cronExpression;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.expectedRevision)) {
      body["expectedRevision"] = request.expectedRevision;
    }

    if (!$dara.isNull(request.timezone)) {
      body["timezone"] = request.timezone;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKnowledgeBaseSmartIndexConfiguration",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateKnowledgeBaseSmartIndexConfiguration`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKnowledgeBaseSmartIndexConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKnowledgeBaseSmartIndexConfigurationResponse({}));
  }

  /**
   * Saves the LLM Wiki (OKF) switch and automatic execution schedule for a standard enterprise knowledge base, and returns the saved configuration and task status.
   * 
   * @remarks
   * Requires an active member identity in the current tenant and knowledge base management permissions for the target knowledge base. Invoke GetKnowledgeBaseSmartIndexConfiguration first to obtain the revision, and use expectedRevision to prevent concurrent overwrites. This operation performs a full save. Omitting cronExpression changes the schedule to manual. To retain the original schedule, you must commit both cronExpression and timezone. Switching from disabled to enabled creates a new artifact directory, an asynchronous full build task, and a bill. If the quota pre-check fails, the system will deny the enabling request. Keeping it enabled only updates the schedule and does not proactively trigger new builds. You cannot toggle the switch when you execute the task. If artifacts exist when disabled, asynchronous cleanup is initiated, and you cannot re-enable it until cleanup is complete. A successful save does not indicate that the build or billing is complete. The revision increments by 1 after each successful save. In case of a timeout, read the actual result first and do not blindly replay requests with old versions.
   * 
   * @param request - UpdateKnowledgeBaseSmartIndexConfigurationRequest
   * @returns UpdateKnowledgeBaseSmartIndexConfigurationResponse
   */
  async updateKnowledgeBaseSmartIndexConfiguration(request: $_model.UpdateKnowledgeBaseSmartIndexConfigurationRequest): Promise<$_model.UpdateKnowledgeBaseSmartIndexConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateKnowledgeBaseSmartIndexConfigurationWithOptions(request, headers, runtime);
  }

  /**
   * Updates the content of a resource in a self-managed enterprise knowledge base and triggers re-parsing.
   * 
   * @remarks
   * ## Request description
   * This operation allows you to update the content of a specified data source in an enterprise knowledge base and choose whether to wait synchronously for the parsing to complete. By setting the `forceSync` parameter, you can control whether the parsing process is executed synchronously or asynchronously. The default value is asynchronous processing.
   * - **Note**: When the `content` field is an empty string, the original content is cleared.
   * - **Permission requirements**: To call this operation, you must have the corresponding RAM operation permissions (`winnexo:UpdateKnowledgeBaseSourceContent`).
   * 
   * @param request - UpdateKnowledgeBaseSourceContentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKnowledgeBaseSourceContentResponse
   */
  async updateKnowledgeBaseSourceContentWithOptions(request: $_model.UpdateKnowledgeBaseSourceContentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKnowledgeBaseSourceContentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKnowledgeBaseSourceContent",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateKnowledgeBaseSourceContent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKnowledgeBaseSourceContentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKnowledgeBaseSourceContentResponse({}));
  }

  /**
   * Updates the content of a resource in a self-managed enterprise knowledge base and triggers re-parsing.
   * 
   * @remarks
   * ## Request description
   * This operation allows you to update the content of a specified data source in an enterprise knowledge base and choose whether to wait synchronously for the parsing to complete. By setting the `forceSync` parameter, you can control whether the parsing process is executed synchronously or asynchronously. The default value is asynchronous processing.
   * - **Note**: When the `content` field is an empty string, the original content is cleared.
   * - **Permission requirements**: To call this operation, you must have the corresponding RAM operation permissions (`winnexo:UpdateKnowledgeBaseSourceContent`).
   * 
   * @param request - UpdateKnowledgeBaseSourceContentRequest
   * @returns UpdateKnowledgeBaseSourceContentResponse
   */
  async updateKnowledgeBaseSourceContent(request: $_model.UpdateKnowledgeBaseSourceContentRequest): Promise<$_model.UpdateKnowledgeBaseSourceContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateKnowledgeBaseSourceContentWithOptions(request, headers, runtime);
  }

  /**
   * Updates the resource tags of a specified data source in an enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation updates the tags of a specific data source in an enterprise knowledge base.
   * - You must have knowledge base management permissions to call this operation.
   * - The `sourceTags` parameter accepts a list of JSON strings, such as `["tagA", "tagB"]`. If you pass `null`, all existing tags are cleared.
   * - The update operation only affects the `sourceTags` and `gmt_modified` fields and does not trigger the `process_source` process.
   * - If the specified data source does not exist, the `ERR.Robject.Source.NotFound` error is thrown.
   * - This operation supports authentication through AK, BearerToken, or APP.
   * - When calling this operation, ensure that `tenant_id` and `user_id` are derived from valid authentication identity information.
   * 
   * @param request - UpdateKnowledgeBaseSourceTagsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKnowledgeBaseSourceTagsResponse
   */
  async updateKnowledgeBaseSourceTagsWithOptions(request: $_model.UpdateKnowledgeBaseSourceTagsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKnowledgeBaseSourceTagsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.sourceTags)) {
      body["sourceTags"] = request.sourceTags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKnowledgeBaseSourceTags",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateKnowledgeBaseSourceTags`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKnowledgeBaseSourceTagsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKnowledgeBaseSourceTagsResponse({}));
  }

  /**
   * Updates the resource tags of a specified data source in an enterprise knowledge base.
   * 
   * @remarks
   * ## Request description
   * - This operation updates the tags of a specific data source in an enterprise knowledge base.
   * - You must have knowledge base management permissions to call this operation.
   * - The `sourceTags` parameter accepts a list of JSON strings, such as `["tagA", "tagB"]`. If you pass `null`, all existing tags are cleared.
   * - The update operation only affects the `sourceTags` and `gmt_modified` fields and does not trigger the `process_source` process.
   * - If the specified data source does not exist, the `ERR.Robject.Source.NotFound` error is thrown.
   * - This operation supports authentication through AK, BearerToken, or APP.
   * - When calling this operation, ensure that `tenant_id` and `user_id` are derived from valid authentication identity information.
   * 
   * @param request - UpdateKnowledgeBaseSourceTagsRequest
   * @returns UpdateKnowledgeBaseSourceTagsResponse
   */
  async updateKnowledgeBaseSourceTags(request: $_model.UpdateKnowledgeBaseSourceTagsRequest): Promise<$_model.UpdateKnowledgeBaseSourceTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateKnowledgeBaseSourceTagsWithOptions(request, headers, runtime);
  }

  /**
   * Updates the automatic memory collection toggle.
   * 
   * @remarks
   * Manages personal or specified writing collaboration workspace memory based on the authenticated user. In workspace mode, the permissions of active members are inherited.
   * 
   * @param request - UpdateMemoryAutoExtractionSwitchRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryAutoExtractionSwitchResponse
   */
  async updateMemoryAutoExtractionSwitchWithOptions(request: $_model.UpdateMemoryAutoExtractionSwitchRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryAutoExtractionSwitchResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clearExisting)) {
      body["clearExisting"] = request.clearExisting;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.groupId)) {
      body["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.ownerType)) {
      body["ownerType"] = request.ownerType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemoryAutoExtractionSwitch",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateMemoryAutoExtractionSwitch`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryAutoExtractionSwitchResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryAutoExtractionSwitchResponse({}));
  }

  /**
   * Updates the automatic memory collection toggle.
   * 
   * @remarks
   * Manages personal or specified writing collaboration workspace memory based on the authenticated user. In workspace mode, the permissions of active members are inherited.
   * 
   * @param request - UpdateMemoryAutoExtractionSwitchRequest
   * @returns UpdateMemoryAutoExtractionSwitchResponse
   */
  async updateMemoryAutoExtractionSwitch(request: $_model.UpdateMemoryAutoExtractionSwitchRequest): Promise<$_model.UpdateMemoryAutoExtractionSwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMemoryAutoExtractionSwitchWithOptions(request, headers, runtime);
  }

  /**
   * Updates a scheduled task.
   * 
   * @remarks
   * Updates a scheduled task.
   * 
   * @param tmpReq - UpdateScheduledTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateScheduledTaskResponse
   */
  async updateScheduledTaskWithOptions(tmpReq: $_model.UpdateScheduledTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateScheduledTaskResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateScheduledTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.description)) {
      request.descriptionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.description, "description", "json");
    }

    if (!$dara.isNull(tmpReq.digitalEmployeeName)) {
      request.digitalEmployeeNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.digitalEmployeeName, "digitalEmployeeName", "json");
    }

    if (!$dara.isNull(tmpReq.segments)) {
      request.segmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.segments, "segments", "json");
    }

    if (!$dara.isNull(tmpReq.taskDetail)) {
      request.taskDetailShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskDetail, "taskDetail", "json");
    }

    if (!$dara.isNull(tmpReq.triggerConfig)) {
      request.triggerConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.triggerConfig, "triggerConfig", "json");
    }

    if (!$dara.isNull(tmpReq.visibleMemberUserIds)) {
      request.visibleMemberUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.visibleMemberUserIds, "visibleMemberUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoPreference)) {
      body["autoPreference"] = request.autoPreference;
    }

    if (!$dara.isNull(request.descriptionShrink)) {
      body["description"] = request.descriptionShrink;
    }

    if (!$dara.isNull(request.digitalEmployeeNameShrink)) {
      body["digitalEmployeeName"] = request.digitalEmployeeNameShrink;
    }

    if (!$dara.isNull(request.isOpen)) {
      body["isOpen"] = request.isOpen;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.outputMode)) {
      body["outputMode"] = request.outputMode;
    }

    if (!$dara.isNull(request.segmentsShrink)) {
      body["segments"] = request.segmentsShrink;
    }

    if (!$dara.isNull(request.taskDetailShrink)) {
      body["taskDetail"] = request.taskDetailShrink;
    }

    if (!$dara.isNull(request.taskId)) {
      body["taskId"] = request.taskId;
    }

    if (!$dara.isNull(request.triggerConfigShrink)) {
      body["triggerConfig"] = request.triggerConfigShrink;
    }

    if (!$dara.isNull(request.visibility)) {
      body["visibility"] = request.visibility;
    }

    if (!$dara.isNull(request.visibleMemberUserIdsShrink)) {
      body["visibleMemberUserIds"] = request.visibleMemberUserIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateScheduledTask",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateScheduledTask`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateScheduledTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateScheduledTaskResponse({}));
  }

  /**
   * Updates a scheduled task.
   * 
   * @remarks
   * Updates a scheduled task.
   * 
   * @param request - UpdateScheduledTaskRequest
   * @returns UpdateScheduledTaskResponse
   */
  async updateScheduledTask(request: $_model.UpdateScheduledTaskRequest): Promise<$_model.UpdateScheduledTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateScheduledTaskWithOptions(request, headers, runtime);
  }

  /**
   * Updates the sharing status, scope, or output link.
   * 
   * @remarks
   * Updates the sharing status and scope of a session or output item. Only output items support refreshing the sharing link. For session targets, use sessionId. For output targets, use outputItemId or a combination of sessionId and outputItemName.
   * 
   * @param tmpReq - UpdateShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateShareResponse
   */
  async updateShareWithOptions(tmpReq: $_model.UpdateShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateShareResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateShareShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.shareUserGroupIds)) {
      request.shareUserGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.shareUserGroupIds, "shareUserGroupIds", "json");
    }

    if (!$dara.isNull(tmpReq.shareUserIds)) {
      request.shareUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.shareUserIds, "shareUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.outputItemId)) {
      body["outputItemId"] = request.outputItemId;
    }

    if (!$dara.isNull(request.outputItemName)) {
      body["outputItemName"] = request.outputItemName;
    }

    if (!$dara.isNull(request.refreshShareLink)) {
      body["refreshShareLink"] = request.refreshShareLink;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["sessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.shareAccessType)) {
      body["shareAccessType"] = request.shareAccessType;
    }

    if (!$dara.isNull(request.shareEnabled)) {
      body["shareEnabled"] = request.shareEnabled;
    }

    if (!$dara.isNull(request.shareUserGroupIdsShrink)) {
      body["shareUserGroupIds"] = request.shareUserGroupIdsShrink;
    }

    if (!$dara.isNull(request.shareUserIdsShrink)) {
      body["shareUserIds"] = request.shareUserIdsShrink;
    }

    if (!$dara.isNull(request.targetType)) {
      body["targetType"] = request.targetType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateShare",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateShare`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateShareResponse>(await this.callApi(params, req, runtime), new $_model.UpdateShareResponse({}));
  }

  /**
   * Updates the sharing status, scope, or output link.
   * 
   * @remarks
   * Updates the sharing status and scope of a session or output item. Only output items support refreshing the sharing link. For session targets, use sessionId. For output targets, use outputItemId or a combination of sessionId and outputItemName.
   * 
   * @param request - UpdateShareRequest
   * @returns UpdateShareResponse
   */
  async updateShare(request: $_model.UpdateShareRequest): Promise<$_model.UpdateShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateShareWithOptions(request, headers, runtime);
  }

  /**
   * Updates the content of an editable data source within a tenant and triggers re-parsing.
   * 
   * @remarks
   * ## Request description
   * - This API updates the content of a specified data source within a tenant and triggers synchronous or asynchronous re-parsing of the data source as needed.
   * - `tenant_id` and `user_id` are used only for authentication and do not participate in actual business logic processing.
   * - When the provided content is an empty string, the system performs the operation according to the existing service contract.
   * - If the specified data source does not exist, a standard NotFound error is returned. Other exceptions are handled by the global exception chain.
   * - You can set the `forceSync` parameter to specify whether to wait for the parsing process to complete. By default, the task is enqueued asynchronously.
   * 
   * @param request - UpdateSourceContentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSourceContentResponse
   */
  async updateSourceContentWithOptions(request: $_model.UpdateSourceContentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSourceContentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.forceSync)) {
      body["forceSync"] = request.forceSync;
    }

    if (!$dara.isNull(request.sourceId)) {
      body["sourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSourceContent",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateSourceContent`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSourceContentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSourceContentResponse({}));
  }

  /**
   * Updates the content of an editable data source within a tenant and triggers re-parsing.
   * 
   * @remarks
   * ## Request description
   * - This API updates the content of a specified data source within a tenant and triggers synchronous or asynchronous re-parsing of the data source as needed.
   * - `tenant_id` and `user_id` are used only for authentication and do not participate in actual business logic processing.
   * - When the provided content is an empty string, the system performs the operation according to the existing service contract.
   * - If the specified data source does not exist, a standard NotFound error is returned. Other exceptions are handled by the global exception chain.
   * - You can set the `forceSync` parameter to specify whether to wait for the parsing process to complete. By default, the task is enqueued asynchronously.
   * 
   * @param request - UpdateSourceContentRequest
   * @returns UpdateSourceContentResponse
   */
  async updateSourceContent(request: $_model.UpdateSourceContentRequest): Promise<$_model.UpdateSourceContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSourceContentWithOptions(request, headers, runtime);
  }

  /**
   * Updates the directory information of an enterprise knowledge base and modifies the digital employee association and AI version summary configurations for a standard enterprise root directory.
   * 
   * @remarks
   * Requires management permissions on the target knowledge base. For a standard enterprise root directory, directory information, digital employee associations, and version summaries can be saved simultaneously. If validation or writing fails, the entire operation is rolled back. When modifying configurations, you cannot pass a non-null parentId to move the directory to a subdirectory. Omitted or null configuration fields retain their original values. false and empty arrays are treated as explicit configuration values. Smart indexes are saved separately by calling UpdateKnowledgeBaseSmartIndexConfiguration. The two calls do not form a cross-API transaction.
   * 
   * @param tmpReq - UpdateTenantDirectoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTenantDirectoryResponse
   */
  async updateTenantDirectoryWithOptions(tmpReq: $_model.UpdateTenantDirectoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTenantDirectoryResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateTenantDirectoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.operatingObjectNames)) {
      request.operatingObjectNamesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.operatingObjectNames, "operatingObjectNames", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.changeRecordEnabled)) {
      body["changeRecordEnabled"] = request.changeRecordEnabled;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.directoryId)) {
      body["directoryId"] = request.directoryId;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.ooVisibilityMode)) {
      body["ooVisibilityMode"] = request.ooVisibilityMode;
    }

    if (!$dara.isNull(request.operatingObjectNamesShrink)) {
      body["operatingObjectNames"] = request.operatingObjectNamesShrink;
    }

    if (!$dara.isNull(request.parentId)) {
      body["parentId"] = request.parentId;
    }

    if (!$dara.isNull(request.path)) {
      body["path"] = request.path;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTenantDirectory",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateTenantDirectory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTenantDirectoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTenantDirectoryResponse({}));
  }

  /**
   * Updates the directory information of an enterprise knowledge base and modifies the digital employee association and AI version summary configurations for a standard enterprise root directory.
   * 
   * @remarks
   * Requires management permissions on the target knowledge base. For a standard enterprise root directory, directory information, digital employee associations, and version summaries can be saved simultaneously. If validation or writing fails, the entire operation is rolled back. When modifying configurations, you cannot pass a non-null parentId to move the directory to a subdirectory. Omitted or null configuration fields retain their original values. false and empty arrays are treated as explicit configuration values. Smart indexes are saved separately by calling UpdateKnowledgeBaseSmartIndexConfiguration. The two calls do not form a cross-API transaction.
   * 
   * @param request - UpdateTenantDirectoryRequest
   * @returns UpdateTenantDirectoryResponse
   */
  async updateTenantDirectory(request: $_model.UpdateTenantDirectoryRequest): Promise<$_model.UpdateTenantDirectoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTenantDirectoryWithOptions(request, headers, runtime);
  }

  /**
   * Modifies user information, including enabling or disabling the user.
   * 
   * @remarks
   * Modifies user information.
   *     Workflow:
   *     1. Parse roleCodes into role_ids.
   *     2. If isActive changes, switch the status first, including protection for the last super administrator.
   *     3. Call update_tenant_member to modify other fields such as displayName, roleCodes, and userGroupIds.
   *     4. Return HTTP 200 if all steps succeed.
   *     Execution sequence:
   *     - The isActive status change is written before other fields. The two steps are not in the same transaction.
   *     - If validation fails, such as protection for the last super administrator, an exception is thrown and subsequent steps are not executed.
   *     - If the isActive change is persisted to the database but a subsequent step throws an exception, the isActive change is not rolled back.
   * 
   * @param tmpReq - UpdateUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserResponse
   */
  async updateUserWithOptions(tmpReq: $_model.UpdateUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateUserShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.roleCodes)) {
      request.roleCodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.roleCodes, "roleCodes", "json");
    }

    if (!$dara.isNull(tmpReq.userGroupIds)) {
      request.userGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userGroupIds, "userGroupIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.isActive)) {
      body["isActive"] = request.isActive;
    }

    if (!$dara.isNull(request.roleCodesShrink)) {
      body["roleCodes"] = request.roleCodesShrink;
    }

    if (!$dara.isNull(request.userGroupIdsShrink)) {
      body["userGroupIds"] = request.userGroupIdsShrink;
    }

    if (!$dara.isNull(request.wnUserId)) {
      body["wnUserId"] = request.wnUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUser",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateUser`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserResponse({}));
  }

  /**
   * Modifies user information, including enabling or disabling the user.
   * 
   * @remarks
   * Modifies user information.
   *     Workflow:
   *     1. Parse roleCodes into role_ids.
   *     2. If isActive changes, switch the status first, including protection for the last super administrator.
   *     3. Call update_tenant_member to modify other fields such as displayName, roleCodes, and userGroupIds.
   *     4. Return HTTP 200 if all steps succeed.
   *     Execution sequence:
   *     - The isActive status change is written before other fields. The two steps are not in the same transaction.
   *     - If validation fails, such as protection for the last super administrator, an exception is thrown and subsequent steps are not executed.
   *     - If the isActive change is persisted to the database but a subsequent step throws an exception, the isActive change is not rolled back.
   * 
   * @param request - UpdateUserRequest
   * @returns UpdateUserResponse
   */
  async updateUser(request: $_model.UpdateUserRequest): Promise<$_model.UpdateUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateUserWithOptions(request, headers, runtime);
  }

  /**
   * Updates the name, description, and parent relationship of a specified user group.
   * 
   * @remarks
   * ## Request description
   * This operation atomically updates the information of a user group, including but not limited to the user group name, description, and its position in the organizational structure (by setting a new parent user group ID or moving it to the root node). Note that when attempting to move a user group to the root node, you must not provide a non-null `parentId` value at the same time. Additionally, if you do not want to modify certain fields such as `userGroupName` or `description`, you can omit these parameters.
   * 
   * @param request - UpdateUserGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserGroupResponse
   */
  async updateUserGroupWithOptions(request: $_model.UpdateUserGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.moveToRoot)) {
      body["moveToRoot"] = request.moveToRoot;
    }

    if (!$dara.isNull(request.parentId)) {
      body["parentId"] = request.parentId;
    }

    if (!$dara.isNull(request.userGroupId)) {
      body["userGroupId"] = request.userGroupId;
    }

    if (!$dara.isNull(request.userGroupName)) {
      body["userGroupName"] = request.userGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserGroup",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateUserGroup`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserGroupResponse({}));
  }

  /**
   * Updates the name, description, and parent relationship of a specified user group.
   * 
   * @remarks
   * ## Request description
   * This operation atomically updates the information of a user group, including but not limited to the user group name, description, and its position in the organizational structure (by setting a new parent user group ID or moving it to the root node). Note that when attempting to move a user group to the root node, you must not provide a non-null `parentId` value at the same time. Additionally, if you do not want to modify certain fields such as `userGroupName` or `description`, you can omit these parameters.
   * 
   * @param request - UpdateUserGroupRequest
   * @returns UpdateUserGroupResponse
   */
  async updateUserGroup(request: $_model.UpdateUserGroupRequest): Promise<$_model.UpdateUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateUserGroupWithOptions(request, headers, runtime);
  }

  /**
   * Updates specific fields of the current user information and returns the complete user information.
   * 
   * @remarks
   * ## Request description
   * - This API allows callers to update some or all optional fields of a specified user. Fields that are not provided retain their original values.
   * - You can specify the tenant ID by using the tenantId parameter. If this parameter is omitted, the default tenant of the caller is used.
   * - After a successful update, the response body contains the complete user information object.
   * - This API requires authentication and supports three security schemes: AK, BearerToken, and APP.
   * - The API consumes JSON format and is available only over HTTPS.
   * - Note: The profileRoleInfo field is valid only when the user role is set to Others. It is used to describe the specific role information of the user.
   * 
   * @param request - UpdateUserInfoRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserInfoResponse
   */
  async updateUserInfoWithOptions(request: $_model.UpdateUserInfoRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserInfoResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.avatar)) {
      body["avatar"] = request.avatar;
    }

    if (!$dara.isNull(request.languagePreference)) {
      body["languagePreference"] = request.languagePreference;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.offering)) {
      body["offering"] = request.offering;
    }

    if (!$dara.isNull(request.profileRoleInfo)) {
      body["profileRoleInfo"] = request.profileRoleInfo;
    }

    if (!$dara.isNull(request.selfIntroduction)) {
      body["selfIntroduction"] = request.selfIntroduction;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserInfo",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateUserInfo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserInfoResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserInfoResponse({}));
  }

  /**
   * Updates specific fields of the current user information and returns the complete user information.
   * 
   * @remarks
   * ## Request description
   * - This API allows callers to update some or all optional fields of a specified user. Fields that are not provided retain their original values.
   * - You can specify the tenant ID by using the tenantId parameter. If this parameter is omitted, the default tenant of the caller is used.
   * - After a successful update, the response body contains the complete user information object.
   * - This API requires authentication and supports three security schemes: AK, BearerToken, and APP.
   * - The API consumes JSON format and is available only over HTTPS.
   * - Note: The profileRoleInfo field is valid only when the user role is set to Others. It is used to describe the specific role information of the user.
   * 
   * @param request - UpdateUserInfoRequest
   * @returns UpdateUserInfoResponse
   */
  async updateUserInfo(request: $_model.UpdateUserInfoRequest): Promise<$_model.UpdateUserInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateUserInfoWithOptions(request, headers, runtime);
  }

  /**
   * Updates a work item using optimistic versioning. If workflowTemplateIds is not specified, the existing bindings are retained.
   * 
   * @remarks
   * Updates a work item using optimistic versioning. If workflowTemplateIds is not specified, the existing bindings are retained.
   * 
   * @param tmpReq - UpdateWorkItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWorkItemResponse
   */
  async updateWorkItemWithOptions(tmpReq: $_model.UpdateWorkItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWorkItemResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateWorkItemShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.attachments)) {
      request.attachmentsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.attachments, "attachments", "json");
    }

    if (!$dara.isNull(tmpReq.collaboratorUserIds)) {
      request.collaboratorUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.collaboratorUserIds, "collaboratorUserIds", "json");
    }

    if (!$dara.isNull(tmpReq.workflowTemplateIds)) {
      request.workflowTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.workflowTemplateIds, "workflowTemplateIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.acceptanceCriteria)) {
      body["acceptanceCriteria"] = request.acceptanceCriteria;
    }

    if (!$dara.isNull(request.attachmentsShrink)) {
      body["attachments"] = request.attachmentsShrink;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.collaboratorUserIdsShrink)) {
      body["collaboratorUserIds"] = request.collaboratorUserIdsShrink;
    }

    if (!$dara.isNull(request.conversationId)) {
      body["conversationId"] = request.conversationId;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.ownerUserId)) {
      body["ownerUserId"] = request.ownerUserId;
    }

    if (!$dara.isNull(request.priority)) {
      body["priority"] = request.priority;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    if (!$dara.isNull(request.workItemId)) {
      body["workItemId"] = request.workItemId;
    }

    if (!$dara.isNull(request.workflowTemplateIdsShrink)) {
      body["workflowTemplateIds"] = request.workflowTemplateIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWorkItem",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateWorkItem`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWorkItemResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWorkItemResponse({}));
  }

  /**
   * Updates a work item using optimistic versioning. If workflowTemplateIds is not specified, the existing bindings are retained.
   * 
   * @remarks
   * Updates a work item using optimistic versioning. If workflowTemplateIds is not specified, the existing bindings are retained.
   * 
   * @param request - UpdateWorkItemRequest
   * @returns UpdateWorkItemResponse
   */
  async updateWorkItem(request: $_model.UpdateWorkItemRequest): Promise<$_model.UpdateWorkItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateWorkItemWithOptions(request, headers, runtime);
  }

  /**
   * Updates the executor and model configurations of a workflow node.
   * 
   * @param tmpReq - UpdateWorkflowNodeConfigurationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWorkflowNodeConfigurationResponse
   */
  async updateWorkflowNodeConfigurationWithOptions(tmpReq: $_model.UpdateWorkflowNodeConfigurationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWorkflowNodeConfigurationResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateWorkflowNodeConfigurationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.executor)) {
      request.executorShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.executor, "executor", "json");
    }

    if (!$dara.isNull(tmpReq.responsibleUserIds)) {
      request.responsibleUserIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.responsibleUserIds, "responsibleUserIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.executorShrink)) {
      body["executor"] = request.executorShrink;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.nodeId)) {
      body["nodeId"] = request.nodeId;
    }

    if (!$dara.isNull(request.responsibleUserIdsShrink)) {
      body["responsibleUserIds"] = request.responsibleUserIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWorkflowNodeConfiguration",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateWorkflowNodeConfiguration`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWorkflowNodeConfigurationResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWorkflowNodeConfigurationResponse({}));
  }

  /**
   * Updates the executor and model configurations of a workflow node.
   * 
   * @param request - UpdateWorkflowNodeConfigurationRequest
   * @returns UpdateWorkflowNodeConfigurationResponse
   */
  async updateWorkflowNodeConfiguration(request: $_model.UpdateWorkflowNodeConfigurationRequest): Promise<$_model.UpdateWorkflowNodeConfigurationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateWorkflowNodeConfigurationWithOptions(request, headers, runtime);
  }

  /**
   * Updates a workflow template by overwriting it with valid members. The last save takes effect.
   * 
   * @remarks
   * Updates a workflow template by overwriting it with valid members. The last save takes effect.
   * 
   * @param tmpReq - UpdateWorkflowTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWorkflowTemplateResponse
   */
  async updateWorkflowTemplateWithOptions(tmpReq: $_model.UpdateWorkflowTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWorkflowTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateWorkflowTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.definition)) {
      request.definitionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.definition, "definition", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.collaborationGroupId)) {
      body["collaborationGroupId"] = request.collaborationGroupId;
    }

    if (!$dara.isNull(request.definitionShrink)) {
      body["definition"] = request.definitionShrink;
    }

    if (!$dara.isNull(request.sourceVersion)) {
      body["sourceVersion"] = request.sourceVersion;
    }

    if (!$dara.isNull(request.templateId)) {
      body["templateId"] = request.templateId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.versionDescription)) {
      body["versionDescription"] = request.versionDescription;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWorkflowTemplate",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/updateWorkflowTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWorkflowTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWorkflowTemplateResponse({}));
  }

  /**
   * Updates a workflow template by overwriting it with valid members. The last save takes effect.
   * 
   * @remarks
   * Updates a workflow template by overwriting it with valid members. The last save takes effect.
   * 
   * @param request - UpdateWorkflowTemplateRequest
   * @returns UpdateWorkflowTemplateResponse
   */
  async updateWorkflowTemplate(request: $_model.UpdateWorkflowTemplateRequest): Promise<$_model.UpdateWorkflowTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateWorkflowTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Uploads a local file for a session.
   * 
   * @remarks
   * ## Request description
   * This API is used to upload temporary files for a session. It uses the **file transfer upload** mode (`fileTransfer`): the file binary is not transmitted through the request body of this API. Instead, the file is first uploaded to OSS, and then the OSS address is passed to the backend through the FileUrl parameter. The backend retrieves the bytes from this address, writes them to its own OSS, and creates a temporary file record for the session.
   * ### Call methods
   * - **Recommended**: Use the UploadChatFileAdvance method generated by the SDK and pass in the local file stream. The SDK automatically completes the transfer upload and backfills the FileUrl.
   * - **Direct upload**: Upload the file to an OSS address accessible by the server, and then directly call this API and pass in the FileUrl.
   * ### Request parameters
   * - **FileUrl**: Required. The OSS address of the file. When using the Advance method, it is automatically backfilled by the SDK and does not need to be manually assigned.
   * - **FileName**: Required. The original file name, including the extension, such as `report.pdf`. The OSS address generated by the transfer does not carry the original file name. The backend determines the file extension and display name based on this parameter, so it must be explicitly passed.
   * - **ContentType**: Optional. The MIME type of the file. If not passed, it is processed as `application/octet-stream`.
   * - **OperatingObjectName**: Optional. The agent namespace identifier, which determines the file storage path.
   * ### Response parameters
   * Returns the OSS object path objectName, the storage address fileUrl, the public access address filePublicUrl (valid for 1 hour), the file record ID fileRecordId, and other information. The uploadSignatureUrl is always empty in this mode.
   * 
   * @deprecated OpenAPI UploadChatFile is deprecated
   * 
   * @param request - UploadChatFileRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadChatFileResponse
   */
  async uploadChatFileWithOptions(request: $_model.UploadChatFileRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadChatFileResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["fileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.operatingObjectName)) {
      body["operatingObjectName"] = request.operatingObjectName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadChatFile",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/uploadChatFile`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadChatFileResponse>(await this.callApi(params, req, runtime), new $_model.UploadChatFileResponse({}));
  }

  /**
   * Uploads a local file for a session.
   * 
   * @remarks
   * ## Request description
   * This API is used to upload temporary files for a session. It uses the **file transfer upload** mode (`fileTransfer`): the file binary is not transmitted through the request body of this API. Instead, the file is first uploaded to OSS, and then the OSS address is passed to the backend through the FileUrl parameter. The backend retrieves the bytes from this address, writes them to its own OSS, and creates a temporary file record for the session.
   * ### Call methods
   * - **Recommended**: Use the UploadChatFileAdvance method generated by the SDK and pass in the local file stream. The SDK automatically completes the transfer upload and backfills the FileUrl.
   * - **Direct upload**: Upload the file to an OSS address accessible by the server, and then directly call this API and pass in the FileUrl.
   * ### Request parameters
   * - **FileUrl**: Required. The OSS address of the file. When using the Advance method, it is automatically backfilled by the SDK and does not need to be manually assigned.
   * - **FileName**: Required. The original file name, including the extension, such as `report.pdf`. The OSS address generated by the transfer does not carry the original file name. The backend determines the file extension and display name based on this parameter, so it must be explicitly passed.
   * - **ContentType**: Optional. The MIME type of the file. If not passed, it is processed as `application/octet-stream`.
   * - **OperatingObjectName**: Optional. The agent namespace identifier, which determines the file storage path.
   * ### Response parameters
   * Returns the OSS object path objectName, the storage address fileUrl, the public access address filePublicUrl (valid for 1 hour), the file record ID fileRecordId, and other information. The uploadSignatureUrl is always empty in this mode.
   * 
   * @deprecated OpenAPI UploadChatFile is deprecated
   * 
   * @param request - UploadChatFileRequest
   * @returns UploadChatFileResponse
   */
  // Deprecated
  async uploadChatFile(request: $_model.UploadChatFileRequest): Promise<$_model.UploadChatFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uploadChatFileWithOptions(request, headers, runtime);
  }

  async uploadChatFileAdvance(request: $_model.UploadChatFileAdvanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadChatFileResponse> {
    // Step 0: init client
    if ($dara.isNull(this._credential)) {
      throw new $OpenApi.ClientError({
        code: "InvalidCredentials",
        message: "Please set up the credentials correctly. If you are setting them through environment variables, please ensure that ALIBABA_CLOUD_ACCESS_KEY_ID and ALIBABA_CLOUD_ACCESS_KEY_SECRET are set correctly. See https://help.aliyun.com/zh/sdk/developer-reference/configure-the-alibaba-cloud-accesskey-environment-variable-on-linux-macos-and-windows-systems for more details.",
      });
    }

    let credentialModel = await this._credential.getCredential();
    let accessKeyId = credentialModel.accessKeyId;
    let accessKeySecret = credentialModel.accessKeySecret;
    let securityToken = credentialModel.securityToken;
    let credentialType = credentialModel.type;
    let openPlatformEndpoint = this._openPlatformEndpoint;
    if ($dara.isNull(openPlatformEndpoint) || openPlatformEndpoint == "") {
      openPlatformEndpoint = "openplatform.aliyuncs.com";
    }

    if ($dara.isNull(credentialType)) {
      credentialType = "access_key";
    }

    let authConfig = new $OpenApiUtil.Config({
      accessKeyId: accessKeyId,
      accessKeySecret: accessKeySecret,
      securityToken: securityToken,
      type: credentialType,
      endpoint: openPlatformEndpoint,
      protocol: this._protocol,
      regionId: this._regionId,
    });
    let authClient = new OpenApi(authConfig);
    let authRequest = {
      Product: "WinNexo",
      RegionId: this._regionId,
    };
    let authReq = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(authRequest),
    });
    let authParams = new $OpenApiUtil.Params({
      action: "AuthorizeFileUpload",
      version: "2019-12-19",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let authResponse : {[key: string]: any} = { };
    let fileObj = new $dara.FileField({ });
    let ossHeader : {[key: string]: any} = { };
    let tmpBody : {[key: string]: any} = { };
    let useAccelerate : boolean = false;
    let authResponseBody : {[key: string ]: string} = { };
    let uploadChatFileReq = new $_model.UploadChatFileRequest({ });
    OpenApiUtil.convert(request, uploadChatFileReq);
    if (!$dara.isNull(request.fileUrlObject)) {
      authResponse = await authClient.callApi(authParams, authReq, runtime);
      tmpBody = authResponse["body"];
      useAccelerate = Boolean(tmpBody["UseAccelerate"]);
      authResponseBody = OpenApiUtil.stringifyMapValue(tmpBody);
      fileObj = new $dara.FileField({
        filename: authResponseBody["ObjectKey"],
        content: request.fileUrlObject,
        contentType: "",
      });
      ossHeader = {
        host: authResponseBody["Endpoint"],
        OSSAccessKeyId: authResponseBody["AccessKeyId"],
        policy: authResponseBody["EncodedPolicy"],
        Signature: authResponseBody["Signature"],
        key: authResponseBody["ObjectKey"],
        file: fileObj,
        success_action_status: "201",
      };
      await this._uploadOSSObject(authResponseBody["Bucket"], ossHeader, useAccelerate, runtime);
      uploadChatFileReq.fileUrl = `http://${authResponseBody["Bucket"]}.${authResponseBody["Endpoint"]}/${authResponseBody["ObjectKey"]}`;
    }

    let uploadChatFileResp = await this.uploadChatFileWithOptions(uploadChatFileReq, headers, runtime);
    return uploadChatFileResp;
  }

  /**
   * Uploads a Base64-encoded session file.
   * 
   * @remarks
   * Submits a local attachment by using standard Base64 encoding with a maximum decoding limit of 50 MiB on the application side, and returns the session file record ID.
   * 
   * @param request - UploadChatFileByBase64Request
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadChatFileByBase64Response
   */
  async uploadChatFileByBase64WithOptions(request: $_model.UploadChatFileByBase64Request, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UploadChatFileByBase64Response> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appToken)) {
      query["appToken"] = request.appToken;
    }

    if (!$dara.isNull(request.opsUserCode)) {
      query["opsUserCode"] = request.opsUserCode;
    }

    if (!$dara.isNull(request.opsUserId)) {
      query["opsUserId"] = request.opsUserId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.fileContentBase64)) {
      body["fileContentBase64"] = request.fileContentBase64;
    }

    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadChatFileByBase64",
      version: "2026-05-12",
      protocol: "HTTPS",
      pathname: `/openapi/uploadChatFileByBase64`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadChatFileByBase64Response>(await this.callApi(params, req, runtime), new $_model.UploadChatFileByBase64Response({}));
  }

  /**
   * Uploads a Base64-encoded session file.
   * 
   * @remarks
   * Submits a local attachment by using standard Base64 encoding with a maximum decoding limit of 50 MiB on the application side, and returns the session file record ID.
   * 
   * @param request - UploadChatFileByBase64Request
   * @returns UploadChatFileByBase64Response
   */
  async uploadChatFileByBase64(request: $_model.UploadChatFileByBase64Request): Promise<$_model.UploadChatFileByBase64Response> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.uploadChatFileByBase64WithOptions(request, headers, runtime);
  }

  async _uploadOSSObject(bucketName: string, form: {[key: string]: any}, useAccelerate: boolean, runtime: $dara.RuntimeOptions): Promise<{[key: string]: any}> {
    let ossPrivateUrl = this.getOSSPrivateUrl(runtime);
    if (!$dara.isNull(ossPrivateUrl) && ossPrivateUrl != "") {
      return await this.postOSSObjectWithURL(ossPrivateUrl, bucketName, form, runtime);
    }

    form["host"] = OpenApiUtil.getEndpoint(String(form["host"]), useAccelerate, this._endpointType);
    return await this._postOSSObject(bucketName, form, runtime);
  }

}
