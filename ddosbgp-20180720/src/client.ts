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
    this._productId = "ddosbgp";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-qingdao': "ddosbgp.aliyuncs.com",
      'cn-beijing': "ddosbgp.aliyuncs.com",
      'cn-zhangjiakou': "ddosbgp.aliyuncs.com",
      'cn-huhehaote': "ddosbgp.aliyuncs.com",
      'cn-wulanchabu': "ddosbgp.aliyuncs.com",
      'cn-hangzhou': "ddosbgp.aliyuncs.com",
      'cn-shanghai': "ddosbgp.aliyuncs.com",
      'cn-shenzhen': "ddosbgp.aliyuncs.com",
      'cn-heyuan': "ddosbgp.aliyuncs.com",
      'cn-guangzhou': "ddosbgp.aliyuncs.com",
      'cn-chengdu': "ddosbgp.aliyuncs.com",
      'ap-northeast-1': "ddosbgp.aliyuncs.com",
      'ap-southeast-2': "ddosbgp.aliyuncs.com",
      'ap-southeast-3': "ddosbgp.aliyuncs.com",
      'ap-southeast-5': "ddosbgp.aliyuncs.com",
      'eu-west-1': "ddosbgp.aliyuncs.com",
      'eu-central-1': "ddosbgp.aliyuncs.com",
      'ap-south-1': "ddosbgp.aliyuncs.com",
      'me-east-1': "ddosbgp.aliyuncs.com",
      'cn-shenzhen-finance-1': "ddosbgp.aliyuncs.com",
      'ap-northeast-2-pop': "ddosbgp.aliyuncs.com",
      'cn-beijing-finance-1': "ddosbgp.aliyuncs.com",
      'cn-beijing-finance-pop': "ddosbgp.aliyuncs.com",
      'cn-beijing-gov-1': "ddosbgp.aliyuncs.com",
      'cn-beijing-nu16-b01': "ddosbgp.aliyuncs.com",
      'cn-edge-1': "ddosbgp.aliyuncs.com",
      'cn-fujian': "ddosbgp.aliyuncs.com",
      'cn-haidian-cm12-c01': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-bj-b01': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-finance': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "ddosbgp.aliyuncs.com",
      'cn-hangzhou-test-306': "ddosbgp.aliyuncs.com",
      'cn-hongkong-finance-pop': "ddosbgp.aliyuncs.com",
      'cn-huhehaote-nebula-1': "ddosbgp.aliyuncs.com",
      'cn-north-2-gov-1': "ddosbgp.aliyuncs.com",
      'cn-qingdao-nebula': "ddosbgp.aliyuncs.com",
      'cn-shanghai-et15-b01': "ddosbgp.aliyuncs.com",
      'cn-shanghai-et2-b01': "ddosbgp.aliyuncs.com",
      'cn-shanghai-finance-1': "ddosbgp.aliyuncs.com",
      'cn-shanghai-inner': "ddosbgp.aliyuncs.com",
      'cn-shanghai-internal-test-1': "ddosbgp.aliyuncs.com",
      'cn-shenzhen-inner': "ddosbgp.aliyuncs.com",
      'cn-shenzhen-st4-d01': "ddosbgp.aliyuncs.com",
      'cn-shenzhen-su18-b01': "ddosbgp.aliyuncs.com",
      'cn-wuhan': "ddosbgp.aliyuncs.com",
      'cn-yushanfang': "ddosbgp.aliyuncs.com",
      'cn-zhangbei': "ddosbgp.aliyuncs.com",
      'cn-zhangbei-na61-b01': "ddosbgp.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "ddosbgp.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "ddosbgp.aliyuncs.com",
      'eu-west-1-oxs': "ddosbgp.aliyuncs.com",
      'rus-west-1-pop': "ddosbgp.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("ddosbgp", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds protected IP addresses to an Anti-DDoS Origin instance.
   * 
   * @param request - AddIpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddIpResponse
   */
  async addIpWithOptions(request: $_model.AddIpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddIpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ipList)) {
      query["IpList"] = request.ipList;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddIp",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddIpResponse>(await this.callApi(params, req, runtime), new $_model.AddIpResponse({}));
  }

  /**
   * Adds protected IP addresses to an Anti-DDoS Origin instance.
   * 
   * @param request - AddIpRequest
   * @returns AddIpResponse
   */
  async addIp(request: $_model.AddIpRequest): Promise<$_model.AddIpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addIpWithOptions(request, runtime);
  }

  /**
   * Adds member accounts.
   * 
   * @remarks
   * Only a delegated administrator account or a management account can add member accounts.
   * Before you begin: The Uid in MemberList must be an account that has been added to the member tree of the current resource directory. You can call the ListAccounts API of Resource Manager to query the Uids of available member accounts.
   * 
   * @param tmpReq - AddRdMemberListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddRdMemberListResponse
   */
  async addRdMemberListWithOptions(tmpReq: $_model.AddRdMemberListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddRdMemberListResponse> {
    tmpReq.validate();
    let request = new $_model.AddRdMemberListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.memberList)) {
      request.memberListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.memberList, "MemberList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.memberListShrink)) {
      query["MemberList"] = request.memberListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddRdMemberList",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddRdMemberListResponse>(await this.callApi(params, req, runtime), new $_model.AddRdMemberListResponse({}));
  }

  /**
   * Adds member accounts.
   * 
   * @remarks
   * Only a delegated administrator account or a management account can add member accounts.
   * Before you begin: The Uid in MemberList must be an account that has been added to the member tree of the current resource directory. You can call the ListAccounts API of Resource Manager to query the Uids of available member accounts.
   * 
   * @param request - AddRdMemberListRequest
   * @returns AddRdMemberListResponse
   */
  async addRdMemberList(request: $_model.AddRdMemberListRequest): Promise<$_model.AddRdMemberListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addRdMemberListWithOptions(request, runtime);
  }

  /**
   * Associates an asset group with an Anti-DDoS Origin instance.
   * 
   * @param tmpReq - AttachAssetGroupToInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachAssetGroupToInstanceResponse
   */
  async attachAssetGroupToInstanceWithOptions(tmpReq: $_model.AttachAssetGroupToInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachAssetGroupToInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.AttachAssetGroupToInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetGroupList)) {
      request.assetGroupListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetGroupList, "AssetGroupList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.assetGroupListShrink)) {
      query["AssetGroupList"] = request.assetGroupListShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachAssetGroupToInstance",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachAssetGroupToInstanceResponse>(await this.callApi(params, req, runtime), new $_model.AttachAssetGroupToInstanceResponse({}));
  }

  /**
   * Associates an asset group with an Anti-DDoS Origin instance.
   * 
   * @param request - AttachAssetGroupToInstanceRequest
   * @returns AttachAssetGroupToInstanceResponse
   */
  async attachAssetGroupToInstance(request: $_model.AttachAssetGroupToInstanceRequest): Promise<$_model.AttachAssetGroupToInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachAssetGroupToInstanceWithOptions(request, runtime);
  }

  /**
   * Associates protection objects with a mitigation policy.
   * 
   * @remarks
   * A mitigation policy that is associated with protection objects cannot be deleted.
   * 
   * @param tmpReq - AttachToPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachToPolicyResponse
   */
  async attachToPolicyWithOptions(tmpReq: $_model.AttachToPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachToPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.AttachToPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ipPortProtocolList)) {
      request.ipPortProtocolListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ipPortProtocolList, "IpPortProtocolList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ipPortProtocolListShrink)) {
      query["IpPortProtocolList"] = request.ipPortProtocolListShrink;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.portVersion)) {
      query["PortVersion"] = request.portVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachToPolicy",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachToPolicyResponse>(await this.callApi(params, req, runtime), new $_model.AttachToPolicyResponse({}));
  }

  /**
   * Associates protection objects with a mitigation policy.
   * 
   * @remarks
   * A mitigation policy that is associated with protection objects cannot be deleted.
   * 
   * @param request - AttachToPolicyRequest
   * @returns AttachToPolicyResponse
   */
  async attachToPolicy(request: $_model.AttachToPolicyRequest): Promise<$_model.AttachToPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachToPolicyWithOptions(request, runtime);
  }

  /**
   * Queries whether Anti-DDoS Origin is authorized to access Simple Log Service.
   * 
   * @param request - CheckAccessLogAuthRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckAccessLogAuthResponse
   */
  async checkAccessLogAuthWithOptions(request: $_model.CheckAccessLogAuthRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckAccessLogAuthResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckAccessLogAuth",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckAccessLogAuthResponse>(await this.callApi(params, req, runtime), new $_model.CheckAccessLogAuthResponse({}));
  }

  /**
   * Queries whether Anti-DDoS Origin is authorized to access Simple Log Service.
   * 
   * @param request - CheckAccessLogAuthRequest
   * @returns CheckAccessLogAuthResponse
   */
  async checkAccessLogAuth(request: $_model.CheckAccessLogAuthRequest): Promise<$_model.CheckAccessLogAuthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkAccessLogAuthWithOptions(request, runtime);
  }

  /**
   * Queries whether Anti-DDoS Origin is authorized to obtain information about the assets within the current Alibaba Cloud account.
   * 
   * @remarks
   * You can call the CheckGrant operation to query whether Anti-DDoS Origin is authorized to obtain information about the assets within the current Alibaba Cloud account.
   * ### Limits
   * You can call this operation up to 10 times per second per account. If the number of the calls per second exceeds the limit, throttling is triggered. As a result, your business may be affected. We recommend that you take note of the limit when you call this operation.
   * 
   * @param request - CheckGrantRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckGrantResponse
   */
  async checkGrantWithOptions(request: $_model.CheckGrantRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckGrantResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckGrant",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckGrantResponse>(await this.callApi(params, req, runtime), new $_model.CheckGrantResponse({}));
  }

  /**
   * Queries whether Anti-DDoS Origin is authorized to obtain information about the assets within the current Alibaba Cloud account.
   * 
   * @remarks
   * You can call the CheckGrant operation to query whether Anti-DDoS Origin is authorized to obtain information about the assets within the current Alibaba Cloud account.
   * ### Limits
   * You can call this operation up to 10 times per second per account. If the number of the calls per second exceeds the limit, throttling is triggered. As a result, your business may be affected. We recommend that you take note of the limit when you call this operation.
   * 
   * @param request - CheckGrantRequest
   * @returns CheckGrantResponse
   */
  async checkGrant(request: $_model.CheckGrantRequest): Promise<$_model.CheckGrantResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkGrantWithOptions(request, runtime);
  }

  /**
   * Creates a mitigation policy.
   * 
   * @remarks
   * A mitigation policy that is associated with protected objects cannot be deleted.
   * 
   * @param request - CreatePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePolicyResponse
   */
  async createPolicyWithOptions(request: $_model.CreatePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.portVersion)) {
      query["PortVersion"] = request.portVersion;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePolicy",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreatePolicyResponse({}));
  }

  /**
   * Creates a mitigation policy.
   * 
   * @remarks
   * A mitigation policy that is associated with protected objects cannot be deleted.
   * 
   * @param request - CreatePolicyRequest
   * @returns CreatePolicyResponse
   */
  async createPolicy(request: $_model.CreatePolicyRequest): Promise<$_model.CreatePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPolicyWithOptions(request, runtime);
  }

  /**
   * Deactivates blackhole filtering status for a single protected IP address.
   * 
   * @remarks
   * This operation deactivates blackhole filtering status for a single IP address protected by an Anti-DDoS Origin instance.
   * Before you invoke this operation, you can invoke [DescribePackIpList](https://help.aliyun.com/document_detail/118701.html) to query the protection status of all IP assets protected by Anti-DDoS Origin instances, including whether the IP addresses are in blackhole filtering status.
   * ### QPS limit
   * The QPS limit on this operation is 10 requests per second per account. If the number of requests per second exceeds the limit, throttling is triggered, which may affect your business. Invoke the API as appropriate.
   * 
   * @param request - DeleteBlackholeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBlackholeResponse
   */
  async deleteBlackholeWithOptions(request: $_model.DeleteBlackholeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBlackholeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBlackhole",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBlackholeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBlackholeResponse({}));
  }

  /**
   * Deactivates blackhole filtering status for a single protected IP address.
   * 
   * @remarks
   * This operation deactivates blackhole filtering status for a single IP address protected by an Anti-DDoS Origin instance.
   * Before you invoke this operation, you can invoke [DescribePackIpList](https://help.aliyun.com/document_detail/118701.html) to query the protection status of all IP assets protected by Anti-DDoS Origin instances, including whether the IP addresses are in blackhole filtering status.
   * ### QPS limit
   * The QPS limit on this operation is 10 requests per second per account. If the number of requests per second exceeds the limit, throttling is triggered, which may affect your business. Invoke the API as appropriate.
   * 
   * @param request - DeleteBlackholeRequest
   * @returns DeleteBlackholeResponse
   */
  async deleteBlackhole(request: $_model.DeleteBlackholeRequest): Promise<$_model.DeleteBlackholeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteBlackholeWithOptions(request, runtime);
  }

  /**
   * Removes protected IP addresses from Anti-DDoS Origin and cancels protection.
   * 
   * @param request - DeleteIpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIpResponse
   */
  async deleteIpWithOptions(request: $_model.DeleteIpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ipList)) {
      query["IpList"] = request.ipList;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIp",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIpResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIpResponse({}));
  }

  /**
   * Removes protected IP addresses from Anti-DDoS Origin and cancels protection.
   * 
   * @param request - DeleteIpRequest
   * @returns DeleteIpResponse
   */
  async deleteIp(request: $_model.DeleteIpRequest): Promise<$_model.DeleteIpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteIpWithOptions(request, runtime);
  }

  /**
   * Deletes a mitigation policy.
   * 
   * @remarks
   * You cannot delete a mitigation policy that is associated with a protected object.
   * 
   * @param request - DeletePolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePolicyResponse
   */
  async deletePolicyWithOptions(request: $_model.DeletePolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePolicy",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeletePolicyResponse({}));
  }

  /**
   * Deletes a mitigation policy.
   * 
   * @remarks
   * You cannot delete a mitigation policy that is associated with a protected object.
   * 
   * @param request - DeletePolicyRequest
   * @returns DeletePolicyResponse
   */
  async deletePolicy(request: $_model.DeletePolicyRequest): Promise<$_model.DeletePolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePolicyWithOptions(request, runtime);
  }

  /**
   * Deletes members.
   * 
   * @remarks
   * Only a delegated administrator account or the management account of a resource directory can be used to delete members.
   * 
   * @param tmpReq - DeleteRdMemberListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRdMemberListResponse
   */
  async deleteRdMemberListWithOptions(tmpReq: $_model.DeleteRdMemberListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRdMemberListResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteRdMemberListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.memberList)) {
      request.memberListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.memberList, "MemberList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.memberListShrink)) {
      query["MemberList"] = request.memberListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRdMemberList",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRdMemberListResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRdMemberListResponse({}));
  }

  /**
   * Deletes members.
   * 
   * @remarks
   * Only a delegated administrator account or the management account of a resource directory can be used to delete members.
   * 
   * @param request - DeleteRdMemberListRequest
   * @returns DeleteRdMemberListResponse
   */
  async deleteRdMemberList(request: $_model.DeleteRdMemberListRequest): Promise<$_model.DeleteRdMemberListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteRdMemberListWithOptions(request, runtime);
  }

  /**
   * Queries the association between asset groups and Anti-DDoS Origin instances.
   * 
   * @param request - DescribeAssetGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAssetGroupResponse
   */
  async describeAssetGroupWithOptions(request: $_model.DescribeAssetGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAssetGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAssetGroup",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAssetGroupResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAssetGroupResponse({}));
  }

  /**
   * Queries the association between asset groups and Anti-DDoS Origin instances.
   * 
   * @param request - DescribeAssetGroupRequest
   * @returns DescribeAssetGroupResponse
   */
  async describeAssetGroup(request: $_model.DescribeAssetGroupRequest): Promise<$_model.DescribeAssetGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAssetGroupWithOptions(request, runtime);
  }

  /**
   * Queries the association between asset groups and Anti-DDoS Origin instances.
   * 
   * @param request - DescribeAssetGroupToInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAssetGroupToInstanceResponse
   */
  async describeAssetGroupToInstanceWithOptions(request: $_model.DescribeAssetGroupToInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAssetGroupToInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAssetGroupToInstance",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAssetGroupToInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAssetGroupToInstanceResponse({}));
  }

  /**
   * Queries the association between asset groups and Anti-DDoS Origin instances.
   * 
   * @param request - DescribeAssetGroupToInstanceRequest
   * @returns DescribeAssetGroupToInstanceResponse
   */
  async describeAssetGroupToInstance(request: $_model.DescribeAssetGroupToInstanceRequest): Promise<$_model.DescribeAssetGroupToInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAssetGroupToInstanceWithOptions(request, runtime);
  }

  /**
   * Queries the details of DDoS attack events that occurred on a single Anti-DDoS Origin instance.
   * 
   * @remarks
   * You can invoke this operation to perform a paged query for the details of DDoS attack events that occurred on a single Anti-DDoS Origin instance. The paging feature returns details such as the start and end time of the attack, the attacked IP address, and the event status.
   * ### QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeDdosEventRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDdosEventResponse
   */
  async describeDdosEventWithOptions(request: $_model.DescribeDdosEventRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDdosEventResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDdosEvent",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDdosEventResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDdosEventResponse({}));
  }

  /**
   * Queries the details of DDoS attack events that occurred on a single Anti-DDoS Origin instance.
   * 
   * @remarks
   * You can invoke this operation to perform a paged query for the details of DDoS attack events that occurred on a single Anti-DDoS Origin instance. The paging feature returns details such as the start and end time of the attack, the attacked IP address, and the event status.
   * ### QPS limit
   * The queries per second (QPS) limit for a single user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate.
   * 
   * @param request - DescribeDdosEventRequest
   * @returns DescribeDdosEventResponse
   */
  async describeDdosEvent(request: $_model.DescribeDdosEventRequest): Promise<$_model.DescribeDdosEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDdosEventWithOptions(request, runtime);
  }

  /**
   * Queries the pay-as-you-go billing information of Anti-DDoS Origin instances.
   * 
   * @remarks
   * Queries the billing details of all Anti-DDoS Origin instances owned by the current Alibaba Cloud account by using paging, such as the instance IDs, validity periods, and statuses.
   * 
   * @param request - DescribeDdosOriginInstanceBillRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDdosOriginInstanceBillResponse
   */
  async describeDdosOriginInstanceBillWithOptions(request: $_model.DescribeDdosOriginInstanceBillRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDdosOriginInstanceBillResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.isShowList)) {
      query["IsShowList"] = request.isShowList;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDdosOriginInstanceBill",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDdosOriginInstanceBillResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDdosOriginInstanceBillResponse({}));
  }

  /**
   * Queries the pay-as-you-go billing information of Anti-DDoS Origin instances.
   * 
   * @remarks
   * Queries the billing details of all Anti-DDoS Origin instances owned by the current Alibaba Cloud account by using paging, such as the instance IDs, validity periods, and statuses.
   * 
   * @param request - DescribeDdosOriginInstanceBillRequest
   * @returns DescribeDdosOriginInstanceBillResponse
   */
  async describeDdosOriginInstanceBill(request: $_model.DescribeDdosOriginInstanceBillRequest): Promise<$_model.DescribeDdosOriginInstanceBillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDdosOriginInstanceBillWithOptions(request, runtime);
  }

  /**
   * Queries the number of assets that are assigned public IP addresses with abnormal status and the number of Anti-DDoS Origin instances that are about to expire in a specified region.
   * 
   * @remarks
   * This operation queries the number of abnormal IP addresses (for example, those in the Black Hole Activated state) among protected assets that are assigned public IP addresses (such as cloud server ECS instances, Server Load Balancer (SLB) instances, and Elastic IP Address (EIP) instances) in a specified region, as well as the number of Anti-DDoS Origin instances that are about to expire (with a remaining validity period of less than 7 calendar days).
   * ### QPS limit
   * The queries per second (QPS) limit on this operation is 10 invocations per second per user. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke this operation at a reasonable rate.
   * 
   * @param request - DescribeExcpetionCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExcpetionCountResponse
   */
  async describeExcpetionCountWithOptions(request: $_model.DescribeExcpetionCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExcpetionCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExcpetionCount",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExcpetionCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExcpetionCountResponse({}));
  }

  /**
   * Queries the number of assets that are assigned public IP addresses with abnormal status and the number of Anti-DDoS Origin instances that are about to expire in a specified region.
   * 
   * @remarks
   * This operation queries the number of abnormal IP addresses (for example, those in the Black Hole Activated state) among protected assets that are assigned public IP addresses (such as cloud server ECS instances, Server Load Balancer (SLB) instances, and Elastic IP Address (EIP) instances) in a specified region, as well as the number of Anti-DDoS Origin instances that are about to expire (with a remaining validity period of less than 7 calendar days).
   * ### QPS limit
   * The queries per second (QPS) limit on this operation is 10 invocations per second per user. If the limit is exceeded, API invocations are throttled, which may affect your services. Invoke this operation at a reasonable rate.
   * 
   * @param request - DescribeExcpetionCountRequest
   * @returns DescribeExcpetionCountResponse
   */
  async describeExcpetionCount(request: $_model.DescribeExcpetionCountRequest): Promise<$_model.DescribeExcpetionCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExcpetionCountWithOptions(request, runtime);
  }

  /**
   * Queries the details of Anti-DDoS Origin instances.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of all Anti-DDoS Origin instances within the current Alibaba Cloud account. During paging, you can retrieve details such as the instance ID, expiration time, and status.
   * ### QPS limits
   * The QPS limit for a single user is 10 requests per second. If the limit is exceeded, API requests are throttled, which may affect your services. Invoke the API at a reasonable rate.
   * 
   * @param request - DescribeInstanceListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceListResponse
   */
  async describeInstanceListWithOptions(request: $_model.DescribeInstanceListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceIdList)) {
      query["InstanceIdList"] = request.instanceIdList;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.instanceTypeList)) {
      query["InstanceTypeList"] = request.instanceTypeList;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.ipVersion)) {
      query["IpVersion"] = request.ipVersion;
    }

    if (!$dara.isNull(request.orderby)) {
      query["Orderby"] = request.orderby;
    }

    if (!$dara.isNull(request.orderdire)) {
      query["Orderdire"] = request.orderdire;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceList",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceListResponse({}));
  }

  /**
   * Queries the details of Anti-DDoS Origin instances.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of all Anti-DDoS Origin instances within the current Alibaba Cloud account. During paging, you can retrieve details such as the instance ID, expiration time, and status.
   * ### QPS limits
   * The QPS limit for a single user is 10 requests per second. If the limit is exceeded, API requests are throttled, which may affect your services. Invoke the API at a reasonable rate.
   * 
   * @param request - DescribeInstanceListRequest
   * @returns DescribeInstanceListResponse
   */
  async describeInstanceList(request: $_model.DescribeInstanceListRequest): Promise<$_model.DescribeInstanceListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceListWithOptions(request, runtime);
  }

  /**
   * Queries the specifications of a specified Anti-DDoS Origin instance.
   * 
   * @param request - DescribeInstanceSpecsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstanceSpecsResponse
   */
  async describeInstanceSpecsWithOptions(request: $_model.DescribeInstanceSpecsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstanceSpecsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceIdList)) {
      query["InstanceIdList"] = request.instanceIdList;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstanceSpecs",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstanceSpecsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstanceSpecsResponse({}));
  }

  /**
   * Queries the specifications of a specified Anti-DDoS Origin instance.
   * 
   * @param request - DescribeInstanceSpecsRequest
   * @returns DescribeInstanceSpecsResponse
   */
  async describeInstanceSpecs(request: $_model.DescribeInstanceSpecsRequest): Promise<$_model.DescribeInstanceSpecsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstanceSpecsWithOptions(request, runtime);
  }

  /**
   * Queries the network-layer interception records of Anti-DDoS Origin.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of Layer 3 and Layer 4 packet interception records for all Anti-DDoS Origin instances owned by the current Alibaba Cloud account. This operation supports paging.
   * ### Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, the system throttles your requests when you invoke the API, which may affect your services. Invoke this operation at a reasonable frequency.
   * 
   * @param request - DescribeNetworkLayerInterceptsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkLayerInterceptsResponse
   */
  async describeNetworkLayerInterceptsWithOptions(request: $_model.DescribeNetworkLayerInterceptsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkLayerInterceptsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.destinationIp)) {
      query["DestinationIp"] = request.destinationIp;
    }

    if (!$dara.isNull(request.destinationPort)) {
      query["DestinationPort"] = request.destinationPort;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.interceptModule)) {
      query["InterceptModule"] = request.interceptModule;
    }

    if (!$dara.isNull(request.networkProtocol)) {
      query["NetworkProtocol"] = request.networkProtocol;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.protocolNumber)) {
      query["ProtocolNumber"] = request.protocolNumber;
    }

    if (!$dara.isNull(request.sourcePort)) {
      query["SourcePort"] = request.sourcePort;
    }

    if (!$dara.isNull(request.srcIp)) {
      query["SrcIp"] = request.srcIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkLayerIntercepts",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkLayerInterceptsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkLayerInterceptsResponse({}));
  }

  /**
   * Queries the network-layer interception records of Anti-DDoS Origin.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the details of Layer 3 and Layer 4 packet interception records for all Anti-DDoS Origin instances owned by the current Alibaba Cloud account. This operation supports paging.
   * ### Rate limit
   * The rate limit for this operation is 10 queries per second (QPS) per user. If the limit is exceeded, the system throttles your requests when you invoke the API, which may affect your services. Invoke this operation at a reasonable frequency.
   * 
   * @param request - DescribeNetworkLayerInterceptsRequest
   * @returns DescribeNetworkLayerInterceptsResponse
   */
  async describeNetworkLayerIntercepts(request: $_model.DescribeNetworkLayerInterceptsRequest): Promise<$_model.DescribeNetworkLayerInterceptsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkLayerInterceptsWithOptions(request, runtime);
  }

  /**
   * Queries the operation logs of Anti-DDoS Origin.
   * 
   * @remarks
   * This API operation is used to invoke a paged query with paging for the Operation logs of Anti-DDoS Origin.
   * ### QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke this API operation at a reasonable frequency.
   * 
   * @param request - DescribeOpEntitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpEntitiesResponse
   */
  async describeOpEntitiesWithOptions(request: $_model.DescribeOpEntitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpEntitiesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.opAction)) {
      query["OpAction"] = request.opAction;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.orderDir)) {
      query["OrderDir"] = request.orderDir;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpEntities",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpEntitiesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpEntitiesResponse({}));
  }

  /**
   * Queries the operation logs of Anti-DDoS Origin.
   * 
   * @remarks
   * This API operation is used to invoke a paged query with paging for the Operation logs of Anti-DDoS Origin.
   * ### QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Invoke this API operation at a reasonable frequency.
   * 
   * @param request - DescribeOpEntitiesRequest
   * @returns DescribeOpEntitiesResponse
   */
  async describeOpEntities(request: $_model.DescribeOpEntitiesRequest): Promise<$_model.DescribeOpEntitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpEntitiesWithOptions(request, runtime);
  }

  /**
   * Queries the list of protected IP addresses for a single Anti-DDoS Origin instance.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the list of protected IP addresses for a single Anti-DDoS Origin instance. The information includes the IP address, the cloud asset type to which the IP address belongs, and the current status of the IP address, such as the blackhole filtering status.
   * ### QPS limit
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - DescribePackIpListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePackIpListResponse
   */
  async describePackIpListWithOptions(request: $_model.DescribePackIpListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePackIpListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.memberUid)) {
      query["MemberUid"] = request.memberUid;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productName)) {
      query["ProductName"] = request.productName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePackIpList",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePackIpListResponse>(await this.callApi(params, req, runtime), new $_model.DescribePackIpListResponse({}));
  }

  /**
   * Queries the list of protected IP addresses for a single Anti-DDoS Origin instance.
   * 
   * @remarks
   * This operation performs a paged query to retrieve the list of protected IP addresses for a single Anti-DDoS Origin instance. The information includes the IP address, the cloud asset type to which the IP address belongs, and the current status of the IP address, such as the blackhole filtering status.
   * ### QPS limit
   * The queries per second (QPS) limit per user is 10. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency.
   * 
   * @param request - DescribePackIpListRequest
   * @returns DescribePackIpListResponse
   */
  async describePackIpList(request: $_model.DescribePackIpListRequest): Promise<$_model.DescribePackIpListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePackIpListWithOptions(request, runtime);
  }

  /**
   * Queries members in a resource directory.
   * 
   * @param request - DescribeRdMemberListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRdMemberListResponse
   */
  async describeRdMemberListWithOptions(request: $_model.DescribeRdMemberListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRdMemberListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceDirectoryId)) {
      query["ResourceDirectoryId"] = request.resourceDirectoryId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRdMemberList",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRdMemberListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRdMemberListResponse({}));
  }

  /**
   * Queries members in a resource directory.
   * 
   * @param request - DescribeRdMemberListRequest
   * @returns DescribeRdMemberListResponse
   */
  async describeRdMemberList(request: $_model.DescribeRdMemberListRequest): Promise<$_model.DescribeRdMemberListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRdMemberListWithOptions(request, runtime);
  }

  /**
   * Queries the status of the multi-account management feature.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRdStatusResponse
   */
  async describeRdStatusWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRdStatusResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRdStatus",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRdStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRdStatusResponse({}));
  }

  /**
   * Queries the status of the multi-account management feature.
   * @returns DescribeRdStatusResponse
   */
  async describeRdStatus(): Promise<$_model.DescribeRdStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRdStatusWithOptions(runtime);
  }

  /**
   * Queries all regions supported by Anti-DDoS Origin Enterprise.
   * 
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries all regions supported by Anti-DDoS Origin Enterprise.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * Queries the traffic statistics of a specified Anti-DDoS Origin instance within a specified time period.
   * 
   * @remarks
   * Queries the traffic statistics of a specified Anti-DDoS Origin instance within a specified time range.
   * > When calling this operation, you must set the **InstanceId** parameter to specify the Anti-DDoS Origin instance to query.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1 call per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - DescribeTrafficRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTrafficResponse
   */
  async describeTrafficWithOptions(request: $_model.DescribeTrafficRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTrafficResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.flowType)) {
      query["FlowType"] = request.flowType;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.ipnet)) {
      query["Ipnet"] = request.ipnet;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTraffic",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTrafficResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTrafficResponse({}));
  }

  /**
   * Queries the traffic statistics of a specified Anti-DDoS Origin instance within a specified time period.
   * 
   * @remarks
   * Queries the traffic statistics of a specified Anti-DDoS Origin instance within a specified time range.
   * > When calling this operation, you must set the **InstanceId** parameter to specify the Anti-DDoS Origin instance to query.
   * ### QPS limit
   * The single-user QPS limit for this operation is 1 call per second. If the limit is exceeded, the API call is throttled, which may affect your business. Call this operation as appropriate.
   * 
   * @param request - DescribeTrafficRequest
   * @returns DescribeTrafficResponse
   */
  async describeTraffic(request: $_model.DescribeTrafficRequest): Promise<$_model.DescribeTrafficResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTrafficWithOptions(request, runtime);
  }

  /**
   * Dissociates a mitigation policy from a protected object.
   * 
   * @param tmpReq - DetachFromPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachFromPolicyResponse
   */
  async detachFromPolicyWithOptions(tmpReq: $_model.DetachFromPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachFromPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.DetachFromPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ipPortProtocolList)) {
      request.ipPortProtocolListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ipPortProtocolList, "IpPortProtocolList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ipPortProtocolListShrink)) {
      query["IpPortProtocolList"] = request.ipPortProtocolListShrink;
    }

    if (!$dara.isNull(request.policyType)) {
      query["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.portVersion)) {
      query["PortVersion"] = request.portVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachFromPolicy",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachFromPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DetachFromPolicyResponse({}));
  }

  /**
   * Dissociates a mitigation policy from a protected object.
   * 
   * @param request - DetachFromPolicyRequest
   * @returns DetachFromPolicyResponse
   */
  async detachFromPolicy(request: $_model.DetachFromPolicyRequest): Promise<$_model.DetachFromPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachFromPolicyWithOptions(request, runtime);
  }

  /**
   * Dissociates an asset from an Anti-DDoS Origin instance of a paid edition.
   * 
   * @param tmpReq - DettachAssetGroupToInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DettachAssetGroupToInstanceResponse
   */
  async dettachAssetGroupToInstanceWithOptions(tmpReq: $_model.DettachAssetGroupToInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DettachAssetGroupToInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.DettachAssetGroupToInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.assetGroupList)) {
      request.assetGroupListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.assetGroupList, "AssetGroupList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.assetGroupListShrink)) {
      query["AssetGroupList"] = request.assetGroupListShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DettachAssetGroupToInstance",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DettachAssetGroupToInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DettachAssetGroupToInstanceResponse({}));
  }

  /**
   * Dissociates an asset from an Anti-DDoS Origin instance of a paid edition.
   * 
   * @param request - DettachAssetGroupToInstanceRequest
   * @returns DettachAssetGroupToInstanceResponse
   */
  async dettachAssetGroupToInstance(request: $_model.DettachAssetGroupToInstanceRequest): Promise<$_model.DettachAssetGroupToInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.dettachAssetGroupToInstanceWithOptions(request, runtime);
  }

  /**
   * Queries the activation status of Simple Log Service for the current Alibaba Cloud account.
   * 
   * @param request - GetSlsOpenStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSlsOpenStatusResponse
   */
  async getSlsOpenStatusWithOptions(request: $_model.GetSlsOpenStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSlsOpenStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSlsOpenStatus",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSlsOpenStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetSlsOpenStatusResponse({}));
  }

  /**
   * Queries the activation status of Simple Log Service for the current Alibaba Cloud account.
   * 
   * @param request - GetSlsOpenStatusRequest
   * @returns GetSlsOpenStatusResponse
   */
  async getSlsOpenStatus(request: $_model.GetSlsOpenStatusRequest): Promise<$_model.GetSlsOpenStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSlsOpenStatusWithOptions(request, runtime);
  }

  /**
   * Queries Anti-DDoS Origin instances that have log analysis enabled.
   * 
   * @param request - ListOpenedAccessLogInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOpenedAccessLogInstancesResponse
   */
  async listOpenedAccessLogInstancesWithOptions(request: $_model.ListOpenedAccessLogInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOpenedAccessLogInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOpenedAccessLogInstances",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOpenedAccessLogInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListOpenedAccessLogInstancesResponse({}));
  }

  /**
   * Queries Anti-DDoS Origin instances that have log analysis enabled.
   * 
   * @param request - ListOpenedAccessLogInstancesRequest
   * @returns ListOpenedAccessLogInstancesResponse
   */
  async listOpenedAccessLogInstances(request: $_model.ListOpenedAccessLogInstancesRequest): Promise<$_model.ListOpenedAccessLogInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOpenedAccessLogInstancesWithOptions(request, runtime);
  }

  /**
   * Queries mitigation policies.
   * 
   * @param request - ListPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPolicyResponse
   */
  async listPolicyWithOptions(request: $_model.ListPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productType)) {
      query["ProductType"] = request.productType;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicy",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ListPolicyResponse({}));
  }

  /**
   * Queries mitigation policies.
   * 
   * @param request - ListPolicyRequest
   * @returns ListPolicyResponse
   */
  async listPolicy(request: $_model.ListPolicyRequest): Promise<$_model.ListPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the associations of mitigation policies.
   * 
   * @param tmpReq - ListPolicyAttachmentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPolicyAttachmentResponse
   */
  async listPolicyAttachmentWithOptions(tmpReq: $_model.ListPolicyAttachmentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPolicyAttachmentResponse> {
    tmpReq.validate();
    let request = new $_model.ListPolicyAttachmentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ipPortProtocolList)) {
      request.ipPortProtocolListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ipPortProtocolList, "IpPortProtocolList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ipPortProtocolListShrink)) {
      query["IpPortProtocolList"] = request.ipPortProtocolListShrink;
    }

    if (!$dara.isNull(request.pageNo)) {
      query["PageNo"] = request.pageNo;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.policyType)) {
      query["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.portVersion)) {
      query["PortVersion"] = request.portVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPolicyAttachment",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPolicyAttachmentResponse>(await this.callApi(params, req, runtime), new $_model.ListPolicyAttachmentResponse({}));
  }

  /**
   * Queries the associations of mitigation policies.
   * 
   * @param request - ListPolicyAttachmentRequest
   * @returns ListPolicyAttachmentResponse
   */
  async listPolicyAttachment(request: $_model.ListPolicyAttachmentRequest): Promise<$_model.ListPolicyAttachmentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPolicyAttachmentWithOptions(request, runtime);
  }

  /**
   * Queries all tags.
   * 
   * @param request - ListTagKeysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagKeysResponse
   */
  async listTagKeysWithOptions(request: $_model.ListTagKeysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagKeysResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagKeys",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListTagKeysResponse({}));
  }

  /**
   * Queries all tags.
   * 
   * @param request - ListTagKeysRequest
   * @returns ListTagKeysResponse
   */
  async listTagKeys(request: $_model.ListTagKeysRequest): Promise<$_model.ListTagKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagKeysWithOptions(request, runtime);
  }

  /**
   * Queries the mapping between resources (Anti-DDoS Origin instances) and tags.
   * 
   * @remarks
   * This operation queries the tags bound to Anti-DDoS Origin instances in batches.
   * ### QPS limit
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2018-07-20",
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
   * Queries the mapping between resources (Anti-DDoS Origin instances) and tags.
   * 
   * @remarks
   * This operation queries the tags bound to Anti-DDoS Origin instances in batches.
   * ### QPS limit
   * The QPS limit per user for this operation is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable rate.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies a mitigation policy.
   * 
   * @remarks
   * Modifies a mitigation policy.
   * 
   * @param tmpReq - ModifyPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPolicyResponse
   */
  async modifyPolicyWithOptions(tmpReq: $_model.ModifyPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPolicyResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyPolicyShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.content)) {
      request.contentShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.content, "Content", "json");
    }

    let query = { };
    if (!$dara.isNull(request.actionType)) {
      query["ActionType"] = request.actionType;
    }

    if (!$dara.isNull(request.contentShrink)) {
      query["Content"] = request.contentShrink;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.portVersion)) {
      query["PortVersion"] = request.portVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPolicy",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPolicyResponse({}));
  }

  /**
   * Modifies a mitigation policy.
   * 
   * @remarks
   * Modifies a mitigation policy.
   * 
   * @param request - ModifyPolicyRequest
   * @returns ModifyPolicyResponse
   */
  async modifyPolicy(request: $_model.ModifyPolicyRequest): Promise<$_model.ModifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies the content of a mitigation policy.
   * 
   * @remarks
   * Ensure that all parameters are specified when you call this operation. If a parameter is not specified, the corresponding configuration is deleted.
   * 
   * @param tmpReq - ModifyPolicyContentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPolicyContentResponse
   */
  async modifyPolicyContentWithOptions(tmpReq: $_model.ModifyPolicyContentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPolicyContentResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyPolicyContentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.content)) {
      request.contentShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.content, "Content", "json");
    }

    let query = { };
    if (!$dara.isNull(request.contentShrink)) {
      query["Content"] = request.contentShrink;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.portVersion)) {
      query["PortVersion"] = request.portVersion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPolicyContent",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPolicyContentResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPolicyContentResponse({}));
  }

  /**
   * Modifies the content of a mitigation policy.
   * 
   * @remarks
   * Ensure that all parameters are specified when you call this operation. If a parameter is not specified, the corresponding configuration is deleted.
   * 
   * @param request - ModifyPolicyContentRequest
   * @returns ModifyPolicyContentResponse
   */
  async modifyPolicyContent(request: $_model.ModifyPolicyContentRequest): Promise<$_model.ModifyPolicyContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPolicyContentWithOptions(request, runtime);
  }

  /**
   * Sets a remark for a single Anti-DDoS Origin instance.
   * 
   * @remarks
   * Sets a remark for a single Anti-DDoS Origin instance.
   * ### QPS limit
   * The single-user QPS limit for this API is 10 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this API appropriately.
   * 
   * @param request - ModifyRemarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyRemarkResponse
   */
  async modifyRemarkWithOptions(request: $_model.ModifyRemarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyRemarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyRemark",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyRemarkResponse>(await this.callApi(params, req, runtime), new $_model.ModifyRemarkResponse({}));
  }

  /**
   * Sets a remark for a single Anti-DDoS Origin instance.
   * 
   * @remarks
   * Sets a remark for a single Anti-DDoS Origin instance.
   * ### QPS limit
   * The single-user QPS limit for this API is 10 calls per second. If this limit is exceeded, the API calls are throttled, which may affect your business. Call this API appropriately.
   * 
   * @param request - ModifyRemarkRequest
   * @returns ModifyRemarkResponse
   */
  async modifyRemark(request: $_model.ModifyRemarkRequest): Promise<$_model.ModifyRemarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyRemarkWithOptions(request, runtime);
  }

  /**
   * Migrates the IP addresses of protected objects from an Anti-DDoS Origin instance.
   * 
   * @remarks
   * ## Before you begin
   * Before you call this operation, make sure that you have purchased an Anti-DDoS Origin instance.
   * If no instance is found when you call [DescribeInstanceList](https://help.aliyun.com/document_detail/118698.html), go to the [Anti-DDoS Origin 2.0 buy page](https://common-buy.aliyun.com/?commodityCode=ddos_originpre_public_cn) to purchase an instance.
   * 
   * @param request - MoveIpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveIpResponse
   */
  async moveIpWithOptions(request: $_model.MoveIpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveIpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ipList)) {
      query["IpList"] = request.ipList;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sourceInstanceId)) {
      query["SourceInstanceId"] = request.sourceInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveIp",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveIpResponse>(await this.callApi(params, req, runtime), new $_model.MoveIpResponse({}));
  }

  /**
   * Migrates the IP addresses of protected objects from an Anti-DDoS Origin instance.
   * 
   * @remarks
   * ## Before you begin
   * Before you call this operation, make sure that you have purchased an Anti-DDoS Origin instance.
   * If no instance is found when you call [DescribeInstanceList](https://help.aliyun.com/document_detail/118698.html), go to the [Anti-DDoS Origin 2.0 buy page](https://common-buy.aliyun.com/?commodityCode=ddos_originpre_public_cn) to purchase an instance.
   * 
   * @param request - MoveIpRequest
   * @returns MoveIpResponse
   */
  async moveIp(request: $_model.MoveIpRequest): Promise<$_model.MoveIpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveIpWithOptions(request, runtime);
  }

  /**
   * Modifies the resource group to which a cloud resource belongs.
   * 
   * @param request - MoveResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroupWithOptions(request: $_model.MoveResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MoveResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MoveResourceGroup",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MoveResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.MoveResourceGroupResponse({}));
  }

  /**
   * Modifies the resource group to which a cloud resource belongs.
   * 
   * @param request - MoveResourceGroupRequest
   * @returns MoveResourceGroupResponse
   */
  async moveResourceGroup(request: $_model.MoveResourceGroupRequest): Promise<$_model.MoveResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.moveResourceGroupWithOptions(request, runtime);
  }

  /**
   * Releases a pay-as-you-go Anti-DDoS Origin instance.
   * 
   * @param request - ReleaseDdosOriginInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseDdosOriginInstanceResponse
   */
  async releaseDdosOriginInstanceWithOptions(request: $_model.ReleaseDdosOriginInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseDdosOriginInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseDdosOriginInstance",
      version: "2018-07-20",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseDdosOriginInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseDdosOriginInstanceResponse({}));
  }

  /**
   * Releases a pay-as-you-go Anti-DDoS Origin instance.
   * 
   * @param request - ReleaseDdosOriginInstanceRequest
   * @returns ReleaseDdosOriginInstanceResponse
   */
  async releaseDdosOriginInstance(request: $_model.ReleaseDdosOriginInstanceRequest): Promise<$_model.ReleaseDdosOriginInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseDdosOriginInstanceWithOptions(request, runtime);
  }

  /**
   * Attaches tags to specified Anti-DDoS Origin instances.
   * 
   * @remarks
   * This operation attaches tags to one or more Anti-DDoS Origin instances.
   * ### QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2018-07-20",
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
   * Attaches tags to specified Anti-DDoS Origin instances.
   * 
   * @remarks
   * This operation attaches tags to one or more Anti-DDoS Origin instances.
   * ### QPS limits
   * The QPS limit per user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Removes tags from specified resources (Anti-DDoS Origin instances). Before you call this operation, make sure that the target instance is in the normal state (the value of the Status field is not 3). You can still query the tags of released instances (Status=3) by calling ListTagResources, but you cannot modify the tags by calling UntagResources or TagResources. You can call DescribeInstanceList or DescribeDdosOriginInstanceBill to view the Status field and confirm the instance status.
   * 
   * @param request - UntagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.all)) {
      query["All"] = request.all;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2018-07-20",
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
   * Removes tags from specified resources (Anti-DDoS Origin instances). Before you call this operation, make sure that the target instance is in the normal state (the value of the Status field is not 3). You can still query the tags of released instances (Status=3) by calling ListTagResources, but you cannot modify the tags by calling UntagResources or TagResources. You can call DescribeInstanceList or DescribeDdosOriginInstanceBill to view the Status field and confirm the instance status.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

}
