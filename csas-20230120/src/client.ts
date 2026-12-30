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
    this._productId = "csas";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-hangzhou': "csas.aliyuncs.com",
      public: "csas.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("csas", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds MAC addresses, system serial numbers, and BIOS serial numbers to the device ownership list of the current tenant in batches. Returns the record IDs in the input order of the added items after the transaction is committed. Existing identities and duplicates within the batch are skipped. Returns an empty list if no records are added in the batch. The added IDs can be used to query or remove records.
   * 
   * @param request - AddDeviceBelongIdentifiersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDeviceBelongIdentifiersResponse
   */
  async addDeviceBelongIdentifiersWithOptions(request: $_model.AddDeviceBelongIdentifiersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDeviceBelongIdentifiersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.identifiers)) {
      bodyFlat["Identifiers"] = request.identifiers;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDeviceBelongIdentifiers",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDeviceBelongIdentifiersResponse>(await this.callApi(params, req, runtime), new $_model.AddDeviceBelongIdentifiersResponse({}));
  }

  /**
   * Adds MAC addresses, system serial numbers, and BIOS serial numbers to the device ownership list of the current tenant in batches. Returns the record IDs in the input order of the added items after the transaction is committed. Existing identities and duplicates within the batch are skipped. Returns an empty list if no records are added in the batch. The added IDs can be used to query or remove records.
   * 
   * @param request - AddDeviceBelongIdentifiersRequest
   * @returns AddDeviceBelongIdentifiersResponse
   */
  async addDeviceBelongIdentifiers(request: $_model.AddDeviceBelongIdentifiersRequest): Promise<$_model.AddDeviceBelongIdentifiersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDeviceBelongIdentifiersWithOptions(request, runtime);
  }

  /**
   * Adds associated terminal devices to a static device tag in batches.
   * 
   * @param request - AddDeviceGroupMatchDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDeviceGroupMatchDevicesResponse
   */
  async addDeviceGroupMatchDevicesWithOptions(request: $_model.AddDeviceGroupMatchDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDeviceGroupMatchDevicesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTags)) {
      bodyFlat["DevTags"] = request.devTags;
    }

    if (!$dara.isNull(request.deviceGroupId)) {
      body["DeviceGroupId"] = request.deviceGroupId;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDeviceGroupMatchDevices",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDeviceGroupMatchDevicesResponse>(await this.callApi(params, req, runtime), new $_model.AddDeviceGroupMatchDevicesResponse({}));
  }

  /**
   * Adds associated terminal devices to a static device tag in batches.
   * 
   * @param request - AddDeviceGroupMatchDevicesRequest
   * @returns AddDeviceGroupMatchDevicesResponse
   */
  async addDeviceGroupMatchDevices(request: $_model.AddDeviceGroupMatchDevicesRequest): Promise<$_model.AddDeviceGroupMatchDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDeviceGroupMatchDevicesWithOptions(request, runtime);
  }

  /**
   * Adds entries in batches to the virus scan blacklists and whitelists for a specified operating system without overwriting existing entries. The quota is calculated independently for each combination of matching dimension and list type. For each combination, the whitelist supports up to 10,000 entries and the blacklist supports up to 1,000 entries. If the quota is exceeded after the addition, the entire batch fails.
   * 
   * @param request - AddVirusScanAdditionalListsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddVirusScanAdditionalListsResponse
   */
  async addVirusScanAdditionalListsWithOptions(request: $_model.AddVirusScanAdditionalListsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddVirusScanAdditionalListsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.additionalLists)) {
      bodyFlat["AdditionalLists"] = request.additionalLists;
    }

    if (!$dara.isNull(request.devType)) {
      body["DevType"] = request.devType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddVirusScanAdditionalLists",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddVirusScanAdditionalListsResponse>(await this.callApi(params, req, runtime), new $_model.AddVirusScanAdditionalListsResponse({}));
  }

  /**
   * Adds entries in batches to the virus scan blacklists and whitelists for a specified operating system without overwriting existing entries. The quota is calculated independently for each combination of matching dimension and list type. For each combination, the whitelist supports up to 10,000 entries and the blacklist supports up to 1,000 entries. If the quota is exceeded after the addition, the entire batch fails.
   * 
   * @param request - AddVirusScanAdditionalListsRequest
   * @returns AddVirusScanAdditionalListsResponse
   */
  async addVirusScanAdditionalLists(request: $_model.AddVirusScanAdditionalListsRequest): Promise<$_model.AddVirusScanAdditionalListsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addVirusScanAdditionalListsWithOptions(request, runtime);
  }

  /**
   * Attaches the private access applications of a Connector under the current Alibaba Cloud account.
   * 
   * @param tmpReq - AttachApplication2ConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachApplication2ConnectorResponse
   */
  async attachApplication2ConnectorWithOptions(tmpReq: $_model.AttachApplication2ConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachApplication2ConnectorResponse> {
    tmpReq.validate();
    let request = new $_model.AttachApplication2ConnectorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.applicationIds)) {
      request.applicationIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.applicationIds, "ApplicationIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIdsShrink)) {
      body["ApplicationIds"] = request.applicationIdsShrink;
    }

    if (!$dara.isNull(request.connectorId)) {
      body["ConnectorId"] = request.connectorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachApplication2Connector",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachApplication2ConnectorResponse>(await this.callApi(params, req, runtime), new $_model.AttachApplication2ConnectorResponse({}));
  }

  /**
   * Attaches the private access applications of a Connector under the current Alibaba Cloud account.
   * 
   * @param request - AttachApplication2ConnectorRequest
   * @returns AttachApplication2ConnectorResponse
   */
  async attachApplication2Connector(request: $_model.AttachApplication2ConnectorRequest): Promise<$_model.AttachApplication2ConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachApplication2ConnectorWithOptions(request, runtime);
  }

  /**
   * Attaches a business policy to a specified approval process.
   * 
   * @param request - AttachPolicy2ApprovalProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachPolicy2ApprovalProcessResponse
   */
  async attachPolicy2ApprovalProcessWithOptions(request: $_model.AttachPolicy2ApprovalProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachPolicy2ApprovalProcessResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyId)) {
      body["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.policyType)) {
      body["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.processId)) {
      body["ProcessId"] = request.processId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachPolicy2ApprovalProcess",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachPolicy2ApprovalProcessResponse>(await this.callApi(params, req, runtime), new $_model.AttachPolicy2ApprovalProcessResponse({}));
  }

  /**
   * Attaches a business policy to a specified approval process.
   * 
   * @param request - AttachPolicy2ApprovalProcessRequest
   * @returns AttachPolicy2ApprovalProcessResponse
   */
  async attachPolicy2ApprovalProcess(request: $_model.AttachPolicy2ApprovalProcessRequest): Promise<$_model.AttachPolicy2ApprovalProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachPolicy2ApprovalProcessWithOptions(request, runtime);
  }

  /**
   * Inserts domain name entries into a domain name list in batches.
   * 
   * @remarks
   * Appends domain name entries to a specified domain name list (`ListId`) in batches. Domain names must be second-level or higher-level domain names. Wildcard domain names such as `*.example.com` are supported, but overly broad formats such as `*.com` and `*.com.cn` are prohibited.
   * 
   * @param request - BatchCreateDomainItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCreateDomainItemsResponse
   */
  async batchCreateDomainItemsWithOptions(request: $_model.BatchCreateDomainItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCreateDomainItemsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.domainItems)) {
      bodyFlat["DomainItems"] = request.domainItems;
    }

    if (!$dara.isNull(request.listId)) {
      body["ListId"] = request.listId;
    }

    if (!$dara.isNull(request.listType)) {
      body["ListType"] = request.listType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCreateDomainItems",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCreateDomainItemsResponse>(await this.callApi(params, req, runtime), new $_model.BatchCreateDomainItemsResponse({}));
  }

  /**
   * Inserts domain name entries into a domain name list in batches.
   * 
   * @remarks
   * Appends domain name entries to a specified domain name list (`ListId`) in batches. Domain names must be second-level or higher-level domain names. Wildcard domain names such as `*.example.com` are supported, but overly broad formats such as `*.com` and `*.com.cn` are prohibited.
   * 
   * @param request - BatchCreateDomainItemsRequest
   * @returns BatchCreateDomainItemsResponse
   */
  async batchCreateDomainItems(request: $_model.BatchCreateDomainItemsRequest): Promise<$_model.BatchCreateDomainItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCreateDomainItemsWithOptions(request, runtime);
  }

  /**
   * Deletes multiple domain name entries from a domain name list.
   * 
   * @remarks
   * Deletes multiple domain name entries from a specified domain name list based on entry IDs (`ItemIds`, obtained from the `ItemId` returned by ListDomainItems).
   * 
   * @param request - BatchDeleteDomainItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeleteDomainItemsResponse
   */
  async batchDeleteDomainItemsWithOptions(request: $_model.BatchDeleteDomainItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeleteDomainItemsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.itemIds)) {
      bodyFlat["ItemIds"] = request.itemIds;
    }

    if (!$dara.isNull(request.listId)) {
      body["ListId"] = request.listId;
    }

    if (!$dara.isNull(request.listType)) {
      body["ListType"] = request.listType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeleteDomainItems",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeleteDomainItemsResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeleteDomainItemsResponse({}));
  }

  /**
   * Deletes multiple domain name entries from a domain name list.
   * 
   * @remarks
   * Deletes multiple domain name entries from a specified domain name list based on entry IDs (`ItemIds`, obtained from the `ItemId` returned by ListDomainItems).
   * 
   * @param request - BatchDeleteDomainItemsRequest
   * @returns BatchDeleteDomainItemsResponse
   */
  async batchDeleteDomainItems(request: $_model.BatchDeleteDomainItemsRequest): Promise<$_model.BatchDeleteDomainItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchDeleteDomainItemsWithOptions(request, runtime);
  }

  /**
   * Deletes multiple private access applications.
   * 
   * @remarks
   * Deletion is not allowed when office area identification or policy references exist. References:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): Lists private access applications.
   * - [ListPrivateAccessPolices](~~ListPrivateAccessPolices~~): Lists private access policies.
   * 
   * @param request - BatchDeletePrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeletePrivateAccessApplicationResponse
   */
  async batchDeletePrivateAccessApplicationWithOptions(request: $_model.BatchDeletePrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeletePrivateAccessApplicationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeletePrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeletePrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeletePrivateAccessApplicationResponse({}));
  }

  /**
   * Deletes multiple private access applications.
   * 
   * @remarks
   * Deletion is not allowed when office area identification or policy references exist. References:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): Lists private access applications.
   * - [ListPrivateAccessPolices](~~ListPrivateAccessPolices~~): Lists private access policies.
   * 
   * @param request - BatchDeletePrivateAccessApplicationRequest
   * @returns BatchDeletePrivateAccessApplicationResponse
   */
  async batchDeletePrivateAccessApplication(request: $_model.BatchDeletePrivateAccessApplicationRequest): Promise<$_model.BatchDeletePrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchDeletePrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Deletes multiple internal network access policies.
   * 
   * @param request - BatchDeletePrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchDeletePrivateAccessPolicyResponse
   */
  async batchDeletePrivateAccessPolicyWithOptions(request: $_model.BatchDeletePrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchDeletePrivateAccessPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyIds)) {
      bodyFlat["PolicyIds"] = request.policyIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchDeletePrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchDeletePrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.BatchDeletePrivateAccessPolicyResponse({}));
  }

  /**
   * Deletes multiple internal network access policies.
   * 
   * @param request - BatchDeletePrivateAccessPolicyRequest
   * @returns BatchDeletePrivateAccessPolicyResponse
   */
  async batchDeletePrivateAccessPolicy(request: $_model.BatchDeletePrivateAccessPolicyRequest): Promise<$_model.BatchDeletePrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchDeletePrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Associates user tags.
   * 
   * @param request - BindSaseUserTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindSaseUserTagResponse
   */
  async bindSaseUserTagWithOptions(request: $_model.BindSaseUserTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindSaseUserTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.saseUserIds)) {
      bodyFlat["SaseUserIds"] = request.saseUserIds;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindSaseUserTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindSaseUserTagResponse>(await this.callApi(params, req, runtime), new $_model.BindSaseUserTagResponse({}));
  }

  /**
   * Associates user tags.
   * 
   * @param request - BindSaseUserTagRequest
   * @returns BindSaseUserTagResponse
   */
  async bindSaseUserTag(request: $_model.BindSaseUserTagRequest): Promise<$_model.BindSaseUserTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindSaseUserTagWithOptions(request, runtime);
  }

  /**
   * Cancels multiple active instant virus scan tasks in batches. After cancellation, endpoints no longer pull or execute the tasks, and scans already running on the endpoints are not interrupted.
   * 
   * @param request - CancelVirusScanTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelVirusScanTasksResponse
   */
  async cancelVirusScanTasksWithOptions(request: $_model.CancelVirusScanTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelVirusScanTasksResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskIds)) {
      bodyFlat["TaskIds"] = request.taskIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelVirusScanTasks",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelVirusScanTasksResponse>(await this.callApi(params, req, runtime), new $_model.CancelVirusScanTasksResponse({}));
  }

  /**
   * Cancels multiple active instant virus scan tasks in batches. After cancellation, endpoints no longer pull or execute the tasks, and scans already running on the endpoints are not interrupted.
   * 
   * @param request - CancelVirusScanTasksRequest
   * @returns CancelVirusScanTasksResponse
   */
  async cancelVirusScanTasks(request: $_model.CancelVirusScanTasksRequest): Promise<$_model.CancelVirusScanTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelVirusScanTasksWithOptions(request, runtime);
  }

  /**
   * Cancels multiple active on-demand vulnerability scanning nodes.
   * 
   * @param request - CancelVulScanTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelVulScanTasksResponse
   */
  async cancelVulScanTasksWithOptions(request: $_model.CancelVulScanTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelVulScanTasksResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskIds)) {
      bodyFlat["TaskIds"] = request.taskIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelVulScanTasks",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelVulScanTasksResponse>(await this.callApi(params, req, runtime), new $_model.CancelVulScanTasksResponse({}));
  }

  /**
   * Cancels multiple active on-demand vulnerability scanning nodes.
   * 
   * @param request - CancelVulScanTasksRequest
   * @returns CancelVulScanTasksResponse
   */
  async cancelVulScanTasks(request: $_model.CancelVulScanTasksRequest): Promise<$_model.CancelVulScanTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelVulScanTasksWithOptions(request, runtime);
  }

  /**
   * Creates an approval process under the current Alibaba Cloud account.
   * 
   * @param tmpReq - CreateApprovalProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateApprovalProcessResponse
   */
  async createApprovalProcessWithOptions(tmpReq: $_model.CreateApprovalProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateApprovalProcessResponse> {
    tmpReq.validate();
    let request = new $_model.CreateApprovalProcessShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.matchSchemas)) {
      request.matchSchemasShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.matchSchemas, "MatchSchemas", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.matchSchemasShrink)) {
      body["MatchSchemas"] = request.matchSchemasShrink;
    }

    if (!$dara.isNull(request.processName)) {
      body["ProcessName"] = request.processName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.processNodes)) {
      bodyFlat["ProcessNodes"] = request.processNodes;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateApprovalProcess",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateApprovalProcessResponse>(await this.callApi(params, req, runtime), new $_model.CreateApprovalProcessResponse({}));
  }

  /**
   * Creates an approval process under the current Alibaba Cloud account.
   * 
   * @param request - CreateApprovalProcessRequest
   * @returns CreateApprovalProcessResponse
   */
  async createApprovalProcess(request: $_model.CreateApprovalProcessRequest): Promise<$_model.CreateApprovalProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createApprovalProcessWithOptions(request, runtime);
  }

  /**
   * Creates a backend report.
   * 
   * @param request - CreateBackendReportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBackendReportResponse
   */
  async createBackendReportWithOptions(request: $_model.CreateBackendReportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBackendReportResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTimestamp)) {
      body["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.policyType)) {
      body["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.reason)) {
      body["Reason"] = request.reason;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reportObjects)) {
      bodyFlat["ReportObjects"] = request.reportObjects;
    }

    if (!$dara.isNull(request.targets)) {
      bodyFlat["Targets"] = request.targets;
    }

    if (!$dara.isNull(request.validityType)) {
      body["ValidityType"] = request.validityType;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBackendReport",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBackendReportResponse>(await this.callApi(params, req, runtime), new $_model.CreateBackendReportResponse({}));
  }

  /**
   * Creates a backend report.
   * 
   * @param request - CreateBackendReportRequest
   * @returns CreateBackendReportResponse
   */
  async createBackendReport(request: $_model.CreateBackendReportRequest): Promise<$_model.CreateBackendReportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBackendReportWithOptions(request, runtime);
  }

  /**
   * Create a custom identity source user for your Alibaba Cloud account.
   * 
   * @param request - CreateClientUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateClientUserResponse
   */
  async createClientUserWithOptions(request: $_model.CreateClientUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateClientUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.departmentId)) {
      query["DepartmentId"] = request.departmentId;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.idpConfigId)) {
      query["IdpConfigId"] = request.idpConfigId;
    }

    if (!$dara.isNull(request.mobileNumber)) {
      query["MobileNumber"] = request.mobileNumber;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateClientUser",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateClientUserResponse>(await this.callApi(params, req, runtime), new $_model.CreateClientUserResponse({}));
  }

  /**
   * Create a custom identity source user for your Alibaba Cloud account.
   * 
   * @param request - CreateClientUserRequest
   * @returns CreateClientUserResponse
   */
  async createClientUser(request: $_model.CreateClientUserRequest): Promise<$_model.CreateClientUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createClientUserWithOptions(request, runtime);
  }

  /**
   * Creates a connector.
   * 
   * @param request - CreateConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConnectorResponse
   */
  async createConnectorWithOptions(request: $_model.CreateConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bandwidth)) {
      body["Bandwidth"] = request.bandwidth;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.switchStatus)) {
      body["SwitchStatus"] = request.switchStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConnector",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConnectorResponse>(await this.callApi(params, req, runtime), new $_model.CreateConnectorResponse({}));
  }

  /**
   * Creates a connector.
   * 
   * @param request - CreateConnectorRequest
   * @returns CreateConnectorResponse
   */
  async createConnector(request: $_model.CreateConnectorRequest): Promise<$_model.CreateConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createConnectorWithOptions(request, runtime);
  }

  /**
   * Creates a device tag.
   * 
   * @param tmpReq - CreateDeviceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeviceGroupResponse
   */
  async createDeviceGroupWithOptions(tmpReq: $_model.CreateDeviceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeviceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDeviceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dynamicRule)) {
      request.dynamicRuleShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dynamicRule, "DynamicRule", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dynamicOperator)) {
      body["DynamicOperator"] = request.dynamicOperator;
    }

    if (!$dara.isNull(request.dynamicRuleShrink)) {
      body["DynamicRule"] = request.dynamicRuleShrink;
    }

    if (!$dara.isNull(request.groupType)) {
      body["GroupType"] = request.groupType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeviceGroup",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeviceGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateDeviceGroupResponse({}));
  }

  /**
   * Creates a device tag.
   * 
   * @param request - CreateDeviceGroupRequest
   * @returns CreateDeviceGroupResponse
   */
  async createDeviceGroup(request: $_model.CreateDeviceGroupRequest): Promise<$_model.CreateDeviceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDeviceGroupWithOptions(request, runtime);
  }

  /**
   * Creates a domain name list.
   * 
   * @remarks
   * Creates a domain name list of a specified type (blacklist or whitelist) under the current tenant and returns the ListId of the new list. You can create up to 100 lists of each type per tenant.
   * 
   * @param request - CreateDomainMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDomainMetaResponse
   */
  async createDomainMetaWithOptions(request: $_model.CreateDomainMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDomainMetaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listType)) {
      body["ListType"] = request.listType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDomainMeta",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDomainMetaResponse>(await this.callApi(params, req, runtime), new $_model.CreateDomainMetaResponse({}));
  }

  /**
   * Creates a domain name list.
   * 
   * @remarks
   * Creates a domain name list of a specified type (blacklist or whitelist) under the current tenant and returns the ListId of the new list. You can create up to 100 lists of each type per tenant.
   * 
   * @param request - CreateDomainMetaRequest
   * @returns CreateDomainMetaResponse
   */
  async createDomainMeta(request: $_model.CreateDomainMetaRequest): Promise<$_model.CreateDomainMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDomainMetaWithOptions(request, runtime);
  }

  /**
   * Create dynamic routes for the current Alibaba Cloud account.
   * 
   * @remarks
   * By default, you can create a maximum of 100 dynamic routes.
   * 
   * @param request - CreateDynamicRouteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDynamicRouteResponse
   */
  async createDynamicRouteWithOptions(request: $_model.CreateDynamicRouteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDynamicRouteResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.applicationType)) {
      body["ApplicationType"] = request.applicationType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dynamicRouteType)) {
      body["DynamicRouteType"] = request.dynamicRouteType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.nextHop)) {
      body["NextHop"] = request.nextHop;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.regionIds)) {
      bodyFlat["RegionIds"] = request.regionIds;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDynamicRoute",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDynamicRouteResponse>(await this.callApi(params, req, runtime), new $_model.CreateDynamicRouteResponse({}));
  }

  /**
   * Create dynamic routes for the current Alibaba Cloud account.
   * 
   * @remarks
   * By default, you can create a maximum of 100 dynamic routes.
   * 
   * @param request - CreateDynamicRouteRequest
   * @returns CreateDynamicRouteResponse
   */
  async createDynamicRoute(request: $_model.CreateDynamicRouteRequest): Promise<$_model.CreateDynamicRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDynamicRouteWithOptions(request, runtime);
  }

  /**
   * Creates an enterprise acceleration policy.
   * 
   * @param request - CreateEnterpriseAcceleratePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEnterpriseAcceleratePolicyResponse
   */
  async createEnterpriseAcceleratePolicyWithOptions(request: $_model.CreateEnterpriseAcceleratePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEnterpriseAcceleratePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accelerationType)) {
      body["AccelerationType"] = request.accelerationType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.showInClient)) {
      body["ShowInClient"] = request.showInClient;
    }

    if (!$dara.isNull(request.upstreamHost)) {
      body["UpstreamHost"] = request.upstreamHost;
    }

    if (!$dara.isNull(request.upstreamPort)) {
      body["UpstreamPort"] = request.upstreamPort;
    }

    if (!$dara.isNull(request.upstreamType)) {
      body["UpstreamType"] = request.upstreamType;
    }

    if (!$dara.isNull(request.userAttributeGroup)) {
      body["UserAttributeGroup"] = request.userAttributeGroup;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEnterpriseAcceleratePolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEnterpriseAcceleratePolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateEnterpriseAcceleratePolicyResponse({}));
  }

  /**
   * Creates an enterprise acceleration policy.
   * 
   * @param request - CreateEnterpriseAcceleratePolicyRequest
   * @returns CreateEnterpriseAcceleratePolicyResponse
   */
  async createEnterpriseAcceleratePolicy(request: $_model.CreateEnterpriseAcceleratePolicyRequest): Promise<$_model.CreateEnterpriseAcceleratePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEnterpriseAcceleratePolicyWithOptions(request, runtime);
  }

  /**
   * Creates an enterprise acceleration address.
   * 
   * @param request - CreateEnterpriseAccelerateTargetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEnterpriseAccelerateTargetResponse
   */
  async createEnterpriseAccelerateTargetWithOptions(request: $_model.CreateEnterpriseAccelerateTargetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEnterpriseAccelerateTargetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.target)) {
      bodyFlat["Target"] = request.target;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEnterpriseAccelerateTarget",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEnterpriseAccelerateTargetResponse>(await this.callApi(params, req, runtime), new $_model.CreateEnterpriseAccelerateTargetResponse({}));
  }

  /**
   * Creates an enterprise acceleration address.
   * 
   * @param request - CreateEnterpriseAccelerateTargetRequest
   * @returns CreateEnterpriseAccelerateTargetResponse
   */
  async createEnterpriseAccelerateTarget(request: $_model.CreateEnterpriseAccelerateTargetRequest): Promise<$_model.CreateEnterpriseAccelerateTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createEnterpriseAccelerateTargetWithOptions(request, runtime);
  }

  /**
   * Creates a forwarding rule.
   * 
   * @param request - CreateForwardStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateForwardStrategyResponse
   */
  async createForwardStrategyWithOptions(request: $_model.CreateForwardStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateForwardStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.destinationId)) {
      body["DestinationId"] = request.destinationId;
    }

    if (!$dara.isNull(request.destinationType)) {
      body["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateForwardStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateForwardStrategyResponse>(await this.callApi(params, req, runtime), new $_model.CreateForwardStrategyResponse({}));
  }

  /**
   * Creates a forwarding rule.
   * 
   * @param request - CreateForwardStrategyRequest
   * @returns CreateForwardStrategyResponse
   */
  async createForwardStrategy(request: $_model.CreateForwardStrategyRequest): Promise<$_model.CreateForwardStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createForwardStrategyWithOptions(request, runtime);
  }

  /**
   * Creates a department for a custom identity source in the current Alibaba Cloud account.
   * 
   * @param request - CreateIdpDepartmentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIdpDepartmentResponse
   */
  async createIdpDepartmentWithOptions(request: $_model.CreateIdpDepartmentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIdpDepartmentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.departmentName)) {
      query["DepartmentName"] = request.departmentName;
    }

    if (!$dara.isNull(request.idpConfigId)) {
      query["IdpConfigId"] = request.idpConfigId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIdpDepartment",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIdpDepartmentResponse>(await this.callApi(params, req, runtime), new $_model.CreateIdpDepartmentResponse({}));
  }

  /**
   * Creates a department for a custom identity source in the current Alibaba Cloud account.
   * 
   * @param request - CreateIdpDepartmentRequest
   * @returns CreateIdpDepartmentResponse
   */
  async createIdpDepartment(request: $_model.CreateIdpDepartmentRequest): Promise<$_model.CreateIdpDepartmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createIdpDepartmentWithOptions(request, runtime);
  }

  /**
   * Creates an internal network access diagnostic task.
   * 
   * @param tmpReq - CreatePADiagnosisTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePADiagnosisTaskResponse
   */
  async createPADiagnosisTaskWithOptions(tmpReq: $_model.CreatePADiagnosisTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePADiagnosisTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePADiagnosisTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.udpExtraConfigs)) {
      request.udpExtraConfigsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.udpExtraConfigs, "UdpExtraConfigs", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTag)) {
      body["DevTag"] = request.devTag;
    }

    if (!$dara.isNull(request.diagnoseType)) {
      body["DiagnoseType"] = request.diagnoseType;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.popId)) {
      body["PopId"] = request.popId;
    }

    if (!$dara.isNull(request.popMode)) {
      body["PopMode"] = request.popMode;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    if (!$dara.isNull(request.protocol)) {
      body["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.udpExtraConfigsShrink)) {
      body["UdpExtraConfigs"] = request.udpExtraConfigsShrink;
    }

    if (!$dara.isNull(request.userGroupId)) {
      body["UserGroupId"] = request.userGroupId;
    }

    if (!$dara.isNull(request.username)) {
      body["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePADiagnosisTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePADiagnosisTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreatePADiagnosisTaskResponse({}));
  }

  /**
   * Creates an internal network access diagnostic task.
   * 
   * @param request - CreatePADiagnosisTaskRequest
   * @returns CreatePADiagnosisTaskResponse
   */
  async createPADiagnosisTask(request: $_model.CreatePADiagnosisTaskRequest): Promise<$_model.CreatePADiagnosisTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPADiagnosisTaskWithOptions(request, runtime);
  }

  /**
   * Creates a private access application under the current Alibaba Cloud account.
   * 
   * @remarks
   * By default, you can create up to 500 private access applications.
   * 
   * @param tmpReq - CreatePrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrivateAccessApplicationResponse
   */
  async createPrivateAccessApplicationWithOptions(tmpReq: $_model.CreatePrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrivateAccessApplicationResponse> {
    tmpReq.validate();
    let request = new $_model.CreatePrivateAccessApplicationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.healthCheckConfig)) {
      request.healthCheckConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.healthCheckConfig, "HealthCheckConfig", "json");
    }

    if (!$dara.isNull(tmpReq.l7Config)) {
      request.l7ConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.l7Config, "L7Config", "json");
    }

    if (!$dara.isNull(tmpReq.portalDisplay)) {
      request.portalDisplayShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.portalDisplay, "PortalDisplay", "json");
    }

    if (!$dara.isNull(tmpReq.unauthorizedAccessConfig)) {
      request.unauthorizedAccessConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.unauthorizedAccessConfig, "UnauthorizedAccessConfig", "json");
    }

    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addressGroups)) {
      bodyFlat["AddressGroups"] = request.addressGroups;
    }

    if (!$dara.isNull(request.addresses)) {
      bodyFlat["Addresses"] = request.addresses;
    }

    if (!$dara.isNull(request.browserAccessStatus)) {
      body["BrowserAccessStatus"] = request.browserAccessStatus;
    }

    if (!$dara.isNull(request.configMode)) {
      body["ConfigMode"] = request.configMode;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.healthCheckConfigShrink)) {
      body["HealthCheckConfig"] = request.healthCheckConfigShrink;
    }

    if (!$dara.isNull(request.healthCheckMode)) {
      body["HealthCheckMode"] = request.healthCheckMode;
    }

    if (!$dara.isNull(request.l7ConfigShrink)) {
      body["L7Config"] = request.l7ConfigShrink;
    }

    if (!$dara.isNull(request.l7ProxyDomainAutomaticPrefix)) {
      body["L7ProxyDomainAutomaticPrefix"] = request.l7ProxyDomainAutomaticPrefix;
    }

    if (!$dara.isNull(request.l7ProxyDomainCustom)) {
      body["L7ProxyDomainCustom"] = request.l7ProxyDomainCustom;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.portRanges)) {
      bodyFlat["PortRanges"] = request.portRanges;
    }

    if (!$dara.isNull(request.portalDisplayShrink)) {
      body["PortalDisplay"] = request.portalDisplayShrink;
    }

    if (!$dara.isNull(request.protocol)) {
      body["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.unauthorizedAccessConfigShrink)) {
      body["UnauthorizedAccessConfig"] = request.unauthorizedAccessConfigShrink;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrivateAccessApplicationResponse({}));
  }

  /**
   * Creates a private access application under the current Alibaba Cloud account.
   * 
   * @remarks
   * By default, you can create up to 500 private access applications.
   * 
   * @param request - CreatePrivateAccessApplicationRequest
   * @returns CreatePrivateAccessApplicationResponse
   */
  async createPrivateAccessApplication(request: $_model.CreatePrivateAccessApplicationRequest): Promise<$_model.CreatePrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Create Private Access Policy
   * 
   * @remarks
   * By default, up to 500 private access policies can be created.
   * 
   * @param request - CreatePrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrivateAccessPolicyResponse
   */
  async createPrivateAccessPolicyWithOptions(request: $_model.CreatePrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrivateAccessPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.applicationType)) {
      body["ApplicationType"] = request.applicationType;
    }

    if (!$dara.isNull(request.customUserAttributes)) {
      bodyFlat["CustomUserAttributes"] = request.customUserAttributes;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.deviceAttributeAction)) {
      body["DeviceAttributeAction"] = request.deviceAttributeAction;
    }

    if (!$dara.isNull(request.deviceAttributeId)) {
      body["DeviceAttributeId"] = request.deviceAttributeId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.policyAction)) {
      body["PolicyAction"] = request.policyAction;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.triggerTemplateId)) {
      body["TriggerTemplateId"] = request.triggerTemplateId;
    }

    if (!$dara.isNull(request.trustedProcessGroupIds)) {
      bodyFlat["TrustedProcessGroupIds"] = request.trustedProcessGroupIds;
    }

    if (!$dara.isNull(request.trustedProcessStatus)) {
      body["TrustedProcessStatus"] = request.trustedProcessStatus;
    }

    if (!$dara.isNull(request.trustedSoftwareIds)) {
      bodyFlat["TrustedSoftwareIds"] = request.trustedSoftwareIds;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.userGroupMode)) {
      body["UserGroupMode"] = request.userGroupMode;
    }

    if (!$dara.isNull(request.validFrom)) {
      body["ValidFrom"] = request.validFrom;
    }

    if (!$dara.isNull(request.validTimeStatus)) {
      body["ValidTimeStatus"] = request.validTimeStatus;
    }

    if (!$dara.isNull(request.validUntil)) {
      body["ValidUntil"] = request.validUntil;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrivateAccessPolicyResponse({}));
  }

  /**
   * Create Private Access Policy
   * 
   * @remarks
   * By default, up to 500 private access policies can be created.
   * 
   * @param request - CreatePrivateAccessPolicyRequest
   * @returns CreatePrivateAccessPolicyResponse
   */
  async createPrivateAccessPolicy(request: $_model.CreatePrivateAccessPolicyRequest): Promise<$_model.CreatePrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Creates an internal-facing access tag under the current Alibaba Cloud account.
   * 
   * @remarks
   * You can create up to 500 internal-facing access tags by default.
   * 
   * @param request - CreatePrivateAccessTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrivateAccessTagResponse
   */
  async createPrivateAccessTagWithOptions(request: $_model.CreatePrivateAccessTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrivateAccessTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrivateAccessTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrivateAccessTagResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrivateAccessTagResponse({}));
  }

  /**
   * Creates an internal-facing access tag under the current Alibaba Cloud account.
   * 
   * @remarks
   * You can create up to 500 internal-facing access tags by default.
   * 
   * @param request - CreatePrivateAccessTagRequest
   * @returns CreatePrivateAccessTagResponse
   */
  async createPrivateAccessTag(request: $_model.CreatePrivateAccessTagRequest): Promise<$_model.CreatePrivateAccessTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPrivateAccessTagWithOptions(request, runtime);
  }

  /**
   * Creates a prohibited software policy.
   * 
   * @param request - CreateProhibitedPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProhibitedPolicyResponse
   */
  async createProhibitedPolicyWithOptions(request: $_model.CreateProhibitedPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProhibitedPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allowReport)) {
      body["AllowReport"] = request.allowReport;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.enabled)) {
      body["Enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.forceKill)) {
      body["ForceKill"] = request.forceKill;
    }

    if (!$dara.isNull(request.mainButtonTextCh)) {
      body["MainButtonTextCh"] = request.mainButtonTextCh;
    }

    if (!$dara.isNull(request.mainButtonTextEn)) {
      body["MainButtonTextEn"] = request.mainButtonTextEn;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.minorButtonTextCh)) {
      body["MinorButtonTextCh"] = request.minorButtonTextCh;
    }

    if (!$dara.isNull(request.minorButtonTextEn)) {
      body["MinorButtonTextEn"] = request.minorButtonTextEn;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.objectType)) {
      body["ObjectType"] = request.objectType;
    }

    if (!$dara.isNull(request.policyType)) {
      body["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.promptCh)) {
      body["PromptCh"] = request.promptCh;
    }

    if (!$dara.isNull(request.promptEn)) {
      body["PromptEn"] = request.promptEn;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.softwareIds)) {
      bodyFlat["SoftwareIds"] = request.softwareIds;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.titleCh)) {
      body["TitleCh"] = request.titleCh;
    }

    if (!$dara.isNull(request.titleEn)) {
      body["TitleEn"] = request.titleEn;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProhibitedPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProhibitedPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateProhibitedPolicyResponse({}));
  }

  /**
   * Creates a prohibited software policy.
   * 
   * @param request - CreateProhibitedPolicyRequest
   * @returns CreateProhibitedPolicyResponse
   */
  async createProhibitedPolicy(request: $_model.CreateProhibitedPolicyRequest): Promise<$_model.CreateProhibitedPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProhibitedPolicyWithOptions(request, runtime);
  }

  /**
   * Creates custom blocked software.
   * 
   * @param request - CreateProhibitedSoftwareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProhibitedSoftwareResponse
   */
  async createProhibitedSoftwareWithOptions(request: $_model.CreateProhibitedSoftwareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProhibitedSoftwareResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.linuxProcesses)) {
      bodyFlat["LinuxProcesses"] = request.linuxProcesses;
    }

    if (!$dara.isNull(request.macOSProcesses)) {
      bodyFlat["MacOSProcesses"] = request.macOSProcesses;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.windowsProcesses)) {
      bodyFlat["WindowsProcesses"] = request.windowsProcesses;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProhibitedSoftware",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProhibitedSoftwareResponse>(await this.callApi(params, req, runtime), new $_model.CreateProhibitedSoftwareResponse({}));
  }

  /**
   * Creates custom blocked software.
   * 
   * @param request - CreateProhibitedSoftwareRequest
   * @returns CreateProhibitedSoftwareResponse
   */
  async createProhibitedSoftware(request: $_model.CreateProhibitedSoftwareRequest): Promise<$_model.CreateProhibitedSoftwareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProhibitedSoftwareWithOptions(request, runtime);
  }

  /**
   * Creates a custom prohibited software tag.
   * 
   * @param request - CreateProhibitedTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProhibitedTagResponse
   */
  async createProhibitedTagWithOptions(request: $_model.CreateProhibitedTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProhibitedTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProhibitedTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProhibitedTagResponse>(await this.callApi(params, req, runtime), new $_model.CreateProhibitedTagResponse({}));
  }

  /**
   * Creates a custom prohibited software tag.
   * 
   * @param request - CreateProhibitedTagRequest
   * @returns CreateProhibitedTagResponse
   */
  async createProhibitedTag(request: $_model.CreateProhibitedTagRequest): Promise<$_model.CreateProhibitedTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProhibitedTagWithOptions(request, runtime);
  }

  /**
   * Create a device registration policy for your Alibaba Cloud account.
   * 
   * @param tmpReq - CreateRegistrationPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRegistrationPolicyResponse
   */
  async createRegistrationPolicyWithOptions(tmpReq: $_model.CreateRegistrationPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRegistrationPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.CreateRegistrationPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.companyLimitCount)) {
      request.companyLimitCountShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.companyLimitCount, "CompanyLimitCount", "json");
    }

    if (!$dara.isNull(tmpReq.personalLimitCount)) {
      request.personalLimitCountShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.personalLimitCount, "PersonalLimitCount", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.companyLimitCountShrink)) {
      body["CompanyLimitCount"] = request.companyLimitCountShrink;
    }

    if (!$dara.isNull(request.companyLimitType)) {
      body["CompanyLimitType"] = request.companyLimitType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.personalLimitCountShrink)) {
      body["PersonalLimitCount"] = request.personalLimitCountShrink;
    }

    if (!$dara.isNull(request.personalLimitType)) {
      body["PersonalLimitType"] = request.personalLimitType;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRegistrationPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRegistrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateRegistrationPolicyResponse({}));
  }

  /**
   * Create a device registration policy for your Alibaba Cloud account.
   * 
   * @param request - CreateRegistrationPolicyRequest
   * @returns CreateRegistrationPolicyResponse
   */
  async createRegistrationPolicy(request: $_model.CreateRegistrationPolicyRequest): Promise<$_model.CreateRegistrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRegistrationPolicyWithOptions(request, runtime);
  }

  /**
   * Creates a user tag.
   * 
   * @param request - CreateSaseUserTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSaseUserTagResponse
   */
  async createSaseUserTagWithOptions(request: $_model.CreateSaseUserTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSaseUserTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSaseUserTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSaseUserTagResponse>(await this.callApi(params, req, runtime), new $_model.CreateSaseUserTagResponse({}));
  }

  /**
   * Creates a user tag.
   * 
   * @param request - CreateSaseUserTagRequest
   * @returns CreateSaseUserTagResponse
   */
  async createSaseUserTag(request: $_model.CreateSaseUserTagRequest): Promise<$_model.CreateSaseUserTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSaseUserTagWithOptions(request, runtime);
  }

  /**
   * Creates a software distribution task.
   * 
   * @remarks
   * - After a task is created, its initial status is disabled.
   * - MatchMode determines how target parameters are specified. If MatchMode is set to UserGroupNormal, you must specify only UserGroupIds. If MatchMode is set to DeviceGroupNormal, you must specify only DeviceGroupIds. If MatchMode is set to DevTagNormal, you must specify only DevTags. Requests with parameters that do not match the specified MatchMode are rejected.
   * - SupportOs supports only a single operating system.
   * 
   * @param request - CreateSoftwarelibDistributeTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSoftwarelibDistributeTaskResponse
   */
  async createSoftwarelibDistributeTaskWithOptions(request: $_model.CreateSoftwarelibDistributeTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSoftwarelibDistributeTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTags)) {
      bodyFlat["DevTags"] = request.devTags;
    }

    if (!$dara.isNull(request.deviceGroupIds)) {
      bodyFlat["DeviceGroupIds"] = request.deviceGroupIds;
    }

    if (!$dara.isNull(request.executeMode)) {
      body["ExecuteMode"] = request.executeMode;
    }

    if (!$dara.isNull(request.executeParameters)) {
      body["ExecuteParameters"] = request.executeParameters;
    }

    if (!$dara.isNull(request.executePeriod)) {
      body["ExecutePeriod"] = request.executePeriod;
    }

    if (!$dara.isNull(request.expireMode)) {
      body["ExpireMode"] = request.expireMode;
    }

    if (!$dara.isNull(request.gmtExpired)) {
      body["GmtExpired"] = request.gmtExpired;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.retryTimes)) {
      body["RetryTimes"] = request.retryTimes;
    }

    if (!$dara.isNull(request.runAsAccount)) {
      body["RunAsAccount"] = request.runAsAccount;
    }

    if (!$dara.isNull(request.softwareId)) {
      body["SoftwareId"] = request.softwareId;
    }

    if (!$dara.isNull(request.softwareName)) {
      body["SoftwareName"] = request.softwareName;
    }

    if (!$dara.isNull(request.supportOs)) {
      body["SupportOs"] = request.supportOs;
    }

    if (!$dara.isNull(request.taskType)) {
      body["TaskType"] = request.taskType;
    }

    if (!$dara.isNull(request.timeout)) {
      body["Timeout"] = request.timeout;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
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
      action: "CreateSoftwarelibDistributeTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSoftwarelibDistributeTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateSoftwarelibDistributeTaskResponse({}));
  }

  /**
   * Creates a software distribution task.
   * 
   * @remarks
   * - After a task is created, its initial status is disabled.
   * - MatchMode determines how target parameters are specified. If MatchMode is set to UserGroupNormal, you must specify only UserGroupIds. If MatchMode is set to DeviceGroupNormal, you must specify only DeviceGroupIds. If MatchMode is set to DevTagNormal, you must specify only DevTags. Requests with parameters that do not match the specified MatchMode are rejected.
   * - SupportOs supports only a single operating system.
   * 
   * @param request - CreateSoftwarelibDistributeTaskRequest
   * @returns CreateSoftwarelibDistributeTaskResponse
   */
  async createSoftwarelibDistributeTask(request: $_model.CreateSoftwarelibDistributeTaskRequest): Promise<$_model.CreateSoftwarelibDistributeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSoftwarelibDistributeTaskWithOptions(request, runtime);
  }

  /**
   * Creates a software version.
   * 
   * @remarks
   * - Within the same software, the combination of operating system and version number must be unique. If a duplicate is created, a ResourceDuplicated error is returned.
   * - A newly created version has an initial publish status of unpublished.
   * - A newly created version has the highest priority. The priorities of other versions under the same software are shifted down accordingly.
   * 
   * @param request - CreateSoftwarelibVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSoftwarelibVersionResponse
   */
  async createSoftwarelibVersionWithOptions(request: $_model.CreateSoftwarelibVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSoftwarelibVersionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.md5)) {
      body["Md5"] = request.md5;
    }

    if (!$dara.isNull(request.os)) {
      body["Os"] = request.os;
    }

    if (!$dara.isNull(request.publisherType)) {
      body["PublisherType"] = request.publisherType;
    }

    if (!$dara.isNull(request.softwareId)) {
      body["SoftwareId"] = request.softwareId;
    }

    if (!$dara.isNull(request.softwareName)) {
      body["SoftwareName"] = request.softwareName;
    }

    if (!$dara.isNull(request.softwarePkgName)) {
      body["SoftwarePkgName"] = request.softwarePkgName;
    }

    if (!$dara.isNull(request.softwarePkgSize)) {
      body["SoftwarePkgSize"] = request.softwarePkgSize;
    }

    if (!$dara.isNull(request.softwareUrl)) {
      body["SoftwareUrl"] = request.softwareUrl;
    }

    if (!$dara.isNull(request.softwareVersion)) {
      body["SoftwareVersion"] = request.softwareVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSoftwarelibVersion",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSoftwarelibVersionResponse>(await this.callApi(params, req, runtime), new $_model.CreateSoftwarelibVersionResponse({}));
  }

  /**
   * Creates a software version.
   * 
   * @remarks
   * - Within the same software, the combination of operating system and version number must be unique. If a duplicate is created, a ResourceDuplicated error is returned.
   * - A newly created version has an initial publish status of unpublished.
   * - A newly created version has the highest priority. The priorities of other versions under the same software are shifted down accordingly.
   * 
   * @param request - CreateSoftwarelibVersionRequest
   * @returns CreateSoftwarelibVersionResponse
   */
  async createSoftwarelibVersion(request: $_model.CreateSoftwarelibVersionRequest): Promise<$_model.CreateSoftwarelibVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSoftwarelibVersionWithOptions(request, runtime);
  }

  /**
   * Creates a user group for your Alibaba Cloud account.
   * 
   * @remarks
   * You can create up to 500 user groups.
   * 
   * @param request - CreateUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserGroupResponse
   */
  async createUserGroupWithOptions(request: $_model.CreateUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      bodyFlat["Attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserGroup",
      version: "2023-01-20",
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
   * Creates a user group for your Alibaba Cloud account.
   * 
   * @remarks
   * You can create up to 500 user groups.
   * 
   * @param request - CreateUserGroupRequest
   * @returns CreateUserGroupResponse
   */
  async createUserGroup(request: $_model.CreateUserGroupRequest): Promise<$_model.CreateUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUserGroupWithOptions(request, runtime);
  }

  /**
   * Creates a scheduled virus scan policy that automatically delivers scan tasks to user endpoints within the effective scope based on the configured schedule.
   * 
   * @param request - CreateVirusScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVirusScanScheduledStrategyResponse
   */
  async createVirusScanScheduledStrategyWithOptions(request: $_model.CreateVirusScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVirusScanScheduledStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.highRiskOperation)) {
      body["HighRiskOperation"] = request.highRiskOperation;
    }

    if (!$dara.isNull(request.lowRiskOperation)) {
      body["LowRiskOperation"] = request.lowRiskOperation;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.maxCpuUsage)) {
      body["MaxCpuUsage"] = request.maxCpuUsage;
    }

    if (!$dara.isNull(request.midRiskOperation)) {
      body["MidRiskOperation"] = request.midRiskOperation;
    }

    if (!$dara.isNull(request.performanceMode)) {
      body["PerformanceMode"] = request.performanceMode;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.scanBeginTime)) {
      body["ScanBeginTime"] = request.scanBeginTime;
    }

    if (!$dara.isNull(request.scanEndTime)) {
      body["ScanEndTime"] = request.scanEndTime;
    }

    if (!$dara.isNull(request.scanFrequency)) {
      body["ScanFrequency"] = request.scanFrequency;
    }

    if (!$dara.isNull(request.scanInterval)) {
      body["ScanInterval"] = request.scanInterval;
    }

    if (!$dara.isNull(request.scanMode)) {
      body["ScanMode"] = request.scanMode;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scanPath)) {
      bodyFlat["ScanPath"] = request.scanPath;
    }

    if (!$dara.isNull(request.scanTargets)) {
      bodyFlat["ScanTargets"] = request.scanTargets;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.strategyDescription)) {
      body["StrategyDescription"] = request.strategyDescription;
    }

    if (!$dara.isNull(request.strategyName)) {
      body["StrategyName"] = request.strategyName;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVirusScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVirusScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.CreateVirusScanScheduledStrategyResponse({}));
  }

  /**
   * Creates a scheduled virus scan policy that automatically delivers scan tasks to user endpoints within the effective scope based on the configured schedule.
   * 
   * @param request - CreateVirusScanScheduledStrategyRequest
   * @returns CreateVirusScanScheduledStrategyResponse
   */
  async createVirusScanScheduledStrategy(request: $_model.CreateVirusScanScheduledStrategyRequest): Promise<$_model.CreateVirusScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVirusScanScheduledStrategyWithOptions(request, runtime);
  }

  /**
   * Creates an instant virus scan task and delivers it to user endpoint devices within the effective scope. The task takes effect immediately after creation. A maximum of 10 tasks can be created per Alibaba Cloud account per minute.
   * 
   * @param request - CreateVirusScanTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVirusScanTaskResponse
   */
  async createVirusScanTaskWithOptions(request: $_model.CreateVirusScanTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVirusScanTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.highRiskOperation)) {
      body["HighRiskOperation"] = request.highRiskOperation;
    }

    if (!$dara.isNull(request.lowRiskOperation)) {
      body["LowRiskOperation"] = request.lowRiskOperation;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.maxCpuUsage)) {
      body["MaxCpuUsage"] = request.maxCpuUsage;
    }

    if (!$dara.isNull(request.midRiskOperation)) {
      body["MidRiskOperation"] = request.midRiskOperation;
    }

    if (!$dara.isNull(request.performanceMode)) {
      body["PerformanceMode"] = request.performanceMode;
    }

    if (!$dara.isNull(request.scanMode)) {
      body["ScanMode"] = request.scanMode;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scanPath)) {
      bodyFlat["ScanPath"] = request.scanPath;
    }

    if (!$dara.isNull(request.scanTargets)) {
      bodyFlat["ScanTargets"] = request.scanTargets;
    }

    if (!$dara.isNull(request.taskDescription)) {
      body["TaskDescription"] = request.taskDescription;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVirusScanTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVirusScanTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVirusScanTaskResponse({}));
  }

  /**
   * Creates an instant virus scan task and delivers it to user endpoint devices within the effective scope. The task takes effect immediately after creation. A maximum of 10 tasks can be created per Alibaba Cloud account per minute.
   * 
   * @param request - CreateVirusScanTaskRequest
   * @returns CreateVirusScanTaskResponse
   */
  async createVirusScanTask(request: $_model.CreateVirusScanTaskRequest): Promise<$_model.CreateVirusScanTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVirusScanTaskWithOptions(request, runtime);
  }

  /**
   * Creates a scheduled vulnerability scanning policy that automatically sends vulnerability scanning tasks to user endpoint devices within the effective scope based on the configured cycle.
   * 
   * @param request - CreateVulScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVulScanScheduledStrategyResponse
   */
  async createVulScanScheduledStrategyWithOptions(request: $_model.CreateVulScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVulScanScheduledStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.scanBeginTime)) {
      body["ScanBeginTime"] = request.scanBeginTime;
    }

    if (!$dara.isNull(request.scanEndTime)) {
      body["ScanEndTime"] = request.scanEndTime;
    }

    if (!$dara.isNull(request.scanFrequency)) {
      body["ScanFrequency"] = request.scanFrequency;
    }

    if (!$dara.isNull(request.scanInterval)) {
      body["ScanInterval"] = request.scanInterval;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.strategyDescription)) {
      body["StrategyDescription"] = request.strategyDescription;
    }

    if (!$dara.isNull(request.strategyName)) {
      body["StrategyName"] = request.strategyName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVulScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVulScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.CreateVulScanScheduledStrategyResponse({}));
  }

  /**
   * Creates a scheduled vulnerability scanning policy that automatically sends vulnerability scanning tasks to user endpoint devices within the effective scope based on the configured cycle.
   * 
   * @param request - CreateVulScanScheduledStrategyRequest
   * @returns CreateVulScanScheduledStrategyResponse
   */
  async createVulScanScheduledStrategy(request: $_model.CreateVulScanScheduledStrategyRequest): Promise<$_model.CreateVulScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVulScanScheduledStrategyWithOptions(request, runtime);
  }

  /**
   * Creates an instant vulnerability scanning task and delivers it to user endpoint devices within the effective scope.
   * 
   * @param request - CreateVulScanTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVulScanTaskResponse
   */
  async createVulScanTaskWithOptions(request: $_model.CreateVulScanTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVulScanTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTimestamp)) {
      body["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.taskDescription)) {
      body["TaskDescription"] = request.taskDescription;
    }

    if (!$dara.isNull(request.taskName)) {
      body["TaskName"] = request.taskName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVulScanTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVulScanTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVulScanTaskResponse({}));
  }

  /**
   * Creates an instant vulnerability scanning task and delivers it to user endpoint devices within the effective scope.
   * 
   * @param request - CreateVulScanTaskRequest
   * @returns CreateVulScanTaskResponse
   */
  async createVulScanTask(request: $_model.CreateVulScanTaskRequest): Promise<$_model.CreateVulScanTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVulScanTaskWithOptions(request, runtime);
  }

  /**
   * Creates a vulnerability fix task that delivers the patch for a specified vulnerability to user endpoint devices and performs the installation.
   * 
   * @param tmpReq - CreateVulnerabilityFixTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVulnerabilityFixTaskResponse
   */
  async createVulnerabilityFixTaskWithOptions(tmpReq: $_model.CreateVulnerabilityFixTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVulnerabilityFixTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreateVulnerabilityFixTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.wuyingVulFixConfig)) {
      request.wuyingVulFixConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.wuyingVulFixConfig, "WuyingVulFixConfig", "json");
    }

    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTags)) {
      bodyFlat["DevTags"] = request.devTags;
    }

    if (!$dara.isNull(request.fixMode)) {
      body["FixMode"] = request.fixMode;
    }

    if (!$dara.isNull(request.maxDownloadSpeed)) {
      body["MaxDownloadSpeed"] = request.maxDownloadSpeed;
    }

    if (!$dara.isNull(request.updateId)) {
      body["UpdateId"] = request.updateId;
    }

    if (!$dara.isNull(request.wuyingVulFixConfigShrink)) {
      body["WuyingVulFixConfig"] = request.wuyingVulFixConfigShrink;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVulnerabilityFixTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVulnerabilityFixTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVulnerabilityFixTaskResponse({}));
  }

  /**
   * Creates a vulnerability fix task that delivers the patch for a specified vulnerability to user endpoint devices and performs the installation.
   * 
   * @param request - CreateVulnerabilityFixTaskRequest
   * @returns CreateVulnerabilityFixTaskResponse
   */
  async createVulnerabilityFixTask(request: $_model.CreateVulnerabilityFixTaskRequest): Promise<$_model.CreateVulnerabilityFixTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createVulnerabilityFixTaskWithOptions(request, runtime);
  }

  /**
   * Retrieves the invisible watermark transparent background image for web watermarks, screen watermarks, and App watermarks.
   * 
   * @param tmpReq - CreateWmBaseImageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWmBaseImageResponse
   */
  async createWmBaseImageWithOptions(tmpReq: $_model.CreateWmBaseImageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWmBaseImageResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWmBaseImageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.imageControl)) {
      request.imageControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.imageControl, "ImageControl", "json");
    }

    let query = { };
    if (!$dara.isNull(request.comment)) {
      query["comment"] = request.comment;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.height)) {
      body["Height"] = request.height;
    }

    if (!$dara.isNull(request.imageControlShrink)) {
      body["ImageControl"] = request.imageControlShrink;
    }

    if (!$dara.isNull(request.opacity)) {
      body["Opacity"] = request.opacity;
    }

    if (!$dara.isNull(request.scale)) {
      body["Scale"] = request.scale;
    }

    if (!$dara.isNull(request.width)) {
      body["Width"] = request.width;
    }

    if (!$dara.isNull(request.wmInfoBytesB64)) {
      body["WmInfoBytesB64"] = request.wmInfoBytesB64;
    }

    if (!$dara.isNull(request.wmInfoSize)) {
      body["WmInfoSize"] = request.wmInfoSize;
    }

    if (!$dara.isNull(request.wmInfoUint)) {
      body["WmInfoUint"] = request.wmInfoUint;
    }

    if (!$dara.isNull(request.wmType)) {
      body["WmType"] = request.wmType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWmBaseImage",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWmBaseImageResponse>(await this.callApi(params, req, runtime), new $_model.CreateWmBaseImageResponse({}));
  }

  /**
   * Retrieves the invisible watermark transparent background image for web watermarks, screen watermarks, and App watermarks.
   * 
   * @param request - CreateWmBaseImageRequest
   * @returns CreateWmBaseImageResponse
   */
  async createWmBaseImage(request: $_model.CreateWmBaseImageRequest): Promise<$_model.CreateWmBaseImageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWmBaseImageWithOptions(request, runtime);
  }

  /**
   * Creates a digital watermarking embedding node.
   * 
   * @remarks
   * By default, you can create up to 500 user groups.
   * 
   * @param tmpReq - CreateWmEmbedTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWmEmbedTaskResponse
   */
  async createWmEmbedTaskWithOptions(tmpReq: $_model.CreateWmEmbedTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWmEmbedTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWmEmbedTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.audioControl)) {
      request.audioControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.audioControl, "AudioControl", "json");
    }

    if (!$dara.isNull(tmpReq.csvControl)) {
      request.csvControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.csvControl, "CsvControl", "json");
    }

    if (!$dara.isNull(tmpReq.documentControl)) {
      request.documentControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.documentControl, "DocumentControl", "json");
    }

    if (!$dara.isNull(tmpReq.imageControl)) {
      request.imageControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.imageControl, "ImageControl", "json");
    }

    if (!$dara.isNull(tmpReq.videoControl)) {
      request.videoControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.videoControl, "VideoControl", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.audioControlShrink)) {
      body["AudioControl"] = request.audioControlShrink;
    }

    if (!$dara.isNull(request.csvControlShrink)) {
      body["CsvControl"] = request.csvControlShrink;
    }

    if (!$dara.isNull(request.documentControlShrink)) {
      body["DocumentControl"] = request.documentControlShrink;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.filename)) {
      body["Filename"] = request.filename;
    }

    if (!$dara.isNull(request.imageControlShrink)) {
      body["ImageControl"] = request.imageControlShrink;
    }

    if (!$dara.isNull(request.imageEmbedJpegQuality)) {
      body["ImageEmbedJpegQuality"] = request.imageEmbedJpegQuality;
    }

    if (!$dara.isNull(request.imageEmbedLevel)) {
      body["ImageEmbedLevel"] = request.imageEmbedLevel;
    }

    if (!$dara.isNull(request.invisibleEnable)) {
      body["InvisibleEnable"] = request.invisibleEnable;
    }

    if (!$dara.isNull(request.videoBitrate)) {
      body["VideoBitrate"] = request.videoBitrate;
    }

    if (!$dara.isNull(request.videoControlShrink)) {
      body["VideoControl"] = request.videoControlShrink;
    }

    if (!$dara.isNull(request.videoIsLong)) {
      body["VideoIsLong"] = request.videoIsLong;
    }

    if (!$dara.isNull(request.wmInfoBytesB64)) {
      body["WmInfoBytesB64"] = request.wmInfoBytesB64;
    }

    if (!$dara.isNull(request.wmInfoSize)) {
      body["WmInfoSize"] = request.wmInfoSize;
    }

    if (!$dara.isNull(request.wmInfoUint)) {
      body["WmInfoUint"] = request.wmInfoUint;
    }

    if (!$dara.isNull(request.wmType)) {
      body["WmType"] = request.wmType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWmEmbedTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWmEmbedTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateWmEmbedTaskResponse({}));
  }

  /**
   * Creates a digital watermarking embedding node.
   * 
   * @remarks
   * By default, you can create up to 500 user groups.
   * 
   * @param request - CreateWmEmbedTaskRequest
   * @returns CreateWmEmbedTaskResponse
   */
  async createWmEmbedTask(request: $_model.CreateWmEmbedTaskRequest): Promise<$_model.CreateWmEmbedTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWmEmbedTaskWithOptions(request, runtime);
  }

  /**
   * Creates a digital watermarking fetch node.
   * 
   * @param tmpReq - CreateWmExtractTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWmExtractTaskResponse
   */
  async createWmExtractTaskWithOptions(tmpReq: $_model.CreateWmExtractTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWmExtractTaskResponse> {
    tmpReq.validate();
    let request = new $_model.CreateWmExtractTaskShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.csvControl)) {
      request.csvControlShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.csvControl, "CsvControl", "json");
    }

    if (!$dara.isNull(tmpReq.imageExtractParamsOpenApi)) {
      request.imageExtractParamsOpenApiShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.imageExtractParamsOpenApi, "ImageExtractParamsOpenApi", "json");
    }

    let query = { };
    if (!$dara.isNull(request.csvControlShrink)) {
      query["CsvControl"] = request.csvControlShrink;
    }

    if (!$dara.isNull(request.imageExtractParamsOpenApiShrink)) {
      query["ImageExtractParamsOpenApi"] = request.imageExtractParamsOpenApiShrink;
    }

    if (!$dara.isNull(request.isClientEmbed)) {
      query["IsClientEmbed"] = request.isClientEmbed;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.documentIsCapture)) {
      body["DocumentIsCapture"] = request.documentIsCapture;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["FileUrl"] = request.fileUrl;
    }

    if (!$dara.isNull(request.filename)) {
      body["Filename"] = request.filename;
    }

    if (!$dara.isNull(request.videoIsLong)) {
      body["VideoIsLong"] = request.videoIsLong;
    }

    if (!$dara.isNull(request.videoSpeed)) {
      body["VideoSpeed"] = request.videoSpeed;
    }

    if (!$dara.isNull(request.wmInfoSize)) {
      body["WmInfoSize"] = request.wmInfoSize;
    }

    if (!$dara.isNull(request.wmType)) {
      body["WmType"] = request.wmType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWmExtractTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWmExtractTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateWmExtractTaskResponse({}));
  }

  /**
   * Creates a digital watermarking fetch node.
   * 
   * @param request - CreateWmExtractTaskRequest
   * @returns CreateWmExtractTaskResponse
   */
  async createWmExtractTask(request: $_model.CreateWmExtractTaskRequest): Promise<$_model.CreateWmExtractTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWmExtractTaskWithOptions(request, runtime);
  }

  /**
   * Creates a mapping from string-format watermark information to digital-format watermark information.
   * 
   * @param request - CreateWmInfoMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWmInfoMappingResponse
   */
  async createWmInfoMappingWithOptions(request: $_model.CreateWmInfoMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWmInfoMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.wmInfoBytesB64)) {
      body["WmInfoBytesB64"] = request.wmInfoBytesB64;
    }

    if (!$dara.isNull(request.wmInfoSize)) {
      body["WmInfoSize"] = request.wmInfoSize;
    }

    if (!$dara.isNull(request.wmType)) {
      body["WmType"] = request.wmType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWmInfoMapping",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWmInfoMappingResponse>(await this.callApi(params, req, runtime), new $_model.CreateWmInfoMappingResponse({}));
  }

  /**
   * Creates a mapping from string-format watermark information to digital-format watermark information.
   * 
   * @param request - CreateWmInfoMappingRequest
   * @returns CreateWmInfoMappingResponse
   */
  async createWmInfoMapping(request: $_model.CreateWmInfoMappingRequest): Promise<$_model.CreateWmInfoMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWmInfoMappingWithOptions(request, runtime);
  }

  /**
   * Deletes approval processes in batches from your Alibaba Cloud account.
   * 
   * @param request - DeleteApprovalProcessesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteApprovalProcessesResponse
   */
  async deleteApprovalProcessesWithOptions(request: $_model.DeleteApprovalProcessesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteApprovalProcessesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.processIds)) {
      bodyFlat["ProcessIds"] = request.processIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteApprovalProcesses",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteApprovalProcessesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteApprovalProcessesResponse({}));
  }

  /**
   * Deletes approval processes in batches from your Alibaba Cloud account.
   * 
   * @param request - DeleteApprovalProcessesRequest
   * @returns DeleteApprovalProcessesResponse
   */
  async deleteApprovalProcesses(request: $_model.DeleteApprovalProcessesRequest): Promise<$_model.DeleteApprovalProcessesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteApprovalProcessesWithOptions(request, runtime);
  }

  /**
   * Delete a specified user from your Alibaba Cloud account\\"s custom identity source.
   * 
   * @param request - DeleteClientUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteClientUserResponse
   */
  async deleteClientUserWithOptions(request: $_model.DeleteClientUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteClientUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteClientUser",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteClientUserResponse>(await this.callApi(params, req, runtime), new $_model.DeleteClientUserResponse({}));
  }

  /**
   * Delete a specified user from your Alibaba Cloud account\\"s custom identity source.
   * 
   * @param request - DeleteClientUserRequest
   * @returns DeleteClientUserResponse
   */
  async deleteClientUser(request: $_model.DeleteClientUserRequest): Promise<$_model.DeleteClientUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteClientUserWithOptions(request, runtime);
  }

  /**
   * Deletes a connector.
   * 
   * @param request - DeleteConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConnectorResponse
   */
  async deleteConnectorWithOptions(request: $_model.DeleteConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connectorId)) {
      body["ConnectorId"] = request.connectorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConnector",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConnectorResponse({}));
  }

  /**
   * Deletes a connector.
   * 
   * @param request - DeleteConnectorRequest
   * @returns DeleteConnectorResponse
   */
  async deleteConnector(request: $_model.DeleteConnectorRequest): Promise<$_model.DeleteConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteConnectorWithOptions(request, runtime);
  }

  /**
   * Deletes a ConnectorClient under the current Alibaba Cloud account.
   * 
   * @param request - DeleteConnectorClientRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConnectorClientResponse
   */
  async deleteConnectorClientWithOptions(request: $_model.DeleteConnectorClientRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConnectorClientResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connectorId)) {
      body["ConnectorId"] = request.connectorId;
    }

    if (!$dara.isNull(request.devTag)) {
      body["DevTag"] = request.devTag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConnectorClient",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConnectorClientResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConnectorClientResponse({}));
  }

  /**
   * Deletes a ConnectorClient under the current Alibaba Cloud account.
   * 
   * @param request - DeleteConnectorClientRequest
   * @returns DeleteConnectorClientResponse
   */
  async deleteConnectorClient(request: $_model.DeleteConnectorClientRequest): Promise<$_model.DeleteConnectorClientResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteConnectorClientWithOptions(request, runtime);
  }

  /**
   * Deletes instance tags in batches.
   * 
   * @param request - DeleteDeviceGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDeviceGroupsResponse
   */
  async deleteDeviceGroupsWithOptions(request: $_model.DeleteDeviceGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDeviceGroupsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deviceGroupIds)) {
      bodyFlat["DeviceGroupIds"] = request.deviceGroupIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDeviceGroups",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDeviceGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDeviceGroupsResponse({}));
  }

  /**
   * Deletes instance tags in batches.
   * 
   * @param request - DeleteDeviceGroupsRequest
   * @returns DeleteDeviceGroupsResponse
   */
  async deleteDeviceGroups(request: $_model.DeleteDeviceGroupsRequest): Promise<$_model.DeleteDeviceGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDeviceGroupsWithOptions(request, runtime);
  }

  /**
   * Deletes detection records of a specified vulnerability from specified user endpoint devices in batches.
   * 
   * @param request - DeleteDevicesVulnerabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDevicesVulnerabilityResponse
   */
  async deleteDevicesVulnerabilityWithOptions(request: $_model.DeleteDevicesVulnerabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDevicesVulnerabilityResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTags)) {
      bodyFlat["DevTags"] = request.devTags;
    }

    if (!$dara.isNull(request.updateId)) {
      body["UpdateId"] = request.updateId;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDevicesVulnerability",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDevicesVulnerabilityResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDevicesVulnerabilityResponse({}));
  }

  /**
   * Deletes detection records of a specified vulnerability from specified user endpoint devices in batches.
   * 
   * @param request - DeleteDevicesVulnerabilityRequest
   * @returns DeleteDevicesVulnerabilityResponse
   */
  async deleteDevicesVulnerability(request: $_model.DeleteDevicesVulnerabilityRequest): Promise<$_model.DeleteDevicesVulnerabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDevicesVulnerabilityWithOptions(request, runtime);
  }

  /**
   * Deletes a domain name list.
   * 
   * @remarks
   * Deletes a specified domain name list under the current tenant. Before deletion, the system checks whether any domain name policy references the list. If a reference exists, the deletion is rejected.
   * 
   * @param request - DeleteDomainMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDomainMetaResponse
   */
  async deleteDomainMetaWithOptions(request: $_model.DeleteDomainMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDomainMetaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listId)) {
      body["ListId"] = request.listId;
    }

    if (!$dara.isNull(request.listType)) {
      body["ListType"] = request.listType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDomainMeta",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDomainMetaResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDomainMetaResponse({}));
  }

  /**
   * Deletes a domain name list.
   * 
   * @remarks
   * Deletes a specified domain name list under the current tenant. Before deletion, the system checks whether any domain name policy references the list. If a reference exists, the deletion is rejected.
   * 
   * @param request - DeleteDomainMetaRequest
   * @returns DeleteDomainMetaResponse
   */
  async deleteDomainMeta(request: $_model.DeleteDomainMetaRequest): Promise<$_model.DeleteDomainMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDomainMetaWithOptions(request, runtime);
  }

  /**
   * Delete a dynamic route from your current Alibaba Cloud account.
   * 
   * @param request - DeleteDynamicRouteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDynamicRouteResponse
   */
  async deleteDynamicRouteWithOptions(request: $_model.DeleteDynamicRouteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDynamicRouteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dynamicRouteId)) {
      query["DynamicRouteId"] = request.dynamicRouteId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDynamicRoute",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDynamicRouteResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDynamicRouteResponse({}));
  }

  /**
   * Delete a dynamic route from your current Alibaba Cloud account.
   * 
   * @param request - DeleteDynamicRouteRequest
   * @returns DeleteDynamicRouteResponse
   */
  async deleteDynamicRoute(request: $_model.DeleteDynamicRouteRequest): Promise<$_model.DeleteDynamicRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDynamicRouteWithOptions(request, runtime);
  }

  /**
   * Deletes an enterprise acceleration policy.
   * 
   * @param request - DeleteEnterpriseAcceleratePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnterpriseAcceleratePolicyResponse
   */
  async deleteEnterpriseAcceleratePolicyWithOptions(request: $_model.DeleteEnterpriseAcceleratePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnterpriseAcceleratePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnterpriseAcceleratePolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnterpriseAcceleratePolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnterpriseAcceleratePolicyResponse({}));
  }

  /**
   * Deletes an enterprise acceleration policy.
   * 
   * @param request - DeleteEnterpriseAcceleratePolicyRequest
   * @returns DeleteEnterpriseAcceleratePolicyResponse
   */
  async deleteEnterpriseAcceleratePolicy(request: $_model.DeleteEnterpriseAcceleratePolicyRequest): Promise<$_model.DeleteEnterpriseAcceleratePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEnterpriseAcceleratePolicyWithOptions(request, runtime);
  }

  /**
   * Deletes enterprise acceleration addresses.
   * 
   * @param request - DeleteEnterpriseAccelerateTargetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEnterpriseAccelerateTargetResponse
   */
  async deleteEnterpriseAccelerateTargetWithOptions(request: $_model.DeleteEnterpriseAccelerateTargetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEnterpriseAccelerateTargetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.target)) {
      bodyFlat["Target"] = request.target;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEnterpriseAccelerateTarget",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEnterpriseAccelerateTargetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEnterpriseAccelerateTargetResponse({}));
  }

  /**
   * Deletes enterprise acceleration addresses.
   * 
   * @param request - DeleteEnterpriseAccelerateTargetRequest
   * @returns DeleteEnterpriseAccelerateTargetResponse
   */
  async deleteEnterpriseAccelerateTarget(request: $_model.DeleteEnterpriseAccelerateTargetRequest): Promise<$_model.DeleteEnterpriseAccelerateTargetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEnterpriseAccelerateTargetWithOptions(request, runtime);
  }

  /**
   * Deletes a forwarding rule.
   * 
   * @param request - DeleteForwardStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteForwardStrategyResponse
   */
  async deleteForwardStrategyWithOptions(request: $_model.DeleteForwardStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteForwardStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.forwardId)) {
      body["ForwardId"] = request.forwardId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteForwardStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteForwardStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteForwardStrategyResponse({}));
  }

  /**
   * Deletes a forwarding rule.
   * 
   * @param request - DeleteForwardStrategyRequest
   * @returns DeleteForwardStrategyResponse
   */
  async deleteForwardStrategy(request: $_model.DeleteForwardStrategyRequest): Promise<$_model.DeleteForwardStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteForwardStrategyWithOptions(request, runtime);
  }

  /**
   * Delete a department from a custom identity provider in your Alibaba Cloud account.
   * 
   * @param request - DeleteIdpDepartmentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIdpDepartmentResponse
   */
  async deleteIdpDepartmentWithOptions(request: $_model.DeleteIdpDepartmentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIdpDepartmentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.departmentId)) {
      query["DepartmentId"] = request.departmentId;
    }

    if (!$dara.isNull(request.idpConfigId)) {
      query["IdpConfigId"] = request.idpConfigId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIdpDepartment",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIdpDepartmentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIdpDepartmentResponse({}));
  }

  /**
   * Delete a department from a custom identity provider in your Alibaba Cloud account.
   * 
   * @param request - DeleteIdpDepartmentRequest
   * @returns DeleteIdpDepartmentResponse
   */
  async deleteIdpDepartment(request: $_model.DeleteIdpDepartmentRequest): Promise<$_model.DeleteIdpDepartmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIdpDepartmentWithOptions(request, runtime);
  }

  /**
   * Deletes a user\\"s One-Time Password (OTP) configuration.
   * 
   * @param request - DeleteOtpConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOtpConfigResponse
   */
  async deleteOtpConfigWithOptions(request: $_model.DeleteOtpConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOtpConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.username)) {
      body["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOtpConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOtpConfigResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOtpConfigResponse({}));
  }

  /**
   * Deletes a user\\"s One-Time Password (OTP) configuration.
   * 
   * @param request - DeleteOtpConfigRequest
   * @returns DeleteOtpConfigResponse
   */
  async deleteOtpConfig(request: $_model.DeleteOtpConfigRequest): Promise<$_model.DeleteOtpConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteOtpConfigWithOptions(request, runtime);
  }

  /**
   * Deletes an internal network access application from your Alibaba Cloud account.
   * 
   * @remarks
   * You cannot delete an application if it is referenced by an office zone or a policy. For more information, see:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): Lists internal network access applications.
   * - [ListPrivateAccessPolicies](~~ListPrivateAccessPolices~~): Lists internal network access policies.
   * 
   * @param request - DeletePrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrivateAccessApplicationResponse
   */
  async deletePrivateAccessApplicationWithOptions(request: $_model.DeletePrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrivateAccessApplicationResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationId)) {
      body["ApplicationId"] = request.applicationId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrivateAccessApplicationResponse({}));
  }

  /**
   * Deletes an internal network access application from your Alibaba Cloud account.
   * 
   * @remarks
   * You cannot delete an application if it is referenced by an office zone or a policy. For more information, see:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): Lists internal network access applications.
   * - [ListPrivateAccessPolicies](~~ListPrivateAccessPolices~~): Lists internal network access policies.
   * 
   * @param request - DeletePrivateAccessApplicationRequest
   * @returns DeletePrivateAccessApplicationResponse
   */
  async deletePrivateAccessApplication(request: $_model.DeletePrivateAccessApplicationRequest): Promise<$_model.DeletePrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Deletes a private network access policy for the current Alibaba Cloud account.
   * 
   * @param request - DeletePrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrivateAccessPolicyResponse
   */
  async deletePrivateAccessPolicyWithOptions(request: $_model.DeletePrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrivateAccessPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyId)) {
      body["PolicyId"] = request.policyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrivateAccessPolicyResponse({}));
  }

  /**
   * Deletes a private network access policy for the current Alibaba Cloud account.
   * 
   * @param request - DeletePrivateAccessPolicyRequest
   * @returns DeletePrivateAccessPolicyResponse
   */
  async deletePrivateAccessPolicy(request: $_model.DeletePrivateAccessPolicyRequest): Promise<$_model.DeletePrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes an internal access tag from the current Alibaba Cloud account.
   * 
   * @remarks
   * Deletion is not allowed when the tag is referenced by applications, office networks, or policies. References:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): Lists internal access applications.
   * - [ListPrivateAccessTags](~~ListPrivateAccessTags~~): Lists internal access tags.
   * - [ListPrivateAccessPolices](~~ListPrivateAccessPolices~~): Lists internal access policies.
   * 
   * @param request - DeletePrivateAccessTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrivateAccessTagResponse
   */
  async deletePrivateAccessTagWithOptions(request: $_model.DeletePrivateAccessTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrivateAccessTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tagId)) {
      body["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrivateAccessTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrivateAccessTagResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrivateAccessTagResponse({}));
  }

  /**
   * Deletes an internal access tag from the current Alibaba Cloud account.
   * 
   * @remarks
   * Deletion is not allowed when the tag is referenced by applications, office networks, or policies. References:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): Lists internal access applications.
   * - [ListPrivateAccessTags](~~ListPrivateAccessTags~~): Lists internal access tags.
   * - [ListPrivateAccessPolices](~~ListPrivateAccessPolices~~): Lists internal access policies.
   * 
   * @param request - DeletePrivateAccessTagRequest
   * @returns DeletePrivateAccessTagResponse
   */
  async deletePrivateAccessTag(request: $_model.DeletePrivateAccessTagRequest): Promise<$_model.DeletePrivateAccessTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePrivateAccessTagWithOptions(request, runtime);
  }

  /**
   * Deletes software prohibition policies in batches.
   * 
   * @param request - DeleteProhibitedPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProhibitedPoliciesResponse
   */
  async deleteProhibitedPoliciesWithOptions(request: $_model.DeleteProhibitedPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProhibitedPoliciesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyIds)) {
      bodyFlat["PolicyIds"] = request.policyIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProhibitedPolicies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProhibitedPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProhibitedPoliciesResponse({}));
  }

  /**
   * Deletes software prohibition policies in batches.
   * 
   * @param request - DeleteProhibitedPoliciesRequest
   * @returns DeleteProhibitedPoliciesResponse
   */
  async deleteProhibitedPolicies(request: $_model.DeleteProhibitedPoliciesRequest): Promise<$_model.DeleteProhibitedPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProhibitedPoliciesWithOptions(request, runtime);
  }

  /**
   * Deletes custom prohibited software in batches.
   * 
   * @param request - DeleteProhibitedSoftwareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProhibitedSoftwareResponse
   */
  async deleteProhibitedSoftwareWithOptions(request: $_model.DeleteProhibitedSoftwareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProhibitedSoftwareResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.softwareIds)) {
      bodyFlat["SoftwareIds"] = request.softwareIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProhibitedSoftware",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProhibitedSoftwareResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProhibitedSoftwareResponse({}));
  }

  /**
   * Deletes custom prohibited software in batches.
   * 
   * @param request - DeleteProhibitedSoftwareRequest
   * @returns DeleteProhibitedSoftwareResponse
   */
  async deleteProhibitedSoftware(request: $_model.DeleteProhibitedSoftwareRequest): Promise<$_model.DeleteProhibitedSoftwareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProhibitedSoftwareWithOptions(request, runtime);
  }

  /**
   * Deletes custom prohibited software labels in batches.
   * 
   * @param request - DeleteProhibitedTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProhibitedTagsResponse
   */
  async deleteProhibitedTagsWithOptions(request: $_model.DeleteProhibitedTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProhibitedTagsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProhibitedTags",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProhibitedTagsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProhibitedTagsResponse({}));
  }

  /**
   * Deletes custom prohibited software labels in batches.
   * 
   * @param request - DeleteProhibitedTagsRequest
   * @returns DeleteProhibitedTagsResponse
   */
  async deleteProhibitedTags(request: $_model.DeleteProhibitedTagsRequest): Promise<$_model.DeleteProhibitedTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProhibitedTagsWithOptions(request, runtime);
  }

  /**
   * Batch delete device registration policies under your Alibaba Cloud account.
   * 
   * @param request - DeleteRegistrationPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRegistrationPoliciesResponse
   */
  async deleteRegistrationPoliciesWithOptions(request: $_model.DeleteRegistrationPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRegistrationPoliciesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyIds)) {
      bodyFlat["PolicyIds"] = request.policyIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRegistrationPolicies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRegistrationPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRegistrationPoliciesResponse({}));
  }

  /**
   * Batch delete device registration policies under your Alibaba Cloud account.
   * 
   * @param request - DeleteRegistrationPoliciesRequest
   * @returns DeleteRegistrationPoliciesResponse
   */
  async deleteRegistrationPolicies(request: $_model.DeleteRegistrationPoliciesRequest): Promise<$_model.DeleteRegistrationPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteRegistrationPoliciesWithOptions(request, runtime);
  }

  /**
   * Deletes user tags.
   * 
   * @param request - DeleteSaseUserTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSaseUserTagResponse
   */
  async deleteSaseUserTagWithOptions(request: $_model.DeleteSaseUserTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSaseUserTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSaseUserTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSaseUserTagResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSaseUserTagResponse({}));
  }

  /**
   * Deletes user tags.
   * 
   * @param request - DeleteSaseUserTagRequest
   * @returns DeleteSaseUserTagResponse
   */
  async deleteSaseUserTag(request: $_model.DeleteSaseUserTagRequest): Promise<$_model.DeleteSaseUserTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSaseUserTagWithOptions(request, runtime);
  }

  /**
   * Deletes user endpoint devices in batches.
   * 
   * @remarks
   * You can delete up to 100 devices at a time. Each device must be in a non-online status. If some device IDs in the specified collection do not meet the status requirement, only the devices that meet the requirement are deleted, and the operation still returns a success response.
   * 
   * @param request - DeleteUserDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserDevicesResponse
   */
  async deleteUserDevicesWithOptions(request: $_model.DeleteUserDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserDevicesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deviceTags)) {
      bodyFlat["DeviceTags"] = request.deviceTags;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUserDevices",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUserDevicesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUserDevicesResponse({}));
  }

  /**
   * Deletes user endpoint devices in batches.
   * 
   * @remarks
   * You can delete up to 100 devices at a time. Each device must be in a non-online status. If some device IDs in the specified collection do not meet the status requirement, only the devices that meet the requirement are deleted, and the operation still returns a success response.
   * 
   * @param request - DeleteUserDevicesRequest
   * @returns DeleteUserDevicesResponse
   */
  async deleteUserDevices(request: $_model.DeleteUserDevicesRequest): Promise<$_model.DeleteUserDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUserDevicesWithOptions(request, runtime);
  }

  /**
   * Delete a user group in your Alibaba Cloud account.
   * 
   * @remarks
   * For more information, see:
   * - [ListPolicesForUserGroup](~~ListPolicesForUserGroup~~): Query policies attached to a user group.
   * 
   * @param request - DeleteUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserGroupResponse
   */
  async deleteUserGroupWithOptions(request: $_model.DeleteUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupId)) {
      body["UserGroupId"] = request.userGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUserGroup",
      version: "2023-01-20",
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
   * Delete a user group in your Alibaba Cloud account.
   * 
   * @remarks
   * For more information, see:
   * - [ListPolicesForUserGroup](~~ListPolicesForUserGroup~~): Query policies attached to a user group.
   * 
   * @param request - DeleteUserGroupRequest
   * @returns DeleteUserGroupResponse
   */
  async deleteUserGroup(request: $_model.DeleteUserGroupRequest): Promise<$_model.DeleteUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUserGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a virus file record that failed to be handled. Only records with a handling action of Fail can be deleted. This operation does not delete the actual file on the user\\"s endpoint device.
   * 
   * @param request - DeleteVirusFileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVirusFileResponse
   */
  async deleteVirusFileWithOptions(request: $_model.DeleteVirusFileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVirusFileResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTag)) {
      body["DevTag"] = request.devTag;
    }

    if (!$dara.isNull(request.fileMd5)) {
      body["FileMd5"] = request.fileMd5;
    }

    if (!$dara.isNull(request.filePath)) {
      body["FilePath"] = request.filePath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVirusFile",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVirusFileResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVirusFileResponse({}));
  }

  /**
   * Deletes a virus file record that failed to be handled. Only records with a handling action of Fail can be deleted. This operation does not delete the actual file on the user\\"s endpoint device.
   * 
   * @param request - DeleteVirusFileRequest
   * @returns DeleteVirusFileResponse
   */
  async deleteVirusFile(request: $_model.DeleteVirusFileRequest): Promise<$_model.DeleteVirusFileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVirusFileWithOptions(request, runtime);
  }

  /**
   * Deletes virus scheduled scan policies in batches. After deletion, no new scan tasks are triggered, but scan tasks that have already been dispatched are not affected. If any policy ID does not belong to the current Alibaba Cloud account, the entire deletion fails.
   * 
   * @param request - DeleteVirusScanScheduledStrategiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVirusScanScheduledStrategiesResponse
   */
  async deleteVirusScanScheduledStrategiesWithOptions(request: $_model.DeleteVirusScanScheduledStrategiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVirusScanScheduledStrategiesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.strategyIds)) {
      bodyFlat["StrategyIds"] = request.strategyIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVirusScanScheduledStrategies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVirusScanScheduledStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVirusScanScheduledStrategiesResponse({}));
  }

  /**
   * Deletes virus scheduled scan policies in batches. After deletion, no new scan tasks are triggered, but scan tasks that have already been dispatched are not affected. If any policy ID does not belong to the current Alibaba Cloud account, the entire deletion fails.
   * 
   * @param request - DeleteVirusScanScheduledStrategiesRequest
   * @returns DeleteVirusScanScheduledStrategiesResponse
   */
  async deleteVirusScanScheduledStrategies(request: $_model.DeleteVirusScanScheduledStrategiesRequest): Promise<$_model.DeleteVirusScanScheduledStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVirusScanScheduledStrategiesWithOptions(request, runtime);
  }

  /**
   * Deletes a specified scheduled vulnerability scanning policy.
   * 
   * @param request - DeleteVulScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteVulScanScheduledStrategyResponse
   */
  async deleteVulScanScheduledStrategyWithOptions(request: $_model.DeleteVulScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteVulScanScheduledStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.strategyId)) {
      body["StrategyId"] = request.strategyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteVulScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteVulScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteVulScanScheduledStrategyResponse({}));
  }

  /**
   * Deletes a specified scheduled vulnerability scanning policy.
   * 
   * @param request - DeleteVulScanScheduledStrategyRequest
   * @returns DeleteVulScanScheduledStrategyResponse
   */
  async deleteVulScanScheduledStrategy(request: $_model.DeleteVulScanScheduledStrategyRequest): Promise<$_model.DeleteVulScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteVulScanScheduledStrategyWithOptions(request, runtime);
  }

  /**
   * Queries the health check reports for specified internal-facing applications within a specified time range. The reports include the health check mode, latest status, success and failure counts, and failure details.
   * 
   * @param request - DescribeApplicationHealthCheckReportsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeApplicationHealthCheckReportsResponse
   */
  async describeApplicationHealthCheckReportsWithOptions(request: $_model.DescribeApplicationHealthCheckReportsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeApplicationHealthCheckReportsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeApplicationHealthCheckReports",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeApplicationHealthCheckReportsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeApplicationHealthCheckReportsResponse({}));
  }

  /**
   * Queries the health check reports for specified internal-facing applications within a specified time range. The reports include the health check mode, latest status, success and failure counts, and failure details.
   * 
   * @param request - DescribeApplicationHealthCheckReportsRequest
   * @returns DescribeApplicationHealthCheckReportsResponse
   */
  async describeApplicationHealthCheckReports(request: $_model.DescribeApplicationHealthCheckReportsRequest): Promise<$_model.DescribeApplicationHealthCheckReportsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeApplicationHealthCheckReportsWithOptions(request, runtime);
  }

  /**
   * Detaches private network access applications from a Connector in your Alibaba Cloud account.
   * 
   * @deprecated OpenAPI DetachApplication2Connector is deprecated, please use csas::2023-01-20::ModifyForwardStrategy instead.
   * 
   * @param tmpReq - DetachApplication2ConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachApplication2ConnectorResponse
   */
  async detachApplication2ConnectorWithOptions(tmpReq: $_model.DetachApplication2ConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachApplication2ConnectorResponse> {
    tmpReq.validate();
    let request = new $_model.DetachApplication2ConnectorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.applicationIds)) {
      request.applicationIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.applicationIds, "ApplicationIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIdsShrink)) {
      body["ApplicationIds"] = request.applicationIdsShrink;
    }

    if (!$dara.isNull(request.connectorId)) {
      body["ConnectorId"] = request.connectorId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachApplication2Connector",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachApplication2ConnectorResponse>(await this.callApi(params, req, runtime), new $_model.DetachApplication2ConnectorResponse({}));
  }

  /**
   * Detaches private network access applications from a Connector in your Alibaba Cloud account.
   * 
   * @deprecated OpenAPI DetachApplication2Connector is deprecated, please use csas::2023-01-20::ModifyForwardStrategy instead.
   * 
   * @param request - DetachApplication2ConnectorRequest
   * @returns DetachApplication2ConnectorResponse
   */
  // Deprecated
  async detachApplication2Connector(request: $_model.DetachApplication2ConnectorRequest): Promise<$_model.DetachApplication2ConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachApplication2ConnectorWithOptions(request, runtime);
  }

  /**
   * Detach a business policy from an approval process.
   * 
   * @param request - DetachPolicy2ApprovalProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachPolicy2ApprovalProcessResponse
   */
  async detachPolicy2ApprovalProcessWithOptions(request: $_model.DetachPolicy2ApprovalProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachPolicy2ApprovalProcessResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.policyId)) {
      body["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.policyType)) {
      body["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.processId)) {
      body["ProcessId"] = request.processId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachPolicy2ApprovalProcess",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachPolicy2ApprovalProcessResponse>(await this.callApi(params, req, runtime), new $_model.DetachPolicy2ApprovalProcessResponse({}));
  }

  /**
   * Detach a business policy from an approval process.
   * 
   * @param request - DetachPolicy2ApprovalProcessRequest
   * @returns DetachPolicy2ApprovalProcessResponse
   */
  async detachPolicy2ApprovalProcess(request: $_model.DetachPolicy2ApprovalProcessRequest): Promise<$_model.DetachPolicy2ApprovalProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachPolicy2ApprovalProcessWithOptions(request, runtime);
  }

  /**
   * Disables an enterprise acceleration policy.
   * 
   * @param request - DisableEnterpriseAcceleratePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableEnterpriseAcceleratePolicyResponse
   */
  async disableEnterpriseAcceleratePolicyWithOptions(request: $_model.DisableEnterpriseAcceleratePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableEnterpriseAcceleratePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableEnterpriseAcceleratePolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableEnterpriseAcceleratePolicyResponse>(await this.callApi(params, req, runtime), new $_model.DisableEnterpriseAcceleratePolicyResponse({}));
  }

  /**
   * Disables an enterprise acceleration policy.
   * 
   * @param request - DisableEnterpriseAcceleratePolicyRequest
   * @returns DisableEnterpriseAcceleratePolicyResponse
   */
  async disableEnterpriseAcceleratePolicy(request: $_model.DisableEnterpriseAcceleratePolicyRequest): Promise<$_model.DisableEnterpriseAcceleratePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableEnterpriseAcceleratePolicyWithOptions(request, runtime);
  }

  /**
   * Enables an enterprise acceleration policy.
   * 
   * @param request - EnableEnterpriseAcceleratePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableEnterpriseAcceleratePolicyResponse
   */
  async enableEnterpriseAcceleratePolicyWithOptions(request: $_model.EnableEnterpriseAcceleratePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableEnterpriseAcceleratePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableEnterpriseAcceleratePolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableEnterpriseAcceleratePolicyResponse>(await this.callApi(params, req, runtime), new $_model.EnableEnterpriseAcceleratePolicyResponse({}));
  }

  /**
   * Enables an enterprise acceleration policy.
   * 
   * @param request - EnableEnterpriseAcceleratePolicyRequest
   * @returns EnableEnterpriseAcceleratePolicyResponse
   */
  async enableEnterpriseAcceleratePolicy(request: $_model.EnableEnterpriseAcceleratePolicyRequest): Promise<$_model.EnableEnterpriseAcceleratePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableEnterpriseAcceleratePolicyWithOptions(request, runtime);
  }

  /**
   * Export a list of user terminal devices to an Excel file.
   * 
   * @param request - ExportUserDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportUserDevicesResponse
   */
  async exportUserDevicesWithOptions(request: $_model.ExportUserDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExportUserDevicesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.appStatuses)) {
      bodyFlat["AppStatuses"] = request.appStatuses;
    }

    if (!$dara.isNull(request.department)) {
      body["Department"] = request.department;
    }

    if (!$dara.isNull(request.deviceBelong)) {
      body["DeviceBelong"] = request.deviceBelong;
    }

    if (!$dara.isNull(request.deviceStatuses)) {
      bodyFlat["DeviceStatuses"] = request.deviceStatuses;
    }

    if (!$dara.isNull(request.deviceTags)) {
      bodyFlat["DeviceTags"] = request.deviceTags;
    }

    if (!$dara.isNull(request.deviceTypes)) {
      bodyFlat["DeviceTypes"] = request.deviceTypes;
    }

    if (!$dara.isNull(request.dlpStatuses)) {
      bodyFlat["DlpStatuses"] = request.dlpStatuses;
    }

    if (!$dara.isNull(request.hostname)) {
      body["Hostname"] = request.hostname;
    }

    if (!$dara.isNull(request.iaStatuses)) {
      bodyFlat["IaStatuses"] = request.iaStatuses;
    }

    if (!$dara.isNull(request.mac)) {
      body["Mac"] = request.mac;
    }

    if (!$dara.isNull(request.nacStatuses)) {
      bodyFlat["NacStatuses"] = request.nacStatuses;
    }

    if (!$dara.isNull(request.paStatuses)) {
      bodyFlat["PaStatuses"] = request.paStatuses;
    }

    if (!$dara.isNull(request.saseUserId)) {
      body["SaseUserId"] = request.saseUserId;
    }

    if (!$dara.isNull(request.sharingStatus)) {
      body["SharingStatus"] = request.sharingStatus;
    }

    if (!$dara.isNull(request.username)) {
      body["Username"] = request.username;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportUserDevices",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportUserDevicesResponse>(await this.callApi(params, req, runtime), new $_model.ExportUserDevicesResponse({}));
  }

  /**
   * Export a list of user terminal devices to an Excel file.
   * 
   * @param request - ExportUserDevicesRequest
   * @returns ExportUserDevicesResponse
   */
  async exportUserDevices(request: $_model.ExportUserDevicesRequest): Promise<$_model.ExportUserDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.exportUserDevicesWithOptions(request, runtime);
  }

  /**
   * Queries the identity provider configuration enabled for your Alibaba Cloud account.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetActiveIdpConfigResponse
   */
  async getActiveIdpConfigWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetActiveIdpConfigResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetActiveIdpConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetActiveIdpConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetActiveIdpConfigResponse({}));
  }

  /**
   * Queries the identity provider configuration enabled for your Alibaba Cloud account.
   * @returns GetActiveIdpConfigResponse
   */
  async getActiveIdpConfig(): Promise<$_model.GetActiveIdpConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getActiveIdpConfigWithOptions(runtime);
  }

  /**
   * Queries the real-time antivirus defense policy of the current Alibaba Cloud account.
   * 
   * @param request - GetAntiVirusRealTimeDefenceStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAntiVirusRealTimeDefenceStrategyResponse
   */
  async getAntiVirusRealTimeDefenceStrategyWithOptions(request: $_model.GetAntiVirusRealTimeDefenceStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAntiVirusRealTimeDefenceStrategyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetAntiVirusRealTimeDefenceStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAntiVirusRealTimeDefenceStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetAntiVirusRealTimeDefenceStrategyResponse({}));
  }

  /**
   * Queries the real-time antivirus defense policy of the current Alibaba Cloud account.
   * 
   * @param request - GetAntiVirusRealTimeDefenceStrategyRequest
   * @returns GetAntiVirusRealTimeDefenceStrategyResponse
   */
  async getAntiVirusRealTimeDefenceStrategy(request: $_model.GetAntiVirusRealTimeDefenceStrategyRequest): Promise<$_model.GetAntiVirusRealTimeDefenceStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAntiVirusRealTimeDefenceStrategyWithOptions(request, runtime);
  }

  /**
   * Queries the details of an approval instance under the current Alibaba Cloud account.
   * 
   * @param request - GetApprovalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApprovalResponse
   */
  async getApprovalWithOptions(request: $_model.GetApprovalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetApprovalResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApproval",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApprovalResponse>(await this.callApi(params, req, runtime), new $_model.GetApprovalResponse({}));
  }

  /**
   * Queries the details of an approval instance under the current Alibaba Cloud account.
   * 
   * @param request - GetApprovalRequest
   * @returns GetApprovalResponse
   */
  async getApproval(request: $_model.GetApprovalRequest): Promise<$_model.GetApprovalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getApprovalWithOptions(request, runtime);
  }

  /**
   * Queries the details of an approval process under the current Alibaba Cloud account.
   * 
   * @param request - GetApprovalProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApprovalProcessResponse
   */
  async getApprovalProcessWithOptions(request: $_model.GetApprovalProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetApprovalProcessResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApprovalProcess",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApprovalProcessResponse>(await this.callApi(params, req, runtime), new $_model.GetApprovalProcessResponse({}));
  }

  /**
   * Queries the details of an approval process under the current Alibaba Cloud account.
   * 
   * @param request - GetApprovalProcessRequest
   * @returns GetApprovalProcessResponse
   */
  async getApprovalProcess(request: $_model.GetApprovalProcessRequest): Promise<$_model.GetApprovalProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getApprovalProcessWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of an approval template for your Alibaba Cloud account.
   * 
   * @param request - GetApprovalSchemaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetApprovalSchemaResponse
   */
  async getApprovalSchemaWithOptions(request: $_model.GetApprovalSchemaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetApprovalSchemaResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetApprovalSchema",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetApprovalSchemaResponse>(await this.callApi(params, req, runtime), new $_model.GetApprovalSchemaResponse({}));
  }

  /**
   * Retrieves the details of an approval template for your Alibaba Cloud account.
   * 
   * @param request - GetApprovalSchemaRequest
   * @returns GetApprovalSchemaResponse
   */
  async getApprovalSchema(request: $_model.GetApprovalSchemaRequest): Promise<$_model.GetApprovalSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getApprovalSchemaWithOptions(request, runtime);
  }

  /**
   * Queries the details of the auto-start and anti-uninstallation policies for the current Alibaba Cloud account.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBootAndAntiUninstallPolicyResponse
   */
  async getBootAndAntiUninstallPolicyWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.GetBootAndAntiUninstallPolicyResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetBootAndAntiUninstallPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBootAndAntiUninstallPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetBootAndAntiUninstallPolicyResponse({}));
  }

  /**
   * Queries the details of the auto-start and anti-uninstallation policies for the current Alibaba Cloud account.
   * @returns GetBootAndAntiUninstallPolicyResponse
   */
  async getBootAndAntiUninstallPolicy(): Promise<$_model.GetBootAndAntiUninstallPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getBootAndAntiUninstallPolicyWithOptions(runtime);
  }

  /**
   * Retrieves the details of a user from a custom identity source in your Alibaba Cloud account.
   * 
   * @param request - GetClientUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetClientUserResponse
   */
  async getClientUserWithOptions(request: $_model.GetClientUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetClientUserResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetClientUser",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetClientUserResponse>(await this.callApi(params, req, runtime), new $_model.GetClientUserResponse({}));
  }

  /**
   * Retrieves the details of a user from a custom identity source in your Alibaba Cloud account.
   * 
   * @param request - GetClientUserRequest
   * @returns GetClientUserResponse
   */
  async getClientUser(request: $_model.GetClientUserRequest): Promise<$_model.GetClientUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getClientUserWithOptions(request, runtime);
  }

  /**
   * Queries the details of a connector.
   * 
   * @param request - GetConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConnectorResponse
   */
  async getConnectorWithOptions(request: $_model.GetConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetConnectorResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConnector",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConnectorResponse>(await this.callApi(params, req, runtime), new $_model.GetConnectorResponse({}));
  }

  /**
   * Queries the details of a connector.
   * 
   * @param request - GetConnectorRequest
   * @returns GetConnectorResponse
   */
  async getConnector(request: $_model.GetConnectorRequest): Promise<$_model.GetConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getConnectorWithOptions(request, runtime);
  }

  /**
   * Queries the details of a ConnectorClient.
   * 
   * @param request - GetConnectorClientRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConnectorClientResponse
   */
  async getConnectorClientWithOptions(request: $_model.GetConnectorClientRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetConnectorClientResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConnectorClient",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConnectorClientResponse>(await this.callApi(params, req, runtime), new $_model.GetConnectorClientResponse({}));
  }

  /**
   * Queries the details of a ConnectorClient.
   * 
   * @param request - GetConnectorClientRequest
   * @returns GetConnectorClientResponse
   */
  async getConnectorClient(request: $_model.GetConnectorClientRequest): Promise<$_model.GetConnectorClientResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getConnectorClientWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified device group.
   * 
   * @param request - GetDeviceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeviceGroupResponse
   */
  async getDeviceGroupWithOptions(request: $_model.GetDeviceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeviceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deviceGroupId)) {
      query["DeviceGroupId"] = request.deviceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeviceGroup",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeviceGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetDeviceGroupResponse({}));
  }

  /**
   * Queries the details of a specified device group.
   * 
   * @param request - GetDeviceGroupRequest
   * @returns GetDeviceGroupResponse
   */
  async getDeviceGroup(request: $_model.GetDeviceGroupRequest): Promise<$_model.GetDeviceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDeviceGroupWithOptions(request, runtime);
  }

  /**
   * Queries the minute-level online time distribution for a specified endpoint device on a specified date.
   * 
   * @param request - GetDeviceOnlineHeatmapRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeviceOnlineHeatmapResponse
   */
  async getDeviceOnlineHeatmapWithOptions(request: $_model.GetDeviceOnlineHeatmapRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeviceOnlineHeatmapResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.date)) {
      query["Date"] = request.date;
    }

    if (!$dara.isNull(request.devTag)) {
      query["DevTag"] = request.devTag;
    }

    if (!$dara.isNull(request.saseUserId)) {
      query["SaseUserId"] = request.saseUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeviceOnlineHeatmap",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeviceOnlineHeatmapResponse>(await this.callApi(params, req, runtime), new $_model.GetDeviceOnlineHeatmapResponse({}));
  }

  /**
   * Queries the minute-level online time distribution for a specified endpoint device on a specified date.
   * 
   * @param request - GetDeviceOnlineHeatmapRequest
   * @returns GetDeviceOnlineHeatmapResponse
   */
  async getDeviceOnlineHeatmap(request: $_model.GetDeviceOnlineHeatmapRequest): Promise<$_model.GetDeviceOnlineHeatmapResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDeviceOnlineHeatmapWithOptions(request, runtime);
  }

  /**
   * Retrieves details about a dynamic route in your Alibaba Cloud account.
   * 
   * @param request - GetDynamicRouteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDynamicRouteResponse
   */
  async getDynamicRouteWithOptions(request: $_model.GetDynamicRouteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDynamicRouteResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDynamicRoute",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDynamicRouteResponse>(await this.callApi(params, req, runtime), new $_model.GetDynamicRouteResponse({}));
  }

  /**
   * Retrieves details about a dynamic route in your Alibaba Cloud account.
   * 
   * @param request - GetDynamicRouteRequest
   * @returns GetDynamicRouteResponse
   */
  async getDynamicRoute(request: $_model.GetDynamicRouteRequest): Promise<$_model.GetDynamicRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDynamicRouteWithOptions(request, runtime);
  }

  /**
   * Queries the details of a forwarding rule.
   * 
   * @remarks
   * Creates a domain name list of a specified type (blacklist or whitelist) under the current tenant and returns the ListId of the new list. You can create up to 100 lists of each type per tenant.
   * 
   * @param request - GetForwardStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetForwardStrategyResponse
   */
  async getForwardStrategyWithOptions(request: $_model.GetForwardStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetForwardStrategyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetForwardStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetForwardStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetForwardStrategyResponse({}));
  }

  /**
   * Queries the details of a forwarding rule.
   * 
   * @remarks
   * Creates a domain name list of a specified type (blacklist or whitelist) under the current tenant and returns the ListId of the new list. You can create up to 100 lists of each type per tenant.
   * 
   * @param request - GetForwardStrategyRequest
   * @returns GetForwardStrategyResponse
   */
  async getForwardStrategy(request: $_model.GetForwardStrategyRequest): Promise<$_model.GetForwardStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getForwardStrategyWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified identity source configuration for the current Alibaba Cloud account.
   * 
   * @param request - GetIdpConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIdpConfigResponse
   */
  async getIdpConfigWithOptions(request: $_model.GetIdpConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetIdpConfigResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIdpConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIdpConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetIdpConfigResponse({}));
  }

  /**
   * Queries the details of a specified identity source configuration for the current Alibaba Cloud account.
   * 
   * @param request - GetIdpConfigRequest
   * @returns GetIdpConfigResponse
   */
  async getIdpConfig(request: $_model.GetIdpConfigRequest): Promise<$_model.GetIdpConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getIdpConfigWithOptions(request, runtime);
  }

  /**
   * Retrieves the phone number whitelist for visitor admission SMS logon.
   * 
   * @remarks
   * Retrieves all phone numbers in the whitelist.
   * 
   * @param request - GetNacPortalSmsPhoneWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNacPortalSmsPhoneWhitelistResponse
   */
  async getNacPortalSmsPhoneWhitelistWithOptions(request: $_model.GetNacPortalSmsPhoneWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNacPortalSmsPhoneWhitelistResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetNacPortalSmsPhoneWhitelist",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNacPortalSmsPhoneWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.GetNacPortalSmsPhoneWhitelistResponse({}));
  }

  /**
   * Retrieves the phone number whitelist for visitor admission SMS logon.
   * 
   * @remarks
   * Retrieves all phone numbers in the whitelist.
   * 
   * @param request - GetNacPortalSmsPhoneWhitelistRequest
   * @returns GetNacPortalSmsPhoneWhitelistResponse
   */
  async getNacPortalSmsPhoneWhitelist(request: $_model.GetNacPortalSmsPhoneWhitelistRequest): Promise<$_model.GetNacPortalSmsPhoneWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNacPortalSmsPhoneWhitelistWithOptions(request, runtime);
  }

  /**
   * Queries the details of an internal network access diagnostic task.
   * 
   * @param request - GetPADiagnosisTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPADiagnosisTaskResponse
   */
  async getPADiagnosisTaskWithOptions(request: $_model.GetPADiagnosisTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPADiagnosisTaskResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPADiagnosisTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPADiagnosisTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetPADiagnosisTaskResponse({}));
  }

  /**
   * Queries the details of an internal network access diagnostic task.
   * 
   * @param request - GetPADiagnosisTaskRequest
   * @returns GetPADiagnosisTaskResponse
   */
  async getPADiagnosisTask(request: $_model.GetPADiagnosisTaskRequest): Promise<$_model.GetPADiagnosisTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPADiagnosisTaskWithOptions(request, runtime);
  }

  /**
   * Queries the details of a private access application within the current Alibaba Cloud account.
   * 
   * @param request - GetPrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPrivateAccessApplicationResponse
   */
  async getPrivateAccessApplicationWithOptions(request: $_model.GetPrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPrivateAccessApplicationResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.GetPrivateAccessApplicationResponse({}));
  }

  /**
   * Queries the details of a private access application within the current Alibaba Cloud account.
   * 
   * @param request - GetPrivateAccessApplicationRequest
   * @returns GetPrivateAccessApplicationResponse
   */
  async getPrivateAccessApplication(request: $_model.GetPrivateAccessApplicationRequest): Promise<$_model.GetPrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Query Intranet Access Policy Details
   * 
   * @param request - GetPrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPrivateAccessPolicyResponse
   */
  async getPrivateAccessPolicyWithOptions(request: $_model.GetPrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetPrivateAccessPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetPrivateAccessPolicyResponse({}));
  }

  /**
   * Query Intranet Access Policy Details
   * 
   * @param request - GetPrivateAccessPolicyRequest
   * @returns GetPrivateAccessPolicyResponse
   */
  async getPrivateAccessPolicy(request: $_model.GetPrivateAccessPolicyRequest): Promise<$_model.GetPrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getPrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified prohibited software policy.
   * 
   * @param request - GetProhibitedPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProhibitedPolicyResponse
   */
  async getProhibitedPolicyWithOptions(request: $_model.GetProhibitedPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetProhibitedPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProhibitedPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProhibitedPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetProhibitedPolicyResponse({}));
  }

  /**
   * Queries the details of a specified prohibited software policy.
   * 
   * @param request - GetProhibitedPolicyRequest
   * @returns GetProhibitedPolicyResponse
   */
  async getProhibitedPolicy(request: $_model.GetProhibitedPolicyRequest): Promise<$_model.GetProhibitedPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getProhibitedPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the details of the specified prohibited software.
   * 
   * @param tmpReq - GetProhibitedSoftwareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetProhibitedSoftwareResponse
   */
  async getProhibitedSoftwareWithOptions(tmpReq: $_model.GetProhibitedSoftwareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetProhibitedSoftwareResponse> {
    tmpReq.validate();
    let request = new $_model.GetProhibitedSoftwareShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.softwareId)) {
      request.softwareIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.softwareId, "SoftwareId", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetProhibitedSoftware",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetProhibitedSoftwareResponse>(await this.callApi(params, req, runtime), new $_model.GetProhibitedSoftwareResponse({}));
  }

  /**
   * Queries the details of the specified prohibited software.
   * 
   * @param request - GetProhibitedSoftwareRequest
   * @returns GetProhibitedSoftwareResponse
   */
  async getProhibitedSoftware(request: $_model.GetProhibitedSoftwareRequest): Promise<$_model.GetProhibitedSoftwareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getProhibitedSoftwareWithOptions(request, runtime);
  }

  /**
   * Queries the details of a device registration policy for the current Alibaba Cloud account.
   * 
   * @param request - GetRegistrationPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRegistrationPolicyResponse
   */
  async getRegistrationPolicyWithOptions(request: $_model.GetRegistrationPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetRegistrationPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRegistrationPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRegistrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetRegistrationPolicyResponse({}));
  }

  /**
   * Queries the details of a device registration policy for the current Alibaba Cloud account.
   * 
   * @param request - GetRegistrationPolicyRequest
   * @returns GetRegistrationPolicyResponse
   */
  async getRegistrationPolicy(request: $_model.GetRegistrationPolicyRequest): Promise<$_model.GetRegistrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getRegistrationPolicyWithOptions(request, runtime);
  }

  /**
   * Retrieves a single user tag.
   * 
   * @param request - GetSaseUserTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSaseUserTagResponse
   */
  async getSaseUserTagWithOptions(request: $_model.GetSaseUserTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSaseUserTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.tagId)) {
      body["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSaseUserTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSaseUserTagResponse>(await this.callApi(params, req, runtime), new $_model.GetSaseUserTagResponse({}));
  }

  /**
   * Retrieves a single user tag.
   * 
   * @param request - GetSaseUserTagRequest
   * @returns GetSaseUserTagResponse
   */
  async getSaseUserTag(request: $_model.GetSaseUserTagRequest): Promise<$_model.GetSaseUserTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSaseUserTagWithOptions(request, runtime);
  }

  /**
   * Queries the details of user terminal devices in the current Alibaba Cloud account.
   * 
   * @param request - GetUserDeviceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserDeviceResponse
   */
  async getUserDeviceWithOptions(request: $_model.GetUserDeviceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserDeviceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserDevice",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserDeviceResponse>(await this.callApi(params, req, runtime), new $_model.GetUserDeviceResponse({}));
  }

  /**
   * Queries the details of user terminal devices in the current Alibaba Cloud account.
   * 
   * @param request - GetUserDeviceRequest
   * @returns GetUserDeviceResponse
   */
  async getUserDevice(request: $_model.GetUserDeviceRequest): Promise<$_model.GetUserDeviceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserDeviceWithOptions(request, runtime);
  }

  /**
   * Queries the workload usage trends of a specified endpoint device.
   * 
   * @param request - GetUserDeviceWorkloadTrendRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserDeviceWorkloadTrendResponse
   */
  async getUserDeviceWorkloadTrendWithOptions(request: $_model.GetUserDeviceWorkloadTrendRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserDeviceWorkloadTrendResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.deviceTag)) {
      query["DeviceTag"] = request.deviceTag;
    }

    if (!$dara.isNull(request.from)) {
      query["From"] = request.from;
    }

    if (!$dara.isNull(request.to)) {
      query["To"] = request.to;
    }

    if (!$dara.isNull(request.workloadType)) {
      query["WorkloadType"] = request.workloadType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserDeviceWorkloadTrend",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserDeviceWorkloadTrendResponse>(await this.callApi(params, req, runtime), new $_model.GetUserDeviceWorkloadTrendResponse({}));
  }

  /**
   * Queries the workload usage trends of a specified endpoint device.
   * 
   * @param request - GetUserDeviceWorkloadTrendRequest
   * @returns GetUserDeviceWorkloadTrendResponse
   */
  async getUserDeviceWorkloadTrend(request: $_model.GetUserDeviceWorkloadTrendRequest): Promise<$_model.GetUserDeviceWorkloadTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserDeviceWorkloadTrendWithOptions(request, runtime);
  }

  /**
   * Queries the details of a user group in the current Alibaba Cloud account.
   * 
   * @param request - GetUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserGroupResponse
   */
  async getUserGroupWithOptions(request: $_model.GetUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserGroupResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserGroup",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetUserGroupResponse({}));
  }

  /**
   * Queries the details of a user group in the current Alibaba Cloud account.
   * 
   * @param request - GetUserGroupRequest
   * @returns GetUserGroupResponse
   */
  async getUserGroup(request: $_model.GetUserGroupRequest): Promise<$_model.GetUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserGroupWithOptions(request, runtime);
  }

  /**
   * Queries the global antivirus configuration for the current Alibaba Cloud account, including the virus file upload switch and upload limits. If the current Alibaba Cloud account does not have a custom configuration record, the system default configurations are returned.
   * 
   * @param request - GetVirusScanGlobalConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVirusScanGlobalConfigResponse
   */
  async getVirusScanGlobalConfigWithOptions(request: $_model.GetVirusScanGlobalConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVirusScanGlobalConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetVirusScanGlobalConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVirusScanGlobalConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetVirusScanGlobalConfigResponse({}));
  }

  /**
   * Queries the global antivirus configuration for the current Alibaba Cloud account, including the virus file upload switch and upload limits. If the current Alibaba Cloud account does not have a custom configuration record, the system default configurations are returned.
   * 
   * @param request - GetVirusScanGlobalConfigRequest
   * @returns GetVirusScanGlobalConfigResponse
   */
  async getVirusScanGlobalConfig(request: $_model.GetVirusScanGlobalConfigRequest): Promise<$_model.GetVirusScanGlobalConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVirusScanGlobalConfigWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified scheduled virus scan policy.
   * 
   * @param request - GetVirusScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVirusScanScheduledStrategyResponse
   */
  async getVirusScanScheduledStrategyWithOptions(request: $_model.GetVirusScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVirusScanScheduledStrategyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVirusScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVirusScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetVirusScanScheduledStrategyResponse({}));
  }

  /**
   * Queries the details of a specified scheduled virus scan policy.
   * 
   * @param request - GetVirusScanScheduledStrategyRequest
   * @returns GetVirusScanScheduledStrategyResponse
   */
  async getVirusScanScheduledStrategy(request: $_model.GetVirusScanScheduledStrategyRequest): Promise<$_model.GetVirusScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVirusScanScheduledStrategyWithOptions(request, runtime);
  }

  /**
   * Queries the global vulnerability scanning configuration for the current Alibaba Cloud account.
   * 
   * @param request - GetVulScanGlobalConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVulScanGlobalConfigResponse
   */
  async getVulScanGlobalConfigWithOptions(request: $_model.GetVulScanGlobalConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVulScanGlobalConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "GetVulScanGlobalConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVulScanGlobalConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetVulScanGlobalConfigResponse({}));
  }

  /**
   * Queries the global vulnerability scanning configuration for the current Alibaba Cloud account.
   * 
   * @param request - GetVulScanGlobalConfigRequest
   * @returns GetVulScanGlobalConfigResponse
   */
  async getVulScanGlobalConfig(request: $_model.GetVulScanGlobalConfigRequest): Promise<$_model.GetVulScanGlobalConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVulScanGlobalConfigWithOptions(request, runtime);
  }

  /**
   * Queries the complete configuration of a specified scheduled vulnerability scanning policy.
   * 
   * @param request - GetVulScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVulScanScheduledStrategyResponse
   */
  async getVulScanScheduledStrategyWithOptions(request: $_model.GetVulScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVulScanScheduledStrategyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVulScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVulScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetVulScanScheduledStrategyResponse({}));
  }

  /**
   * Queries the complete configuration of a specified scheduled vulnerability scanning policy.
   * 
   * @param request - GetVulScanScheduledStrategyRequest
   * @returns GetVulScanScheduledStrategyResponse
   */
  async getVulScanScheduledStrategy(request: $_model.GetVulScanScheduledStrategyRequest): Promise<$_model.GetVulScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVulScanScheduledStrategyWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified vulnerability.
   * 
   * @param request - GetVulnerabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVulnerabilityResponse
   */
  async getVulnerabilityWithOptions(request: $_model.GetVulnerabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetVulnerabilityResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVulnerability",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVulnerabilityResponse>(await this.callApi(params, req, runtime), new $_model.GetVulnerabilityResponse({}));
  }

  /**
   * Queries the details of a specified vulnerability.
   * 
   * @param request - GetVulnerabilityRequest
   * @returns GetVulnerabilityResponse
   */
  async getVulnerability(request: $_model.GetVulnerabilityRequest): Promise<$_model.GetVulnerabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getVulnerabilityWithOptions(request, runtime);
  }

  /**
   * Use the job ID obtained from creating a watermark embedding job to query the embedding job result.
   * 
   * @param request - GetWmEmbedTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWmEmbedTaskResponse
   */
  async getWmEmbedTaskWithOptions(request: $_model.GetWmEmbedTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWmEmbedTaskResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWmEmbedTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWmEmbedTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetWmEmbedTaskResponse({}));
  }

  /**
   * Use the job ID obtained from creating a watermark embedding job to query the embedding job result.
   * 
   * @param request - GetWmEmbedTaskRequest
   * @returns GetWmEmbedTaskResponse
   */
  async getWmEmbedTask(request: $_model.GetWmEmbedTaskRequest): Promise<$_model.GetWmEmbedTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWmEmbedTaskWithOptions(request, runtime);
  }

  /**
   * Queries the result of a watermark extraction task using the task ID that is returned when you create the task.
   * 
   * @param request - GetWmExtractTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWmExtractTaskResponse
   */
  async getWmExtractTaskWithOptions(request: $_model.GetWmExtractTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWmExtractTaskResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWmExtractTask",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWmExtractTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetWmExtractTaskResponse({}));
  }

  /**
   * Queries the result of a watermark extraction task using the task ID that is returned when you create the task.
   * 
   * @param request - GetWmExtractTaskRequest
   * @returns GetWmExtractTaskResponse
   */
  async getWmExtractTask(request: $_model.GetWmExtractTaskRequest): Promise<$_model.GetWmExtractTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWmExtractTaskWithOptions(request, runtime);
  }

  /**
   * Imports acceleration addresses in batches.
   * 
   * @param request - ImportEnterpriseAccelerateTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportEnterpriseAccelerateTargetsResponse
   */
  async importEnterpriseAccelerateTargetsWithOptions(request: $_model.ImportEnterpriseAccelerateTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportEnterpriseAccelerateTargetsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    if (!$dara.isNull(request.fileUrl)) {
      body["FileUrl"] = request.fileUrl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportEnterpriseAccelerateTargets",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportEnterpriseAccelerateTargetsResponse>(await this.callApi(params, req, runtime), new $_model.ImportEnterpriseAccelerateTargetsResponse({}));
  }

  /**
   * Imports acceleration addresses in batches.
   * 
   * @param request - ImportEnterpriseAccelerateTargetsRequest
   * @returns ImportEnterpriseAccelerateTargetsResponse
   */
  async importEnterpriseAccelerateTargets(request: $_model.ImportEnterpriseAccelerateTargetsRequest): Promise<$_model.ImportEnterpriseAccelerateTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importEnterpriseAccelerateTargetsWithOptions(request, runtime);
  }

  /**
   * Immediately invalidates a report.
   * 
   * @param request - InvalidateApprovalRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InvalidateApprovalResponse
   */
  async invalidateApprovalWithOptions(request: $_model.InvalidateApprovalRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InvalidateApprovalResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.approvalId)) {
      body["ApprovalId"] = request.approvalId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "InvalidateApproval",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InvalidateApprovalResponse>(await this.callApi(params, req, runtime), new $_model.InvalidateApprovalResponse({}));
  }

  /**
   * Immediately invalidates a report.
   * 
   * @param request - InvalidateApprovalRequest
   * @returns InvalidateApprovalResponse
   */
  async invalidateApproval(request: $_model.InvalidateApprovalRequest): Promise<$_model.InvalidateApprovalResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.invalidateApprovalWithOptions(request, runtime);
  }

  /**
   * Queries the applications associated with one or more private access policies.
   * 
   * @param request - ListApplicationsForPrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationsForPrivateAccessPolicyResponse
   */
  async listApplicationsForPrivateAccessPolicyWithOptions(request: $_model.ListApplicationsForPrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationsForPrivateAccessPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplicationsForPrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationsForPrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationsForPrivateAccessPolicyResponse({}));
  }

  /**
   * Queries the applications associated with one or more private access policies.
   * 
   * @param request - ListApplicationsForPrivateAccessPolicyRequest
   * @returns ListApplicationsForPrivateAccessPolicyResponse
   */
  async listApplicationsForPrivateAccessPolicy(request: $_model.ListApplicationsForPrivateAccessPolicyRequest): Promise<$_model.ListApplicationsForPrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationsForPrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Batch-query applications associated with private network access tags within your Alibaba Cloud account.
   * 
   * @param request - ListApplicationsForPrivateAccessTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApplicationsForPrivateAccessTagResponse
   */
  async listApplicationsForPrivateAccessTagWithOptions(request: $_model.ListApplicationsForPrivateAccessTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApplicationsForPrivateAccessTagResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApplicationsForPrivateAccessTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApplicationsForPrivateAccessTagResponse>(await this.callApi(params, req, runtime), new $_model.ListApplicationsForPrivateAccessTagResponse({}));
  }

  /**
   * Batch-query applications associated with private network access tags within your Alibaba Cloud account.
   * 
   * @param request - ListApplicationsForPrivateAccessTagRequest
   * @returns ListApplicationsForPrivateAccessTagResponse
   */
  async listApplicationsForPrivateAccessTag(request: $_model.ListApplicationsForPrivateAccessTagRequest): Promise<$_model.ListApplicationsForPrivateAccessTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApplicationsForPrivateAccessTagWithOptions(request, runtime);
  }

  /**
   * Queries the approval processes under the current Alibaba Cloud account.
   * 
   * @param request - ListApprovalProcessesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalProcessesResponse
   */
  async listApprovalProcessesWithOptions(request: $_model.ListApprovalProcessesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalProcessesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovalProcesses",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalProcessesResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalProcessesResponse({}));
  }

  /**
   * Queries the approval processes under the current Alibaba Cloud account.
   * 
   * @param request - ListApprovalProcessesRequest
   * @returns ListApprovalProcessesResponse
   */
  async listApprovalProcesses(request: $_model.ListApprovalProcessesRequest): Promise<$_model.ListApprovalProcessesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalProcessesWithOptions(request, runtime);
  }

  /**
   * Queries the approval flows associated with approval rendering templates.
   * 
   * @param request - ListApprovalProcessesForApprovalSchemasRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalProcessesForApprovalSchemasResponse
   */
  async listApprovalProcessesForApprovalSchemasWithOptions(request: $_model.ListApprovalProcessesForApprovalSchemasRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalProcessesForApprovalSchemasResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovalProcessesForApprovalSchemas",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalProcessesForApprovalSchemasResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalProcessesForApprovalSchemasResponse({}));
  }

  /**
   * Queries the approval flows associated with approval rendering templates.
   * 
   * @param request - ListApprovalProcessesForApprovalSchemasRequest
   * @returns ListApprovalProcessesForApprovalSchemasResponse
   */
  async listApprovalProcessesForApprovalSchemas(request: $_model.ListApprovalProcessesForApprovalSchemasRequest): Promise<$_model.ListApprovalProcessesForApprovalSchemasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalProcessesForApprovalSchemasWithOptions(request, runtime);
  }

  /**
   * Lists the approval templates for your Alibaba Cloud account.
   * 
   * @param request - ListApprovalSchemasRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalSchemasResponse
   */
  async listApprovalSchemasWithOptions(request: $_model.ListApprovalSchemasRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalSchemasResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovalSchemas",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalSchemasResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalSchemasResponse({}));
  }

  /**
   * Lists the approval templates for your Alibaba Cloud account.
   * 
   * @param request - ListApprovalSchemasRequest
   * @returns ListApprovalSchemasResponse
   */
  async listApprovalSchemas(request: $_model.ListApprovalSchemasRequest): Promise<$_model.ListApprovalSchemasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalSchemasWithOptions(request, runtime);
  }

  /**
   * Queries the rendering templates associated with approval processes.
   * 
   * @param request - ListApprovalSchemasForApprovalProcessesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalSchemasForApprovalProcessesResponse
   */
  async listApprovalSchemasForApprovalProcessesWithOptions(request: $_model.ListApprovalSchemasForApprovalProcessesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalSchemasForApprovalProcessesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovalSchemasForApprovalProcesses",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalSchemasForApprovalProcessesResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalSchemasForApprovalProcessesResponse({}));
  }

  /**
   * Queries the rendering templates associated with approval processes.
   * 
   * @param request - ListApprovalSchemasForApprovalProcessesRequest
   * @returns ListApprovalSchemasForApprovalProcessesResponse
   */
  async listApprovalSchemasForApprovalProcesses(request: $_model.ListApprovalSchemasForApprovalProcessesRequest): Promise<$_model.ListApprovalSchemasForApprovalProcessesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalSchemasForApprovalProcessesWithOptions(request, runtime);
  }

  /**
   * Queries the list of approval instances under the current Alibaba Cloud account.
   * 
   * @param request - ListApprovalsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListApprovalsResponse
   */
  async listApprovalsWithOptions(request: $_model.ListApprovalsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListApprovalsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListApprovals",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListApprovalsResponse>(await this.callApi(params, req, runtime), new $_model.ListApprovalsResponse({}));
  }

  /**
   * Queries the list of approval instances under the current Alibaba Cloud account.
   * 
   * @param request - ListApprovalsRequest
   * @returns ListApprovalsResponse
   */
  async listApprovals(request: $_model.ListApprovalsRequest): Promise<$_model.ListApprovalsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listApprovalsWithOptions(request, runtime);
  }

  /**
   * Query user information from custom identity sources in your Alibaba Cloud account.
   * 
   * @param request - ListClientUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListClientUsersResponse
   */
  async listClientUsersWithOptions(request: $_model.ListClientUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListClientUsersResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListClientUsers",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListClientUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListClientUsersResponse({}));
  }

  /**
   * Query user information from custom identity sources in your Alibaba Cloud account.
   * 
   * @param request - ListClientUsersRequest
   * @returns ListClientUsersResponse
   */
  async listClientUsers(request: $_model.ListClientUsersRequest): Promise<$_model.ListClientUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listClientUsersWithOptions(request, runtime);
  }

  /**
   * Queries the details of connectors under the current Alibaba Cloud account.
   * 
   * @remarks
   * Filters connectors by name, connection status, instance status, and connector ID, and returns a paginated list of matched connectors along with the total count.
   * 
   * @param request - ListConnectorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConnectorsResponse
   */
  async listConnectorsWithOptions(request: $_model.ListConnectorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListConnectorsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConnectors",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConnectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListConnectorsResponse({}));
  }

  /**
   * Queries the details of connectors under the current Alibaba Cloud account.
   * 
   * @remarks
   * Filters connectors by name, connection status, instance status, and connector ID, and returns a paginated list of matched connectors along with the total count.
   * 
   * @param request - ListConnectorsRequest
   * @returns ListConnectorsResponse
   */
  async listConnectors(request: $_model.ListConnectorsRequest): Promise<$_model.ListConnectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listConnectorsWithOptions(request, runtime);
  }

  /**
   * Performs a paged query of the device ownership identities of the current tenant. The paging mechanism supports filtering by identity type, record ID, or the intersection of both. The IDs returned by the batch add operation are active and can be used to query newly added records. The returned record IDs are active and can be used for batch removal.
   * 
   * @param request - ListDeviceBelongIdentifiersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDeviceBelongIdentifiersResponse
   */
  async listDeviceBelongIdentifiersWithOptions(request: $_model.ListDeviceBelongIdentifiersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDeviceBelongIdentifiersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.currentPage)) {
      body["CurrentPage"] = request.currentPage;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.identifierIds)) {
      bodyFlat["IdentifierIds"] = request.identifierIds;
    }

    if (!$dara.isNull(request.identifierType)) {
      body["IdentifierType"] = request.identifierType;
    }

    if (!$dara.isNull(request.identifierValues)) {
      bodyFlat["IdentifierValues"] = request.identifierValues;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDeviceBelongIdentifiers",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDeviceBelongIdentifiersResponse>(await this.callApi(params, req, runtime), new $_model.ListDeviceBelongIdentifiersResponse({}));
  }

  /**
   * Performs a paged query of the device ownership identities of the current tenant. The paging mechanism supports filtering by identity type, record ID, or the intersection of both. The IDs returned by the batch add operation are active and can be used to query newly added records. The returned record IDs are active and can be used for batch removal.
   * 
   * @param request - ListDeviceBelongIdentifiersRequest
   * @returns ListDeviceBelongIdentifiersResponse
   */
  async listDeviceBelongIdentifiers(request: $_model.ListDeviceBelongIdentifiersRequest): Promise<$_model.ListDeviceBelongIdentifiersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDeviceBelongIdentifiersWithOptions(request, runtime);
  }

  /**
   * Queries the list of device groups under the current Alibaba Cloud account by using paging for the paged query.
   * 
   * @param request - ListDeviceGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDeviceGroupsResponse
   */
  async listDeviceGroupsWithOptions(request: $_model.ListDeviceGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDeviceGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.deviceGroupIds)) {
      query["DeviceGroupIds"] = request.deviceGroupIds;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDeviceGroups",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDeviceGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListDeviceGroupsResponse({}));
  }

  /**
   * Queries the list of device groups under the current Alibaba Cloud account by using paging for the paged query.
   * 
   * @param request - ListDeviceGroupsRequest
   * @returns ListDeviceGroupsResponse
   */
  async listDeviceGroups(request: $_model.ListDeviceGroupsRequest): Promise<$_model.ListDeviceGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDeviceGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the user terminal devices affected by a specified vulnerability and their remediation statuses by using paging in a paged query.
   * 
   * @param request - ListDevicesForVulnerabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDevicesForVulnerabilityResponse
   */
  async listDevicesForVulnerabilityWithOptions(request: $_model.ListDevicesForVulnerabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDevicesForVulnerabilityResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDevicesForVulnerability",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDevicesForVulnerabilityResponse>(await this.callApi(params, req, runtime), new $_model.ListDevicesForVulnerabilityResponse({}));
  }

  /**
   * Queries the user terminal devices affected by a specified vulnerability and their remediation statuses by using paging in a paged query.
   * 
   * @param request - ListDevicesForVulnerabilityRequest
   * @returns ListDevicesForVulnerabilityResponse
   */
  async listDevicesForVulnerability(request: $_model.ListDevicesForVulnerabilityRequest): Promise<$_model.ListDevicesForVulnerabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDevicesForVulnerabilityWithOptions(request, runtime);
  }

  /**
   * Lists Data Loss Prevention (DLP) outbound transfer logs.
   * 
   * @param request - ListDlpOutboundLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDlpOutboundLogsResponse
   */
  async listDlpOutboundLogsWithOptions(request: $_model.ListDlpOutboundLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDlpOutboundLogsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.currentPage)) {
      body["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.logId)) {
      body["LogId"] = request.logId;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyAction)) {
      body["PolicyAction"] = request.policyAction;
    }

    if (!$dara.isNull(request.srcFileName)) {
      body["SrcFileName"] = request.srcFileName;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.subChannelType)) {
      body["SubChannelType"] = request.subChannelType;
    }

    if (!$dara.isNull(request.userName)) {
      body["UserName"] = request.userName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDlpOutboundLogs",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDlpOutboundLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListDlpOutboundLogsResponse({}));
  }

  /**
   * Lists Data Loss Prevention (DLP) outbound transfer logs.
   * 
   * @param request - ListDlpOutboundLogsRequest
   * @returns ListDlpOutboundLogsResponse
   */
  async listDlpOutboundLogs(request: $_model.ListDlpOutboundLogsRequest): Promise<$_model.ListDlpOutboundLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDlpOutboundLogsWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the Internet access logs of endpoints by using paging.
   * 
   * @remarks
   * Performs a paged query on the Internet access logs of endpoints for the current tenant by using paging, which include full records of the Internet access behavior.
   * 
   * @param request - ListDomainAccessLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDomainAccessLogsResponse
   */
  async listDomainAccessLogsWithOptions(request: $_model.ListDomainAccessLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDomainAccessLogsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDomainAccessLogs",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDomainAccessLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListDomainAccessLogsResponse({}));
  }

  /**
   * Performs a paged query on the Internet access logs of endpoints by using paging.
   * 
   * @remarks
   * Performs a paged query on the Internet access logs of endpoints for the current tenant by using paging, which include full records of the Internet access behavior.
   * 
   * @param request - ListDomainAccessLogsRequest
   * @returns ListDomainAccessLogsResponse
   */
  async listDomainAccessLogs(request: $_model.ListDomainAccessLogsRequest): Promise<$_model.ListDomainAccessLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDomainAccessLogsWithOptions(request, runtime);
  }

  /**
   * Queries domain name entries in a domain name list by using paging.
   * 
   * @remarks
   * Queries domain name entries in a specified domain name list by using paging. Use this operation together with ListDomainMetas: first obtain the `ListId`, and then use this operation to page through the domain names in the list.
   * 
   * @param request - ListDomainItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDomainItemsResponse
   */
  async listDomainItemsWithOptions(request: $_model.ListDomainItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDomainItemsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.itemValue)) {
      query["ItemValue"] = request.itemValue;
    }

    if (!$dara.isNull(request.listId)) {
      query["ListId"] = request.listId;
    }

    if (!$dara.isNull(request.listType)) {
      query["ListType"] = request.listType;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDomainItems",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDomainItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListDomainItemsResponse({}));
  }

  /**
   * Queries domain name entries in a domain name list by using paging.
   * 
   * @remarks
   * Queries domain name entries in a specified domain name list by using paging. Use this operation together with ListDomainMetas: first obtain the `ListId`, and then use this operation to page through the domain names in the list.
   * 
   * @param request - ListDomainItemsRequest
   * @returns ListDomainItemsResponse
   */
  async listDomainItems(request: $_model.ListDomainItemsRequest): Promise<$_model.ListDomainItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDomainItemsWithOptions(request, runtime);
  }

  /**
   * Queries the list of domain name lists.
   * 
   * @remarks
   * Performs a paged query on the metadata of domain name lists (the header information of domain name blacklists/whitelists, excluding the specific domain name entries within the lists) for the current tenant with paging. You can filter by list type (blacklist/whitelist), perform fuzzy search by name, and specify whether to include system built-in default template lists in the results. Each record includes the number of domain name entries in the list.
   * 
   * @param request - ListDomainMetasRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDomainMetasResponse
   */
  async listDomainMetasWithOptions(request: $_model.ListDomainMetasRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDomainMetasResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.defaultTemplate)) {
      query["DefaultTemplate"] = request.defaultTemplate;
    }

    if (!$dara.isNull(request.listType)) {
      query["ListType"] = request.listType;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDomainMetas",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDomainMetasResponse>(await this.callApi(params, req, runtime), new $_model.ListDomainMetasResponse({}));
  }

  /**
   * Queries the list of domain name lists.
   * 
   * @remarks
   * Performs a paged query on the metadata of domain name lists (the header information of domain name blacklists/whitelists, excluding the specific domain name entries within the lists) for the current tenant with paging. You can filter by list type (blacklist/whitelist), perform fuzzy search by name, and specify whether to include system built-in default template lists in the results. Each record includes the number of domain name entries in the list.
   * 
   * @param request - ListDomainMetasRequest
   * @returns ListDomainMetasResponse
   */
  async listDomainMetas(request: $_model.ListDomainMetasRequest): Promise<$_model.ListDomainMetasResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDomainMetasWithOptions(request, runtime);
  }

  /**
   * Batch Query Dynamic Policy Disposal Processes
   * 
   * @param request - ListDynamicDisposalProcessesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDynamicDisposalProcessesResponse
   */
  async listDynamicDisposalProcessesWithOptions(request: $_model.ListDynamicDisposalProcessesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDynamicDisposalProcessesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDynamicDisposalProcesses",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDynamicDisposalProcessesResponse>(await this.callApi(params, req, runtime), new $_model.ListDynamicDisposalProcessesResponse({}));
  }

  /**
   * Batch Query Dynamic Policy Disposal Processes
   * 
   * @param request - ListDynamicDisposalProcessesRequest
   * @returns ListDynamicDisposalProcessesResponse
   */
  async listDynamicDisposalProcesses(request: $_model.ListDynamicDisposalProcessesRequest): Promise<$_model.ListDynamicDisposalProcessesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDynamicDisposalProcessesWithOptions(request, runtime);
  }

  /**
   * Queries the regions that are supported by the access points of SASE POP clusters for your Alibaba Cloud account.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDynamicRouteRegionsResponse
   */
  async listDynamicRouteRegionsWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.ListDynamicRouteRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "ListDynamicRouteRegions",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDynamicRouteRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDynamicRouteRegionsResponse({}));
  }

  /**
   * Queries the regions that are supported by the access points of SASE POP clusters for your Alibaba Cloud account.
   * @returns ListDynamicRouteRegionsResponse
   */
  async listDynamicRouteRegions(): Promise<$_model.ListDynamicRouteRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDynamicRouteRegionsWithOptions(runtime);
  }

  /**
   * Retrieves information about all dynamic routes for the current Alibaba Cloud account.
   * 
   * @param request - ListDynamicRoutesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDynamicRoutesResponse
   */
  async listDynamicRoutesWithOptions(request: $_model.ListDynamicRoutesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDynamicRoutesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDynamicRoutes",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDynamicRoutesResponse>(await this.callApi(params, req, runtime), new $_model.ListDynamicRoutesResponse({}));
  }

  /**
   * Retrieves information about all dynamic routes for the current Alibaba Cloud account.
   * 
   * @param request - ListDynamicRoutesRequest
   * @returns ListDynamicRoutesResponse
   */
  async listDynamicRoutes(request: $_model.ListDynamicRoutesRequest): Promise<$_model.ListDynamicRoutesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDynamicRoutesWithOptions(request, runtime);
  }

  /**
   * Queries audit logs for enterprise acceleration.
   * 
   * @param request - ListEnterpriseAccelerateLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEnterpriseAccelerateLogsResponse
   */
  async listEnterpriseAccelerateLogsWithOptions(request: $_model.ListEnterpriseAccelerateLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEnterpriseAccelerateLogsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEnterpriseAccelerateLogs",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEnterpriseAccelerateLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListEnterpriseAccelerateLogsResponse({}));
  }

  /**
   * Queries audit logs for enterprise acceleration.
   * 
   * @param request - ListEnterpriseAccelerateLogsRequest
   * @returns ListEnterpriseAccelerateLogsResponse
   */
  async listEnterpriseAccelerateLogs(request: $_model.ListEnterpriseAccelerateLogsRequest): Promise<$_model.ListEnterpriseAccelerateLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEnterpriseAccelerateLogsWithOptions(request, runtime);
  }

  /**
   * Query acceleration policies
   * 
   * @param request - ListEnterpriseAcceleratePoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEnterpriseAcceleratePoliciesResponse
   */
  async listEnterpriseAcceleratePoliciesWithOptions(request: $_model.ListEnterpriseAcceleratePoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEnterpriseAcceleratePoliciesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEnterpriseAcceleratePolicies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEnterpriseAcceleratePoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListEnterpriseAcceleratePoliciesResponse({}));
  }

  /**
   * Query acceleration policies
   * 
   * @param request - ListEnterpriseAcceleratePoliciesRequest
   * @returns ListEnterpriseAcceleratePoliciesResponse
   */
  async listEnterpriseAcceleratePolicies(request: $_model.ListEnterpriseAcceleratePoliciesRequest): Promise<$_model.ListEnterpriseAcceleratePoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEnterpriseAcceleratePoliciesWithOptions(request, runtime);
  }

  /**
   * Query the list of enterprise acceleration targets.
   * 
   * @param request - ListEnterpriseAccelerateTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEnterpriseAccelerateTargetsResponse
   */
  async listEnterpriseAccelerateTargetsWithOptions(request: $_model.ListEnterpriseAccelerateTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListEnterpriseAccelerateTargetsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEnterpriseAccelerateTargets",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEnterpriseAccelerateTargetsResponse>(await this.callApi(params, req, runtime), new $_model.ListEnterpriseAccelerateTargetsResponse({}));
  }

  /**
   * Query the list of enterprise acceleration targets.
   * 
   * @param request - ListEnterpriseAccelerateTargetsRequest
   * @returns ListEnterpriseAccelerateTargetsResponse
   */
  async listEnterpriseAccelerateTargets(request: $_model.ListEnterpriseAccelerateTargetsRequest): Promise<$_model.ListEnterpriseAccelerateTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listEnterpriseAccelerateTargetsWithOptions(request, runtime);
  }

  /**
   * Lists excess end-user device registration applications in the current Alibaba Cloud account.
   * 
   * @param request - ListExcessiveDeviceRegistrationApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListExcessiveDeviceRegistrationApplicationsResponse
   */
  async listExcessiveDeviceRegistrationApplicationsWithOptions(request: $_model.ListExcessiveDeviceRegistrationApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListExcessiveDeviceRegistrationApplicationsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListExcessiveDeviceRegistrationApplications",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListExcessiveDeviceRegistrationApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListExcessiveDeviceRegistrationApplicationsResponse({}));
  }

  /**
   * Lists excess end-user device registration applications in the current Alibaba Cloud account.
   * 
   * @param request - ListExcessiveDeviceRegistrationApplicationsRequest
   * @returns ListExcessiveDeviceRegistrationApplicationsResponse
   */
  async listExcessiveDeviceRegistrationApplications(request: $_model.ListExcessiveDeviceRegistrationApplicationsRequest): Promise<$_model.ListExcessiveDeviceRegistrationApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listExcessiveDeviceRegistrationApplicationsWithOptions(request, runtime);
  }

  /**
   * Lists forwarding rules.
   * 
   * @param request - ListForwardStrategiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListForwardStrategiesResponse
   */
  async listForwardStrategiesWithOptions(request: $_model.ListForwardStrategiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListForwardStrategiesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListForwardStrategies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListForwardStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.ListForwardStrategiesResponse({}));
  }

  /**
   * Lists forwarding rules.
   * 
   * @param request - ListForwardStrategiesRequest
   * @returns ListForwardStrategiesResponse
   */
  async listForwardStrategies(request: $_model.ListForwardStrategiesRequest): Promise<$_model.ListForwardStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listForwardStrategiesWithOptions(request, runtime);
  }

  /**
   * Queries the bindings of forwarding rules in batches.
   * 
   * @param request - ListForwardStrategyBindingItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListForwardStrategyBindingItemsResponse
   */
  async listForwardStrategyBindingItemsWithOptions(request: $_model.ListForwardStrategyBindingItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListForwardStrategyBindingItemsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListForwardStrategyBindingItems",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListForwardStrategyBindingItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListForwardStrategyBindingItemsResponse({}));
  }

  /**
   * Queries the bindings of forwarding rules in batches.
   * 
   * @param request - ListForwardStrategyBindingItemsRequest
   * @returns ListForwardStrategyBindingItemsResponse
   */
  async listForwardStrategyBindingItems(request: $_model.ListForwardStrategyBindingItemsRequest): Promise<$_model.ListForwardStrategyBindingItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listForwardStrategyBindingItemsWithOptions(request, runtime);
  }

  /**
   * Lists identity provider configurations for the current Alibaba Cloud account.
   * 
   * @param request - ListIdpConfigsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIdpConfigsResponse
   */
  async listIdpConfigsWithOptions(request: $_model.ListIdpConfigsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIdpConfigsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIdpConfigs",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIdpConfigsResponse>(await this.callApi(params, req, runtime), new $_model.ListIdpConfigsResponse({}));
  }

  /**
   * Lists identity provider configurations for the current Alibaba Cloud account.
   * 
   * @param request - ListIdpConfigsRequest
   * @returns ListIdpConfigsResponse
   */
  async listIdpConfigs(request: $_model.ListIdpConfigsRequest): Promise<$_model.ListIdpConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIdpConfigsWithOptions(request, runtime);
  }

  /**
   * Retrieves department information for a custom identity provider (IdP) associated with your Alibaba Cloud account.
   * 
   * @param request - ListIdpDepartmentsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIdpDepartmentsResponse
   */
  async listIdpDepartmentsWithOptions(request: $_model.ListIdpDepartmentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListIdpDepartmentsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIdpDepartments",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIdpDepartmentsResponse>(await this.callApi(params, req, runtime), new $_model.ListIdpDepartmentsResponse({}));
  }

  /**
   * Retrieves department information for a custom identity provider (IdP) associated with your Alibaba Cloud account.
   * 
   * @param request - ListIdpDepartmentsRequest
   * @returns ListIdpDepartmentsResponse
   */
  async listIdpDepartments(request: $_model.ListIdpDepartmentsRequest): Promise<$_model.ListIdpDepartmentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listIdpDepartmentsWithOptions(request, runtime);
  }

  /**
   * Lists onboarded users.
   * 
   * @param request - ListNacUserCertRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNacUserCertResponse
   */
  async listNacUserCertWithOptions(request: $_model.ListNacUserCertRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNacUserCertResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.department)) {
      query["Department"] = request.department;
    }

    if (!$dara.isNull(request.deviceType)) {
      query["DeviceType"] = request.deviceType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNacUserCert",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNacUserCertResponse>(await this.callApi(params, req, runtime), new $_model.ListNacUserCertResponse({}));
  }

  /**
   * Lists onboarded users.
   * 
   * @param request - ListNacUserCertRequest
   * @returns ListNacUserCertResponse
   */
  async listNacUserCert(request: $_model.ListNacUserCertRequest): Promise<$_model.ListNacUserCertResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNacUserCertWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the bandwidth configurations of VPC and Connector network instances connected to the current tenant.
   * 
   * @remarks
   * Queries the bandwidth configurations of available network instances within the current account. You can filter the results by network type (NetType) and instance IDs (InstanceIds), and paginate the results by using CurrentPage and PageSize.
   * 
   * @param request - ListNetBandwidthRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNetBandwidthResponse
   */
  async listNetBandwidthWithOptions(request: $_model.ListNetBandwidthRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListNetBandwidthResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.netType)) {
      query["NetType"] = request.netType;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNetBandwidth",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNetBandwidthResponse>(await this.callApi(params, req, runtime), new $_model.ListNetBandwidthResponse({}));
  }

  /**
   * Performs a paging query on the bandwidth configurations of VPC and Connector network instances connected to the current tenant.
   * 
   * @remarks
   * Queries the bandwidth configurations of available network instances within the current account. You can filter the results by network type (NetType) and instance IDs (InstanceIds), and paginate the results by using CurrentPage and PageSize.
   * 
   * @param request - ListNetBandwidthRequest
   * @returns ListNetBandwidthResponse
   */
  async listNetBandwidth(request: $_model.ListNetBandwidthRequest): Promise<$_model.ListNetBandwidthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listNetBandwidthWithOptions(request, runtime);
  }

  /**
   * Queries administrator operation audit logs in batches.
   * 
   * @remarks
   * - StartTime and EndTime are UNIX timestamps in seconds. StartTime must be earlier than EndTime. The interval between them cannot exceed 30 days, and StartTime cannot be more than 31 days before the current time.
   * - If OperationStatus is not specified, only records of successful operations are returned.
   * - The returned results are sorted in descending order of operation time.
   * - The return values of OperationFunc, OperationPage, and OperationType are localized based on the request language.
   * - The values of filter parameters cannot contain single quotation marks (\\"), double quotation marks ("), or backslashes (\\). Otherwise, an InvalidParameter error is returned.
   * 
   * @param request - ListOperationAuditLogsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOperationAuditLogsResponse
   */
  async listOperationAuditLogsWithOptions(request: $_model.ListOperationAuditLogsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOperationAuditLogsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.operationFunc)) {
      query["OperationFunc"] = request.operationFunc;
    }

    if (!$dara.isNull(request.operationStatus)) {
      query["OperationStatus"] = request.operationStatus;
    }

    if (!$dara.isNull(request.operationType)) {
      query["OperationType"] = request.operationType;
    }

    if (!$dara.isNull(request.operatorId)) {
      query["OperatorId"] = request.operatorId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOperationAuditLogs",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOperationAuditLogsResponse>(await this.callApi(params, req, runtime), new $_model.ListOperationAuditLogsResponse({}));
  }

  /**
   * Queries administrator operation audit logs in batches.
   * 
   * @remarks
   * - StartTime and EndTime are UNIX timestamps in seconds. StartTime must be earlier than EndTime. The interval between them cannot exceed 30 days, and StartTime cannot be more than 31 days before the current time.
   * - If OperationStatus is not specified, only records of successful operations are returned.
   * - The returned results are sorted in descending order of operation time.
   * - The return values of OperationFunc, OperationPage, and OperationType are localized based on the request language.
   * - The values of filter parameters cannot contain single quotation marks (\\"), double quotation marks ("), or backslashes (\\). Otherwise, an InvalidParameter error is returned.
   * 
   * @param request - ListOperationAuditLogsRequest
   * @returns ListOperationAuditLogsResponse
   */
  async listOperationAuditLogs(request: $_model.ListOperationAuditLogsRequest): Promise<$_model.ListOperationAuditLogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOperationAuditLogsWithOptions(request, runtime);
  }

  /**
   * Queries policies for private access applications in your Alibaba Cloud account in batches.
   * 
   * @param request - ListPolicesForPrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPolicesForPrivateAccessApplicationResponse
   */
  async listPolicesForPrivateAccessApplicationWithOptions(request: $_model.ListPolicesForPrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPolicesForPrivateAccessApplicationResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicesForPrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPolicesForPrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.ListPolicesForPrivateAccessApplicationResponse({}));
  }

  /**
   * Queries policies for private access applications in your Alibaba Cloud account in batches.
   * 
   * @param request - ListPolicesForPrivateAccessApplicationRequest
   * @returns ListPolicesForPrivateAccessApplicationResponse
   */
  async listPolicesForPrivateAccessApplication(request: $_model.ListPolicesForPrivateAccessApplicationRequest): Promise<$_model.ListPolicesForPrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPolicesForPrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Batch query policies for private network access tags in your Alibaba Cloud account.
   * 
   * @param request - ListPolicesForPrivateAccessTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPolicesForPrivateAccessTagResponse
   */
  async listPolicesForPrivateAccessTagWithOptions(request: $_model.ListPolicesForPrivateAccessTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPolicesForPrivateAccessTagResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicesForPrivateAccessTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPolicesForPrivateAccessTagResponse>(await this.callApi(params, req, runtime), new $_model.ListPolicesForPrivateAccessTagResponse({}));
  }

  /**
   * Batch query policies for private network access tags in your Alibaba Cloud account.
   * 
   * @param request - ListPolicesForPrivateAccessTagRequest
   * @returns ListPolicesForPrivateAccessTagResponse
   */
  async listPolicesForPrivateAccessTag(request: $_model.ListPolicesForPrivateAccessTagRequest): Promise<$_model.ListPolicesForPrivateAccessTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPolicesForPrivateAccessTagWithOptions(request, runtime);
  }

  /**
   * Queries policies for multiple user groups within your Alibaba Cloud account.
   * 
   * @param request - ListPolicesForUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPolicesForUserGroupResponse
   */
  async listPolicesForUserGroupWithOptions(request: $_model.ListPolicesForUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPolicesForUserGroupResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicesForUserGroup",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPolicesForUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.ListPolicesForUserGroupResponse({}));
  }

  /**
   * Queries policies for multiple user groups within your Alibaba Cloud account.
   * 
   * @param request - ListPolicesForUserGroupRequest
   * @returns ListPolicesForUserGroupResponse
   */
  async listPolicesForUserGroup(request: $_model.ListPolicesForUserGroupRequest): Promise<$_model.ListPolicesForUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPolicesForUserGroupWithOptions(request, runtime);
  }

  /**
   * Retrieves bandwidth usage statistics for Secure Access Service Edge (SASE) points of presence (POPs).
   * 
   * @param request - ListPopTrafficStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPopTrafficStatisticsResponse
   */
  async listPopTrafficStatisticsWithOptions(request: $_model.ListPopTrafficStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPopTrafficStatisticsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPopTrafficStatistics",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPopTrafficStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.ListPopTrafficStatisticsResponse({}));
  }

  /**
   * Retrieves bandwidth usage statistics for Secure Access Service Edge (SASE) points of presence (POPs).
   * 
   * @param request - ListPopTrafficStatisticsRequest
   * @returns ListPopTrafficStatisticsResponse
   */
  async listPopTrafficStatistics(request: $_model.ListPopTrafficStatisticsRequest): Promise<$_model.ListPopTrafficStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPopTrafficStatisticsWithOptions(request, runtime);
  }

  /**
   * Queries the Layer 7 switches for internal access applications in batches.
   * 
   * @param request - ListPrivateAccessApplicationL7SwitchesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateAccessApplicationL7SwitchesResponse
   */
  async listPrivateAccessApplicationL7SwitchesWithOptions(request: $_model.ListPrivateAccessApplicationL7SwitchesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateAccessApplicationL7SwitchesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateAccessApplicationL7Switches",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateAccessApplicationL7SwitchesResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateAccessApplicationL7SwitchesResponse({}));
  }

  /**
   * Queries the Layer 7 switches for internal access applications in batches.
   * 
   * @param request - ListPrivateAccessApplicationL7SwitchesRequest
   * @returns ListPrivateAccessApplicationL7SwitchesResponse
   */
  async listPrivateAccessApplicationL7Switches(request: $_model.ListPrivateAccessApplicationL7SwitchesRequest): Promise<$_model.ListPrivateAccessApplicationL7SwitchesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPrivateAccessApplicationL7SwitchesWithOptions(request, runtime);
  }

  /**
   * Queries the details of all private access applications in the current Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateAccessApplicationsResponse
   */
  async listPrivateAccessApplicationsWithOptions(request: $_model.ListPrivateAccessApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateAccessApplicationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessModes)) {
      query["AccessModes"] = request.accessModes;
    }

    if (!$dara.isNull(request.address)) {
      query["Address"] = request.address;
    }

    if (!$dara.isNull(request.applicationIds)) {
      query["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.connectorId)) {
      query["ConnectorId"] = request.connectorId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.healthCheckStatus)) {
      query["HealthCheckStatus"] = request.healthCheckStatus;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagId)) {
      query["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateAccessApplications",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateAccessApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateAccessApplicationsResponse({}));
  }

  /**
   * Queries the details of all private access applications in the current Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessApplicationsRequest
   * @returns ListPrivateAccessApplicationsResponse
   */
  async listPrivateAccessApplications(request: $_model.ListPrivateAccessApplicationsRequest): Promise<$_model.ListPrivateAccessApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPrivateAccessApplicationsWithOptions(request, runtime);
  }

  /**
   * List private access applications for dynamic routes in your Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessApplicationsForDynamicRouteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateAccessApplicationsForDynamicRouteResponse
   */
  async listPrivateAccessApplicationsForDynamicRouteWithOptions(request: $_model.ListPrivateAccessApplicationsForDynamicRouteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateAccessApplicationsForDynamicRouteResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateAccessApplicationsForDynamicRoute",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateAccessApplicationsForDynamicRouteResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateAccessApplicationsForDynamicRouteResponse({}));
  }

  /**
   * List private access applications for dynamic routes in your Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessApplicationsForDynamicRouteRequest
   * @returns ListPrivateAccessApplicationsForDynamicRouteResponse
   */
  async listPrivateAccessApplicationsForDynamicRoute(request: $_model.ListPrivateAccessApplicationsForDynamicRouteRequest): Promise<$_model.ListPrivateAccessApplicationsForDynamicRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPrivateAccessApplicationsForDynamicRouteWithOptions(request, runtime);
  }

  /**
   * Queries the details of all private access policies within the current Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessPolicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateAccessPolicesResponse
   */
  async listPrivateAccessPolicesWithOptions(request: $_model.ListPrivateAccessPolicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateAccessPolicesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateAccessPolices",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateAccessPolicesResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateAccessPolicesResponse({}));
  }

  /**
   * Queries the details of all private access policies within the current Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessPolicesRequest
   * @returns ListPrivateAccessPolicesResponse
   */
  async listPrivateAccessPolices(request: $_model.ListPrivateAccessPolicesRequest): Promise<$_model.ListPrivateAccessPolicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPrivateAccessPolicesWithOptions(request, runtime);
  }

  /**
   * Queries the information about all private access tags under the current Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateAccessTagsResponse
   */
  async listPrivateAccessTagsWithOptions(request: $_model.ListPrivateAccessTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateAccessTagsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateAccessTags",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateAccessTagsResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateAccessTagsResponse({}));
  }

  /**
   * Queries the information about all private access tags under the current Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessTagsRequest
   * @returns ListPrivateAccessTagsResponse
   */
  async listPrivateAccessTags(request: $_model.ListPrivateAccessTagsRequest): Promise<$_model.ListPrivateAccessTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPrivateAccessTagsWithOptions(request, runtime);
  }

  /**
   * Lists the tags for dynamic routes in your Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessTagsForDynamicRouteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrivateAccessTagsForDynamicRouteResponse
   */
  async listPrivateAccessTagsForDynamicRouteWithOptions(request: $_model.ListPrivateAccessTagsForDynamicRouteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrivateAccessTagsForDynamicRouteResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrivateAccessTagsForDynamicRoute",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrivateAccessTagsForDynamicRouteResponse>(await this.callApi(params, req, runtime), new $_model.ListPrivateAccessTagsForDynamicRouteResponse({}));
  }

  /**
   * Lists the tags for dynamic routes in your Alibaba Cloud account.
   * 
   * @param request - ListPrivateAccessTagsForDynamicRouteRequest
   * @returns ListPrivateAccessTagsForDynamicRouteResponse
   */
  async listPrivateAccessTagsForDynamicRoute(request: $_model.ListPrivateAccessTagsForDynamicRouteRequest): Promise<$_model.ListPrivateAccessTagsForDynamicRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPrivateAccessTagsForDynamicRouteWithOptions(request, runtime);
  }

  /**
   * Queries the list of software prohibition policies under the current Alibaba Cloud account by paging.
   * 
   * @param tmpReq - ListProhibitedPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProhibitedPoliciesResponse
   */
  async listProhibitedPoliciesWithOptions(tmpReq: $_model.ListProhibitedPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProhibitedPoliciesResponse> {
    tmpReq.validate();
    let request = new $_model.ListProhibitedPoliciesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.softwareId)) {
      request.softwareIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.softwareId, "SoftwareId", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProhibitedPolicies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProhibitedPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListProhibitedPoliciesResponse({}));
  }

  /**
   * Queries the list of software prohibition policies under the current Alibaba Cloud account by paging.
   * 
   * @param request - ListProhibitedPoliciesRequest
   * @returns ListProhibitedPoliciesResponse
   */
  async listProhibitedPolicies(request: $_model.ListProhibitedPoliciesRequest): Promise<$_model.ListProhibitedPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProhibitedPoliciesWithOptions(request, runtime);
  }

  /**
   * Queries the list of prohibited software under the current Alibaba Cloud account by using paging.
   * 
   * @param tmpReq - ListProhibitedSoftwareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProhibitedSoftwareResponse
   */
  async listProhibitedSoftwareWithOptions(tmpReq: $_model.ListProhibitedSoftwareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProhibitedSoftwareResponse> {
    tmpReq.validate();
    let request = new $_model.ListProhibitedSoftwareShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tagId)) {
      request.tagIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagId, "TagId", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProhibitedSoftware",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProhibitedSoftwareResponse>(await this.callApi(params, req, runtime), new $_model.ListProhibitedSoftwareResponse({}));
  }

  /**
   * Queries the list of prohibited software under the current Alibaba Cloud account by using paging.
   * 
   * @param request - ListProhibitedSoftwareRequest
   * @returns ListProhibitedSoftwareResponse
   */
  async listProhibitedSoftware(request: $_model.ListProhibitedSoftwareRequest): Promise<$_model.ListProhibitedSoftwareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProhibitedSoftwareWithOptions(request, runtime);
  }

  /**
   * Queries the list of prohibited software tags under the current Alibaba Cloud account by paging.
   * 
   * @param tmpReq - ListProhibitedTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProhibitedTagsResponse
   */
  async listProhibitedTagsWithOptions(tmpReq: $_model.ListProhibitedTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListProhibitedTagsResponse> {
    tmpReq.validate();
    let request = new $_model.ListProhibitedTagsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.softwareId)) {
      request.softwareIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.softwareId, "SoftwareId", "json");
    }

    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.softwareIdShrink)) {
      query["SoftwareId"] = request.softwareIdShrink;
    }

    if (!$dara.isNull(request.tagIds)) {
      query["TagIds"] = request.tagIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProhibitedTags",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProhibitedTagsResponse>(await this.callApi(params, req, runtime), new $_model.ListProhibitedTagsResponse({}));
  }

  /**
   * Queries the list of prohibited software tags under the current Alibaba Cloud account by paging.
   * 
   * @param request - ListProhibitedTagsRequest
   * @returns ListProhibitedTagsResponse
   */
  async listProhibitedTags(request: $_model.ListProhibitedTagsRequest): Promise<$_model.ListProhibitedTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listProhibitedTagsWithOptions(request, runtime);
  }

  /**
   * Query the list of device registration policies for your Alibaba Cloud account.
   * 
   * @param request - ListRegistrationPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRegistrationPoliciesResponse
   */
  async listRegistrationPoliciesWithOptions(request: $_model.ListRegistrationPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRegistrationPoliciesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRegistrationPolicies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRegistrationPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListRegistrationPoliciesResponse({}));
  }

  /**
   * Query the list of device registration policies for your Alibaba Cloud account.
   * 
   * @param request - ListRegistrationPoliciesRequest
   * @returns ListRegistrationPoliciesResponse
   */
  async listRegistrationPolicies(request: $_model.ListRegistrationPoliciesRequest): Promise<$_model.ListRegistrationPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRegistrationPoliciesWithOptions(request, runtime);
  }

  /**
   * Queries the device registration policies that are associated with user groups in your Alibaba Cloud account.
   * 
   * @param request - ListRegistrationPoliciesForUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRegistrationPoliciesForUserGroupResponse
   */
  async listRegistrationPoliciesForUserGroupWithOptions(request: $_model.ListRegistrationPoliciesForUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRegistrationPoliciesForUserGroupResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRegistrationPoliciesForUserGroup",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRegistrationPoliciesForUserGroupResponse>(await this.callApi(params, req, runtime), new $_model.ListRegistrationPoliciesForUserGroupResponse({}));
  }

  /**
   * Queries the device registration policies that are associated with user groups in your Alibaba Cloud account.
   * 
   * @param request - ListRegistrationPoliciesForUserGroupRequest
   * @returns ListRegistrationPoliciesForUserGroupResponse
   */
  async listRegistrationPoliciesForUserGroup(request: $_model.ListRegistrationPoliciesForUserGroupRequest): Promise<$_model.ListRegistrationPoliciesForUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRegistrationPoliciesForUserGroupWithOptions(request, runtime);
  }

  /**
   * Queries the list of risk events under the current Alibaba Cloud account.
   * 
   * @remarks
   * ## Operation description
   * - This operation is used for paging query of risk events that meet specified conditional criteria.
   * - `CurrentPage` and `PageSize` are required parameters that specify the current page number and the number of entries per page.
   * - You can set parameters such as `RiskId`, `RiskScene`, and `RiskCategory` to perform exact or fuzzy queries for specific risk events.
   * - The `Status` and `StatusList` parameters cannot be used at the same time. They are used to filter risk events by disposition status.
   * - Fuzzy match queries are supported by settings `PolicyName` and `Username`.
   * - The response includes the total number of risk events that meet the query conditions and their details.
   * 
   * @param request - ListRiskItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRiskItemsResponse
   */
  async listRiskItemsWithOptions(request: $_model.ListRiskItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListRiskItemsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyName)) {
      query["PolicyName"] = request.policyName;
    }

    if (!$dara.isNull(request.riskCategory)) {
      query["RiskCategory"] = request.riskCategory;
    }

    if (!$dara.isNull(request.riskId)) {
      query["RiskId"] = request.riskId;
    }

    if (!$dara.isNull(request.riskLevel)) {
      query["RiskLevel"] = request.riskLevel;
    }

    if (!$dara.isNull(request.riskScene)) {
      query["RiskScene"] = request.riskScene;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.statusList)) {
      query["StatusList"] = request.statusList;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRiskItems",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRiskItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListRiskItemsResponse({}));
  }

  /**
   * Queries the list of risk events under the current Alibaba Cloud account.
   * 
   * @remarks
   * ## Operation description
   * - This operation is used for paging query of risk events that meet specified conditional criteria.
   * - `CurrentPage` and `PageSize` are required parameters that specify the current page number and the number of entries per page.
   * - You can set parameters such as `RiskId`, `RiskScene`, and `RiskCategory` to perform exact or fuzzy queries for specific risk events.
   * - The `Status` and `StatusList` parameters cannot be used at the same time. They are used to filter risk events by disposition status.
   * - Fuzzy match queries are supported by settings `PolicyName` and `Username`.
   * - The response includes the total number of risk events that meet the query conditions and their details.
   * 
   * @param request - ListRiskItemsRequest
   * @returns ListRiskItemsResponse
   */
  async listRiskItems(request: $_model.ListRiskItemsRequest): Promise<$_model.ListRiskItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listRiskItemsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of user labels.
   * 
   * @param tmpReq - ListSaseUserTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSaseUserTagsResponse
   */
  async listSaseUserTagsWithOptions(tmpReq: $_model.ListSaseUserTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSaseUserTagsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSaseUserTagsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tagIds)) {
      request.tagIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagIds, "TagIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.currentPage)) {
      body["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tagIdsShrink)) {
      body["TagIds"] = request.tagIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSaseUserTags",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSaseUserTagsResponse>(await this.callApi(params, req, runtime), new $_model.ListSaseUserTagsResponse({}));
  }

  /**
   * Retrieves a list of user labels.
   * 
   * @param request - ListSaseUserTagsRequest
   * @returns ListSaseUserTagsResponse
   */
  async listSaseUserTags(request: $_model.ListSaseUserTagsRequest): Promise<$_model.ListSaseUserTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSaseUserTagsWithOptions(request, runtime);
  }

  /**
   * Queries the list of software installed on user endpoint devices under the current Alibaba Cloud account.
   * 
   * @param request - ListSoftwareForUserDeviceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSoftwareForUserDeviceResponse
   */
  async listSoftwareForUserDeviceWithOptions(request: $_model.ListSoftwareForUserDeviceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSoftwareForUserDeviceResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSoftwareForUserDevice",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSoftwareForUserDeviceResponse>(await this.callApi(params, req, runtime), new $_model.ListSoftwareForUserDeviceResponse({}));
  }

  /**
   * Queries the list of software installed on user endpoint devices under the current Alibaba Cloud account.
   * 
   * @param request - ListSoftwareForUserDeviceRequest
   * @returns ListSoftwareForUserDeviceResponse
   */
  async listSoftwareForUserDevice(request: $_model.ListSoftwareForUserDeviceRequest): Promise<$_model.ListSoftwareForUserDeviceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSoftwareForUserDeviceWithOptions(request, runtime);
  }

  /**
   * Queries software in the software library in batches.
   * 
   * @remarks
   * - Pagination is implemented by using CurrentPage and PageSize. NextToken and MaxResults do not take effect.
   * - SoftwareName supports fuzzy match.
   * - The Versions field (software version list) in the response is not returned. For more information about how to view and manage software versions, see [Software management](https://www.alibabacloud.com/help/en/sase/user-guide/software-management).
   * 
   * @param request - ListSoftwarelibSoftwareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSoftwarelibSoftwareResponse
   */
  async listSoftwarelibSoftwareWithOptions(request: $_model.ListSoftwarelibSoftwareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListSoftwarelibSoftwareResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.classifyId)) {
      query["ClassifyId"] = request.classifyId;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.os)) {
      query["Os"] = request.os;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.softwareName)) {
      query["SoftwareName"] = request.softwareName;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSoftwarelibSoftware",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSoftwarelibSoftwareResponse>(await this.callApi(params, req, runtime), new $_model.ListSoftwarelibSoftwareResponse({}));
  }

  /**
   * Queries software in the software library in batches.
   * 
   * @remarks
   * - Pagination is implemented by using CurrentPage and PageSize. NextToken and MaxResults do not take effect.
   * - SoftwareName supports fuzzy match.
   * - The Versions field (software version list) in the response is not returned. For more information about how to view and manage software versions, see [Software management](https://www.alibabacloud.com/help/en/sase/user-guide/software-management).
   * 
   * @param request - ListSoftwarelibSoftwareRequest
   * @returns ListSoftwarelibSoftwareResponse
   */
  async listSoftwarelibSoftware(request: $_model.ListSoftwarelibSoftwareRequest): Promise<$_model.ListSoftwarelibSoftwareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listSoftwarelibSoftwareWithOptions(request, runtime);
  }

  /**
   * Batch query tags for private network access applications under the current Alibaba Cloud account.
   * 
   * @param request - ListTagsForPrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagsForPrivateAccessApplicationResponse
   */
  async listTagsForPrivateAccessApplicationWithOptions(request: $_model.ListTagsForPrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagsForPrivateAccessApplicationResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagsForPrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagsForPrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.ListTagsForPrivateAccessApplicationResponse({}));
  }

  /**
   * Batch query tags for private network access applications under the current Alibaba Cloud account.
   * 
   * @param request - ListTagsForPrivateAccessApplicationRequest
   * @returns ListTagsForPrivateAccessApplicationResponse
   */
  async listTagsForPrivateAccessApplication(request: $_model.ListTagsForPrivateAccessApplicationRequest): Promise<$_model.ListTagsForPrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagsForPrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Queries the tags of internal network access policies in your Alibaba Cloud account.
   * 
   * @param request - ListTagsForPrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagsForPrivateAccessPolicyResponse
   */
  async listTagsForPrivateAccessPolicyWithOptions(request: $_model.ListTagsForPrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagsForPrivateAccessPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagsForPrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagsForPrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ListTagsForPrivateAccessPolicyResponse({}));
  }

  /**
   * Queries the tags of internal network access policies in your Alibaba Cloud account.
   * 
   * @param request - ListTagsForPrivateAccessPolicyRequest
   * @returns ListTagsForPrivateAccessPolicyResponse
   */
  async listTagsForPrivateAccessPolicy(request: $_model.ListTagsForPrivateAccessPolicyRequest): Promise<$_model.ListTagsForPrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagsForPrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Queries a list of uninstallation applications for the current Alibaba Cloud account in batches.
   * 
   * @param request - ListUninstallApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUninstallApplicationsResponse
   */
  async listUninstallApplicationsWithOptions(request: $_model.ListUninstallApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUninstallApplicationsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUninstallApplications",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUninstallApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListUninstallApplicationsResponse({}));
  }

  /**
   * Queries a list of uninstallation applications for the current Alibaba Cloud account in batches.
   * 
   * @param request - ListUninstallApplicationsRequest
   * @returns ListUninstallApplicationsResponse
   */
  async listUninstallApplications(request: $_model.ListUninstallApplicationsRequest): Promise<$_model.ListUninstallApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUninstallApplicationsWithOptions(request, runtime);
  }

  /**
   * Queries the application permissions of the logged-in user in the current Alibaba Cloud account.
   * 
   * @param request - ListUserApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserApplicationsResponse
   */
  async listUserApplicationsWithOptions(request: $_model.ListUserApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserApplicationsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserApplications",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.ListUserApplicationsResponse({}));
  }

  /**
   * Queries the application permissions of the logged-in user in the current Alibaba Cloud account.
   * 
   * @param request - ListUserApplicationsRequest
   * @returns ListUserApplicationsResponse
   */
  async listUserApplications(request: $_model.ListUserApplicationsRequest): Promise<$_model.ListUserApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserApplicationsWithOptions(request, runtime);
  }

  /**
   * Queries the user terminal devices within the current Alibaba Cloud account.
   * 
   * @param request - ListUserDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserDevicesResponse
   */
  async listUserDevicesWithOptions(request: $_model.ListUserDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserDevicesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appStatuses)) {
      query["AppStatuses"] = request.appStatuses;
    }

    if (!$dara.isNull(request.appVersions)) {
      query["AppVersions"] = request.appVersions;
    }

    if (!$dara.isNull(request.autoLoginStatuses)) {
      query["AutoLoginStatuses"] = request.autoLoginStatuses;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.department)) {
      query["Department"] = request.department;
    }

    if (!$dara.isNull(request.deviceBelong)) {
      query["DeviceBelong"] = request.deviceBelong;
    }

    if (!$dara.isNull(request.deviceGroupId)) {
      query["DeviceGroupId"] = request.deviceGroupId;
    }

    if (!$dara.isNull(request.deviceStatuses)) {
      query["DeviceStatuses"] = request.deviceStatuses;
    }

    if (!$dara.isNull(request.deviceTags)) {
      query["DeviceTags"] = request.deviceTags;
    }

    if (!$dara.isNull(request.deviceTypes)) {
      query["DeviceTypes"] = request.deviceTypes;
    }

    if (!$dara.isNull(request.diskEncryptStatuses)) {
      query["DiskEncryptStatuses"] = request.diskEncryptStatuses;
    }

    if (!$dara.isNull(request.dlpStatuses)) {
      query["DlpStatuses"] = request.dlpStatuses;
    }

    if (!$dara.isNull(request.hostname)) {
      query["Hostname"] = request.hostname;
    }

    if (!$dara.isNull(request.iaStatuses)) {
      query["IaStatuses"] = request.iaStatuses;
    }

    if (!$dara.isNull(request.innerIp)) {
      query["InnerIp"] = request.innerIp;
    }

    if (!$dara.isNull(request.mac)) {
      query["Mac"] = request.mac;
    }

    if (!$dara.isNull(request.nacStatuses)) {
      query["NacStatuses"] = request.nacStatuses;
    }

    if (!$dara.isNull(request.paStatuses)) {
      query["PaStatuses"] = request.paStatuses;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.saseUserId)) {
      query["SaseUserId"] = request.saseUserId;
    }

    if (!$dara.isNull(request.sharingStatus)) {
      query["SharingStatus"] = request.sharingStatus;
    }

    if (!$dara.isNull(request.snBios)) {
      query["SnBios"] = request.snBios;
    }

    if (!$dara.isNull(request.snSystem)) {
      query["SnSystem"] = request.snSystem;
    }

    if (!$dara.isNull(request.sortBy)) {
      query["SortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.tunnelStatuses)) {
      query["TunnelStatuses"] = request.tunnelStatuses;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    if (!$dara.isNull(request.workshop)) {
      query["Workshop"] = request.workshop;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserDevices",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserDevicesResponse>(await this.callApi(params, req, runtime), new $_model.ListUserDevicesResponse({}));
  }

  /**
   * Queries the user terminal devices within the current Alibaba Cloud account.
   * 
   * @param request - ListUserDevicesRequest
   * @returns ListUserDevicesResponse
   */
  async listUserDevices(request: $_model.ListUserDevicesRequest): Promise<$_model.ListUserDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserDevicesWithOptions(request, runtime);
  }

  /**
   * Retrieves information about all user groups in your Alibaba Cloud account.
   * 
   * @param request - ListUserGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserGroupsResponse
   */
  async listUserGroupsWithOptions(request: $_model.ListUserGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserGroupsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserGroups",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListUserGroupsResponse({}));
  }

  /**
   * Retrieves information about all user groups in your Alibaba Cloud account.
   * 
   * @param request - ListUserGroupsRequest
   * @returns ListUserGroupsResponse
   */
  async listUserGroups(request: $_model.ListUserGroupsRequest): Promise<$_model.ListUserGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserGroupsWithOptions(request, runtime);
  }

  /**
   * Retrieve user groups for private network access policies in batches under your Alibaba Cloud account.
   * 
   * @param request - ListUserGroupsForPrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserGroupsForPrivateAccessPolicyResponse
   */
  async listUserGroupsForPrivateAccessPolicyWithOptions(request: $_model.ListUserGroupsForPrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserGroupsForPrivateAccessPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserGroupsForPrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserGroupsForPrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ListUserGroupsForPrivateAccessPolicyResponse({}));
  }

  /**
   * Retrieve user groups for private network access policies in batches under your Alibaba Cloud account.
   * 
   * @param request - ListUserGroupsForPrivateAccessPolicyRequest
   * @returns ListUserGroupsForPrivateAccessPolicyResponse
   */
  async listUserGroupsForPrivateAccessPolicy(request: $_model.ListUserGroupsForPrivateAccessPolicyRequest): Promise<$_model.ListUserGroupsForPrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserGroupsForPrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Lists the user groups associated with device registration policies in your Alibaba Cloud account.
   * 
   * @param request - ListUserGroupsForRegistrationPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserGroupsForRegistrationPolicyResponse
   */
  async listUserGroupsForRegistrationPolicyWithOptions(request: $_model.ListUserGroupsForRegistrationPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserGroupsForRegistrationPolicyResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserGroupsForRegistrationPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserGroupsForRegistrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ListUserGroupsForRegistrationPolicyResponse({}));
  }

  /**
   * Lists the user groups associated with device registration policies in your Alibaba Cloud account.
   * 
   * @param request - ListUserGroupsForRegistrationPolicyRequest
   * @returns ListUserGroupsForRegistrationPolicyResponse
   */
  async listUserGroupsForRegistrationPolicy(request: $_model.ListUserGroupsForRegistrationPolicyRequest): Promise<$_model.ListUserGroupsForRegistrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserGroupsForRegistrationPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the list of user zero trust policies.
   * 
   * @param request - ListUserPrivateAccessPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserPrivateAccessPoliciesResponse
   */
  async listUserPrivateAccessPoliciesWithOptions(request: $_model.ListUserPrivateAccessPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserPrivateAccessPoliciesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserPrivateAccessPolicies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserPrivateAccessPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListUserPrivateAccessPoliciesResponse({}));
  }

  /**
   * Queries the list of user zero trust policies.
   * 
   * @param request - ListUserPrivateAccessPoliciesRequest
   * @returns ListUserPrivateAccessPoliciesResponse
   */
  async listUserPrivateAccessPolicies(request: $_model.ListUserPrivateAccessPoliciesRequest): Promise<$_model.ListUserPrivateAccessPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUserPrivateAccessPoliciesWithOptions(request, runtime);
  }

  /**
   * Queries the users for the current Alibaba Cloud account.
   * 
   * @param request - ListUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersResponse
   */
  async listUsersWithOptions(request: $_model.ListUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsers",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersResponse({}));
  }

  /**
   * Queries the users for the current Alibaba Cloud account.
   * 
   * @param request - ListUsersRequest
   * @returns ListUsersResponse
   */
  async listUsers(request: $_model.ListUsersRequest): Promise<$_model.ListUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listUsersWithOptions(request, runtime);
  }

  /**
   * Queries virus files detected under the current Alibaba Cloud account and their disposition status with paging. Supports filtering by virus type, risk level, user terminal device, user, and discovery time.
   * 
   * @param request - ListVirusFileStatusesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirusFileStatusesResponse
   */
  async listVirusFileStatusesWithOptions(request: $_model.ListVirusFileStatusesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirusFileStatusesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirusFileStatuses",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirusFileStatusesResponse>(await this.callApi(params, req, runtime), new $_model.ListVirusFileStatusesResponse({}));
  }

  /**
   * Queries virus files detected under the current Alibaba Cloud account and their disposition status with paging. Supports filtering by virus type, risk level, user terminal device, user, and discovery time.
   * 
   * @param request - ListVirusFileStatusesRequest
   * @returns ListVirusFileStatusesResponse
   */
  async listVirusFileStatuses(request: $_model.ListVirusFileStatusesRequest): Promise<$_model.ListVirusFileStatusesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVirusFileStatusesWithOptions(request, runtime);
  }

  /**
   * Queries the virus scan blacklists and whitelists for a specified operating system, and returns them grouped by match dimension and list type. The blacklists and whitelists are global lists at the Alibaba Cloud account and operating system dimensions, and take effect for all instant scans, scheduled scans, and real-time protection under the account.
   * 
   * @param request - ListVirusScanAdditionalListsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirusScanAdditionalListsResponse
   */
  async listVirusScanAdditionalListsWithOptions(request: $_model.ListVirusScanAdditionalListsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirusScanAdditionalListsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirusScanAdditionalLists",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirusScanAdditionalListsResponse>(await this.callApi(params, req, runtime), new $_model.ListVirusScanAdditionalListsResponse({}));
  }

  /**
   * Queries the virus scan blacklists and whitelists for a specified operating system, and returns them grouped by match dimension and list type. The blacklists and whitelists are global lists at the Alibaba Cloud account and operating system dimensions, and take effect for all instant scans, scheduled scans, and real-time protection under the account.
   * 
   * @param request - ListVirusScanAdditionalListsRequest
   * @returns ListVirusScanAdditionalListsResponse
   */
  async listVirusScanAdditionalLists(request: $_model.ListVirusScanAdditionalListsRequest): Promise<$_model.ListVirusScanAdditionalListsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVirusScanAdditionalListsWithOptions(request, runtime);
  }

  /**
   * Queries virus scheduled scan policies under the current Alibaba Cloud account with paging.
   * 
   * @param request - ListVirusScanScheduledStrategiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirusScanScheduledStrategiesResponse
   */
  async listVirusScanScheduledStrategiesWithOptions(request: $_model.ListVirusScanScheduledStrategiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirusScanScheduledStrategiesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirusScanScheduledStrategies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirusScanScheduledStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.ListVirusScanScheduledStrategiesResponse({}));
  }

  /**
   * Queries virus scheduled scan policies under the current Alibaba Cloud account with paging.
   * 
   * @param request - ListVirusScanScheduledStrategiesRequest
   * @returns ListVirusScanScheduledStrategiesResponse
   */
  async listVirusScanScheduledStrategies(request: $_model.ListVirusScanScheduledStrategiesRequest): Promise<$_model.ListVirusScanScheduledStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVirusScanScheduledStrategiesWithOptions(request, runtime);
  }

  /**
   * Queries the execution progress of specified virus scan tasks on user terminal devices in batches.
   * 
   * @param request - ListVirusScanTaskStatusesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirusScanTaskStatusesResponse
   */
  async listVirusScanTaskStatusesWithOptions(request: $_model.ListVirusScanTaskStatusesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirusScanTaskStatusesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirusScanTaskStatuses",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirusScanTaskStatusesResponse>(await this.callApi(params, req, runtime), new $_model.ListVirusScanTaskStatusesResponse({}));
  }

  /**
   * Queries the execution progress of specified virus scan tasks on user terminal devices in batches.
   * 
   * @param request - ListVirusScanTaskStatusesRequest
   * @returns ListVirusScanTaskStatusesResponse
   */
  async listVirusScanTaskStatuses(request: $_model.ListVirusScanTaskStatusesRequest): Promise<$_model.ListVirusScanTaskStatusesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVirusScanTaskStatusesWithOptions(request, runtime);
  }

  /**
   * Queries the detection result statistics of specified virus scan tasks in batches.
   * 
   * @param request - ListVirusScanTaskSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirusScanTaskSummaryResponse
   */
  async listVirusScanTaskSummaryWithOptions(request: $_model.ListVirusScanTaskSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirusScanTaskSummaryResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirusScanTaskSummary",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirusScanTaskSummaryResponse>(await this.callApi(params, req, runtime), new $_model.ListVirusScanTaskSummaryResponse({}));
  }

  /**
   * Queries the detection result statistics of specified virus scan tasks in batches.
   * 
   * @param request - ListVirusScanTaskSummaryRequest
   * @returns ListVirusScanTaskSummaryResponse
   */
  async listVirusScanTaskSummary(request: $_model.ListVirusScanTaskSummaryRequest): Promise<$_model.ListVirusScanTaskSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVirusScanTaskSummaryWithOptions(request, runtime);
  }

  /**
   * Queries instant virus scan tasks under the current Alibaba Cloud account by paging.
   * 
   * @param request - ListVirusScanTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVirusScanTasksResponse
   */
  async listVirusScanTasksWithOptions(request: $_model.ListVirusScanTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVirusScanTasksResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVirusScanTasks",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVirusScanTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListVirusScanTasksResponse({}));
  }

  /**
   * Queries instant virus scan tasks under the current Alibaba Cloud account by paging.
   * 
   * @param request - ListVirusScanTasksRequest
   * @returns ListVirusScanTasksResponse
   */
  async listVirusScanTasks(request: $_model.ListVirusScanTasksRequest): Promise<$_model.ListVirusScanTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVirusScanTasksWithOptions(request, runtime);
  }

  /**
   * Queries scheduled vulnerability scan policies under the current Alibaba Cloud account by paging.
   * 
   * @param request - ListVulScanScheduledStrategiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVulScanScheduledStrategiesResponse
   */
  async listVulScanScheduledStrategiesWithOptions(request: $_model.ListVulScanScheduledStrategiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVulScanScheduledStrategiesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVulScanScheduledStrategies",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVulScanScheduledStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.ListVulScanScheduledStrategiesResponse({}));
  }

  /**
   * Queries scheduled vulnerability scan policies under the current Alibaba Cloud account by paging.
   * 
   * @param request - ListVulScanScheduledStrategiesRequest
   * @returns ListVulScanScheduledStrategiesResponse
   */
  async listVulScanScheduledStrategies(request: $_model.ListVulScanScheduledStrategiesRequest): Promise<$_model.ListVulScanScheduledStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVulScanScheduledStrategiesWithOptions(request, runtime);
  }

  /**
   * Queries vulnerability scanning tasks under the current Alibaba Cloud account by paged query.
   * 
   * @param request - ListVulScanTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVulScanTasksResponse
   */
  async listVulScanTasksWithOptions(request: $_model.ListVulScanTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVulScanTasksResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVulScanTasks",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVulScanTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListVulScanTasksResponse({}));
  }

  /**
   * Queries vulnerability scanning tasks under the current Alibaba Cloud account by paged query.
   * 
   * @param request - ListVulScanTasksRequest
   * @returns ListVulScanTasksResponse
   */
  async listVulScanTasks(request: $_model.ListVulScanTasksRequest): Promise<$_model.ListVulScanTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVulScanTasksWithOptions(request, runtime);
  }

  /**
   * Queries vulnerabilities detected by scans under the current Alibaba Cloud account by using paged query with paging.
   * 
   * @param request - ListVulnerabilitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVulnerabilitiesResponse
   */
  async listVulnerabilitiesWithOptions(request: $_model.ListVulnerabilitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVulnerabilitiesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVulnerabilities",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVulnerabilitiesResponse>(await this.callApi(params, req, runtime), new $_model.ListVulnerabilitiesResponse({}));
  }

  /**
   * Queries vulnerabilities detected by scans under the current Alibaba Cloud account by using paged query with paging.
   * 
   * @param request - ListVulnerabilitiesRequest
   * @returns ListVulnerabilitiesResponse
   */
  async listVulnerabilities(request: $_model.ListVulnerabilitiesRequest): Promise<$_model.ListVulnerabilitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVulnerabilitiesWithOptions(request, runtime);
  }

  /**
   * Look up an existing watermark information mapping to retrieve the corresponding string-formatted watermark information from numeric-formatted watermark data.
   * 
   * @param request - LookupWmInfoMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns LookupWmInfoMappingResponse
   */
  async lookupWmInfoMappingWithOptions(request: $_model.LookupWmInfoMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.LookupWmInfoMappingResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "LookupWmInfoMapping",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.LookupWmInfoMappingResponse>(await this.callApi(params, req, runtime), new $_model.LookupWmInfoMappingResponse({}));
  }

  /**
   * Look up an existing watermark information mapping to retrieve the corresponding string-formatted watermark information from numeric-formatted watermark data.
   * 
   * @param request - LookupWmInfoMappingRequest
   * @returns LookupWmInfoMappingResponse
   */
  async lookupWmInfoMapping(request: $_model.LookupWmInfoMappingRequest): Promise<$_model.LookupWmInfoMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.lookupWmInfoMappingWithOptions(request, runtime);
  }

  /**
   * Modifies an enterprise acceleration policy.
   * 
   * @param request - ModifyEnterpriseAcceleratePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyEnterpriseAcceleratePolicyResponse
   */
  async modifyEnterpriseAcceleratePolicyWithOptions(request: $_model.ModifyEnterpriseAcceleratePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyEnterpriseAcceleratePolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accelerationType)) {
      body["AccelerationType"] = request.accelerationType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.eapId)) {
      body["EapId"] = request.eapId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.onTls)) {
      body["OnTls"] = request.onTls;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.showInClient)) {
      body["ShowInClient"] = request.showInClient;
    }

    if (!$dara.isNull(request.upstreamHost)) {
      body["UpstreamHost"] = request.upstreamHost;
    }

    if (!$dara.isNull(request.upstreamPort)) {
      body["UpstreamPort"] = request.upstreamPort;
    }

    if (!$dara.isNull(request.upstreamType)) {
      body["UpstreamType"] = request.upstreamType;
    }

    if (!$dara.isNull(request.userAttributeGroup)) {
      body["UserAttributeGroup"] = request.userAttributeGroup;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyEnterpriseAcceleratePolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyEnterpriseAcceleratePolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyEnterpriseAcceleratePolicyResponse({}));
  }

  /**
   * Modifies an enterprise acceleration policy.
   * 
   * @param request - ModifyEnterpriseAcceleratePolicyRequest
   * @returns ModifyEnterpriseAcceleratePolicyResponse
   */
  async modifyEnterpriseAcceleratePolicy(request: $_model.ModifyEnterpriseAcceleratePolicyRequest): Promise<$_model.ModifyEnterpriseAcceleratePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyEnterpriseAcceleratePolicyWithOptions(request, runtime);
  }

  /**
   * Modifies a forwarding rule.
   * 
   * @param request - ModifyForwardStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyForwardStrategyResponse
   */
  async modifyForwardStrategyWithOptions(request: $_model.ModifyForwardStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyForwardStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.destinationId)) {
      body["DestinationId"] = request.destinationId;
    }

    if (!$dara.isNull(request.destinationType)) {
      body["DestinationType"] = request.destinationType;
    }

    if (!$dara.isNull(request.forwardId)) {
      body["ForwardId"] = request.forwardId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyForwardStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyForwardStrategyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyForwardStrategyResponse({}));
  }

  /**
   * Modifies a forwarding rule.
   * 
   * @param request - ModifyForwardStrategyRequest
   * @returns ModifyForwardStrategyResponse
   */
  async modifyForwardStrategy(request: $_model.ModifyForwardStrategyRequest): Promise<$_model.ModifyForwardStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyForwardStrategyWithOptions(request, runtime);
  }

  /**
   * Modifies the binding items of a forwarding rule.
   * 
   * @param request - ModifyForwardStrategyBindingItemsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyForwardStrategyBindingItemsResponse
   */
  async modifyForwardStrategyBindingItemsWithOptions(request: $_model.ModifyForwardStrategyBindingItemsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyForwardStrategyBindingItemsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.itemIds)) {
      query["ItemIds"] = request.itemIds;
    }

    if (!$dara.isNull(request.matchMode)) {
      query["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.modifyType)) {
      query["ModifyType"] = request.modifyType;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.forwardId)) {
      body["ForwardId"] = request.forwardId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyForwardStrategyBindingItems",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyForwardStrategyBindingItemsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyForwardStrategyBindingItemsResponse({}));
  }

  /**
   * Modifies the binding items of a forwarding rule.
   * 
   * @param request - ModifyForwardStrategyBindingItemsRequest
   * @returns ModifyForwardStrategyBindingItemsResponse
   */
  async modifyForwardStrategyBindingItems(request: $_model.ModifyForwardStrategyBindingItemsRequest): Promise<$_model.ModifyForwardStrategyBindingItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyForwardStrategyBindingItemsWithOptions(request, runtime);
  }

  /**
   * Removes device ownership identifiers for the current tenant in batches by record ID. You can obtain the IDs from the responses of the query and batch add operations. If any ID does not exist or does not belong to the current tenant, the entire batch fails and an InvalidParameter error is returned. After the identifiers are removed, device ownership is still determined by other matching items and explicit ownership configurations.
   * 
   * @param request - RemoveDeviceBelongIdentifiersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveDeviceBelongIdentifiersResponse
   */
  async removeDeviceBelongIdentifiersWithOptions(request: $_model.RemoveDeviceBelongIdentifiersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveDeviceBelongIdentifiersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.identifierIds)) {
      bodyFlat["IdentifierIds"] = request.identifierIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveDeviceBelongIdentifiers",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveDeviceBelongIdentifiersResponse>(await this.callApi(params, req, runtime), new $_model.RemoveDeviceBelongIdentifiersResponse({}));
  }

  /**
   * Removes device ownership identifiers for the current tenant in batches by record ID. You can obtain the IDs from the responses of the query and batch add operations. If any ID does not exist or does not belong to the current tenant, the entire batch fails and an InvalidParameter error is returned. After the identifiers are removed, device ownership is still determined by other matching items and explicit ownership configurations.
   * 
   * @param request - RemoveDeviceBelongIdentifiersRequest
   * @returns RemoveDeviceBelongIdentifiersResponse
   */
  async removeDeviceBelongIdentifiers(request: $_model.RemoveDeviceBelongIdentifiersRequest): Promise<$_model.RemoveDeviceBelongIdentifiersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeDeviceBelongIdentifiersWithOptions(request, runtime);
  }

  /**
   * Removes associated terminal devices from a static device label in batches.
   * 
   * @param request - RemoveDeviceGroupMatchDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveDeviceGroupMatchDevicesResponse
   */
  async removeDeviceGroupMatchDevicesWithOptions(request: $_model.RemoveDeviceGroupMatchDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveDeviceGroupMatchDevicesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTags)) {
      bodyFlat["DevTags"] = request.devTags;
    }

    if (!$dara.isNull(request.deviceGroupId)) {
      body["DeviceGroupId"] = request.deviceGroupId;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveDeviceGroupMatchDevices",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveDeviceGroupMatchDevicesResponse>(await this.callApi(params, req, runtime), new $_model.RemoveDeviceGroupMatchDevicesResponse({}));
  }

  /**
   * Removes associated terminal devices from a static device label in batches.
   * 
   * @param request - RemoveDeviceGroupMatchDevicesRequest
   * @returns RemoveDeviceGroupMatchDevicesResponse
   */
  async removeDeviceGroupMatchDevices(request: $_model.RemoveDeviceGroupMatchDevicesRequest): Promise<$_model.RemoveDeviceGroupMatchDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeDeviceGroupMatchDevicesWithOptions(request, runtime);
  }

  /**
   * Removes virus scan blacklists and whitelists entries in batch by entry IDs. The entire removal operation is failed if any of the specified entry IDs do not belong to the current Alibaba Cloud account.
   * 
   * @param request - RemoveVirusScanAdditionalListsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveVirusScanAdditionalListsResponse
   */
  async removeVirusScanAdditionalListsWithOptions(request: $_model.RemoveVirusScanAdditionalListsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveVirusScanAdditionalListsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listIds)) {
      bodyFlat["ListIds"] = request.listIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveVirusScanAdditionalLists",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveVirusScanAdditionalListsResponse>(await this.callApi(params, req, runtime), new $_model.RemoveVirusScanAdditionalListsResponse({}));
  }

  /**
   * Removes virus scan blacklists and whitelists entries in batch by entry IDs. The entire removal operation is failed if any of the specified entry IDs do not belong to the current Alibaba Cloud account.
   * 
   * @param request - RemoveVirusScanAdditionalListsRequest
   * @returns RemoveVirusScanAdditionalListsResponse
   */
  async removeVirusScanAdditionalLists(request: $_model.RemoveVirusScanAdditionalListsRequest): Promise<$_model.RemoveVirusScanAdditionalListsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeVirusScanAdditionalListsWithOptions(request, runtime);
  }

  /**
   * Revokes a user device session.
   * 
   * @param request - RevokeUserDeviceSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeUserDeviceSessionResponse
   */
  async revokeUserDeviceSessionWithOptions(request: $_model.RevokeUserDeviceSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeUserDeviceSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTag)) {
      body["DevTag"] = request.devTag;
    }

    if (!$dara.isNull(request.saseUserId)) {
      body["SaseUserId"] = request.saseUserId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeUserDeviceSession",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeUserDeviceSessionResponse>(await this.callApi(params, req, runtime), new $_model.RevokeUserDeviceSessionResponse({}));
  }

  /**
   * Revokes a user device session.
   * 
   * @param request - RevokeUserDeviceSessionRequest
   * @returns RevokeUserDeviceSessionResponse
   */
  async revokeUserDeviceSession(request: $_model.RevokeUserDeviceSessionRequest): Promise<$_model.RevokeUserDeviceSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokeUserDeviceSessionWithOptions(request, runtime);
  }

  /**
   * Revokes a user logon session.
   * 
   * @deprecated OpenAPI RevokeUserSession is deprecated
   * 
   * @param request - RevokeUserSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeUserSessionResponse
   */
  async revokeUserSessionWithOptions(request: $_model.RevokeUserSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeUserSessionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.externalIds)) {
      query["ExternalIds"] = request.externalIds;
    }

    if (!$dara.isNull(request.idpId)) {
      query["IdpId"] = request.idpId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeUserSession",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokeUserSessionResponse>(await this.callApi(params, req, runtime), new $_model.RevokeUserSessionResponse({}));
  }

  /**
   * Revokes a user logon session.
   * 
   * @deprecated OpenAPI RevokeUserSession is deprecated
   * 
   * @param request - RevokeUserSessionRequest
   * @returns RevokeUserSessionResponse
   */
  // Deprecated
  async revokeUserSession(request: $_model.RevokeUserSessionRequest): Promise<$_model.RevokeUserSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokeUserSessionWithOptions(request, runtime);
  }

  /**
   * Disassociates user tags.
   * 
   * @param request - UnbindSaseUserTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindSaseUserTagResponse
   */
  async unbindSaseUserTagWithOptions(request: $_model.UnbindSaseUserTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindSaseUserTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.saseUserIds)) {
      bodyFlat["SaseUserIds"] = request.saseUserIds;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindSaseUserTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindSaseUserTagResponse>(await this.callApi(params, req, runtime), new $_model.UnbindSaseUserTagResponse({}));
  }

  /**
   * Disassociates user tags.
   * 
   * @param request - UnbindSaseUserTagRequest
   * @returns UnbindSaseUserTagResponse
   */
  async unbindSaseUserTag(request: $_model.UnbindSaseUserTagRequest): Promise<$_model.UnbindSaseUserTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindSaseUserTagWithOptions(request, runtime);
  }

  /**
   * Configures the real-time anti-virus defense policy for the current Alibaba Cloud account. The first call creates the policy, and subsequent calls update it. The complete updated configuration is returned. When configuring for the first time, Status, MatchMode, HighRiskOperation, MidRiskOperation, LowRiskOperation, and ScanTargets are all required. ScanTargets and Whitelist are full replacements. The collection you pass in replaces the existing configuration. When MatchMode is set to UserGroupNormal, you must pass in the complete UserGroupIds on every call. When Status is not set to Disabled, the system validates the endpoint hardening license count. The call fails if the count exceeds the purchased licenses.
   * 
   * @param request - UpdateAntiVirusRealTimeDefenceStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAntiVirusRealTimeDefenceStrategyResponse
   */
  async updateAntiVirusRealTimeDefenceStrategyWithOptions(request: $_model.UpdateAntiVirusRealTimeDefenceStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAntiVirusRealTimeDefenceStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.highRiskOperation)) {
      body["HighRiskOperation"] = request.highRiskOperation;
    }

    if (!$dara.isNull(request.lowRiskOperation)) {
      body["LowRiskOperation"] = request.lowRiskOperation;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.maxCpuUsage)) {
      body["MaxCpuUsage"] = request.maxCpuUsage;
    }

    if (!$dara.isNull(request.midRiskOperation)) {
      body["MidRiskOperation"] = request.midRiskOperation;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scanTargets)) {
      bodyFlat["ScanTargets"] = request.scanTargets;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAntiVirusRealTimeDefenceStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAntiVirusRealTimeDefenceStrategyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAntiVirusRealTimeDefenceStrategyResponse({}));
  }

  /**
   * Configures the real-time anti-virus defense policy for the current Alibaba Cloud account. The first call creates the policy, and subsequent calls update it. The complete updated configuration is returned. When configuring for the first time, Status, MatchMode, HighRiskOperation, MidRiskOperation, LowRiskOperation, and ScanTargets are all required. ScanTargets and Whitelist are full replacements. The collection you pass in replaces the existing configuration. When MatchMode is set to UserGroupNormal, you must pass in the complete UserGroupIds on every call. When Status is not set to Disabled, the system validates the endpoint hardening license count. The call fails if the count exceeds the purchased licenses.
   * 
   * @param request - UpdateAntiVirusRealTimeDefenceStrategyRequest
   * @returns UpdateAntiVirusRealTimeDefenceStrategyResponse
   */
  async updateAntiVirusRealTimeDefenceStrategy(request: $_model.UpdateAntiVirusRealTimeDefenceStrategyRequest): Promise<$_model.UpdateAntiVirusRealTimeDefenceStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAntiVirusRealTimeDefenceStrategyWithOptions(request, runtime);
  }

  /**
   * Updates an approval process under the current Alibaba Cloud account.
   * 
   * @remarks
   * Updates the configuration of a specified approval process under the current Alibaba Cloud account. You can modify the name, description, approval nodes, associated approval templates, approval type, and integration configurations with external approval platforms such as DingTalk and Lark. The approval process ID is specified by ProcessId, and other fields are optional. Fields that are not passed retain their original values.
   * 
   * @param tmpReq - UpdateApprovalProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateApprovalProcessResponse
   */
  async updateApprovalProcessWithOptions(tmpReq: $_model.UpdateApprovalProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateApprovalProcessResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateApprovalProcessShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.matchSchemaConfigs)) {
      request.matchSchemaConfigsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.matchSchemaConfigs, "MatchSchemaConfigs", "json");
    }

    if (!$dara.isNull(tmpReq.matchSchemas)) {
      request.matchSchemasShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.matchSchemas, "MatchSchemas", "json");
    }

    let query = { };
    if (!$dara.isNull(request.approvalType)) {
      query["ApprovalType"] = request.approvalType;
    }

    if (!$dara.isNull(request.eventLabel)) {
      query["EventLabel"] = request.eventLabel;
    }

    if (!$dara.isNull(request.externalConfig)) {
      query["ExternalConfig"] = request.externalConfig;
    }

    if (!$dara.isNull(request.matchSchemaConfigsShrink)) {
      query["MatchSchemaConfigs"] = request.matchSchemaConfigsShrink;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.matchSchemasShrink)) {
      body["MatchSchemas"] = request.matchSchemasShrink;
    }

    if (!$dara.isNull(request.processId)) {
      body["ProcessId"] = request.processId;
    }

    if (!$dara.isNull(request.processName)) {
      body["ProcessName"] = request.processName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.processNodes)) {
      bodyFlat["ProcessNodes"] = request.processNodes;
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
      action: "UpdateApprovalProcess",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateApprovalProcessResponse>(await this.callApi(params, req, runtime), new $_model.UpdateApprovalProcessResponse({}));
  }

  /**
   * Updates an approval process under the current Alibaba Cloud account.
   * 
   * @remarks
   * Updates the configuration of a specified approval process under the current Alibaba Cloud account. You can modify the name, description, approval nodes, associated approval templates, approval type, and integration configurations with external approval platforms such as DingTalk and Lark. The approval process ID is specified by ProcessId, and other fields are optional. Fields that are not passed retain their original values.
   * 
   * @param request - UpdateApprovalProcessRequest
   * @returns UpdateApprovalProcessResponse
   */
  async updateApprovalProcess(request: $_model.UpdateApprovalProcessRequest): Promise<$_model.UpdateApprovalProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateApprovalProcessWithOptions(request, runtime);
  }

  /**
   * Updates the status of an approval instance under the current Alibaba Cloud account.
   * 
   * @param request - UpdateApprovalStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateApprovalStatusResponse
   */
  async updateApprovalStatusWithOptions(request: $_model.UpdateApprovalStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateApprovalStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.approvalId)) {
      query["ApprovalId"] = request.approvalId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateApprovalStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateApprovalStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateApprovalStatusResponse({}));
  }

  /**
   * Updates the status of an approval instance under the current Alibaba Cloud account.
   * 
   * @param request - UpdateApprovalStatusRequest
   * @returns UpdateApprovalStatusResponse
   */
  async updateApprovalStatus(request: $_model.UpdateApprovalStatusRequest): Promise<$_model.UpdateApprovalStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateApprovalStatusWithOptions(request, runtime);
  }

  /**
   * Update the auto-start and anti-uninstall policy for your Alibaba Cloud account.
   * 
   * @param tmpReq - UpdateBootAndAntiUninstallPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBootAndAntiUninstallPolicyResponse
   */
  async updateBootAndAntiUninstallPolicyWithOptions(tmpReq: $_model.UpdateBootAndAntiUninstallPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBootAndAntiUninstallPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateBootAndAntiUninstallPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.blockContent)) {
      request.blockContentShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.blockContent, "BlockContent", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allowReport)) {
      body["AllowReport"] = request.allowReport;
    }

    if (!$dara.isNull(request.blockContentShrink)) {
      body["BlockContent"] = request.blockContentShrink;
    }

    if (!$dara.isNull(request.isAntiUninstall)) {
      body["IsAntiUninstall"] = request.isAntiUninstall;
    }

    if (!$dara.isNull(request.isBoot)) {
      body["IsBoot"] = request.isBoot;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelistUsers)) {
      bodyFlat["WhitelistUsers"] = request.whitelistUsers;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBootAndAntiUninstallPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBootAndAntiUninstallPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBootAndAntiUninstallPolicyResponse({}));
  }

  /**
   * Update the auto-start and anti-uninstall policy for your Alibaba Cloud account.
   * 
   * @param request - UpdateBootAndAntiUninstallPolicyRequest
   * @returns UpdateBootAndAntiUninstallPolicyResponse
   */
  async updateBootAndAntiUninstallPolicy(request: $_model.UpdateBootAndAntiUninstallPolicyRequest): Promise<$_model.UpdateBootAndAntiUninstallPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBootAndAntiUninstallPolicyWithOptions(request, runtime);
  }

  /**
   * Update user information for a custom identity provider in your Alibaba Cloud account.
   * 
   * @param request - UpdateClientUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateClientUserResponse
   */
  async updateClientUserWithOptions(request: $_model.UpdateClientUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateClientUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.departmentId)) {
      query["DepartmentId"] = request.departmentId;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.email)) {
      query["Email"] = request.email;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.mobileNumber)) {
      query["MobileNumber"] = request.mobileNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateClientUser",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateClientUserResponse>(await this.callApi(params, req, runtime), new $_model.UpdateClientUserResponse({}));
  }

  /**
   * Update user information for a custom identity provider in your Alibaba Cloud account.
   * 
   * @param request - UpdateClientUserRequest
   * @returns UpdateClientUserResponse
   */
  async updateClientUser(request: $_model.UpdateClientUserRequest): Promise<$_model.UpdateClientUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateClientUserWithOptions(request, runtime);
  }

  /**
   * Sets the password for a specified user that belongs to a custom identity source.
   * 
   * @param request - UpdateClientUserPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateClientUserPasswordResponse
   */
  async updateClientUserPasswordWithOptions(request: $_model.UpdateClientUserPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateClientUserPasswordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateClientUserPassword",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateClientUserPasswordResponse>(await this.callApi(params, req, runtime), new $_model.UpdateClientUserPasswordResponse({}));
  }

  /**
   * Sets the password for a specified user that belongs to a custom identity source.
   * 
   * @param request - UpdateClientUserPasswordRequest
   * @returns UpdateClientUserPasswordResponse
   */
  async updateClientUserPassword(request: $_model.UpdateClientUserPasswordRequest): Promise<$_model.UpdateClientUserPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateClientUserPasswordWithOptions(request, runtime);
  }

  /**
   * Sets the status of a specified user from a custom identity source for your Alibaba Cloud account.
   * 
   * @param request - UpdateClientUserStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateClientUserStatusResponse
   */
  async updateClientUserStatusWithOptions(request: $_model.UpdateClientUserStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateClientUserStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateClientUserStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateClientUserStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateClientUserStatusResponse({}));
  }

  /**
   * Sets the status of a specified user from a custom identity source for your Alibaba Cloud account.
   * 
   * @param request - UpdateClientUserStatusRequest
   * @returns UpdateClientUserStatusResponse
   */
  async updateClientUserStatus(request: $_model.UpdateClientUserStatusRequest): Promise<$_model.UpdateClientUserStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateClientUserStatusWithOptions(request, runtime);
  }

  /**
   * Modifies a connector instance within the current Alibaba Cloud account.
   * 
   * @param request - UpdateConnectorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConnectorResponse
   */
  async updateConnectorWithOptions(request: $_model.UpdateConnectorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConnectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accelerateStatus)) {
      body["AccelerateStatus"] = request.accelerateStatus;
    }

    if (!$dara.isNull(request.connectorId)) {
      body["ConnectorId"] = request.connectorId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.switchStatus)) {
      body["SwitchStatus"] = request.switchStatus;
    }

    if (!$dara.isNull(request.vipCidr)) {
      body["VipCidr"] = request.vipCidr;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConnector",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConnectorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConnectorResponse({}));
  }

  /**
   * Modifies a connector instance within the current Alibaba Cloud account.
   * 
   * @param request - UpdateConnectorRequest
   * @returns UpdateConnectorResponse
   */
  async updateConnector(request: $_model.UpdateConnectorRequest): Promise<$_model.UpdateConnectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateConnectorWithOptions(request, runtime);
  }

  /**
   * Modifies a ConnectorClient under the current Alibaba Cloud account.
   * 
   * @param request - UpdateConnectorClientRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConnectorClientResponse
   */
  async updateConnectorClientWithOptions(request: $_model.UpdateConnectorClientRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConnectorClientResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.connectorId)) {
      body["ConnectorId"] = request.connectorId;
    }

    if (!$dara.isNull(request.devTag)) {
      body["DevTag"] = request.devTag;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConnectorClient",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConnectorClientResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConnectorClientResponse({}));
  }

  /**
   * Modifies a ConnectorClient under the current Alibaba Cloud account.
   * 
   * @param request - UpdateConnectorClientRequest
   * @returns UpdateConnectorClientResponse
   */
  async updateConnectorClient(request: $_model.UpdateConnectorClientRequest): Promise<$_model.UpdateConnectorClientResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateConnectorClientWithOptions(request, runtime);
  }

  /**
   * Updates a device tag.
   * 
   * @param tmpReq - UpdateDeviceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeviceGroupResponse
   */
  async updateDeviceGroupWithOptions(tmpReq: $_model.UpdateDeviceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeviceGroupResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateDeviceGroupShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dynamicRule)) {
      request.dynamicRuleShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dynamicRule, "DynamicRule", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.deviceGroupId)) {
      body["DeviceGroupId"] = request.deviceGroupId;
    }

    if (!$dara.isNull(request.dynamicOperator)) {
      body["DynamicOperator"] = request.dynamicOperator;
    }

    if (!$dara.isNull(request.dynamicRuleShrink)) {
      body["DynamicRule"] = request.dynamicRuleShrink;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeviceGroup",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeviceGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeviceGroupResponse({}));
  }

  /**
   * Updates a device tag.
   * 
   * @param request - UpdateDeviceGroupRequest
   * @returns UpdateDeviceGroupResponse
   */
  async updateDeviceGroup(request: $_model.UpdateDeviceGroupRequest): Promise<$_model.UpdateDeviceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDeviceGroupWithOptions(request, runtime);
  }

  /**
   * Updates the name of a domain name list.
   * 
   * @param request - UpdateDomainMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDomainMetaResponse
   */
  async updateDomainMetaWithOptions(request: $_model.UpdateDomainMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDomainMetaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.listId)) {
      body["ListId"] = request.listId;
    }

    if (!$dara.isNull(request.listType)) {
      body["ListType"] = request.listType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDomainMeta",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDomainMetaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDomainMetaResponse({}));
  }

  /**
   * Updates the name of a domain name list.
   * 
   * @param request - UpdateDomainMetaRequest
   * @returns UpdateDomainMetaResponse
   */
  async updateDomainMeta(request: $_model.UpdateDomainMetaRequest): Promise<$_model.UpdateDomainMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDomainMetaWithOptions(request, runtime);
  }

  /**
   * Modifies a dynamic route in your Alibaba Cloud account.
   * 
   * @param request - UpdateDynamicRouteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDynamicRouteResponse
   */
  async updateDynamicRouteWithOptions(request: $_model.UpdateDynamicRouteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDynamicRouteResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.applicationType)) {
      body["ApplicationType"] = request.applicationType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.dynamicRouteId)) {
      body["DynamicRouteId"] = request.dynamicRouteId;
    }

    if (!$dara.isNull(request.dynamicRouteType)) {
      body["DynamicRouteType"] = request.dynamicRouteType;
    }

    if (!$dara.isNull(request.modifyType)) {
      body["ModifyType"] = request.modifyType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.nextHop)) {
      body["NextHop"] = request.nextHop;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.regionIds)) {
      bodyFlat["RegionIds"] = request.regionIds;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDynamicRoute",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDynamicRouteResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDynamicRouteResponse({}));
  }

  /**
   * Modifies a dynamic route in your Alibaba Cloud account.
   * 
   * @param request - UpdateDynamicRouteRequest
   * @returns UpdateDynamicRouteResponse
   */
  async updateDynamicRoute(request: $_model.UpdateDynamicRouteRequest): Promise<$_model.UpdateDynamicRouteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDynamicRouteWithOptions(request, runtime);
  }

  /**
   * Update the status of device registration applications that exceed your Alibaba Cloud account\\"s quota.
   * 
   * @param request - UpdateExcessiveDeviceRegistrationApplicationsStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateExcessiveDeviceRegistrationApplicationsStatusResponse
   */
  async updateExcessiveDeviceRegistrationApplicationsStatusWithOptions(request: $_model.UpdateExcessiveDeviceRegistrationApplicationsStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateExcessiveDeviceRegistrationApplicationsStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateExcessiveDeviceRegistrationApplicationsStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateExcessiveDeviceRegistrationApplicationsStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateExcessiveDeviceRegistrationApplicationsStatusResponse({}));
  }

  /**
   * Update the status of device registration applications that exceed your Alibaba Cloud account\\"s quota.
   * 
   * @param request - UpdateExcessiveDeviceRegistrationApplicationsStatusRequest
   * @returns UpdateExcessiveDeviceRegistrationApplicationsStatusResponse
   */
  async updateExcessiveDeviceRegistrationApplicationsStatus(request: $_model.UpdateExcessiveDeviceRegistrationApplicationsStatusRequest): Promise<$_model.UpdateExcessiveDeviceRegistrationApplicationsStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateExcessiveDeviceRegistrationApplicationsStatusWithOptions(request, runtime);
  }

  /**
   * Deletes a department from a custom identity provider for the current Alibaba Cloud account.
   * 
   * @param request - UpdateIdpDepartmentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIdpDepartmentResponse
   */
  async updateIdpDepartmentWithOptions(request: $_model.UpdateIdpDepartmentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIdpDepartmentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.departmentId)) {
      query["DepartmentId"] = request.departmentId;
    }

    if (!$dara.isNull(request.departmentName)) {
      query["DepartmentName"] = request.departmentName;
    }

    if (!$dara.isNull(request.idpConfigId)) {
      query["IdpConfigId"] = request.idpConfigId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIdpDepartment",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIdpDepartmentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIdpDepartmentResponse({}));
  }

  /**
   * Deletes a department from a custom identity provider for the current Alibaba Cloud account.
   * 
   * @param request - UpdateIdpDepartmentRequest
   * @returns UpdateIdpDepartmentResponse
   */
  async updateIdpDepartment(request: $_model.UpdateIdpDepartmentRequest): Promise<$_model.UpdateIdpDepartmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateIdpDepartmentWithOptions(request, runtime);
  }

  /**
   * Updates the phone number whitelist for visitor access SMS logon.
   * 
   * @remarks
   * - A maximum of 1024 phone numbers are supported.
   * - Duplicate phone numbers are not allowed. Phone numbers in invalid formats are rejected. Only Chinese mainland phone numbers are supported.
   * - You must update all phone numbers at once. Incremental updates are not supported.
   * 
   * @param request - UpdateNacPortalSmsPhoneWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNacPortalSmsPhoneWhitelistResponse
   */
  async updateNacPortalSmsPhoneWhitelistWithOptions(request: $_model.UpdateNacPortalSmsPhoneWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNacPortalSmsPhoneWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.phones)) {
      query["Phones"] = request.phones;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNacPortalSmsPhoneWhitelist",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNacPortalSmsPhoneWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNacPortalSmsPhoneWhitelistResponse({}));
  }

  /**
   * Updates the phone number whitelist for visitor access SMS logon.
   * 
   * @remarks
   * - A maximum of 1024 phone numbers are supported.
   * - Duplicate phone numbers are not allowed. Phone numbers in invalid formats are rejected. Only Chinese mainland phone numbers are supported.
   * - You must update all phone numbers at once. Incremental updates are not supported.
   * 
   * @param request - UpdateNacPortalSmsPhoneWhitelistRequest
   * @returns UpdateNacPortalSmsPhoneWhitelistResponse
   */
  async updateNacPortalSmsPhoneWhitelist(request: $_model.UpdateNacPortalSmsPhoneWhitelistRequest): Promise<$_model.UpdateNacPortalSmsPhoneWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNacPortalSmsPhoneWhitelistWithOptions(request, runtime);
  }

  /**
   * Updates the network access certificate status for users in your Alibaba Cloud account.
   * 
   * @param request - UpdateNacUserCertStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNacUserCertStatusResponse
   */
  async updateNacUserCertStatusWithOptions(request: $_model.UpdateNacUserCertStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNacUserCertStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.idList)) {
      bodyFlat["IdList"] = request.idList;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNacUserCertStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNacUserCertStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNacUserCertStatusResponse({}));
  }

  /**
   * Updates the network access certificate status for users in your Alibaba Cloud account.
   * 
   * @param request - UpdateNacUserCertStatusRequest
   * @returns UpdateNacUserCertStatusResponse
   */
  async updateNacUserCertStatus(request: $_model.UpdateNacUserCertStatusRequest): Promise<$_model.UpdateNacUserCertStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNacUserCertStatusWithOptions(request, runtime);
  }

  /**
   * Modifies a private access application under the current Alibaba Cloud account.
   * 
   * @param tmpReq - UpdatePrivateAccessApplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePrivateAccessApplicationResponse
   */
  async updatePrivateAccessApplicationWithOptions(tmpReq: $_model.UpdatePrivateAccessApplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePrivateAccessApplicationResponse> {
    tmpReq.validate();
    let request = new $_model.UpdatePrivateAccessApplicationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.healthCheckConfig)) {
      request.healthCheckConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.healthCheckConfig, "HealthCheckConfig", "json");
    }

    if (!$dara.isNull(tmpReq.l7Config)) {
      request.l7ConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.l7Config, "L7Config", "json");
    }

    if (!$dara.isNull(tmpReq.portalDisplay)) {
      request.portalDisplayShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.portalDisplay, "PortalDisplay", "json");
    }

    if (!$dara.isNull(tmpReq.unauthorizedAccessConfig)) {
      request.unauthorizedAccessConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.unauthorizedAccessConfig, "UnauthorizedAccessConfig", "json");
    }

    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addressGroups)) {
      bodyFlat["AddressGroups"] = request.addressGroups;
    }

    if (!$dara.isNull(request.addresses)) {
      bodyFlat["Addresses"] = request.addresses;
    }

    if (!$dara.isNull(request.applicationId)) {
      body["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.configMode)) {
      body["ConfigMode"] = request.configMode;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.healthCheckConfigShrink)) {
      body["HealthCheckConfig"] = request.healthCheckConfigShrink;
    }

    if (!$dara.isNull(request.healthCheckMode)) {
      body["HealthCheckMode"] = request.healthCheckMode;
    }

    if (!$dara.isNull(request.l7ConfigShrink)) {
      body["L7Config"] = request.l7ConfigShrink;
    }

    if (!$dara.isNull(request.l7ProxyDomainAutomaticPrefix)) {
      body["L7ProxyDomainAutomaticPrefix"] = request.l7ProxyDomainAutomaticPrefix;
    }

    if (!$dara.isNull(request.l7ProxyDomainCustom)) {
      body["L7ProxyDomainCustom"] = request.l7ProxyDomainCustom;
    }

    if (!$dara.isNull(request.l7ProxyDomainPrivate)) {
      body["L7ProxyDomainPrivate"] = request.l7ProxyDomainPrivate;
    }

    if (!$dara.isNull(request.modifyType)) {
      body["ModifyType"] = request.modifyType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.portRanges)) {
      bodyFlat["PortRanges"] = request.portRanges;
    }

    if (!$dara.isNull(request.portalDisplayShrink)) {
      body["PortalDisplay"] = request.portalDisplayShrink;
    }

    if (!$dara.isNull(request.protocol)) {
      body["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.unauthorizedAccessConfigShrink)) {
      body["UnauthorizedAccessConfig"] = request.unauthorizedAccessConfigShrink;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePrivateAccessApplication",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePrivateAccessApplicationResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePrivateAccessApplicationResponse({}));
  }

  /**
   * Modifies a private access application under the current Alibaba Cloud account.
   * 
   * @param request - UpdatePrivateAccessApplicationRequest
   * @returns UpdatePrivateAccessApplicationResponse
   */
  async updatePrivateAccessApplication(request: $_model.UpdatePrivateAccessApplicationRequest): Promise<$_model.UpdatePrivateAccessApplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePrivateAccessApplicationWithOptions(request, runtime);
  }

  /**
   * Updates the Layer 7 switch for an internal access application.
   * 
   * @param tmpReq - UpdatePrivateAccessApplicationL7SwitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePrivateAccessApplicationL7SwitchResponse
   */
  async updatePrivateAccessApplicationL7SwitchWithOptions(tmpReq: $_model.UpdatePrivateAccessApplicationL7SwitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePrivateAccessApplicationL7SwitchResponse> {
    tmpReq.validate();
    let request = new $_model.UpdatePrivateAccessApplicationL7SwitchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.urlAccessPathsV2)) {
      request.urlAccessPathsV2Shrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.urlAccessPathsV2, "UrlAccessPathsV2", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationId)) {
      body["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.devTagMarkStatus)) {
      body["DevTagMarkStatus"] = request.devTagMarkStatus;
    }

    if (!$dara.isNull(request.downloadAuditStatus)) {
      body["DownloadAuditStatus"] = request.downloadAuditStatus;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.portRanges)) {
      bodyFlat["PortRanges"] = request.portRanges;
    }

    if (!$dara.isNull(request.srcIpMarkStatus)) {
      body["SrcIpMarkStatus"] = request.srcIpMarkStatus;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.timeoutSec)) {
      body["TimeoutSec"] = request.timeoutSec;
    }

    if (!$dara.isNull(request.urlAccessMode)) {
      body["UrlAccessMode"] = request.urlAccessMode;
    }

    if (!$dara.isNull(request.urlAccessPaths)) {
      bodyFlat["UrlAccessPaths"] = request.urlAccessPaths;
    }

    if (!$dara.isNull(request.urlAccessPathsV2Shrink)) {
      body["UrlAccessPathsV2"] = request.urlAccessPathsV2Shrink;
    }

    if (!$dara.isNull(request.userMarkStatus)) {
      body["UserMarkStatus"] = request.userMarkStatus;
    }

    if (!$dara.isNull(request.zeroTrustStatus)) {
      body["ZeroTrustStatus"] = request.zeroTrustStatus;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePrivateAccessApplicationL7Switch",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePrivateAccessApplicationL7SwitchResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePrivateAccessApplicationL7SwitchResponse({}));
  }

  /**
   * Updates the Layer 7 switch for an internal access application.
   * 
   * @param request - UpdatePrivateAccessApplicationL7SwitchRequest
   * @returns UpdatePrivateAccessApplicationL7SwitchResponse
   */
  async updatePrivateAccessApplicationL7Switch(request: $_model.UpdatePrivateAccessApplicationL7SwitchRequest): Promise<$_model.UpdatePrivateAccessApplicationL7SwitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePrivateAccessApplicationL7SwitchWithOptions(request, runtime);
  }

  /**
   * Modifies a private access policy under the current Alibaba Cloud account.
   * 
   * @param request - UpdatePrivateAccessPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePrivateAccessPolicyResponse
   */
  async updatePrivateAccessPolicyWithOptions(request: $_model.UpdatePrivateAccessPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePrivateAccessPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.applicationType)) {
      body["ApplicationType"] = request.applicationType;
    }

    if (!$dara.isNull(request.customUserAttributes)) {
      bodyFlat["CustomUserAttributes"] = request.customUserAttributes;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.deviceAttributeAction)) {
      body["DeviceAttributeAction"] = request.deviceAttributeAction;
    }

    if (!$dara.isNull(request.deviceAttributeId)) {
      body["DeviceAttributeId"] = request.deviceAttributeId;
    }

    if (!$dara.isNull(request.modifyType)) {
      body["ModifyType"] = request.modifyType;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.policyAction)) {
      body["PolicyAction"] = request.policyAction;
    }

    if (!$dara.isNull(request.policyId)) {
      body["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.triggerTemplateId)) {
      body["TriggerTemplateId"] = request.triggerTemplateId;
    }

    if (!$dara.isNull(request.trustedProcessGroupIds)) {
      bodyFlat["TrustedProcessGroupIds"] = request.trustedProcessGroupIds;
    }

    if (!$dara.isNull(request.trustedProcessStatus)) {
      body["TrustedProcessStatus"] = request.trustedProcessStatus;
    }

    if (!$dara.isNull(request.trustedSoftwareIds)) {
      bodyFlat["TrustedSoftwareIds"] = request.trustedSoftwareIds;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.userGroupMode)) {
      body["UserGroupMode"] = request.userGroupMode;
    }

    if (!$dara.isNull(request.validFrom)) {
      body["ValidFrom"] = request.validFrom;
    }

    if (!$dara.isNull(request.validTimeStatus)) {
      body["ValidTimeStatus"] = request.validTimeStatus;
    }

    if (!$dara.isNull(request.validUntil)) {
      body["ValidUntil"] = request.validUntil;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePrivateAccessPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePrivateAccessPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePrivateAccessPolicyResponse({}));
  }

  /**
   * Modifies a private access policy under the current Alibaba Cloud account.
   * 
   * @param request - UpdatePrivateAccessPolicyRequest
   * @returns UpdatePrivateAccessPolicyResponse
   */
  async updatePrivateAccessPolicy(request: $_model.UpdatePrivateAccessPolicyRequest): Promise<$_model.UpdatePrivateAccessPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePrivateAccessPolicyWithOptions(request, runtime);
  }

  /**
   * Updates a software prohibition policy.
   * 
   * @param request - UpdateProhibitedPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProhibitedPolicyResponse
   */
  async updateProhibitedPolicyWithOptions(request: $_model.UpdateProhibitedPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProhibitedPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.allowReport)) {
      body["AllowReport"] = request.allowReport;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.enabled)) {
      body["Enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.forceKill)) {
      body["ForceKill"] = request.forceKill;
    }

    if (!$dara.isNull(request.mainButtonTextCh)) {
      body["MainButtonTextCh"] = request.mainButtonTextCh;
    }

    if (!$dara.isNull(request.mainButtonTextEn)) {
      body["MainButtonTextEn"] = request.mainButtonTextEn;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.minorButtonTextCh)) {
      body["MinorButtonTextCh"] = request.minorButtonTextCh;
    }

    if (!$dara.isNull(request.minorButtonTextEn)) {
      body["MinorButtonTextEn"] = request.minorButtonTextEn;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.objectType)) {
      body["ObjectType"] = request.objectType;
    }

    if (!$dara.isNull(request.policyId)) {
      body["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.policyType)) {
      body["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.promptCh)) {
      body["PromptCh"] = request.promptCh;
    }

    if (!$dara.isNull(request.promptEn)) {
      body["PromptEn"] = request.promptEn;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.softwareIds)) {
      bodyFlat["SoftwareIds"] = request.softwareIds;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.titleCh)) {
      body["TitleCh"] = request.titleCh;
    }

    if (!$dara.isNull(request.titleEn)) {
      body["TitleEn"] = request.titleEn;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProhibitedPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProhibitedPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProhibitedPolicyResponse({}));
  }

  /**
   * Updates a software prohibition policy.
   * 
   * @param request - UpdateProhibitedPolicyRequest
   * @returns UpdateProhibitedPolicyResponse
   */
  async updateProhibitedPolicy(request: $_model.UpdateProhibitedPolicyRequest): Promise<$_model.UpdateProhibitedPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProhibitedPolicyWithOptions(request, runtime);
  }

  /**
   * Updates custom prohibited software.
   * 
   * @param request - UpdateProhibitedSoftwareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProhibitedSoftwareResponse
   */
  async updateProhibitedSoftwareWithOptions(request: $_model.UpdateProhibitedSoftwareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProhibitedSoftwareResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.linuxProcesses)) {
      bodyFlat["LinuxProcesses"] = request.linuxProcesses;
    }

    if (!$dara.isNull(request.macOSProcesses)) {
      bodyFlat["MacOSProcesses"] = request.macOSProcesses;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.softwareId)) {
      body["SoftwareId"] = request.softwareId;
    }

    if (!$dara.isNull(request.tagIds)) {
      bodyFlat["TagIds"] = request.tagIds;
    }

    if (!$dara.isNull(request.windowsProcesses)) {
      bodyFlat["WindowsProcesses"] = request.windowsProcesses;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProhibitedSoftware",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProhibitedSoftwareResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProhibitedSoftwareResponse({}));
  }

  /**
   * Updates custom prohibited software.
   * 
   * @param request - UpdateProhibitedSoftwareRequest
   * @returns UpdateProhibitedSoftwareResponse
   */
  async updateProhibitedSoftware(request: $_model.UpdateProhibitedSoftwareRequest): Promise<$_model.UpdateProhibitedSoftwareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProhibitedSoftwareWithOptions(request, runtime);
  }

  /**
   * Updates a custom prohibited software tag.
   * 
   * @param request - UpdateProhibitedTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProhibitedTagResponse
   */
  async updateProhibitedTagWithOptions(request: $_model.UpdateProhibitedTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProhibitedTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.tagId)) {
      body["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProhibitedTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProhibitedTagResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProhibitedTagResponse({}));
  }

  /**
   * Updates a custom prohibited software tag.
   * 
   * @param request - UpdateProhibitedTagRequest
   * @returns UpdateProhibitedTagResponse
   */
  async updateProhibitedTag(request: $_model.UpdateProhibitedTagRequest): Promise<$_model.UpdateProhibitedTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProhibitedTagWithOptions(request, runtime);
  }

  /**
   * Modifies a device registration policy for your Alibaba Cloud account.
   * 
   * @param tmpReq - UpdateRegistrationPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRegistrationPolicyResponse
   */
  async updateRegistrationPolicyWithOptions(tmpReq: $_model.UpdateRegistrationPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRegistrationPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateRegistrationPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.companyLimitCount)) {
      request.companyLimitCountShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.companyLimitCount, "CompanyLimitCount", "json");
    }

    if (!$dara.isNull(tmpReq.personalLimitCount)) {
      request.personalLimitCountShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.personalLimitCount, "PersonalLimitCount", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.companyLimitCountShrink)) {
      body["CompanyLimitCount"] = request.companyLimitCountShrink;
    }

    if (!$dara.isNull(request.companyLimitType)) {
      body["CompanyLimitType"] = request.companyLimitType;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.personalLimitCountShrink)) {
      body["PersonalLimitCount"] = request.personalLimitCountShrink;
    }

    if (!$dara.isNull(request.personalLimitType)) {
      body["PersonalLimitType"] = request.personalLimitType;
    }

    if (!$dara.isNull(request.policyId)) {
      body["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRegistrationPolicy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRegistrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRegistrationPolicyResponse({}));
  }

  /**
   * Modifies a device registration policy for your Alibaba Cloud account.
   * 
   * @param request - UpdateRegistrationPolicyRequest
   * @returns UpdateRegistrationPolicyResponse
   */
  async updateRegistrationPolicy(request: $_model.UpdateRegistrationPolicyRequest): Promise<$_model.UpdateRegistrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateRegistrationPolicyWithOptions(request, runtime);
  }

  /**
   * Updates the current processing status and conclusion of a specified risk event.
   * 
   * @remarks
   * ## Request description
   * - This operation allows you to update the processing status of a specific risk event under your Alibaba Cloud account.
   * - When `Status` is set to `Processed`, you must provide the `RiskConfirm` parameter to specify the manually confirmed risk conclusion.
   * - If `Status` is `Unprocess` or `Processing`, do not include the `RiskConfirm` parameter.
   * - The `RiskScene` parameter is optional. If not provided, the system automatically populates it based on `RiskId`.
   * - The `RiskConfirmDesc` field provides additional explanation or remarks for the processing decision. The length must be 1 to 128 characters.
   * 
   * @param request - UpdateRiskStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRiskStatusResponse
   */
  async updateRiskStatusWithOptions(request: $_model.UpdateRiskStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRiskStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.riskConfirm)) {
      body["RiskConfirm"] = request.riskConfirm;
    }

    if (!$dara.isNull(request.riskConfirmDesc)) {
      body["RiskConfirmDesc"] = request.riskConfirmDesc;
    }

    if (!$dara.isNull(request.riskId)) {
      body["RiskId"] = request.riskId;
    }

    if (!$dara.isNull(request.riskScene)) {
      body["RiskScene"] = request.riskScene;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRiskStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRiskStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRiskStatusResponse({}));
  }

  /**
   * Updates the current processing status and conclusion of a specified risk event.
   * 
   * @remarks
   * ## Request description
   * - This operation allows you to update the processing status of a specific risk event under your Alibaba Cloud account.
   * - When `Status` is set to `Processed`, you must provide the `RiskConfirm` parameter to specify the manually confirmed risk conclusion.
   * - If `Status` is `Unprocess` or `Processing`, do not include the `RiskConfirm` parameter.
   * - The `RiskScene` parameter is optional. If not provided, the system automatically populates it based on `RiskId`.
   * - The `RiskConfirmDesc` field provides additional explanation or remarks for the processing decision. The length must be 1 to 128 characters.
   * 
   * @param request - UpdateRiskStatusRequest
   * @returns UpdateRiskStatusResponse
   */
  async updateRiskStatus(request: $_model.UpdateRiskStatusRequest): Promise<$_model.UpdateRiskStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateRiskStatusWithOptions(request, runtime);
  }

  /**
   * Updates a user tag.
   * 
   * @param request - UpdateSaseUserTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSaseUserTagResponse
   */
  async updateSaseUserTagWithOptions(request: $_model.UpdateSaseUserTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSaseUserTagResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.tagId)) {
      body["TagId"] = request.tagId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSaseUserTag",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSaseUserTagResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSaseUserTagResponse({}));
  }

  /**
   * Updates a user tag.
   * 
   * @param request - UpdateSaseUserTagRequest
   * @returns UpdateSaseUserTagResponse
   */
  async updateSaseUserTag(request: $_model.UpdateSaseUserTagRequest): Promise<$_model.UpdateSaseUserTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSaseUserTagWithOptions(request, runtime);
  }

  /**
   * Updates the status of multiple uninstallation applications under the current Alibaba Cloud account.
   * 
   * @param request - UpdateUninstallApplicationsStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUninstallApplicationsStatusResponse
   */
  async updateUninstallApplicationsStatusWithOptions(request: $_model.UpdateUninstallApplicationsStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUninstallApplicationsStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.applicationIds)) {
      bodyFlat["ApplicationIds"] = request.applicationIds;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUninstallApplicationsStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUninstallApplicationsStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUninstallApplicationsStatusResponse({}));
  }

  /**
   * Updates the status of multiple uninstallation applications under the current Alibaba Cloud account.
   * 
   * @param request - UpdateUninstallApplicationsStatusRequest
   * @returns UpdateUninstallApplicationsStatusResponse
   */
  async updateUninstallApplicationsStatus(request: $_model.UpdateUninstallApplicationsStatusRequest): Promise<$_model.UpdateUninstallApplicationsStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUninstallApplicationsStatusWithOptions(request, runtime);
  }

  /**
   * Updates the sharing status of devices for multiple enterprise users.
   * 
   * @param request - UpdateUserDevicesSharingStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserDevicesSharingStatusResponse
   */
  async updateUserDevicesSharingStatusWithOptions(request: $_model.UpdateUserDevicesSharingStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserDevicesSharingStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deviceTags)) {
      bodyFlat["DeviceTags"] = request.deviceTags;
    }

    if (!$dara.isNull(request.sharingStatus)) {
      body["SharingStatus"] = request.sharingStatus;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserDevicesSharingStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserDevicesSharingStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserDevicesSharingStatusResponse({}));
  }

  /**
   * Updates the sharing status of devices for multiple enterprise users.
   * 
   * @param request - UpdateUserDevicesSharingStatusRequest
   * @returns UpdateUserDevicesSharingStatusResponse
   */
  async updateUserDevicesSharingStatus(request: $_model.UpdateUserDevicesSharingStatusRequest): Promise<$_model.UpdateUserDevicesSharingStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUserDevicesSharingStatusWithOptions(request, runtime);
  }

  /**
   * Update the status of endpoint devices for your Alibaba Cloud account.
   * 
   * @param request - UpdateUserDevicesStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserDevicesStatusResponse
   */
  async updateUserDevicesStatusWithOptions(request: $_model.UpdateUserDevicesStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserDevicesStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deviceAction)) {
      body["DeviceAction"] = request.deviceAction;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deviceTags)) {
      bodyFlat["DeviceTags"] = request.deviceTags;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserDevicesStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUserDevicesStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUserDevicesStatusResponse({}));
  }

  /**
   * Update the status of endpoint devices for your Alibaba Cloud account.
   * 
   * @param request - UpdateUserDevicesStatusRequest
   * @returns UpdateUserDevicesStatusResponse
   */
  async updateUserDevicesStatus(request: $_model.UpdateUserDevicesStatusRequest): Promise<$_model.UpdateUserDevicesStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUserDevicesStatusWithOptions(request, runtime);
  }

  /**
   * Modifies a user group under the current Alibaba Cloud account.
   * 
   * @param request - UpdateUserGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUserGroupResponse
   */
  async updateUserGroupWithOptions(request: $_model.UpdateUserGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUserGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      bodyFlat["Attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.modifyType)) {
      body["ModifyType"] = request.modifyType;
    }

    if (!$dara.isNull(request.userGroupId)) {
      body["UserGroupId"] = request.userGroupId;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUserGroup",
      version: "2023-01-20",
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
   * Modifies a user group under the current Alibaba Cloud account.
   * 
   * @param request - UpdateUserGroupRequest
   * @returns UpdateUserGroupResponse
   */
  async updateUserGroup(request: $_model.UpdateUserGroupRequest): Promise<$_model.UpdateUserGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUserGroupWithOptions(request, runtime);
  }

  /**
   * Updates the status of users in your Alibaba Cloud account.
   * 
   * @param request - UpdateUsersStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUsersStatusResponse
   */
  async updateUsersStatusWithOptions(request: $_model.UpdateUsersStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUsersStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.saseUserIds)) {
      query["SaseUserIds"] = request.saseUserIds;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUsersStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUsersStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUsersStatusResponse({}));
  }

  /**
   * Updates the status of users in your Alibaba Cloud account.
   * 
   * @param request - UpdateUsersStatusRequest
   * @returns UpdateUsersStatusResponse
   */
  async updateUsersStatus(request: $_model.UpdateUsersStatusRequest): Promise<$_model.UpdateUsersStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateUsersStatusWithOptions(request, runtime);
  }

  /**
   * Quarantines or marks a virus file on a specified user terminal device as trusted. The DevTag, FilePath, and FileMd5 parameters are used together to locate a virus file record. If the record does not exist, the call fails. Quarantine is an asynchronous operation. The server creates a processing task, which is then pulled and executed by the user terminal device. You can process the same virus file record only once within 1 minute.
   * 
   * @param request - UpdateVirusFileStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVirusFileStatusResponse
   */
  async updateVirusFileStatusWithOptions(request: $_model.UpdateVirusFileStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVirusFileStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.devTag)) {
      body["DevTag"] = request.devTag;
    }

    if (!$dara.isNull(request.fileMd5)) {
      body["FileMd5"] = request.fileMd5;
    }

    if (!$dara.isNull(request.filePath)) {
      body["FilePath"] = request.filePath;
    }

    if (!$dara.isNull(request.operation)) {
      body["Operation"] = request.operation;
    }

    if (!$dara.isNull(request.virusType)) {
      body["VirusType"] = request.virusType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVirusFileStatus",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVirusFileStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVirusFileStatusResponse({}));
  }

  /**
   * Quarantines or marks a virus file on a specified user terminal device as trusted. The DevTag, FilePath, and FileMd5 parameters are used together to locate a virus file record. If the record does not exist, the call fails. Quarantine is an asynchronous operation. The server creates a processing task, which is then pulled and executed by the user terminal device. You can process the same virus file record only once within 1 minute.
   * 
   * @param request - UpdateVirusFileStatusRequest
   * @returns UpdateVirusFileStatusResponse
   */
  async updateVirusFileStatus(request: $_model.UpdateVirusFileStatusRequest): Promise<$_model.UpdateVirusFileStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateVirusFileStatusWithOptions(request, runtime);
  }

  /**
   * Modifies the anti-virus global configuration for the current Alibaba Cloud account. The four configuration items are treated as a whole and are entirely overwritten with each call. Therefore, pass in the complete configuration with each call: set VirusFileUpload to false, UploadFileSuffixBlacklist to empty, and UploadFileMaxSize and UploadFileMaxSpeed to 0 (no limit). After VirusFileUpload is changed, the virus file upload module switch is synchronously updated, which affects whether cloud-based STS tokens are issued to user terminal devices.
   * 
   * @param request - UpdateVirusScanGlobalConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVirusScanGlobalConfigResponse
   */
  async updateVirusScanGlobalConfigWithOptions(request: $_model.UpdateVirusScanGlobalConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVirusScanGlobalConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uploadFileMaxSize)) {
      body["UploadFileMaxSize"] = request.uploadFileMaxSize;
    }

    if (!$dara.isNull(request.uploadFileMaxSpeed)) {
      body["UploadFileMaxSpeed"] = request.uploadFileMaxSpeed;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uploadFileSuffixBlacklist)) {
      bodyFlat["UploadFileSuffixBlacklist"] = request.uploadFileSuffixBlacklist;
    }

    if (!$dara.isNull(request.virusFileUpload)) {
      body["VirusFileUpload"] = request.virusFileUpload;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVirusScanGlobalConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVirusScanGlobalConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVirusScanGlobalConfigResponse({}));
  }

  /**
   * Modifies the anti-virus global configuration for the current Alibaba Cloud account. The four configuration items are treated as a whole and are entirely overwritten with each call. Therefore, pass in the complete configuration with each call: set VirusFileUpload to false, UploadFileSuffixBlacklist to empty, and UploadFileMaxSize and UploadFileMaxSpeed to 0 (no limit). After VirusFileUpload is changed, the virus file upload module switch is synchronously updated, which affects whether cloud-based STS tokens are issued to user terminal devices.
   * 
   * @param request - UpdateVirusScanGlobalConfigRequest
   * @returns UpdateVirusScanGlobalConfigResponse
   */
  async updateVirusScanGlobalConfig(request: $_model.UpdateVirusScanGlobalConfigRequest): Promise<$_model.UpdateVirusScanGlobalConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateVirusScanGlobalConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a specified scheduled virus scan policy. The Whitelist parameter fully overwrites the existing exception user list of the policy with the provided list.
   * 
   * @param request - UpdateVirusScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVirusScanScheduledStrategyResponse
   */
  async updateVirusScanScheduledStrategyWithOptions(request: $_model.UpdateVirusScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVirusScanScheduledStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.highRiskOperation)) {
      body["HighRiskOperation"] = request.highRiskOperation;
    }

    if (!$dara.isNull(request.lowRiskOperation)) {
      body["LowRiskOperation"] = request.lowRiskOperation;
    }

    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.maxCpuUsage)) {
      body["MaxCpuUsage"] = request.maxCpuUsage;
    }

    if (!$dara.isNull(request.midRiskOperation)) {
      body["MidRiskOperation"] = request.midRiskOperation;
    }

    if (!$dara.isNull(request.performanceMode)) {
      body["PerformanceMode"] = request.performanceMode;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.scanBeginTime)) {
      body["ScanBeginTime"] = request.scanBeginTime;
    }

    if (!$dara.isNull(request.scanEndTime)) {
      body["ScanEndTime"] = request.scanEndTime;
    }

    if (!$dara.isNull(request.scanFrequency)) {
      body["ScanFrequency"] = request.scanFrequency;
    }

    if (!$dara.isNull(request.scanInterval)) {
      body["ScanInterval"] = request.scanInterval;
    }

    if (!$dara.isNull(request.scanMode)) {
      body["ScanMode"] = request.scanMode;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.scanPath)) {
      bodyFlat["ScanPath"] = request.scanPath;
    }

    if (!$dara.isNull(request.scanTargets)) {
      bodyFlat["ScanTargets"] = request.scanTargets;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.strategyDescription)) {
      body["StrategyDescription"] = request.strategyDescription;
    }

    if (!$dara.isNull(request.strategyId)) {
      body["StrategyId"] = request.strategyId;
    }

    if (!$dara.isNull(request.strategyName)) {
      body["StrategyName"] = request.strategyName;
    }

    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVirusScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVirusScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVirusScanScheduledStrategyResponse({}));
  }

  /**
   * Modifies the configuration of a specified scheduled virus scan policy. The Whitelist parameter fully overwrites the existing exception user list of the policy with the provided list.
   * 
   * @param request - UpdateVirusScanScheduledStrategyRequest
   * @returns UpdateVirusScanScheduledStrategyResponse
   */
  async updateVirusScanScheduledStrategy(request: $_model.UpdateVirusScanScheduledStrategyRequest): Promise<$_model.UpdateVirusScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateVirusScanScheduledStrategyWithOptions(request, runtime);
  }

  /**
   * Modifies the global vulnerability scanning configuration for the current Alibaba Cloud account and returns the complete updated configuration.
   * 
   * @param tmpReq - UpdateVulScanGlobalConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVulScanGlobalConfigResponse
   */
  async updateVulScanGlobalConfigWithOptions(tmpReq: $_model.UpdateVulScanGlobalConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVulScanGlobalConfigResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateVulScanGlobalConfigShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.wuyingVulFixConfig)) {
      request.wuyingVulFixConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.wuyingVulFixConfig, "WuyingVulFixConfig", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxDownloadSpeed)) {
      body["MaxDownloadSpeed"] = request.maxDownloadSpeed;
    }

    if (!$dara.isNull(request.wuyingVulFixConfigShrink)) {
      body["WuyingVulFixConfig"] = request.wuyingVulFixConfigShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVulScanGlobalConfig",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVulScanGlobalConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVulScanGlobalConfigResponse({}));
  }

  /**
   * Modifies the global vulnerability scanning configuration for the current Alibaba Cloud account and returns the complete updated configuration.
   * 
   * @param request - UpdateVulScanGlobalConfigRequest
   * @returns UpdateVulScanGlobalConfigResponse
   */
  async updateVulScanGlobalConfig(request: $_model.UpdateVulScanGlobalConfigRequest): Promise<$_model.UpdateVulScanGlobalConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateVulScanGlobalConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a specified scheduled vulnerability scan policy and returns the updated full configuration.
   * 
   * @param request - UpdateVulScanScheduledStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVulScanScheduledStrategyResponse
   */
  async updateVulScanScheduledStrategyWithOptions(request: $_model.UpdateVulScanScheduledStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVulScanScheduledStrategyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.matchMode)) {
      body["MatchMode"] = request.matchMode;
    }

    if (!$dara.isNull(request.priority)) {
      body["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.scanBeginTime)) {
      body["ScanBeginTime"] = request.scanBeginTime;
    }

    if (!$dara.isNull(request.scanEndTime)) {
      body["ScanEndTime"] = request.scanEndTime;
    }

    if (!$dara.isNull(request.scanFrequency)) {
      body["ScanFrequency"] = request.scanFrequency;
    }

    if (!$dara.isNull(request.scanInterval)) {
      body["ScanInterval"] = request.scanInterval;
    }

    if (!$dara.isNull(request.status)) {
      body["Status"] = request.status;
    }

    if (!$dara.isNull(request.strategyDescription)) {
      body["StrategyDescription"] = request.strategyDescription;
    }

    if (!$dara.isNull(request.strategyId)) {
      body["StrategyId"] = request.strategyId;
    }

    if (!$dara.isNull(request.strategyName)) {
      body["StrategyName"] = request.strategyName;
    }

    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userGroupIds)) {
      bodyFlat["UserGroupIds"] = request.userGroupIds;
    }

    if (!$dara.isNull(request.whitelist)) {
      bodyFlat["Whitelist"] = request.whitelist;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVulScanScheduledStrategy",
      version: "2023-01-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateVulScanScheduledStrategyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVulScanScheduledStrategyResponse({}));
  }

  /**
   * Modifies the configuration of a specified scheduled vulnerability scan policy and returns the updated full configuration.
   * 
   * @param request - UpdateVulScanScheduledStrategyRequest
   * @returns UpdateVulScanScheduledStrategyResponse
   */
  async updateVulScanScheduledStrategy(request: $_model.UpdateVulScanScheduledStrategyRequest): Promise<$_model.UpdateVulScanScheduledStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateVulScanScheduledStrategyWithOptions(request, runtime);
  }

}
