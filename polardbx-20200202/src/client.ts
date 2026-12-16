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
    this._productId = "polardbx";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'ap-northeast-1': "polardbx.aliyuncs.com",
      'ap-northeast-2-pop': "polardbx.aliyuncs.com",
      'ap-south-1': "polardbx.aliyuncs.com",
      'ap-southeast-2': "polardbx.aliyuncs.com",
      'ap-southeast-3': "polardbx.aliyuncs.com",
      'ap-southeast-5': "polardbx.aliyuncs.com",
      'cn-beijing-finance-1': "polardbx.aliyuncs.com",
      'cn-beijing-finance-pop': "polardbx.aliyuncs.com",
      'cn-beijing-gov-1': "polardbx.aliyuncs.com",
      'cn-beijing-nu16-b01': "polardbx.aliyuncs.com",
      'cn-edge-1': "polardbx.aliyuncs.com",
      'cn-fujian': "polardbx.aliyuncs.com",
      'cn-haidian-cm12-c01': "polardbx.aliyuncs.com",
      'cn-hangzhou-bj-b01': "polardbx.aliyuncs.com",
      'cn-hangzhou-finance': "polardbx.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "polardbx.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "polardbx.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "polardbx.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "polardbx.aliyuncs.com",
      'cn-hangzhou-test-306': "polardbx.aliyuncs.com",
      'cn-hongkong-finance-pop': "polardbx.aliyuncs.com",
      'cn-huhehaote-nebula-1': "polardbx.aliyuncs.com",
      'cn-north-2-gov-1': "polardbx.aliyuncs.com",
      'cn-qingdao-nebula': "polardbx.aliyuncs.com",
      'cn-shanghai-et15-b01': "polardbx.aliyuncs.com",
      'cn-shanghai-et2-b01': "polardbx.aliyuncs.com",
      'cn-shanghai-finance-1': "polardbx.aliyuncs.com",
      'cn-shanghai-inner': "polardbx.aliyuncs.com",
      'cn-shanghai-internal-test-1': "polardbx.aliyuncs.com",
      'cn-shenzhen-finance-1': "polardbx.aliyuncs.com",
      'cn-shenzhen-inner': "polardbx.aliyuncs.com",
      'cn-shenzhen-st4-d01': "polardbx.aliyuncs.com",
      'cn-shenzhen-su18-b01': "polardbx.aliyuncs.com",
      'cn-wuhan': "polardbx.aliyuncs.com",
      'cn-wulanchabu': "polardbx.aliyuncs.com",
      'cn-yushanfang': "polardbx.aliyuncs.com",
      'cn-zhangbei': "polardbx.aliyuncs.com",
      'cn-zhangbei-na61-b01': "polardbx.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "polardbx.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "polardbx.aliyuncs.com",
      'eu-central-1': "polardbx.aliyuncs.com",
      'eu-west-1': "polardbx.aliyuncs.com",
      'eu-west-1-oxs': "polardbx.aliyuncs.com",
      'me-east-1': "polardbx.aliyuncs.com",
      'rus-west-1-pop': "polardbx.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("polardbx", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Aligns the primary zone of the storage nodes of a PolarDB-X instance.
   * 
   * @param request - AlignStoragePrimaryAzoneRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlignStoragePrimaryAzoneResponse
   */
  async alignStoragePrimaryAzoneWithOptions(request: $_model.AlignStoragePrimaryAzoneRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AlignStoragePrimaryAzoneResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.storageInstanceName)) {
      query["StorageInstanceName"] = request.storageInstanceName;
    }

    if (!$dara.isNull(request.switchTime)) {
      query["SwitchTime"] = request.switchTime;
    }

    if (!$dara.isNull(request.switchTimeMode)) {
      query["SwitchTimeMode"] = request.switchTimeMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlignStoragePrimaryAzone",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AlignStoragePrimaryAzoneResponse>(await this.callApi(params, req, runtime), new $_model.AlignStoragePrimaryAzoneResponse({}));
  }

  /**
   * Aligns the primary zone of the storage nodes of a PolarDB-X instance.
   * 
   * @param request - AlignStoragePrimaryAzoneRequest
   * @returns AlignStoragePrimaryAzoneResponse
   */
  async alignStoragePrimaryAzone(request: $_model.AlignStoragePrimaryAzoneRequest): Promise<$_model.AlignStoragePrimaryAzoneResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.alignStoragePrimaryAzoneWithOptions(request, runtime);
  }

  /**
   * Calls the AllocateColdDataVolume operation.
   * 
   * @param request - AllocateColdDataVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AllocateColdDataVolumeResponse
   */
  async allocateColdDataVolumeWithOptions(request: $_model.AllocateColdDataVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AllocateColdDataVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AllocateColdDataVolume",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AllocateColdDataVolumeResponse>(await this.callApi(params, req, runtime), new $_model.AllocateColdDataVolumeResponse({}));
  }

  /**
   * Calls the AllocateColdDataVolume operation.
   * 
   * @param request - AllocateColdDataVolumeRequest
   * @returns AllocateColdDataVolumeResponse
   */
  async allocateColdDataVolume(request: $_model.AllocateColdDataVolumeRequest): Promise<$_model.AllocateColdDataVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.allocateColdDataVolumeWithOptions(request, runtime);
  }

  /**
   * Enables public network access for a specified physical ReplicaSet of the context service.
   * 
   * @remarks
   * This operation confirms that no active connections exist before rolling back a task to ensure operational security.
   * 
   * @param request - AllocateContext0PublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AllocateContext0PublicConnectionResponse
   */
  async allocateContext0PublicConnectionWithOptions(request: $_model.AllocateContext0PublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AllocateContext0PublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionStringPrefix)) {
      query["ConnectionStringPrefix"] = request.connectionStringPrefix;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AllocateContext0PublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AllocateContext0PublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.AllocateContext0PublicConnectionResponse({}));
  }

  /**
   * Enables public network access for a specified physical ReplicaSet of the context service.
   * 
   * @remarks
   * This operation confirms that no active connections exist before rolling back a task to ensure operational security.
   * 
   * @param request - AllocateContext0PublicConnectionRequest
   * @returns AllocateContext0PublicConnectionResponse
   */
  async allocateContext0PublicConnection(request: $_model.AllocateContext0PublicConnectionRequest): Promise<$_model.AllocateContext0PublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.allocateContext0PublicConnectionWithOptions(request, runtime);
  }

  /**
   * Enables a public network connection for a ContextDB-X service ReplicaSet.
   * 
   * @remarks
   * This operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - AllocateContextDBPublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AllocateContextDBPublicConnectionResponse
   */
  async allocateContextDBPublicConnectionWithOptions(request: $_model.AllocateContextDBPublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AllocateContextDBPublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionStringPrefix)) {
      query["ConnectionStringPrefix"] = request.connectionStringPrefix;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AllocateContextDBPublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AllocateContextDBPublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.AllocateContextDBPublicConnectionResponse({}));
  }

  /**
   * Enables a public network connection for a ContextDB-X service ReplicaSet.
   * 
   * @remarks
   * This operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - AllocateContextDBPublicConnectionRequest
   * @returns AllocateContextDBPublicConnectionResponse
   */
  async allocateContextDBPublicConnection(request: $_model.AllocateContextDBPublicConnectionRequest): Promise<$_model.AllocateContextDBPublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.allocateContextDBPublicConnectionWithOptions(request, runtime);
  }

  /**
   * Calls the AllocateInstancePublicConnection operation to create a public IP address.
   * 
   * @param request - AllocateInstancePublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AllocateInstancePublicConnectionResponse
   */
  async allocateInstancePublicConnectionWithOptions(request: $_model.AllocateInstancePublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AllocateInstancePublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionStringPrefix)) {
      query["ConnectionStringPrefix"] = request.connectionStringPrefix;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceClusterName)) {
      query["InstanceClusterName"] = request.instanceClusterName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AllocateInstancePublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AllocateInstancePublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.AllocateInstancePublicConnectionResponse({}));
  }

  /**
   * Calls the AllocateInstancePublicConnection operation to create a public IP address.
   * 
   * @param request - AllocateInstancePublicConnectionRequest
   * @returns AllocateInstancePublicConnectionResponse
   */
  async allocateInstancePublicConnection(request: $_model.AllocateInstancePublicConnectionRequest): Promise<$_model.AllocateInstancePublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.allocateInstancePublicConnectionWithOptions(request, runtime);
  }

  /**
   * Enables the public domain name for a Mem0 instance.
   * 
   * @remarks
   * This operation verifies that no active connections exist before rolling back a task to ensure operational security.
   * 
   * @param request - AllocateMem0PublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AllocateMem0PublicConnectionResponse
   */
  async allocateMem0PublicConnectionWithOptions(request: $_model.AllocateMem0PublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AllocateMem0PublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionStringPrefix)) {
      query["ConnectionStringPrefix"] = request.connectionStringPrefix;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AllocateMem0PublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AllocateMem0PublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.AllocateMem0PublicConnectionResponse({}));
  }

  /**
   * Enables the public domain name for a Mem0 instance.
   * 
   * @remarks
   * This operation verifies that no active connections exist before rolling back a task to ensure operational security.
   * 
   * @param request - AllocateMem0PublicConnectionRequest
   * @returns AllocateMem0PublicConnectionResponse
   */
  async allocateMem0PublicConnection(request: $_model.AllocateMem0PublicConnectionRequest): Promise<$_model.AllocateMem0PublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.allocateMem0PublicConnectionWithOptions(request, runtime);
  }

  /**
   * Enables a public network connection for PXFS.
   * 
   * @remarks
   * Enables a public network connection for the Agent file service.
   * 
   * @param request - AllocatePxfsPublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AllocatePxfsPublicConnectionResponse
   */
  async allocatePxfsPublicConnectionWithOptions(request: $_model.AllocatePxfsPublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AllocatePxfsPublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AllocatePxfsPublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AllocatePxfsPublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.AllocatePxfsPublicConnectionResponse({}));
  }

  /**
   * Enables a public network connection for PXFS.
   * 
   * @remarks
   * Enables a public network connection for the Agent file service.
   * 
   * @param request - AllocatePxfsPublicConnectionRequest
   * @returns AllocatePxfsPublicConnectionResponse
   */
  async allocatePxfsPublicConnection(request: $_model.AllocatePxfsPublicConnectionRequest): Promise<$_model.AllocatePxfsPublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.allocatePxfsPublicConnectionWithOptions(request, runtime);
  }

  /**
   * Mounts a columnar instance to a specified primary database instance.
   * 
   * @param request - AttachColumnarInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachColumnarInstanceResponse
   */
  async attachColumnarInstanceWithOptions(request: $_model.AttachColumnarInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachColumnarInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachColumnarInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachColumnarInstanceResponse>(await this.callApi(params, req, runtime), new $_model.AttachColumnarInstanceResponse({}));
  }

  /**
   * Mounts a columnar instance to a specified primary database instance.
   * 
   * @param request - AttachColumnarInstanceRequest
   * @returns AttachColumnarInstanceResponse
   */
  async attachColumnarInstance(request: $_model.AttachColumnarInstanceRequest): Promise<$_model.AttachColumnarInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachColumnarInstanceWithOptions(request, runtime);
  }

  /**
   * Cancels active O&M event tasks.
   * 
   * @param request - CancelActiveOperationTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelActiveOperationTasksResponse
   */
  async cancelActiveOperationTasksWithOptions(request: $_model.CancelActiveOperationTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelActiveOperationTasksResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelActiveOperationTasks",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelActiveOperationTasksResponse>(await this.callApi(params, req, runtime), new $_model.CancelActiveOperationTasksResponse({}));
  }

  /**
   * Cancels active O&M event tasks.
   * 
   * @param request - CancelActiveOperationTasksRequest
   * @returns CancelActiveOperationTasksResponse
   */
  async cancelActiveOperationTasks(request: $_model.CancelActiveOperationTasksRequest): Promise<$_model.CancelActiveOperationTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelActiveOperationTasksWithOptions(request, runtime);
  }

  /**
   * Modifies the resource group of an instance.
   * 
   * @remarks
   * Note: 
   * - The **endpoint** differs from other operations. Use **polardbx.aliyuncs.com** for Chinese regions and Singapore. For other regions, use **polardbx.{region id}.aliyunc.com**.
   * - When testing this API operation, if a service unavailable error is returned, verify that the **endpoint** is correct. You can switch the **service address** to **Dubai** or **India** to change the **endpoint** to **polardbx.aliyuncs.com**.
   * 
   * @param request - ChangeResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroupWithOptions(request: $_model.ChangeResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.newResourceGroupId)) {
      query["NewResourceGroupId"] = request.newResourceGroupId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeResourceGroup",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeResourceGroupResponse({}));
  }

  /**
   * Modifies the resource group of an instance.
   * 
   * @remarks
   * Note: 
   * - The **endpoint** differs from other operations. Use **polardbx.aliyuncs.com** for Chinese regions and Singapore. For other regions, use **polardbx.{region id}.aliyunc.com**.
   * - When testing this API operation, if a service unavailable error is returned, verify that the **endpoint** is correct. You can switch the **service address** to **Dubai** or **India** to change the **endpoint** to **polardbx.aliyuncs.com**.
   * 
   * @param request - ChangeResourceGroupRequest
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroup(request: $_model.ChangeResourceGroupRequest): Promise<$_model.ChangeResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeResourceGroupWithOptions(request, runtime);
  }

  /**
   * Queries whether a PolarDB-X instance is authorized to use Key Management Service (KMS).
   * 
   * @param request - CheckCloudResourceAuthorizedRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckCloudResourceAuthorizedResponse
   */
  async checkCloudResourceAuthorizedWithOptions(request: $_model.CheckCloudResourceAuthorizedRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckCloudResourceAuthorizedResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleArn)) {
      query["RoleArn"] = request.roleArn;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckCloudResourceAuthorized",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckCloudResourceAuthorizedResponse>(await this.callApi(params, req, runtime), new $_model.CheckCloudResourceAuthorizedResponse({}));
  }

  /**
   * Queries whether a PolarDB-X instance is authorized to use Key Management Service (KMS).
   * 
   * @param request - CheckCloudResourceAuthorizedRequest
   * @returns CheckCloudResourceAuthorizedResponse
   */
  async checkCloudResourceAuthorized(request: $_model.CheckCloudResourceAuthorizedRequest): Promise<$_model.CheckCloudResourceAuthorizedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkCloudResourceAuthorizedWithOptions(request, runtime);
  }

  /**
   * Checks the health of the service.
   * 
   * @param request - CheckHealthRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckHealthResponse
   */
  async checkHealthWithOptions(request: $_model.CheckHealthRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckHealthResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "CheckHealth",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckHealthResponse>(await this.callApi(params, req, runtime), new $_model.CheckHealthResponse({}));
  }

  /**
   * Checks the health of the service.
   * 
   * @param request - CheckHealthRequest
   * @returns CheckHealthResponse
   */
  async checkHealth(request: $_model.CheckHealthRequest): Promise<$_model.CheckHealthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkHealthWithOptions(request, runtime);
  }

  /**
   * Checks whether SQL audit logs of a specified database instance have been successfully connected to Simple Log Service (SLS).
   * After the call, the system returns the connection status between the SQL audit feature and SLS for the current instance, the project and Logstore configuration information, and whether synchronization is normal.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data delivery. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - CheckSqlAuditSlsStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckSqlAuditSlsStatusResponse
   */
  async checkSqlAuditSlsStatusWithOptions(request: $_model.CheckSqlAuditSlsStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckSqlAuditSlsStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckSqlAuditSlsStatus",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckSqlAuditSlsStatusResponse>(await this.callApi(params, req, runtime), new $_model.CheckSqlAuditSlsStatusResponse({}));
  }

  /**
   * Checks whether SQL audit logs of a specified database instance have been successfully connected to Simple Log Service (SLS).
   * After the call, the system returns the connection status between the SQL audit feature and SLS for the current instance, the project and Logstore configuration information, and whether synchronization is normal.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data delivery. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - CheckSqlAuditSlsStatusRequest
   * @returns CheckSqlAuditSlsStatusResponse
   */
  async checkSqlAuditSlsStatus(request: $_model.CheckSqlAuditSlsStatusRequest): Promise<$_model.CheckSqlAuditSlsStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkSqlAuditSlsStatusWithOptions(request, runtime);
  }

  /**
   * Closes the database engine migration process for a specified instance. After a user starts a data migration task from another database (such as a self-managed MySQL or ApsaraDB RDS instance) to PolarDB-X, this operation can be called to safely stop the migration process if the migration needs to be terminated or the migration state needs to be cleaned up.
   * 
   * @param request - CloseEngineMigrationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloseEngineMigrationResponse
   */
  async closeEngineMigrationWithOptions(request: $_model.CloseEngineMigrationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CloseEngineMigrationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.continueEnableBinlog)) {
      query["ContinueEnableBinlog"] = request.continueEnableBinlog;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CloseEngineMigration",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloseEngineMigrationResponse>(await this.callApi(params, req, runtime), new $_model.CloseEngineMigrationResponse({}));
  }

  /**
   * Closes the database engine migration process for a specified instance. After a user starts a data migration task from another database (such as a self-managed MySQL or ApsaraDB RDS instance) to PolarDB-X, this operation can be called to safely stop the migration process if the migration needs to be terminated or the migration state needs to be cleaned up.
   * 
   * @param request - CloseEngineMigrationRequest
   * @returns CloseEngineMigrationResponse
   */
  async closeEngineMigration(request: $_model.CloseEngineMigrationRequest): Promise<$_model.CloseEngineMigrationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.closeEngineMigrationWithOptions(request, runtime);
  }

  /**
   * Confirms that no active connections exist before performing a rollback switchover.
   * 
   * @remarks
   * Confirms that no active connections exist before a rollback task to ensure operation safety.
   * 
   * @param request - ConfirmNoConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfirmNoConnectionResponse
   */
  async confirmNoConnectionWithOptions(request: $_model.ConfirmNoConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfirmNoConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfirmNoConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfirmNoConnectionResponse>(await this.callApi(params, req, runtime), new $_model.ConfirmNoConnectionResponse({}));
  }

  /**
   * Confirms that no active connections exist before performing a rollback switchover.
   * 
   * @remarks
   * Confirms that no active connections exist before a rollback task to ensure operation safety.
   * 
   * @param request - ConfirmNoConnectionRequest
   * @returns ConfirmNoConnectionResponse
   */
  async confirmNoConnection(request: $_model.ConfirmNoConnectionRequest): Promise<$_model.ConfirmNoConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.confirmNoConnectionWithOptions(request, runtime);
  }

  /**
   * Creates an account by calling the CreateAccount operation.
   * 
   * @param request - CreateAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAccountResponse
   */
  async createAccountWithOptions(request: $_model.CreateAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountDescription)) {
      query["AccountDescription"] = request.accountDescription;
    }

    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPassword)) {
      query["AccountPassword"] = request.accountPassword;
    }

    if (!$dara.isNull(request.accountPrivilege)) {
      query["AccountPrivilege"] = request.accountPrivilege;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.DBName)) {
      query["DBName"] = request.DBName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAccountResponse>(await this.callApi(params, req, runtime), new $_model.CreateAccountResponse({}));
  }

  /**
   * Creates an account by calling the CreateAccount operation.
   * 
   * @param request - CreateAccountRequest
   * @returns CreateAccountResponse
   */
  async createAccount(request: $_model.CreateAccountRequest): Promise<$_model.CreateAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAccountWithOptions(request, runtime);
  }

  /**
   * Creates a backup.
   * 
   * @param request - CreateBackupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBackupResponse
   */
  async createBackupWithOptions(request: $_model.CreateBackupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBackupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backupType)) {
      query["BackupType"] = request.backupType;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBackup",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBackupResponse>(await this.callApi(params, req, runtime), new $_model.CreateBackupResponse({}));
  }

  /**
   * Creates a backup.
   * 
   * @param request - CreateBackupRequest
   * @returns CreateBackupResponse
   */
  async createBackup(request: $_model.CreateBackupRequest): Promise<$_model.CreateBackupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createBackupWithOptions(request, runtime);
  }

  /**
   * Creates a context service.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateContext0Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContext0Response
   */
  async createContext0WithOptions(request: $_model.CreateContext0Request, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContext0Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.openSearchInstanceName)) {
      query["OpenSearchInstanceName"] = request.openSearchInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContext0",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContext0Response>(await this.callApi(params, req, runtime), new $_model.CreateContext0Response({}));
  }

  /**
   * Creates a context service.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateContext0Request
   * @returns CreateContext0Response
   */
  async createContext0(request: $_model.CreateContext0Request): Promise<$_model.CreateContext0Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createContext0WithOptions(request, runtime);
  }

  /**
   * Creates a ContextDB-X instance.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateContextDBRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContextDBResponse
   */
  async createContextDBWithOptions(request: $_model.CreateContextDBRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContextDBResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.openSearchInstanceName)) {
      query["OpenSearchInstanceName"] = request.openSearchInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContextDB",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContextDBResponse>(await this.callApi(params, req, runtime), new $_model.CreateContextDBResponse({}));
  }

  /**
   * Creates a ContextDB-X instance.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateContextDBRequest
   * @returns CreateContextDBResponse
   */
  async createContextDB(request: $_model.CreateContextDBRequest): Promise<$_model.CreateContextDBResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createContextDBWithOptions(request, runtime);
  }

  /**
   * Creates a custom endpoint for a database instance.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateCustomEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomEndpointResponse
   */
  async createCustomEndpointWithOptions(request: $_model.CreateCustomEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.nodeAutoEnter)) {
      query["NodeAutoEnter"] = request.nodeAutoEnter;
    }

    if (!$dara.isNull(request.nodeIds)) {
      query["NodeIds"] = request.nodeIds;
    }

    if (!$dara.isNull(request.nodeRole)) {
      query["NodeRole"] = request.nodeRole;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomEndpointResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomEndpointResponse({}));
  }

  /**
   * Creates a custom endpoint for a database instance.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateCustomEndpointRequest
   * @returns CreateCustomEndpointResponse
   */
  async createCustomEndpoint(request: $_model.CreateCustomEndpointRequest): Promise<$_model.CreateCustomEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCustomEndpointWithOptions(request, runtime);
  }

  /**
   * Creates a database.
   * 
   * @param request - CreateDBRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDBResponse
   */
  async createDBWithOptions(request: $_model.CreateDBRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDBResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPrivilege)) {
      query["AccountPrivilege"] = request.accountPrivilege;
    }

    if (!$dara.isNull(request.charset)) {
      query["Charset"] = request.charset;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dbDescription)) {
      query["DbDescription"] = request.dbDescription;
    }

    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.mode)) {
      query["Mode"] = request.mode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    if (!$dara.isNull(request.storagePoolName)) {
      query["StoragePoolName"] = request.storagePoolName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDB",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDBResponse>(await this.callApi(params, req, runtime), new $_model.CreateDBResponse({}));
  }

  /**
   * Creates a database.
   * 
   * @param request - CreateDBRequest
   * @returns CreateDBResponse
   */
  async createDB(request: $_model.CreateDBRequest): Promise<$_model.CreateDBResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDBWithOptions(request, runtime);
  }

  /**
   * Creates a PolarDB-X instance.
   * 
   * @remarks
   * ***
   * 
   * @param tmpReq - CreateDBInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDBInstanceResponse
   */
  async createDBInstanceWithOptions(tmpReq: $_model.CreateDBInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDBInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDBInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.extraParams)) {
      request.extraParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.extraParams, "ExtraParams", "json");
    }

    if (!$dara.isNull(tmpReq.serverlessConfiguration)) {
      request.serverlessConfigurationShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.serverlessConfiguration, "ServerlessConfiguration", "json");
    }

    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.CNNodeCount)) {
      query["CNNodeCount"] = request.CNNodeCount;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.cnClass)) {
      query["CnClass"] = request.cnClass;
    }

    if (!$dara.isNull(request.cpuType)) {
      query["CpuType"] = request.cpuType;
    }

    if (!$dara.isNull(request.DBNodeClass)) {
      query["DBNodeClass"] = request.DBNodeClass;
    }

    if (!$dara.isNull(request.DBNodeCount)) {
      query["DBNodeCount"] = request.DBNodeCount;
    }

    if (!$dara.isNull(request.DNNodeCount)) {
      query["DNNodeCount"] = request.DNNodeCount;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.dnClass)) {
      query["DnClass"] = request.dnClass;
    }

    if (!$dara.isNull(request.dnStorageSpace)) {
      query["DnStorageSpace"] = request.dnStorageSpace;
    }

    if (!$dara.isNull(request.engineVersion)) {
      query["EngineVersion"] = request.engineVersion;
    }

    if (!$dara.isNull(request.extraParamsShrink)) {
      query["ExtraParams"] = request.extraParamsShrink;
    }

    if (!$dara.isNull(request.isColumnarReadDBInstance)) {
      query["IsColumnarReadDBInstance"] = request.isColumnarReadDBInstance;
    }

    if (!$dara.isNull(request.isReadDBInstance)) {
      query["IsReadDBInstance"] = request.isReadDBInstance;
    }

    if (!$dara.isNull(request.networkType)) {
      query["NetworkType"] = request.networkType;
    }

    if (!$dara.isNull(request.originMinorVersion)) {
      query["OriginMinorVersion"] = request.originMinorVersion;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.primaryDBInstanceName)) {
      query["PrimaryDBInstanceName"] = request.primaryDBInstanceName;
    }

    if (!$dara.isNull(request.primaryZone)) {
      query["PrimaryZone"] = request.primaryZone;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.secondaryZone)) {
      query["SecondaryZone"] = request.secondaryZone;
    }

    if (!$dara.isNull(request.series)) {
      query["Series"] = request.series;
    }

    if (!$dara.isNull(request.serverlessConfigurationShrink)) {
      query["ServerlessConfiguration"] = request.serverlessConfigurationShrink;
    }

    if (!$dara.isNull(request.specCategory)) {
      query["SpecCategory"] = request.specCategory;
    }

    if (!$dara.isNull(request.specificationComplete)) {
      query["SpecificationComplete"] = request.specificationComplete;
    }

    if (!$dara.isNull(request.storageType)) {
      query["StorageType"] = request.storageType;
    }

    if (!$dara.isNull(request.tertiaryZone)) {
      query["TertiaryZone"] = request.tertiaryZone;
    }

    if (!$dara.isNull(request.topologyType)) {
      query["TopologyType"] = request.topologyType;
    }

    if (!$dara.isNull(request.usedTime)) {
      query["UsedTime"] = request.usedTime;
    }

    if (!$dara.isNull(request.VPCId)) {
      query["VPCId"] = request.VPCId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDBInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDBInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateDBInstanceResponse({}));
  }

  /**
   * Creates a PolarDB-X instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateDBInstanceRequest
   * @returns CreateDBInstanceResponse
   */
  async createDBInstance(request: $_model.CreateDBInstanceRequest): Promise<$_model.CreateDBInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDBInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a data import task to import external data files, such as SQL scripts and CSV files, into a destination database instance.
   * 
   * @remarks
   * The CreateDataImportTask operation creates a data import task. It supports importing SQL or CSV files stored in OSS or ECS, or directly passed files, into a destination database instance. By specifying the instance ID, database name, engine type, data source such as the OSS path, and import type, the system asynchronously or synchronously performs data write operations. This operation is applicable to scenarios such as data migration, initialization, and data backfilling. It returns a task ID for subsequent status query and management.
   * 
   * @param request - CreateDataImportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataImportTaskResponse
   */
  async createDataImportTaskWithOptions(request: $_model.CreateDataImportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataImportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dstDb)) {
      query["DstDb"] = request.dstDb;
    }

    if (!$dara.isNull(request.dstPassword)) {
      query["DstPassword"] = request.dstPassword;
    }

    if (!$dara.isNull(request.dstResId)) {
      query["DstResId"] = request.dstResId;
    }

    if (!$dara.isNull(request.dstUserName)) {
      query["DstUserName"] = request.dstUserName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    if (!$dara.isNull(request.srcDb)) {
      query["SrcDb"] = request.srcDb;
    }

    if (!$dara.isNull(request.srcPassword)) {
      query["SrcPassword"] = request.srcPassword;
    }

    if (!$dara.isNull(request.srcResId)) {
      query["SrcResId"] = request.srcResId;
    }

    if (!$dara.isNull(request.srcUserName)) {
      query["SrcUserName"] = request.srcUserName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataImportTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataImportTaskResponse({}));
  }

  /**
   * Creates a data import task to import external data files, such as SQL scripts and CSV files, into a destination database instance.
   * 
   * @remarks
   * The CreateDataImportTask operation creates a data import task. It supports importing SQL or CSV files stored in OSS or ECS, or directly passed files, into a destination database instance. By specifying the instance ID, database name, engine type, data source such as the OSS path, and import type, the system asynchronously or synchronously performs data write operations. This operation is applicable to scenarios such as data migration, initialization, and data backfilling. It returns a task ID for subsequent status query and management.
   * 
   * @param request - CreateDataImportTaskRequest
   * @returns CreateDataImportTaskResponse
   */
  async createDataImportTask(request: $_model.CreateDataImportTaskRequest): Promise<$_model.CreateDataImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataImportTaskWithOptions(request, runtime);
  }

  /**
   * Creates an AI gateway consumer for a PolarDB-X instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateGatewayConsumerForPolarDBXRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayConsumerForPolarDBXResponse
   */
  async createGatewayConsumerForPolarDBXWithOptions(request: $_model.CreateGatewayConsumerForPolarDBXRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayConsumerForPolarDBXResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayConsumerForPolarDBX",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayConsumerForPolarDBXResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayConsumerForPolarDBXResponse({}));
  }

  /**
   * Creates an AI gateway consumer for a PolarDB-X instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateGatewayConsumerForPolarDBXRequest
   * @returns CreateGatewayConsumerForPolarDBXResponse
   */
  async createGatewayConsumerForPolarDBX(request: $_model.CreateGatewayConsumerForPolarDBXRequest): Promise<$_model.CreateGatewayConsumerForPolarDBXResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayConsumerForPolarDBXWithOptions(request, runtime);
  }

  /**
   * Creates a GDN instance.
   * 
   * @param request - CreateGdnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGdnInstanceResponse
   */
  async createGdnInstanceWithOptions(request: $_model.CreateGdnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGdnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.gdnMode)) {
      query["GdnMode"] = request.gdnMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.rplConflictStrategy)) {
      query["RplConflictStrategy"] = request.rplConflictStrategy;
    }

    if (!$dara.isNull(request.rplDmlStrategy)) {
      query["RplDmlStrategy"] = request.rplDmlStrategy;
    }

    if (!$dara.isNull(request.rplSyncDdl)) {
      query["RplSyncDdl"] = request.rplSyncDdl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGdnInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGdnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateGdnInstanceResponse({}));
  }

  /**
   * Creates a GDN instance.
   * 
   * @param request - CreateGdnInstanceRequest
   * @returns CreateGdnInstanceResponse
   */
  async createGdnInstance(request: $_model.CreateGdnInstanceRequest): Promise<$_model.CreateGdnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGdnInstanceWithOptions(request, runtime);
  }

  /**
   * Adds a secondary instance to a global database network (GDN).
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateGdnStandbyMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGdnStandbyMemberResponse
   */
  async createGdnStandbyMemberWithOptions(request: $_model.CreateGdnStandbyMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGdnStandbyMemberResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.CNNodeCount)) {
      query["CNNodeCount"] = request.CNNodeCount;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.cloneInstanceName)) {
      query["CloneInstanceName"] = request.cloneInstanceName;
    }

    if (!$dara.isNull(request.cnClass)) {
      query["CnClass"] = request.cnClass;
    }

    if (!$dara.isNull(request.DNNodeCount)) {
      query["DNNodeCount"] = request.DNNodeCount;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.dnClass)) {
      query["DnClass"] = request.dnClass;
    }

    if (!$dara.isNull(request.engineVersion)) {
      query["EngineVersion"] = request.engineVersion;
    }

    if (!$dara.isNull(request.networkType)) {
      query["NetworkType"] = request.networkType;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.primaryZone)) {
      query["PrimaryZone"] = request.primaryZone;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.secondaryZone)) {
      query["SecondaryZone"] = request.secondaryZone;
    }

    if (!$dara.isNull(request.series)) {
      query["Series"] = request.series;
    }

    if (!$dara.isNull(request.sourceInstanceRegion)) {
      query["SourceInstanceRegion"] = request.sourceInstanceRegion;
    }

    if (!$dara.isNull(request.storageType)) {
      query["StorageType"] = request.storageType;
    }

    if (!$dara.isNull(request.tertiaryZone)) {
      query["TertiaryZone"] = request.tertiaryZone;
    }

    if (!$dara.isNull(request.topologyType)) {
      query["TopologyType"] = request.topologyType;
    }

    if (!$dara.isNull(request.usedTime)) {
      query["UsedTime"] = request.usedTime;
    }

    if (!$dara.isNull(request.VPCId)) {
      query["VPCId"] = request.VPCId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGdnStandbyMember",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGdnStandbyMemberResponse>(await this.callApi(params, req, runtime), new $_model.CreateGdnStandbyMemberResponse({}));
  }

  /**
   * Adds a secondary instance to a global database network (GDN).
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateGdnStandbyMemberRequest
   * @returns CreateGdnStandbyMemberResponse
   */
  async createGdnStandbyMember(request: $_model.CreateGdnStandbyMemberRequest): Promise<$_model.CreateGdnStandbyMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGdnStandbyMemberWithOptions(request, runtime);
  }

  /**
   * Enables the memory engine.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateMem0Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMem0Response
   */
  async createMem0WithOptions(request: $_model.CreateMem0Request, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMem0Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMem0",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMem0Response>(await this.callApi(params, req, runtime), new $_model.CreateMem0Response({}));
  }

  /**
   * Enables the memory engine.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateMem0Request
   * @returns CreateMem0Response
   */
  async createMem0(request: $_model.CreateMem0Request): Promise<$_model.CreateMem0Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMem0WithOptions(request, runtime);
  }

  /**
   * Creates a PolarDBX Search instance.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateOpenSearchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOpenSearchResponse
   */
  async createOpenSearchWithOptions(request: $_model.CreateOpenSearchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOpenSearchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.DBInstanceDescription)) {
      query["DBInstanceDescription"] = request.DBInstanceDescription;
    }

    if (!$dara.isNull(request.DBNodeClass)) {
      query["DBNodeClass"] = request.DBNodeClass;
    }

    if (!$dara.isNull(request.engineVersion)) {
      query["EngineVersion"] = request.engineVersion;
    }

    if (!$dara.isNull(request.instanceSpec)) {
      query["InstanceSpec"] = request.instanceSpec;
    }

    if (!$dara.isNull(request.nodeCount)) {
      query["NodeCount"] = request.nodeCount;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.storageSpace)) {
      query["StorageSpace"] = request.storageSpace;
    }

    if (!$dara.isNull(request.storageType)) {
      query["StorageType"] = request.storageType;
    }

    if (!$dara.isNull(request.topologyType)) {
      query["TopologyType"] = request.topologyType;
    }

    if (!$dara.isNull(request.usedTime)) {
      query["UsedTime"] = request.usedTime;
    }

    if (!$dara.isNull(request.VPCId)) {
      query["VPCId"] = request.VPCId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.zone2)) {
      query["Zone2"] = request.zone2;
    }

    if (!$dara.isNull(request.zone3)) {
      query["Zone3"] = request.zone3;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOpenSearch",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOpenSearchResponse>(await this.callApi(params, req, runtime), new $_model.CreateOpenSearchResponse({}));
  }

  /**
   * Creates a PolarDBX Search instance.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateOpenSearchRequest
   * @returns CreateOpenSearchResponse
   */
  async createOpenSearch(request: $_model.CreateOpenSearchRequest): Promise<$_model.CreateOpenSearchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOpenSearchWithOptions(request, runtime);
  }

  /**
   * Creates a PolarDB-X Search instance account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateOpenSearchAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOpenSearchAccountResponse
   */
  async createOpenSearchAccountWithOptions(request: $_model.CreateOpenSearchAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOpenSearchAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPassword)) {
      query["AccountPassword"] = request.accountPassword;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOpenSearchAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOpenSearchAccountResponse>(await this.callApi(params, req, runtime), new $_model.CreateOpenSearchAccountResponse({}));
  }

  /**
   * Creates a PolarDB-X Search instance account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateOpenSearchAccountRequest
   * @returns CreateOpenSearchAccountResponse
   */
  async createOpenSearchAccount(request: $_model.CreateOpenSearchAccountRequest): Promise<$_model.CreateOpenSearchAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOpenSearchAccountWithOptions(request, runtime);
  }

  /**
   * Creates a whitelist group for PolarDB-X Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateOpenSearchWhitelistGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOpenSearchWhitelistGroupResponse
   */
  async createOpenSearchWhitelistGroupWithOptions(request: $_model.CreateOpenSearchWhitelistGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOpenSearchWhitelistGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.IPs)) {
      query["IPs"] = request.IPs;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOpenSearchWhitelistGroup",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOpenSearchWhitelistGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateOpenSearchWhitelistGroupResponse({}));
  }

  /**
   * Creates a whitelist group for PolarDB-X Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateOpenSearchWhitelistGroupRequest
   * @returns CreateOpenSearchWhitelistGroupResponse
   */
  async createOpenSearchWhitelistGroup(request: $_model.CreateOpenSearchWhitelistGroupRequest): Promise<$_model.CreateOpenSearchWhitelistGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOpenSearchWhitelistGroupWithOptions(request, runtime);
  }

  /**
   * Creates a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreatePolardbxSupabaseInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePolardbxSupabaseInstanceResponse
   */
  async createPolardbxSupabaseInstanceWithOptions(request: $_model.CreatePolardbxSupabaseInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePolardbxSupabaseInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dashboardPassword)) {
      query["DashboardPassword"] = request.dashboardPassword;
    }

    if (!$dara.isNull(request.dbInstanceDescription)) {
      query["DbInstanceDescription"] = request.dbInstanceDescription;
    }

    if (!$dara.isNull(request.dbPassword)) {
      query["DbPassword"] = request.dbPassword;
    }

    if (!$dara.isNull(request.nodeSpec)) {
      query["NodeSpec"] = request.nodeSpec;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tenantMode)) {
      query["TenantMode"] = request.tenantMode;
    }

    if (!$dara.isNull(request.usedTime)) {
      query["UsedTime"] = request.usedTime;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePolardbxSupabaseInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePolardbxSupabaseInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreatePolardbxSupabaseInstanceResponse({}));
  }

  /**
   * Creates a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreatePolardbxSupabaseInstanceRequest
   * @returns CreatePolardbxSupabaseInstanceResponse
   */
  async createPolardbxSupabaseInstance(request: $_model.CreatePolardbxSupabaseInstanceRequest): Promise<$_model.CreatePolardbxSupabaseInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPolardbxSupabaseInstanceWithOptions(request, runtime);
  }

  /**
   * Creates an Agent file service instance.
   * 
   * @remarks
   * Creates an Agent file service instance.
   * 
   * @param request - CreatePxfsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePxfsResponse
   */
  async createPxfsWithOptions(request: $_model.CreatePxfsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePxfsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.classCode)) {
      query["ClassCode"] = request.classCode;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeCount)) {
      query["NodeCount"] = request.nodeCount;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    if (!$dara.isNull(request.storageSize)) {
      query["StorageSize"] = request.storageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePxfs",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePxfsResponse>(await this.callApi(params, req, runtime), new $_model.CreatePxfsResponse({}));
  }

  /**
   * Creates an Agent file service instance.
   * 
   * @remarks
   * Creates an Agent file service instance.
   * 
   * @param request - CreatePxfsRequest
   * @returns CreatePxfsResponse
   */
  async createPxfs(request: $_model.CreatePxfsRequest): Promise<$_model.CreatePxfsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPxfsWithOptions(request, runtime);
  }

  /**
   * Issues an access token for the Agent file service.
   * 
   * @remarks
   * Issues an access token for the Agent file service.
   * 
   * @param request - CreatePxfsAccessTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePxfsAccessTokenResponse
   */
  async createPxfsAccessTokenWithOptions(request: $_model.CreatePxfsAccessTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePxfsAccessTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.identityName)) {
      query["IdentityName"] = request.identityName;
    }

    if (!$dara.isNull(request.label)) {
      query["Label"] = request.label;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.ttlSeconds)) {
      query["TtlSeconds"] = request.ttlSeconds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePxfsAccessToken",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePxfsAccessTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreatePxfsAccessTokenResponse({}));
  }

  /**
   * Issues an access token for the Agent file service.
   * 
   * @remarks
   * Issues an access token for the Agent file service.
   * 
   * @param request - CreatePxfsAccessTokenRequest
   * @returns CreatePxfsAccessTokenResponse
   */
  async createPxfsAccessToken(request: $_model.CreatePxfsAccessTokenRequest): Promise<$_model.CreatePxfsAccessTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPxfsAccessTokenWithOptions(request, runtime);
  }

  /**
   * Creates an Agent file service tenant.
   * 
   * @remarks
   * Creates an Agent file service tenant.
   * 
   * @param request - CreatePxfsTenantRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePxfsTenantResponse
   */
  async createPxfsTenantWithOptions(request: $_model.CreatePxfsTenantRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePxfsTenantResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.quotaBytes)) {
      query["QuotaBytes"] = request.quotaBytes;
    }

    if (!$dara.isNull(request.quotaFiles)) {
      query["QuotaFiles"] = request.quotaFiles;
    }

    if (!$dara.isNull(request.rateLimitRps)) {
      query["RateLimitRps"] = request.rateLimitRps;
    }

    if (!$dara.isNull(request.rateLimitWbps)) {
      query["RateLimitWbps"] = request.rateLimitWbps;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.tenantName)) {
      query["TenantName"] = request.tenantName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePxfsTenant",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePxfsTenantResponse>(await this.callApi(params, req, runtime), new $_model.CreatePxfsTenantResponse({}));
  }

  /**
   * Creates an Agent file service tenant.
   * 
   * @remarks
   * Creates an Agent file service tenant.
   * 
   * @param request - CreatePxfsTenantRequest
   * @returns CreatePxfsTenantResponse
   */
  async createPxfsTenant(request: $_model.CreatePxfsTenantRequest): Promise<$_model.CreatePxfsTenantResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPxfsTenantWithOptions(request, runtime);
  }

  /**
   * Creates a tenant identity for the Agent file service.
   * 
   * @remarks
   * Creates a tenant identity for the Agent file service.
   * 
   * @param request - CreatePxfsUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePxfsUserResponse
   */
  async createPxfsUserWithOptions(request: $_model.CreatePxfsUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePxfsUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.identityName)) {
      query["IdentityName"] = request.identityName;
    }

    if (!$dara.isNull(request.posixGid)) {
      query["PosixGid"] = request.posixGid;
    }

    if (!$dara.isNull(request.posixUid)) {
      query["PosixUid"] = request.posixUid;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.role)) {
      query["Role"] = request.role;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePxfsUser",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePxfsUserResponse>(await this.callApi(params, req, runtime), new $_model.CreatePxfsUserResponse({}));
  }

  /**
   * Creates a tenant identity for the Agent file service.
   * 
   * @remarks
   * Creates a tenant identity for the Agent file service.
   * 
   * @param request - CreatePxfsUserRequest
   * @returns CreatePxfsUserResponse
   */
  async createPxfsUser(request: $_model.CreatePxfsUserRequest): Promise<$_model.CreatePxfsUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPxfsUserWithOptions(request, runtime);
  }

  /**
   * Creates a PXFuse node.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreatePxfuseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePxfuseResponse
   */
  async createPxfuseWithOptions(request: $_model.CreatePxfuseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePxfuseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePxfuse",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePxfuseResponse>(await this.callApi(params, req, runtime), new $_model.CreatePxfuseResponse({}));
  }

  /**
   * Creates a PXFuse node.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreatePxfuseRequest
   * @returns CreatePxfuseResponse
   */
  async createPxfuse(request: $_model.CreatePxfuseRequest): Promise<$_model.CreatePxfuseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createPxfuseWithOptions(request, runtime);
  }

  /**
   * Performs a health check on the replication link during data migration.
   * 
   * @remarks
   * Initiates a diagnostic task for the replication link during the data synchronization phase to check for anomalies such as latency, interruption, and data inconsistency.
   * 
   * @param request - CreateRplInspectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRplInspectionTaskResponse
   */
  async createRplInspectionTaskWithOptions(request: $_model.CreateRplInspectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRplInspectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dstDb)) {
      query["DstDb"] = request.dstDb;
    }

    if (!$dara.isNull(request.dstPassword)) {
      query["DstPassword"] = request.dstPassword;
    }

    if (!$dara.isNull(request.dstResId)) {
      query["DstResId"] = request.dstResId;
    }

    if (!$dara.isNull(request.dstUserName)) {
      query["DstUserName"] = request.dstUserName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    if (!$dara.isNull(request.srcPassword)) {
      query["SrcPassword"] = request.srcPassword;
    }

    if (!$dara.isNull(request.srcUserName)) {
      query["SrcUserName"] = request.srcUserName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRplInspectionTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRplInspectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateRplInspectionTaskResponse({}));
  }

  /**
   * Performs a health check on the replication link during data migration.
   * 
   * @remarks
   * Initiates a diagnostic task for the replication link during the data synchronization phase to check for anomalies such as latency, interruption, and data inconsistency.
   * 
   * @param request - CreateRplInspectionTaskRequest
   * @returns CreateRplInspectionTaskResponse
   */
  async createRplInspectionTask(request: $_model.CreateRplInspectionTaskRequest): Promise<$_model.CreateRplInspectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRplInspectionTaskWithOptions(request, runtime);
  }

  /**
   * Creates an SQL statement evaluation task. This operation submits SQL statements for static analysis and risk assessment, and outputs execution risks and compatibility issues on the target database instance.
   * 
   * @param request - CreateSQLEvaluateTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSQLEvaluateTaskResponse
   */
  async createSQLEvaluateTaskWithOptions(request: $_model.CreateSQLEvaluateTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSQLEvaluateTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dstDb)) {
      query["DstDb"] = request.dstDb;
    }

    if (!$dara.isNull(request.dstPassword)) {
      query["DstPassword"] = request.dstPassword;
    }

    if (!$dara.isNull(request.dstResId)) {
      query["DstResId"] = request.dstResId;
    }

    if (!$dara.isNull(request.dstUserName)) {
      query["DstUserName"] = request.dstUserName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskDesc)) {
      query["SlinkTaskDesc"] = request.slinkTaskDesc;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    if (!$dara.isNull(request.srcDb)) {
      query["SrcDb"] = request.srcDb;
    }

    if (!$dara.isNull(request.srcPassword)) {
      query["SrcPassword"] = request.srcPassword;
    }

    if (!$dara.isNull(request.srcResId)) {
      query["SrcResId"] = request.srcResId;
    }

    if (!$dara.isNull(request.srcResType)) {
      query["SrcResType"] = request.srcResType;
    }

    if (!$dara.isNull(request.srcUserName)) {
      query["SrcUserName"] = request.srcUserName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSQLEvaluateTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSQLEvaluateTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateSQLEvaluateTaskResponse({}));
  }

  /**
   * Creates an SQL statement evaluation task. This operation submits SQL statements for static analysis and risk assessment, and outputs execution risks and compatibility issues on the target database instance.
   * 
   * @param request - CreateSQLEvaluateTaskRequest
   * @returns CreateSQLEvaluateTaskResponse
   */
  async createSQLEvaluateTask(request: $_model.CreateSQLEvaluateTaskRequest): Promise<$_model.CreateSQLEvaluateTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSQLEvaluateTaskWithOptions(request, runtime);
  }

  /**
   * Creates a service account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateServiceAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceAccountResponse
   */
  async createServiceAccountWithOptions(request: $_model.CreateServiceAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.serviceAccountType)) {
      query["ServiceAccountType"] = request.serviceAccountType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceAccountResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceAccountResponse({}));
  }

  /**
   * Creates a service account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - CreateServiceAccountRequest
   * @returns CreateServiceAccountResponse
   */
  async createServiceAccount(request: $_model.CreateServiceAccountRequest): Promise<$_model.CreateServiceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createServiceAccountWithOptions(request, runtime);
  }

  /**
   * Creates a resource storage pool.
   * 
   * @param request - CreateStoragePoolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStoragePoolResponse
   */
  async createStoragePoolWithOptions(request: $_model.CreateStoragePoolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStoragePoolResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.storagePoolDNList)) {
      query["StoragePoolDNList"] = request.storagePoolDNList;
    }

    if (!$dara.isNull(request.storagePoolName)) {
      query["StoragePoolName"] = request.storagePoolName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStoragePool",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStoragePoolResponse>(await this.callApi(params, req, runtime), new $_model.CreateStoragePoolResponse({}));
  }

  /**
   * Creates a resource storage pool.
   * 
   * @param request - CreateStoragePoolRequest
   * @returns CreateStoragePoolResponse
   */
  async createStoragePool(request: $_model.CreateStoragePoolRequest): Promise<$_model.CreateStoragePoolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStoragePoolWithOptions(request, runtime);
  }

  /**
   * Creates a database schema import task. This operation imports SQL script files or text content that contains DDL statements into a target database instance and automatically executes structured operations such as creating tables, indexes, views, and stored procedures.
   * 
   * @param request - CreateStructureImportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStructureImportTaskResponse
   */
  async createStructureImportTaskWithOptions(request: $_model.CreateStructureImportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStructureImportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["Config"] = request.config;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStructureImportTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStructureImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateStructureImportTaskResponse({}));
  }

  /**
   * Creates a database schema import task. This operation imports SQL script files or text content that contains DDL statements into a target database instance and automatically executes structured operations such as creating tables, indexes, views, and stored procedures.
   * 
   * @param request - CreateStructureImportTaskRequest
   * @returns CreateStructureImportTaskResponse
   */
  async createStructureImportTask(request: $_model.CreateStructureImportTaskRequest): Promise<$_model.CreateStructureImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStructureImportTaskWithOptions(request, runtime);
  }

  /**
   * Creates a custom endpoint.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateSubCNInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSubCNInstanceResponse
   */
  async createSubCNInstanceWithOptions(request: $_model.CreateSubCNInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSubCNInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.isAutoCreate)) {
      query["IsAutoCreate"] = request.isAutoCreate;
    }

    if (!$dara.isNull(request.readType)) {
      query["ReadType"] = request.readType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSubCNInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSubCNInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateSubCNInstanceResponse({}));
  }

  /**
   * Creates a custom endpoint.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateSubCNInstanceRequest
   * @returns CreateSubCNInstanceResponse
   */
  async createSubCNInstance(request: $_model.CreateSubCNInstanceRequest): Promise<$_model.CreateSubCNInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSubCNInstanceWithOptions(request, runtime);
  }

  /**
   * Enables the public endpoint for Supabase.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateSupabaseNetTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSupabaseNetTypeResponse
   */
  async createSupabaseNetTypeWithOptions(request: $_model.CreateSupabaseNetTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSupabaseNetTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionString)) {
      query["ConnectionString"] = request.connectionString;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSupabaseNetType",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSupabaseNetTypeResponse>(await this.callApi(params, req, runtime), new $_model.CreateSupabaseNetTypeResponse({}));
  }

  /**
   * Enables the public endpoint for Supabase.
   * 
   * @remarks
   * ***
   * 
   * @param request - CreateSupabaseNetTypeRequest
   * @returns CreateSupabaseNetTypeResponse
   */
  async createSupabaseNetType(request: $_model.CreateSupabaseNetTypeRequest): Promise<$_model.CreateSupabaseNetTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSupabaseNetTypeWithOptions(request, runtime);
  }

  /**
   * Creates a privileged user. Each instance can have only one privileged user.
   * 
   * @param request - CreateSuperAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSuperAccountResponse
   */
  async createSuperAccountWithOptions(request: $_model.CreateSuperAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSuperAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountDescription)) {
      query["AccountDescription"] = request.accountDescription;
    }

    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPassword)) {
      query["AccountPassword"] = request.accountPassword;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSuperAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSuperAccountResponse>(await this.callApi(params, req, runtime), new $_model.CreateSuperAccountResponse({}));
  }

  /**
   * Creates a privileged user. Each instance can have only one privileged user.
   * 
   * @param request - CreateSuperAccountRequest
   * @returns CreateSuperAccountResponse
   */
  async createSuperAccount(request: $_model.CreateSuperAccountRequest): Promise<$_model.CreateSuperAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSuperAccountWithOptions(request, runtime);
  }

  /**
   * Creates a conversion task to change a specific status or configuration of an instance.
   * 
   * @param request - CreateTransformOperationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTransformOperationResponse
   */
  async createTransformOperationWithOptions(request: $_model.CreateTransformOperationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTransformOperationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.operation)) {
      query["Operation"] = request.operation;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTransformOperation",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTransformOperationResponse>(await this.callApi(params, req, runtime), new $_model.CreateTransformOperationResponse({}));
  }

  /**
   * Creates a conversion task to change a specific status or configuration of an instance.
   * 
   * @param request - CreateTransformOperationRequest
   * @returns CreateTransformOperationResponse
   */
  async createTransformOperation(request: $_model.CreateTransformOperationRequest): Promise<$_model.CreateTransformOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createTransformOperationWithOptions(request, runtime);
  }

  /**
   * Calls the DeleteAccount operation to delete an account.
   * 
   * @param request - DeleteAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAccountResponse
   */
  async deleteAccountWithOptions(request: $_model.DeleteAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAccountResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAccountResponse({}));
  }

  /**
   * Calls the DeleteAccount operation to delete an account.
   * 
   * @param request - DeleteAccountRequest
   * @returns DeleteAccountResponse
   */
  async deleteAccount(request: $_model.DeleteAccountRequest): Promise<$_model.DeleteAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAccountWithOptions(request, runtime);
  }

  /**
   * Deletes the context service.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteContext0Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContext0Response
   */
  async deleteContext0WithOptions(request: $_model.DeleteContext0Request, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContext0Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContext0",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContext0Response>(await this.callApi(params, req, runtime), new $_model.DeleteContext0Response({}));
  }

  /**
   * Deletes the context service.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteContext0Request
   * @returns DeleteContext0Response
   */
  async deleteContext0(request: $_model.DeleteContext0Request): Promise<$_model.DeleteContext0Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteContext0WithOptions(request, runtime);
  }

  /**
   * Deletes ContextDB-X.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteContextDBRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextDBResponse
   */
  async deleteContextDBWithOptions(request: $_model.DeleteContextDBRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextDBResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContextDB",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextDBResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextDBResponse({}));
  }

  /**
   * Deletes ContextDB-X.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteContextDBRequest
   * @returns DeleteContextDBResponse
   */
  async deleteContextDB(request: $_model.DeleteContextDBRequest): Promise<$_model.DeleteContextDBResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteContextDBWithOptions(request, runtime);
  }

  /**
   * Deletes a custom endpoint domain name.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access through the domain name.
   * 
   * @param request - DeleteCustomEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomEndpointResponse
   */
  async deleteCustomEndpointWithOptions(request: $_model.DeleteCustomEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customEndpointId)) {
      query["CustomEndpointId"] = request.customEndpointId;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomEndpointResponse({}));
  }

  /**
   * Deletes a custom endpoint domain name.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access through the domain name.
   * 
   * @param request - DeleteCustomEndpointRequest
   * @returns DeleteCustomEndpointResponse
   */
  async deleteCustomEndpoint(request: $_model.DeleteCustomEndpointRequest): Promise<$_model.DeleteCustomEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomEndpointWithOptions(request, runtime);
  }

  /**
   * Calls the DeleteDB operation to delete a database.
   * 
   * @param request - DeleteDBRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDBResponse
   */
  async deleteDBWithOptions(request: $_model.DeleteDBRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDBResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDB",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDBResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDBResponse({}));
  }

  /**
   * Calls the DeleteDB operation to delete a database.
   * 
   * @param request - DeleteDBRequest
   * @returns DeleteDBResponse
   */
  async deleteDB(request: $_model.DeleteDBRequest): Promise<$_model.DeleteDBResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDBWithOptions(request, runtime);
  }

  /**
   * Deletes an instance.
   * 
   * @param request - DeleteDBInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDBInstanceResponse
   */
  async deleteDBInstanceWithOptions(request: $_model.DeleteDBInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDBInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDBInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDBInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDBInstanceResponse({}));
  }

  /**
   * Deletes an instance.
   * 
   * @param request - DeleteDBInstanceRequest
   * @returns DeleteDBInstanceResponse
   */
  async deleteDBInstance(request: $_model.DeleteDBInstanceRequest): Promise<$_model.DeleteDBInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDBInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes an assessment import task.
   * 
   * @remarks
   * Deletes a created assessment task and performs subsequent data import operations.
   * 
   * @param request - DeleteEvaluateAndImportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEvaluateAndImportTaskResponse
   */
  async deleteEvaluateAndImportTaskWithOptions(request: $_model.DeleteEvaluateAndImportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEvaluateAndImportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvaluateAndImportTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEvaluateAndImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEvaluateAndImportTaskResponse({}));
  }

  /**
   * Deletes an assessment import task.
   * 
   * @remarks
   * Deletes a created assessment task and performs subsequent data import operations.
   * 
   * @param request - DeleteEvaluateAndImportTaskRequest
   * @returns DeleteEvaluateAndImportTaskResponse
   */
  async deleteEvaluateAndImportTask(request: $_model.DeleteEvaluateAndImportTaskRequest): Promise<$_model.DeleteEvaluateAndImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEvaluateAndImportTaskWithOptions(request, runtime);
  }

  /**
   * Deletes a global database network (GDN) instance.
   * 
   * @param request - DeleteGdnInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGdnInstanceResponse
   */
  async deleteGdnInstanceWithOptions(request: $_model.DeleteGdnInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGdnInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gdnInstanceName)) {
      query["GdnInstanceName"] = request.gdnInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGdnInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGdnInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGdnInstanceResponse({}));
  }

  /**
   * Deletes a global database network (GDN) instance.
   * 
   * @param request - DeleteGdnInstanceRequest
   * @returns DeleteGdnInstanceResponse
   */
  async deleteGdnInstance(request: $_model.DeleteGdnInstanceRequest): Promise<$_model.DeleteGdnInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGdnInstanceWithOptions(request, runtime);
  }

  /**
   * Disables the memory engine.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteMem0Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMem0Response
   */
  async deleteMem0WithOptions(request: $_model.DeleteMem0Request, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMem0Response> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMem0",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMem0Response>(await this.callApi(params, req, runtime), new $_model.DeleteMem0Response({}));
  }

  /**
   * Disables the memory engine.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteMem0Request
   * @returns DeleteMem0Response
   */
  async deleteMem0(request: $_model.DeleteMem0Request): Promise<$_model.DeleteMem0Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMem0WithOptions(request, runtime);
  }

  /**
   * Releases a PolarDB-X Search instance.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteOpenSearchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOpenSearchResponse
   */
  async deleteOpenSearchWithOptions(request: $_model.DeleteOpenSearchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOpenSearchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOpenSearch",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOpenSearchResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOpenSearchResponse({}));
  }

  /**
   * Releases a PolarDB-X Search instance.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeleteOpenSearchRequest
   * @returns DeleteOpenSearchResponse
   */
  async deleteOpenSearch(request: $_model.DeleteOpenSearchRequest): Promise<$_model.DeleteOpenSearchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteOpenSearchWithOptions(request, runtime);
  }

  /**
   * Deletes a PolarDB-X Search instance account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DeleteOpenSearchAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOpenSearchAccountResponse
   */
  async deleteOpenSearchAccountWithOptions(request: $_model.DeleteOpenSearchAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOpenSearchAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOpenSearchAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOpenSearchAccountResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOpenSearchAccountResponse({}));
  }

  /**
   * Deletes a PolarDB-X Search instance account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DeleteOpenSearchAccountRequest
   * @returns DeleteOpenSearchAccountResponse
   */
  async deleteOpenSearchAccount(request: $_model.DeleteOpenSearchAccountRequest): Promise<$_model.DeleteOpenSearchAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteOpenSearchAccountWithOptions(request, runtime);
  }

  /**
   * Deletes a PolarDB-X Search whitelist group.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can use this URL to download the backup file. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DeleteOpenSearchWhitelistGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOpenSearchWhitelistGroupResponse
   */
  async deleteOpenSearchWhitelistGroupWithOptions(request: $_model.DeleteOpenSearchWhitelistGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOpenSearchWhitelistGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOpenSearchWhitelistGroup",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOpenSearchWhitelistGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOpenSearchWhitelistGroupResponse({}));
  }

  /**
   * Deletes a PolarDB-X Search whitelist group.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can use this URL to download the backup file. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DeleteOpenSearchWhitelistGroupRequest
   * @returns DeleteOpenSearchWhitelistGroupResponse
   */
  async deleteOpenSearchWhitelistGroup(request: $_model.DeleteOpenSearchWhitelistGroupRequest): Promise<$_model.DeleteOpenSearchWhitelistGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteOpenSearchWhitelistGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - DeletePolardbxSupabaseInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePolardbxSupabaseInstanceResponse
   */
  async deletePolardbxSupabaseInstanceWithOptions(request: $_model.DeletePolardbxSupabaseInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePolardbxSupabaseInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePolardbxSupabaseInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePolardbxSupabaseInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeletePolardbxSupabaseInstanceResponse({}));
  }

  /**
   * Deletes a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - DeletePolardbxSupabaseInstanceRequest
   * @returns DeletePolardbxSupabaseInstanceResponse
   */
  async deletePolardbxSupabaseInstance(request: $_model.DeletePolardbxSupabaseInstanceRequest): Promise<$_model.DeletePolardbxSupabaseInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePolardbxSupabaseInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes an Agent file service instance.
   * 
   * @remarks
   * Deletes an Agent file service instance.
   * 
   * @param request - DeletePxfsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePxfsResponse
   */
  async deletePxfsWithOptions(request: $_model.DeletePxfsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePxfsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePxfs",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePxfsResponse>(await this.callApi(params, req, runtime), new $_model.DeletePxfsResponse({}));
  }

  /**
   * Deletes an Agent file service instance.
   * 
   * @remarks
   * Deletes an Agent file service instance.
   * 
   * @param request - DeletePxfsRequest
   * @returns DeletePxfsResponse
   */
  async deletePxfs(request: $_model.DeletePxfsRequest): Promise<$_model.DeletePxfsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePxfsWithOptions(request, runtime);
  }

  /**
   * Deletes the tenant identity for the Agent file service.
   * 
   * @remarks
   * Deletes the tenant identity for the Agent file service.
   * 
   * @param request - DeletePxfsUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePxfsUserResponse
   */
  async deletePxfsUserWithOptions(request: $_model.DeletePxfsUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePxfsUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.identityName)) {
      query["IdentityName"] = request.identityName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePxfsUser",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePxfsUserResponse>(await this.callApi(params, req, runtime), new $_model.DeletePxfsUserResponse({}));
  }

  /**
   * Deletes the tenant identity for the Agent file service.
   * 
   * @remarks
   * Deletes the tenant identity for the Agent file service.
   * 
   * @param request - DeletePxfsUserRequest
   * @returns DeletePxfsUserResponse
   */
  async deletePxfsUser(request: $_model.DeletePxfsUserRequest): Promise<$_model.DeletePxfsUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePxfsUserWithOptions(request, runtime);
  }

  /**
   * Deletes a PXFuse node.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeletePxfuseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePxfuseResponse
   */
  async deletePxfuseWithOptions(request: $_model.DeletePxfuseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePxfuseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePxfuse",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePxfuseResponse>(await this.callApi(params, req, runtime), new $_model.DeletePxfuseResponse({}));
  }

  /**
   * Deletes a PXFuse node.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - DeletePxfuseRequest
   * @returns DeletePxfuseResponse
   */
  async deletePxfuse(request: $_model.DeletePxfuseRequest): Promise<$_model.DeletePxfuseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePxfuseWithOptions(request, runtime);
  }

  /**
   * Deletes a service account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DeleteServiceAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceAccountResponse
   */
  async deleteServiceAccountWithOptions(request: $_model.DeleteServiceAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.serviceAccountType)) {
      query["ServiceAccountType"] = request.serviceAccountType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceAccountResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceAccountResponse({}));
  }

  /**
   * Deletes a service account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DeleteServiceAccountRequest
   * @returns DeleteServiceAccountResponse
   */
  async deleteServiceAccount(request: $_model.DeleteServiceAccountRequest): Promise<$_model.DeleteServiceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteServiceAccountWithOptions(request, runtime);
  }

  /**
   * Deletes a custom address.
   * 
   * @remarks
   * ***
   * 
   * @param request - DeleteSubCNInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSubCNInstanceResponse
   */
  async deleteSubCNInstanceWithOptions(request: $_model.DeleteSubCNInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSubCNInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceClusterName)) {
      query["InstanceClusterName"] = request.instanceClusterName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSubCNInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSubCNInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSubCNInstanceResponse({}));
  }

  /**
   * Deletes a custom address.
   * 
   * @remarks
   * ***
   * 
   * @param request - DeleteSubCNInstanceRequest
   * @returns DeleteSubCNInstanceResponse
   */
  async deleteSubCNInstance(request: $_model.DeleteSubCNInstanceRequest): Promise<$_model.DeleteSubCNInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSubCNInstanceWithOptions(request, runtime);
  }

  /**
   * Releases the public endpoint of a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - DeleteSupabaseNetTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSupabaseNetTypeResponse
   */
  async deleteSupabaseNetTypeWithOptions(request: $_model.DeleteSupabaseNetTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSupabaseNetTypeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSupabaseNetType",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSupabaseNetTypeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSupabaseNetTypeResponse({}));
  }

  /**
   * Releases the public endpoint of a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - DeleteSupabaseNetTypeRequest
   * @returns DeleteSupabaseNetTypeResponse
   */
  async deleteSupabaseNetType(request: $_model.DeleteSupabaseNetTypeRequest): Promise<$_model.DeleteSupabaseNetTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSupabaseNetTypeWithOptions(request, runtime);
  }

  /**
   * Queries the list of accounts.
   * 
   * @param request - DescribeAccountListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccountListResponse
   */
  async describeAccountListWithOptions(request: $_model.DescribeAccountListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccountListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountType)) {
      query["AccountType"] = request.accountType;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccountList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccountListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccountListResponse({}));
  }

  /**
   * Queries the list of accounts.
   * 
   * @param request - DescribeAccountListRequest
   * @returns DescribeAccountListResponse
   */
  async describeAccountList(request: $_model.DescribeAccountListRequest): Promise<$_model.DescribeAccountListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccountListWithOptions(request, runtime);
  }

  /**
   * Queries the O&M window configuration.
   * 
   * @param request - DescribeActiveOperationMaintainConfRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeActiveOperationMaintainConfResponse
   */
  async describeActiveOperationMaintainConfWithOptions(request: $_model.DescribeActiveOperationMaintainConfRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeActiveOperationMaintainConfResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeActiveOperationMaintainConf",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeActiveOperationMaintainConfResponse>(await this.callApi(params, req, runtime), new $_model.DescribeActiveOperationMaintainConfResponse({}));
  }

  /**
   * Queries the O&M window configuration.
   * 
   * @param request - DescribeActiveOperationMaintainConfRequest
   * @returns DescribeActiveOperationMaintainConfResponse
   */
  async describeActiveOperationMaintainConf(request: $_model.DescribeActiveOperationMaintainConfRequest): Promise<$_model.DescribeActiveOperationMaintainConfResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeActiveOperationMaintainConfWithOptions(request, runtime);
  }

  /**
   * Retrieves the total number of O&M events.
   * 
   * @param request - DescribeActiveOperationTaskCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeActiveOperationTaskCountResponse
   */
  async describeActiveOperationTaskCountWithOptions(request: $_model.DescribeActiveOperationTaskCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeActiveOperationTaskCountResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeActiveOperationTaskCount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeActiveOperationTaskCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeActiveOperationTaskCountResponse({}));
  }

  /**
   * Retrieves the total number of O&M events.
   * 
   * @param request - DescribeActiveOperationTaskCountRequest
   * @returns DescribeActiveOperationTaskCountResponse
   */
  async describeActiveOperationTaskCount(request: $_model.DescribeActiveOperationTaskCountRequest): Promise<$_model.DescribeActiveOperationTaskCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeActiveOperationTaskCountWithOptions(request, runtime);
  }

  /**
   * Queries O&M events.
   * 
   * @param request - DescribeActiveOperationTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeActiveOperationTasksResponse
   */
  async describeActiveOperationTasksWithOptions(request: $_model.DescribeActiveOperationTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeActiveOperationTasksResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeActiveOperationTasks",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeActiveOperationTasksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeActiveOperationTasksResponse({}));
  }

  /**
   * Queries O&M events.
   * 
   * @param request - DescribeActiveOperationTasksRequest
   * @returns DescribeActiveOperationTasksResponse
   */
  async describeActiveOperationTasks(request: $_model.DescribeActiveOperationTasksRequest): Promise<$_model.DescribeActiveOperationTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeActiveOperationTasksWithOptions(request, runtime);
  }

  /**
   * Lists cold storage tables.
   * 
   * @param request - DescribeArchiveTableListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeArchiveTableListResponse
   */
  async describeArchiveTableListWithOptions(request: $_model.DescribeArchiveTableListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeArchiveTableListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.schemaName)) {
      query["SchemaName"] = request.schemaName;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.tableName)) {
      query["TableName"] = request.tableName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeArchiveTableList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeArchiveTableListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeArchiveTableListResponse({}));
  }

  /**
   * Lists cold storage tables.
   * 
   * @param request - DescribeArchiveTableListRequest
   * @returns DescribeArchiveTableListResponse
   */
  async describeArchiveTableList(request: $_model.DescribeArchiveTableListRequest): Promise<$_model.DescribeArchiveTableListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeArchiveTableListWithOptions(request, runtime);
  }

  /**
   * Queries the list of zones that support cross-region operations, typically used for multi-region deployment or data replication scenarios.
   * 
   * @param request - DescribeAvailableCrossRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAvailableCrossRegionsResponse
   */
  async describeAvailableCrossRegionsWithOptions(request: $_model.DescribeAvailableCrossRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAvailableCrossRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAvailableCrossRegions",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAvailableCrossRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAvailableCrossRegionsResponse({}));
  }

  /**
   * Queries the list of zones that support cross-region operations, typically used for multi-region deployment or data replication scenarios.
   * 
   * @param request - DescribeAvailableCrossRegionsRequest
   * @returns DescribeAvailableCrossRegionsResponse
   */
  async describeAvailableCrossRegions(request: $_model.DescribeAvailableCrossRegionsRequest): Promise<$_model.DescribeAvailableCrossRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAvailableCrossRegionsWithOptions(request, runtime);
  }

  /**
   * Queries the backup settings of an instance.
   * 
   * @param request - DescribeBackupPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBackupPolicyResponse
   */
  async describeBackupPolicyWithOptions(request: $_model.DescribeBackupPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBackupPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBackupPolicy",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBackupPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBackupPolicyResponse({}));
  }

  /**
   * Queries the backup settings of an instance.
   * 
   * @param request - DescribeBackupPolicyRequest
   * @returns DescribeBackupPolicyResponse
   */
  async describeBackupPolicy(request: $_model.DescribeBackupPolicyRequest): Promise<$_model.DescribeBackupPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBackupPolicyWithOptions(request, runtime);
  }

  /**
   * Queries the details of a backup set.
   * 
   * @param request - DescribeBackupSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBackupSetResponse
   */
  async describeBackupSetWithOptions(request: $_model.DescribeBackupSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBackupSetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backupSetId)) {
      query["BackupSetId"] = request.backupSetId;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.destCrossRegion)) {
      query["DestCrossRegion"] = request.destCrossRegion;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBackupSet",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBackupSetResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBackupSetResponse({}));
  }

  /**
   * Queries the details of a backup set.
   * 
   * @param request - DescribeBackupSetRequest
   * @returns DescribeBackupSetResponse
   */
  async describeBackupSet(request: $_model.DescribeBackupSetRequest): Promise<$_model.DescribeBackupSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBackupSetWithOptions(request, runtime);
  }

  /**
   * Queries the list of backup sets.
   * 
   * @param request - DescribeBackupSetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBackupSetListResponse
   */
  async describeBackupSetListWithOptions(request: $_model.DescribeBackupSetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBackupSetListResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBackupSetList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBackupSetListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBackupSetListResponse({}));
  }

  /**
   * Queries the list of backup sets.
   * 
   * @param request - DescribeBackupSetListRequest
   * @returns DescribeBackupSetListResponse
   */
  async describeBackupSetList(request: $_model.DescribeBackupSetListRequest): Promise<$_model.DescribeBackupSetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBackupSetListWithOptions(request, runtime);
  }

  /**
   * Queries binary logs.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeBinaryLogListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeBinaryLogListResponse
   */
  async describeBinaryLogListWithOptions(request: $_model.DescribeBinaryLogListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeBinaryLogListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeBinaryLogList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeBinaryLogListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeBinaryLogListResponse({}));
  }

  /**
   * Queries binary logs.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeBinaryLogListRequest
   * @returns DescribeBinaryLogListResponse
   */
  async describeBinaryLogList(request: $_model.DescribeBinaryLogListRequest): Promise<$_model.DescribeBinaryLogListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeBinaryLogListWithOptions(request, runtime);
  }

  /**
   * Queries the list of instance specifications.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all logs log record end time is after the query start time and log record start time is before the query end time.
   * - When DownloadLink is not NULL, you can download the backup file from this URL. The URL is valid for 2 days after it is generated. Download the file before the expiration time.
   * 
   * @param request - DescribeCdcClassListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCdcClassListResponse
   */
  async describeCdcClassListWithOptions(request: $_model.DescribeCdcClassListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCdcClassListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCdcClassList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCdcClassListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCdcClassListResponse({}));
  }

  /**
   * Queries the list of instance specifications.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all logs log record end time is after the query start time and log record start time is before the query end time.
   * - When DownloadLink is not NULL, you can download the backup file from this URL. The URL is valid for 2 days after it is generated. Download the file before the expiration time.
   * 
   * @param request - DescribeCdcClassListRequest
   * @returns DescribeCdcClassListResponse
   */
  async describeCdcClassList(request: $_model.DescribeCdcClassListRequest): Promise<$_model.DescribeCdcClassListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCdcClassListWithOptions(request, runtime);
  }

  /**
   * Queries the CDC information.
   * 
   * @param request - DescribeCdcInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCdcInfoResponse
   */
  async describeCdcInfoWithOptions(request: $_model.DescribeCdcInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCdcInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCdcInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCdcInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCdcInfoResponse({}));
  }

  /**
   * Queries the CDC information.
   * 
   * @param request - DescribeCdcInfoRequest
   * @returns DescribeCdcInfoResponse
   */
  async describeCdcInfo(request: $_model.DescribeCdcInfoRequest): Promise<$_model.DescribeCdcInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCdcInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of CDC versions.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeCdcVersionListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCdcVersionListResponse
   */
  async describeCdcVersionListWithOptions(request: $_model.DescribeCdcVersionListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCdcVersionListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCdcVersionList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCdcVersionListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCdcVersionListResponse({}));
  }

  /**
   * Queries the list of CDC versions.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeCdcVersionListRequest
   * @returns DescribeCdcVersionListResponse
   */
  async describeCdcVersionList(request: $_model.DescribeCdcVersionListRequest): Promise<$_model.DescribeCdcVersionListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCdcVersionListWithOptions(request, runtime);
  }

  /**
   * Invokes the DescribeCharacterSet operation to query the character set types supported by the database on the target instance.
   * 
   * @param request - DescribeCharacterSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCharacterSetResponse
   */
  async describeCharacterSetWithOptions(request: $_model.DescribeCharacterSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCharacterSetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCharacterSet",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCharacterSetResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCharacterSetResponse({}));
  }

  /**
   * Invokes the DescribeCharacterSet operation to query the character set types supported by the database on the target instance.
   * 
   * @param request - DescribeCharacterSetRequest
   * @returns DescribeCharacterSetResponse
   */
  async describeCharacterSet(request: $_model.DescribeCharacterSetRequest): Promise<$_model.DescribeCharacterSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCharacterSetWithOptions(request, runtime);
  }

  /**
   * Queries the basic information of cold storage.
   * 
   * @param request - DescribeColdDataBasicInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeColdDataBasicInfoResponse
   */
  async describeColdDataBasicInfoWithOptions(request: $_model.DescribeColdDataBasicInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeColdDataBasicInfoResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeColdDataBasicInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeColdDataBasicInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeColdDataBasicInfoResponse({}));
  }

  /**
   * Queries the basic information of cold storage.
   * 
   * @param request - DescribeColdDataBasicInfoRequest
   * @returns DescribeColdDataBasicInfoResponse
   */
  async describeColdDataBasicInfo(request: $_model.DescribeColdDataBasicInfoRequest): Promise<$_model.DescribeColdDataBasicInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeColdDataBasicInfoWithOptions(request, runtime);
  }

  /**
   * Queries the column store specifications of an instance.
   * 
   * @param request - DescribeColumnarClassListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeColumnarClassListResponse
   */
  async describeColumnarClassListWithOptions(request: $_model.DescribeColumnarClassListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeColumnarClassListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeColumnarClassList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeColumnarClassListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeColumnarClassListResponse({}));
  }

  /**
   * Queries the column store specifications of an instance.
   * 
   * @param request - DescribeColumnarClassListRequest
   * @returns DescribeColumnarClassListResponse
   */
  async describeColumnarClassList(request: $_model.DescribeColumnarClassListRequest): Promise<$_model.DescribeColumnarClassListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeColumnarClassListWithOptions(request, runtime);
  }

  /**
   * Queries column store information.
   * 
   * @param request - DescribeColumnarInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeColumnarInfoResponse
   */
  async describeColumnarInfoWithOptions(request: $_model.DescribeColumnarInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeColumnarInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeColumnarInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeColumnarInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeColumnarInfoResponse({}));
  }

  /**
   * Queries column store information.
   * 
   * @param request - DescribeColumnarInfoRequest
   * @returns DescribeColumnarInfoResponse
   */
  async describeColumnarInfo(request: $_model.DescribeColumnarInfoRequest): Promise<$_model.DescribeColumnarInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeColumnarInfoWithOptions(request, runtime);
  }

  /**
   * Queries the column store version information.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for 2 days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeColumnarVersionListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeColumnarVersionListResponse
   */
  async describeColumnarVersionListWithOptions(request: $_model.DescribeColumnarVersionListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeColumnarVersionListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeColumnarVersionList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeColumnarVersionListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeColumnarVersionListResponse({}));
  }

  /**
   * Queries the column store version information.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for 2 days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeColumnarVersionListRequest
   * @returns DescribeColumnarVersionListResponse
   */
  async describeColumnarVersionList(request: $_model.DescribeColumnarVersionListRequest): Promise<$_model.DescribeColumnarVersionListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeColumnarVersionListWithOptions(request, runtime);
  }

  /**
   * Retrieves the property information of a specified component, including the property name and type.
   * 
   * @param request - DescribeComponentPropetiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeComponentPropetiesResponse
   */
  async describeComponentPropetiesWithOptions(request: $_model.DescribeComponentPropetiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeComponentPropetiesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.commodityCode)) {
      query["CommodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.componentName)) {
      query["ComponentName"] = request.componentName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.storageType)) {
      query["StorageType"] = request.storageType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeComponentPropeties",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeComponentPropetiesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeComponentPropetiesResponse({}));
  }

  /**
   * Retrieves the property information of a specified component, including the property name and type.
   * 
   * @param request - DescribeComponentPropetiesRequest
   * @returns DescribeComponentPropetiesResponse
   */
  async describeComponentPropeties(request: $_model.DescribeComponentPropetiesRequest): Promise<$_model.DescribeComponentPropetiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeComponentPropetiesWithOptions(request, runtime);
  }

  /**
   * Queries the management credentials of the context service.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContext0ConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContext0ConfigResponse
   */
  async describeContext0ConfigWithOptions(request: $_model.DescribeContext0ConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContext0ConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContext0Config",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContext0ConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContext0ConfigResponse({}));
  }

  /**
   * Queries the management credentials of the context service.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContext0ConfigRequest
   * @returns DescribeContext0ConfigResponse
   */
  async describeContext0Config(request: $_model.DescribeContext0ConfigRequest): Promise<$_model.DescribeContext0ConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContext0ConfigWithOptions(request, runtime);
  }

  /**
   * Queries the details of context service instances.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data delivery. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContext0InfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContext0InfoResponse
   */
  async describeContext0InfoWithOptions(request: $_model.DescribeContext0InfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContext0InfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContext0Info",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContext0InfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContext0InfoResponse({}));
  }

  /**
   * Queries the details of context service instances.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data delivery. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContext0InfoRequest
   * @returns DescribeContext0InfoResponse
   */
  async describeContext0Info(request: $_model.DescribeContext0InfoRequest): Promise<$_model.DescribeContext0InfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContext0InfoWithOptions(request, runtime);
  }

  /**
   * Queries the context service whitelist.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data processing, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContext0SecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContext0SecurityIpsResponse
   */
  async describeContext0SecurityIpsWithOptions(request: $_model.DescribeContext0SecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContext0SecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContext0SecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContext0SecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContext0SecurityIpsResponse({}));
  }

  /**
   * Queries the context service whitelist.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data processing, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContext0SecurityIpsRequest
   * @returns DescribeContext0SecurityIpsResponse
   */
  async describeContext0SecurityIps(request: $_model.DescribeContext0SecurityIpsRequest): Promise<$_model.DescribeContext0SecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContext0SecurityIpsWithOptions(request, runtime);
  }

  /**
   * Queries the management credentials of ContextDB-X.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContextDBConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContextDBConfigResponse
   */
  async describeContextDBConfigWithOptions(request: $_model.DescribeContextDBConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContextDBConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContextDBConfig",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContextDBConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContextDBConfigResponse({}));
  }

  /**
   * Queries the management credentials of ContextDB-X.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContextDBConfigRequest
   * @returns DescribeContextDBConfigResponse
   */
  async describeContextDBConfig(request: $_model.DescribeContextDBConfigRequest): Promise<$_model.DescribeContextDBConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContextDBConfigWithOptions(request, runtime);
  }

  /**
   * Queries the information of ContextDB-X instances.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContextDBInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContextDBInfoResponse
   */
  async describeContextDBInfoWithOptions(request: $_model.DescribeContextDBInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContextDBInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContextDBInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContextDBInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContextDBInfoResponse({}));
  }

  /**
   * Queries the information of ContextDB-X instances.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContextDBInfoRequest
   * @returns DescribeContextDBInfoResponse
   */
  async describeContextDBInfo(request: $_model.DescribeContextDBInfoRequest): Promise<$_model.DescribeContextDBInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContextDBInfoWithOptions(request, runtime);
  }

  /**
   * Queries the ContextDB-X whitelist.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data delivery. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContextDBSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContextDBSecurityIpsResponse
   */
  async describeContextDBSecurityIpsWithOptions(request: $_model.DescribeContextDBSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContextDBSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContextDBSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContextDBSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContextDBSecurityIpsResponse({}));
  }

  /**
   * Queries the ContextDB-X whitelist.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data delivery. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeContextDBSecurityIpsRequest
   * @returns DescribeContextDBSecurityIpsResponse
   */
  async describeContextDBSecurityIps(request: $_model.DescribeContextDBSecurityIpsRequest): Promise<$_model.DescribeContextDBSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContextDBSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Queries the list of custom endpoints.
   * 
   * @remarks
   * Retrieves the list of custom endpoints configured by users to facilitate the management and viewing of private connections or VPC endpoint service settings.
   * 
   * @param request - DescribeCustomEndpointListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomEndpointListResponse
   */
  async describeCustomEndpointListWithOptions(request: $_model.DescribeCustomEndpointListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomEndpointListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.checkDeleteCN)) {
      query["CheckDeleteCN"] = request.checkDeleteCN;
    }

    if (!$dara.isNull(request.customEndpointIds)) {
      query["CustomEndpointIds"] = request.customEndpointIds;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomEndpointList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomEndpointListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomEndpointListResponse({}));
  }

  /**
   * Queries the list of custom endpoints.
   * 
   * @remarks
   * Retrieves the list of custom endpoints configured by users to facilitate the management and viewing of private connections or VPC endpoint service settings.
   * 
   * @param request - DescribeCustomEndpointListRequest
   * @returns DescribeCustomEndpointListResponse
   */
  async describeCustomEndpointList(request: $_model.DescribeCustomEndpointListRequest): Promise<$_model.DescribeCustomEndpointListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomEndpointListWithOptions(request, runtime);
  }

  /**
   * Queries the attributes of an instance.
   * 
   * @remarks
   * This operation retrieves the list of custom endpoints configured by the user to facilitate the management and viewing of PrivateLink or VPC endpoint service settings.
   * 
   * @param request - DescribeDBInstanceAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceAttributeResponse
   */
  async describeDBInstanceAttributeWithOptions(request: $_model.DescribeDBInstanceAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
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
      action: "DescribeDBInstanceAttribute",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceAttributeResponse({}));
  }

  /**
   * Queries the attributes of an instance.
   * 
   * @remarks
   * This operation retrieves the list of custom endpoints configured by the user to facilitate the management and viewing of PrivateLink or VPC endpoint service settings.
   * 
   * @param request - DescribeDBInstanceAttributeRequest
   * @returns DescribeDBInstanceAttributeResponse
   */
  async describeDBInstanceAttribute(request: $_model.DescribeDBInstanceAttributeRequest): Promise<$_model.DescribeDBInstanceAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the configuration parameters of an instance.
   * 
   * @param request - DescribeDBInstanceConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceConfigResponse
   */
  async describeDBInstanceConfigWithOptions(request: $_model.DescribeDBInstanceConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.configName)) {
      query["ConfigName"] = request.configName;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceConfig",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceConfigResponse({}));
  }

  /**
   * Queries the configuration parameters of an instance.
   * 
   * @param request - DescribeDBInstanceConfigRequest
   * @returns DescribeDBInstanceConfigResponse
   */
  async describeDBInstanceConfig(request: $_model.DescribeDBInstanceConfigRequest): Promise<$_model.DescribeDBInstanceConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceConfigWithOptions(request, runtime);
  }

  /**
   * Queries custom endpoints.
   * 
   * @remarks
   * Retrieves a list of custom endpoints configured by the user to facilitate the management and viewing of private connections or VPC endpoint services.
   * 
   * @param request - DescribeDBInstanceEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceEndpointResponse
   */
  async describeDBInstanceEndpointWithOptions(request: $_model.DescribeDBInstanceEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceEndpointResponse({}));
  }

  /**
   * Queries custom endpoints.
   * 
   * @remarks
   * Retrieves a list of custom endpoints configured by the user to facilitate the management and viewing of private connections or VPC endpoint services.
   * 
   * @param request - DescribeDBInstanceEndpointRequest
   * @returns DescribeDBInstanceEndpointResponse
   */
  async describeDBInstanceEndpoint(request: $_model.DescribeDBInstanceEndpointRequest): Promise<$_model.DescribeDBInstanceEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceEndpointWithOptions(request, runtime);
  }

  /**
   * Queries the high availability (HA) information of an instance.
   * 
   * @param request - DescribeDBInstanceHARequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceHAResponse
   */
  async describeDBInstanceHAWithOptions(request: $_model.DescribeDBInstanceHARequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceHAResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceHA",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceHAResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceHAResponse({}));
  }

  /**
   * Queries the high availability (HA) information of an instance.
   * 
   * @param request - DescribeDBInstanceHARequest
   * @returns DescribeDBInstanceHAResponse
   */
  async describeDBInstanceHA(request: $_model.DescribeDBInstanceHARequest): Promise<$_model.DescribeDBInstanceHAResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceHAWithOptions(request, runtime);
  }

  /**
   * Retrieves SSL information.
   * 
   * @param request - DescribeDBInstanceSSLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceSSLResponse
   */
  async describeDBInstanceSSLWithOptions(request: $_model.DescribeDBInstanceSSLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceSSLResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceSSL",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceSSLResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceSSLResponse({}));
  }

  /**
   * Retrieves SSL information.
   * 
   * @param request - DescribeDBInstanceSSLRequest
   * @returns DescribeDBInstanceSSLResponse
   */
  async describeDBInstanceSSL(request: $_model.DescribeDBInstanceSSLRequest): Promise<$_model.DescribeDBInstanceSSLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceSSLWithOptions(request, runtime);
  }

  /**
   * Retrieves the TDE details of an instance.
   * 
   * @param request - DescribeDBInstanceTDERequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceTDEResponse
   */
  async describeDBInstanceTDEWithOptions(request: $_model.DescribeDBInstanceTDERequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceTDEResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceTDE",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceTDEResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceTDEResponse({}));
  }

  /**
   * Retrieves the TDE details of an instance.
   * 
   * @param request - DescribeDBInstanceTDERequest
   * @returns DescribeDBInstanceTDEResponse
   */
  async describeDBInstanceTDE(request: $_model.DescribeDBInstanceTDERequest): Promise<$_model.DescribeDBInstanceTDEResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceTDEWithOptions(request, runtime);
  }

  /**
   * Queries the topology information of an instance.
   * 
   * @param request - DescribeDBInstanceTopologyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceTopologyResponse
   */
  async describeDBInstanceTopologyWithOptions(request: $_model.DescribeDBInstanceTopologyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceTopologyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.minuteSimple)) {
      query["MinuteSimple"] = request.minuteSimple;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceTopology",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceTopologyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceTopologyResponse({}));
  }

  /**
   * Queries the topology information of an instance.
   * 
   * @param request - DescribeDBInstanceTopologyRequest
   * @returns DescribeDBInstanceTopologyResponse
   */
  async describeDBInstanceTopology(request: $_model.DescribeDBInstanceTopologyRequest): Promise<$_model.DescribeDBInstanceTopologyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceTopologyWithOptions(request, runtime);
  }

  /**
   * Queries the basic information of an instance based on its endpoint.
   * 
   * @param request - DescribeDBInstanceViaEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstanceViaEndpointResponse
   */
  async describeDBInstanceViaEndpointWithOptions(request: $_model.DescribeDBInstanceViaEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstanceViaEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpoint)) {
      query["Endpoint"] = request.endpoint;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstanceViaEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstanceViaEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstanceViaEndpointResponse({}));
  }

  /**
   * Queries the basic information of an instance based on its endpoint.
   * 
   * @param request - DescribeDBInstanceViaEndpointRequest
   * @returns DescribeDBInstanceViaEndpointResponse
   */
  async describeDBInstanceViaEndpoint(request: $_model.DescribeDBInstanceViaEndpointRequest): Promise<$_model.DescribeDBInstanceViaEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstanceViaEndpointWithOptions(request, runtime);
  }

  /**
   * Queries a list of instances.
   * 
   * @param request - DescribeDBInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBInstancesResponse
   */
  async describeDBInstancesWithOptions(request: $_model.DescribeDBInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dbVersion)) {
      query["DbVersion"] = request.dbVersion;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.mustHasCdc)) {
      query["MustHasCdc"] = request.mustHasCdc;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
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

    if (!$dara.isNull(request.series)) {
      query["Series"] = request.series;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBInstances",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBInstancesResponse({}));
  }

  /**
   * Queries a list of instances.
   * 
   * @param request - DescribeDBInstancesRequest
   * @returns DescribeDBInstancesResponse
   */
  async describeDBInstances(request: $_model.DescribeDBInstancesRequest): Promise<$_model.DescribeDBInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the performance data of an instance.
   * 
   * @remarks
   * Note: 
   * - The **endpoint** for this operation is different from other operations. Use **polardbx.aliyuncs.com** for the Chinese mainland and Singapore regions, and use **polardbx.{region id}.aliyunc.com** for other regions.
   * - If a "service unavailable" error occurs when debugging this API operation, check whether the **endpoint** is correct. You can switch the **service address** to **Dubai** or **India** to change the **endpoint** to **polardbx.aliyuncs.com**.
   * 
   * @param request - DescribeDBNodePerformanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDBNodePerformanceResponse
   */
  async describeDBNodePerformanceWithOptions(request: $_model.DescribeDBNodePerformanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDBNodePerformanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.characterType)) {
      query["CharacterType"] = request.characterType;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.DBNodeIds)) {
      query["DBNodeIds"] = request.DBNodeIds;
    }

    if (!$dara.isNull(request.DBNodeRole)) {
      query["DBNodeRole"] = request.DBNodeRole;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.key)) {
      query["Key"] = request.key;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDBNodePerformance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDBNodePerformanceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDBNodePerformanceResponse({}));
  }

  /**
   * Queries the performance data of an instance.
   * 
   * @remarks
   * Note: 
   * - The **endpoint** for this operation is different from other operations. Use **polardbx.aliyuncs.com** for the Chinese mainland and Singapore regions, and use **polardbx.{region id}.aliyunc.com** for other regions.
   * - If a "service unavailable" error occurs when debugging this API operation, check whether the **endpoint** is correct. You can switch the **service address** to **Dubai** or **India** to change the **endpoint** to **polardbx.aliyuncs.com**.
   * 
   * @param request - DescribeDBNodePerformanceRequest
   * @returns DescribeDBNodePerformanceResponse
   */
  async describeDBNodePerformance(request: $_model.DescribeDBNodePerformanceRequest): Promise<$_model.DescribeDBNodePerformanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDBNodePerformanceWithOptions(request, runtime);
  }

  /**
   * Queries the execution details of a data import task.
   * 
   * @param request - DescribeDataImportTaskInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataImportTaskInfoResponse
   */
  async describeDataImportTaskInfoWithOptions(request: $_model.DescribeDataImportTaskInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataImportTaskInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.failPageNumber)) {
      query["FailPageNumber"] = request.failPageNumber;
    }

    if (!$dara.isNull(request.failPageSize)) {
      query["FailPageSize"] = request.failPageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    if (!$dara.isNull(request.successPageNumber)) {
      query["SuccessPageNumber"] = request.successPageNumber;
    }

    if (!$dara.isNull(request.successPageSize)) {
      query["SuccessPageSize"] = request.successPageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataImportTaskInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataImportTaskInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataImportTaskInfoResponse({}));
  }

  /**
   * Queries the execution details of a data import task.
   * 
   * @param request - DescribeDataImportTaskInfoRequest
   * @returns DescribeDataImportTaskInfoResponse
   */
  async describeDataImportTaskInfo(request: $_model.DescribeDataImportTaskInfoRequest): Promise<$_model.DescribeDataImportTaskInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataImportTaskInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of databases by calling the DescribeDbList operation.
   * 
   * @param request - DescribeDbListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDbListResponse
   */
  async describeDbListWithOptions(request: $_model.DescribeDbListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDbListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.DBName)) {
      query["DBName"] = request.DBName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDbList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDbListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDbListResponse({}));
  }

  /**
   * Queries the list of databases by calling the DescribeDbList operation.
   * 
   * @param request - DescribeDbListRequest
   * @returns DescribeDbListResponse
   */
  async describeDbList(request: $_model.DescribeDbListRequest): Promise<$_model.DescribeDbListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDbListWithOptions(request, runtime);
  }

  /**
   * Queries the list of database tables by calling the DescribeDistributeTableList operation.
   * 
   * @param request - DescribeDistributeTableListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDistributeTableListResponse
   */
  async describeDistributeTableListWithOptions(request: $_model.DescribeDistributeTableListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDistributeTableListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDistributeTableList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDistributeTableListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDistributeTableListResponse({}));
  }

  /**
   * Queries the list of database tables by calling the DescribeDistributeTableList operation.
   * 
   * @param request - DescribeDistributeTableListRequest
   * @returns DescribeDistributeTableListResponse
   */
  async describeDistributeTableList(request: $_model.DescribeDistributeTableListRequest): Promise<$_model.DescribeDistributeTableListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDistributeTableListWithOptions(request, runtime);
  }

  /**
   * Queries the currently enabled cross-zone configurations.
   * 
   * @param request - DescribeEnabledCrossRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEnabledCrossRegionsResponse
   */
  async describeEnabledCrossRegionsWithOptions(request: $_model.DescribeEnabledCrossRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEnabledCrossRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEnabledCrossRegions",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEnabledCrossRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEnabledCrossRegionsResponse({}));
  }

  /**
   * Queries the currently enabled cross-zone configurations.
   * 
   * @param request - DescribeEnabledCrossRegionsRequest
   * @returns DescribeEnabledCrossRegionsResponse
   */
  async describeEnabledCrossRegions(request: $_model.DescribeEnabledCrossRegionsRequest): Promise<$_model.DescribeEnabledCrossRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEnabledCrossRegionsWithOptions(request, runtime);
  }

  /**
   * Queries the list of PolarDB-X assessment import tasks.
   * 
   * @param request - DescribeEvaluateAndImportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEvaluateAndImportTaskResponse
   */
  async describeEvaluateAndImportTaskWithOptions(request: $_model.DescribeEvaluateAndImportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEvaluateAndImportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEvaluateAndImportTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEvaluateAndImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEvaluateAndImportTaskResponse({}));
  }

  /**
   * Queries the list of PolarDB-X assessment import tasks.
   * 
   * @param request - DescribeEvaluateAndImportTaskRequest
   * @returns DescribeEvaluateAndImportTaskResponse
   */
  async describeEvaluateAndImportTask(request: $_model.DescribeEvaluateAndImportTaskRequest): Promise<$_model.DescribeEvaluateAndImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEvaluateAndImportTaskWithOptions(request, runtime);
  }

  /**
   * Queries the list of PolarDB-X assessment import tasks.
   * 
   * @remarks
   * The CreateDataImportTask operation creates a data import task. It supports importing SQL or CSV files stored in OSS, on ECS instances, or directly passed in the request into a target database instance. By specifying the instance ID, database name, engine type, data source (such as the OSS path), and import type, the system asynchronously or synchronously writes data. This operation is suitable for scenarios such as data migration, initialization, and data backfilling. It returns a task ID for subsequent status query and management.
   * 
   * @param request - DescribeEvaluateAndImportTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEvaluateAndImportTasksResponse
   */
  async describeEvaluateAndImportTasksWithOptions(request: $_model.DescribeEvaluateAndImportTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEvaluateAndImportTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEvaluateAndImportTasks",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEvaluateAndImportTasksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEvaluateAndImportTasksResponse({}));
  }

  /**
   * Queries the list of PolarDB-X assessment import tasks.
   * 
   * @remarks
   * The CreateDataImportTask operation creates a data import task. It supports importing SQL or CSV files stored in OSS, on ECS instances, or directly passed in the request into a target database instance. By specifying the instance ID, database name, engine type, data source (such as the OSS path), and import type, the system asynchronously or synchronously writes data. This operation is suitable for scenarios such as data migration, initialization, and data backfilling. It returns a task ID for subsequent status query and management.
   * 
   * @param request - DescribeEvaluateAndImportTasksRequest
   * @returns DescribeEvaluateAndImportTasksResponse
   */
  async describeEvaluateAndImportTasks(request: $_model.DescribeEvaluateAndImportTasksRequest): Promise<$_model.DescribeEvaluateAndImportTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEvaluateAndImportTasksWithOptions(request, runtime);
  }

  /**
   * Retrieves historical events.
   * 
   * @param request - DescribeEventsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEventsResponse
   */
  async describeEventsWithOptions(request: $_model.DescribeEventsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEventsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEvents",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEventsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEventsResponse({}));
  }

  /**
   * Retrieves historical events.
   * 
   * @param request - DescribeEventsRequest
   * @returns DescribeEventsResponse
   */
  async describeEvents(request: $_model.DescribeEventsRequest): Promise<$_model.DescribeEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEventsWithOptions(request, runtime);
  }

  /**
   * Queries a list of global database network (GDN) instances.
   * 
   * @param request - DescribeGdnInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGdnInstancesResponse
   */
  async describeGdnInstancesWithOptions(request: $_model.DescribeGdnInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGdnInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.filterType)) {
      query["FilterType"] = request.filterType;
    }

    if (!$dara.isNull(request.filterValue)) {
      query["FilterValue"] = request.filterValue;
    }

    if (!$dara.isNull(request.GDNId)) {
      query["GDNId"] = request.GDNId;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGdnInstances",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGdnInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGdnInstancesResponse({}));
  }

  /**
   * Queries a list of global database network (GDN) instances.
   * 
   * @param request - DescribeGdnInstancesRequest
   * @returns DescribeGdnInstancesResponse
   */
  async describeGdnInstances(request: $_model.DescribeGdnInstancesRequest): Promise<$_model.DescribeGdnInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGdnInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the memory engine information.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data processing, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeMem0InfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMem0InfoResponse
   */
  async describeMem0InfoWithOptions(request: $_model.DescribeMem0InfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMem0InfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMem0Info",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMem0InfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMem0InfoResponse({}));
  }

  /**
   * Queries the memory engine information.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data processing, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeMem0InfoRequest
   * @returns DescribeMem0InfoResponse
   */
  async describeMem0Info(request: $_model.DescribeMem0InfoRequest): Promise<$_model.DescribeMem0InfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMem0InfoWithOptions(request, runtime);
  }

  /**
   * Queries the whitelist of a memory engine.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Log Service charges fees for storage space, read traffic, number of requests, data processing, and data shipping. For more information about the SQL audit feature, see [Enable SQL Audit and Analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeMem0SecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMem0SecurityIpsResponse
   */
  async describeMem0SecurityIpsWithOptions(request: $_model.DescribeMem0SecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMem0SecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMem0SecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMem0SecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMem0SecurityIpsResponse({}));
  }

  /**
   * Queries the whitelist of a memory engine.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Log Service charges fees for storage space, read traffic, number of requests, data processing, and data shipping. For more information about the SQL audit feature, see [Enable SQL Audit and Analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeMem0SecurityIpsRequest
   * @returns DescribeMem0SecurityIpsResponse
   */
  async describeMem0SecurityIps(request: $_model.DescribeMem0SecurityIpsRequest): Promise<$_model.DescribeMem0SecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMem0SecurityIpsWithOptions(request, runtime);
  }

  /**
   * Exposes instance topology information and download links for commercial backup sets to support offline restoration of cloud instances.
   * 
   * @param request - DescribeOpenBackupSetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenBackupSetResponse
   */
  async describeOpenBackupSetWithOptions(request: $_model.DescribeOpenBackupSetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenBackupSetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.restoreTime)) {
      query["RestoreTime"] = request.restoreTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenBackupSet",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenBackupSetResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenBackupSetResponse({}));
  }

  /**
   * Exposes instance topology information and download links for commercial backup sets to support offline restoration of cloud instances.
   * 
   * @param request - DescribeOpenBackupSetRequest
   * @returns DescribeOpenBackupSetResponse
   */
  async describeOpenBackupSet(request: $_model.DescribeOpenBackupSetRequest): Promise<$_model.DescribeOpenBackupSetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenBackupSetWithOptions(request, runtime);
  }

  /**
   * Queries the account information of PolarDBX Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DescribeOpenSearchAccountInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchAccountInfoResponse
   */
  async describeOpenSearchAccountInfoWithOptions(request: $_model.DescribeOpenSearchAccountInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchAccountInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchAccountInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchAccountInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchAccountInfoResponse({}));
  }

  /**
   * Queries the account information of PolarDBX Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DescribeOpenSearchAccountInfoRequest
   * @returns DescribeOpenSearchAccountInfoResponse
   */
  async describeOpenSearchAccountInfo(request: $_model.DescribeOpenSearchAccountInfoRequest): Promise<$_model.DescribeOpenSearchAccountInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchAccountInfoWithOptions(request, runtime);
  }

  /**
   * Queries the connection information of PolarDB-X Search, including internal, public, and dashboard endpoints and protocols.
   * 
   * @remarks
   * During the data synchronization phase, initiates a diagnostic task for the replication task to check for anomalies such as latency, interruptions, and data inconsistency.
   * 
   * @param request - DescribeOpenSearchConnectionInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchConnectionInfoResponse
   */
  async describeOpenSearchConnectionInfoWithOptions(request: $_model.DescribeOpenSearchConnectionInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchConnectionInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchConnectionInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchConnectionInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchConnectionInfoResponse({}));
  }

  /**
   * Queries the connection information of PolarDB-X Search, including internal, public, and dashboard endpoints and protocols.
   * 
   * @remarks
   * During the data synchronization phase, initiates a diagnostic task for the replication task to check for anomalies such as latency, interruptions, and data inconsistency.
   * 
   * @param request - DescribeOpenSearchConnectionInfoRequest
   * @returns DescribeOpenSearchConnectionInfoResponse
   */
  async describeOpenSearchConnectionInfo(request: $_model.DescribeOpenSearchConnectionInfoRequest): Promise<$_model.DescribeOpenSearchConnectionInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchConnectionInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of PolarDB-X Search instances.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeOpenSearchInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchInfoResponse
   */
  async describeOpenSearchInfoWithOptions(request: $_model.DescribeOpenSearchInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchInfoResponse({}));
  }

  /**
   * Queries the details of PolarDB-X Search instances.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeOpenSearchInfoRequest
   * @returns DescribeOpenSearchInfoResponse
   */
  async describeOpenSearchInfo(request: $_model.DescribeOpenSearchInfoRequest): Promise<$_model.DescribeOpenSearchInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchInfoWithOptions(request, runtime);
  }

  /**
   * Queries PolarDB-X Search instances.
   * 
   * @remarks
   * Retrieves a list of custom endpoints configured by the user to facilitate the management and viewing of private connection or VPC endpoint service settings.
   * 
   * @param request - DescribeOpenSearchInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchInstancesResponse
   */
  async describeOpenSearchInstancesWithOptions(request: $_model.DescribeOpenSearchInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchInstances",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchInstancesResponse({}));
  }

  /**
   * Queries PolarDB-X Search instances.
   * 
   * @remarks
   * Retrieves a list of custom endpoints configured by the user to facilitate the management and viewing of private connection or VPC endpoint service settings.
   * 
   * @param request - DescribeOpenSearchInstancesRequest
   * @returns DescribeOpenSearchInstancesResponse
   */
  async describeOpenSearchInstances(request: $_model.DescribeOpenSearchInstancesRequest): Promise<$_model.DescribeOpenSearchInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the list of PolarDB-X Search nodes.
   * 
   * @remarks
   * This operation retrieves the list of virtual private clouds (VPCs) available under your account for instances, allowing you to select an appropriate network environment when creating or managing database instances.
   * 
   * @param request - DescribeOpenSearchNodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchNodesResponse
   */
  async describeOpenSearchNodesWithOptions(request: $_model.DescribeOpenSearchNodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchNodesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchNodes",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchNodesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchNodesResponse({}));
  }

  /**
   * Queries the list of PolarDB-X Search nodes.
   * 
   * @remarks
   * This operation retrieves the list of virtual private clouds (VPCs) available under your account for instances, allowing you to select an appropriate network environment when creating or managing database instances.
   * 
   * @param request - DescribeOpenSearchNodesRequest
   * @returns DescribeOpenSearchNodesResponse
   */
  async describeOpenSearchNodes(request: $_model.DescribeOpenSearchNodesRequest): Promise<$_model.DescribeOpenSearchNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchNodesWithOptions(request, runtime);
  }

  /**
   * Queries the resource usage of a PolarDB-X Search cluster.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DescribeOpenSearchResourceUsageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchResourceUsageResponse
   */
  async describeOpenSearchResourceUsageWithOptions(request: $_model.DescribeOpenSearchResourceUsageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchResourceUsageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchResourceUsage",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchResourceUsageResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchResourceUsageResponse({}));
  }

  /**
   * Queries the resource usage of a PolarDB-X Search cluster.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DescribeOpenSearchResourceUsageRequest
   * @returns DescribeOpenSearchResourceUsageResponse
   */
  async describeOpenSearchResourceUsage(request: $_model.DescribeOpenSearchResourceUsageRequest): Promise<$_model.DescribeOpenSearchResourceUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchResourceUsageWithOptions(request, runtime);
  }

  /**
   * Queries the node topology of a PolarDB-X Search cluster.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can use this URL to download the backup file. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeOpenSearchTopologyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchTopologyResponse
   */
  async describeOpenSearchTopologyWithOptions(request: $_model.DescribeOpenSearchTopologyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchTopologyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchTopology",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchTopologyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchTopologyResponse({}));
  }

  /**
   * Queries the node topology of a PolarDB-X Search cluster.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can use this URL to download the backup file. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeOpenSearchTopologyRequest
   * @returns DescribeOpenSearchTopologyResponse
   */
  async describeOpenSearchTopology(request: $_model.DescribeOpenSearchTopologyRequest): Promise<$_model.DescribeOpenSearchTopologyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchTopologyWithOptions(request, runtime);
  }

  /**
   * Queries the PolarDB-X Search whitelists. You can filter the whitelists by network type.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeOpenSearchWhitelistsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeOpenSearchWhitelistsResponse
   */
  async describeOpenSearchWhitelistsWithOptions(request: $_model.DescribeOpenSearchWhitelistsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeOpenSearchWhitelistsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeOpenSearchWhitelists",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeOpenSearchWhitelistsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeOpenSearchWhitelistsResponse({}));
  }

  /**
   * Queries the PolarDB-X Search whitelists. You can filter the whitelists by network type.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose end time is later than the query start time and whose start time is earlier than the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for two days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeOpenSearchWhitelistsRequest
   * @returns DescribeOpenSearchWhitelistsResponse
   */
  async describeOpenSearchWhitelists(request: $_model.DescribeOpenSearchWhitelistsRequest): Promise<$_model.DescribeOpenSearchWhitelistsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeOpenSearchWhitelistsWithOptions(request, runtime);
  }

  /**
   * Queries the list of database parameter groups created by users or supported by the system, including the basic information, associated engine types, and modification time of each parameter group.
   * 
   * @param request - DescribeParameterGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeParameterGroupsResponse
   */
  async describeParameterGroupsWithOptions(request: $_model.DescribeParameterGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeParameterGroupsResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeParameterGroups",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeParameterGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeParameterGroupsResponse({}));
  }

  /**
   * Queries the list of database parameter groups created by users or supported by the system, including the basic information, associated engine types, and modification time of each parameter group.
   * 
   * @param request - DescribeParameterGroupsRequest
   * @returns DescribeParameterGroupsResponse
   */
  async describeParameterGroups(request: $_model.DescribeParameterGroupsRequest): Promise<$_model.DescribeParameterGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeParameterGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the parameter templates of an instance.
   * 
   * @param request - DescribeParameterTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeParameterTemplatesResponse
   */
  async describeParameterTemplatesWithOptions(request: $_model.DescribeParameterTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeParameterTemplatesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.engineVersion)) {
      query["EngineVersion"] = request.engineVersion;
    }

    if (!$dara.isNull(request.paramLevel)) {
      query["ParamLevel"] = request.paramLevel;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeParameterTemplates",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeParameterTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeParameterTemplatesResponse({}));
  }

  /**
   * Queries the parameter templates of an instance.
   * 
   * @param request - DescribeParameterTemplatesRequest
   * @returns DescribeParameterTemplatesResponse
   */
  async describeParameterTemplates(request: $_model.DescribeParameterTemplatesRequest): Promise<$_model.DescribeParameterTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeParameterTemplatesWithOptions(request, runtime);
  }

  /**
   * Queries the parameters of an instance.
   * 
   * @param request - DescribeParametersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeParametersResponse
   */
  async describeParametersWithOptions(request: $_model.DescribeParametersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeParametersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.paramLevel)) {
      query["ParamLevel"] = request.paramLevel;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeParameters",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeParametersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeParametersResponse({}));
  }

  /**
   * Queries the parameters of an instance.
   * 
   * @param request - DescribeParametersRequest
   * @returns DescribeParametersResponse
   */
  async describeParameters(request: $_model.DescribeParametersRequest): Promise<$_model.DescribeParametersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeParametersWithOptions(request, runtime);
  }

  /**
   * Queries the details of all data nodes in a PolarDB-X instance, including node status, storage usage, and network addresses, to facilitate operations management and monitoring.
   * 
   * @param request - DescribePolarxDataNodesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePolarxDataNodesResponse
   */
  async describePolarxDataNodesWithOptions(request: $_model.DescribePolarxDataNodesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePolarxDataNodesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePolarxDataNodes",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePolarxDataNodesResponse>(await this.callApi(params, req, runtime), new $_model.DescribePolarxDataNodesResponse({}));
  }

  /**
   * Queries the details of all data nodes in a PolarDB-X instance, including node status, storage usage, and network addresses, to facilitate operations management and monitoring.
   * 
   * @param request - DescribePolarxDataNodesRequest
   * @returns DescribePolarxDataNodesResponse
   */
  async describePolarxDataNodes(request: $_model.DescribePolarxDataNodesRequest): Promise<$_model.DescribePolarxDataNodesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePolarxDataNodesWithOptions(request, runtime);
  }

  /**
   * Queries the access token for the agent file service.
   * 
   * @remarks
   * Queries the access token for the agent file service.
   * 
   * @param request - DescribePxfsAccessTokensRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfsAccessTokensResponse
   */
  async describePxfsAccessTokensWithOptions(request: $_model.DescribePxfsAccessTokensRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfsAccessTokensResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.identityName)) {
      query["IdentityName"] = request.identityName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfsAccessTokens",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfsAccessTokensResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfsAccessTokensResponse({}));
  }

  /**
   * Queries the access token for the agent file service.
   * 
   * @remarks
   * Queries the access token for the agent file service.
   * 
   * @param request - DescribePxfsAccessTokensRequest
   * @returns DescribePxfsAccessTokensResponse
   */
  async describePxfsAccessTokens(request: $_model.DescribePxfsAccessTokensRequest): Promise<$_model.DescribePxfsAccessTokensResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfsAccessTokensWithOptions(request, runtime);
  }

  /**
   * Queries the information of an Agent file service instance.
   * 
   * @remarks
   * Queries the information of an Agent file service instance.
   * 
   * @param request - DescribePxfsInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfsInfoResponse
   */
  async describePxfsInfoWithOptions(request: $_model.DescribePxfsInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfsInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfsInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfsInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfsInfoResponse({}));
  }

  /**
   * Queries the information of an Agent file service instance.
   * 
   * @remarks
   * Queries the information of an Agent file service instance.
   * 
   * @param request - DescribePxfsInfoRequest
   * @returns DescribePxfsInfoResponse
   */
  async describePxfsInfo(request: $_model.DescribePxfsInfoRequest): Promise<$_model.DescribePxfsInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfsInfoWithOptions(request, runtime);
  }

  /**
   * Queries the whitelist for the agent file service.
   * 
   * @remarks
   * Queries the whitelist for the agent file service.
   * 
   * @param request - DescribePxfsSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfsSecurityIpsResponse
   */
  async describePxfsSecurityIpsWithOptions(request: $_model.DescribePxfsSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfsSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfsSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfsSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfsSecurityIpsResponse({}));
  }

  /**
   * Queries the whitelist for the agent file service.
   * 
   * @remarks
   * Queries the whitelist for the agent file service.
   * 
   * @param request - DescribePxfsSecurityIpsRequest
   * @returns DescribePxfsSecurityIpsResponse
   */
  async describePxfsSecurityIps(request: $_model.DescribePxfsSecurityIpsRequest): Promise<$_model.DescribePxfsSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfsSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Queries the Agent file service tenant.
   * 
   * @remarks
   * Queries the Agent file service tenant.
   * 
   * @param request - DescribePxfsTenantRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfsTenantResponse
   */
  async describePxfsTenantWithOptions(request: $_model.DescribePxfsTenantRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfsTenantResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfsTenant",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfsTenantResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfsTenantResponse({}));
  }

  /**
   * Queries the Agent file service tenant.
   * 
   * @remarks
   * Queries the Agent file service tenant.
   * 
   * @param request - DescribePxfsTenantRequest
   * @returns DescribePxfsTenantResponse
   */
  async describePxfsTenant(request: $_model.DescribePxfsTenantRequest): Promise<$_model.DescribePxfsTenantResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfsTenantWithOptions(request, runtime);
  }

  /**
   * Queries the tenant identity of the Agent file service.
   * 
   * @remarks
   * Queries the tenant identity of the Agent file service.
   * 
   * @param request - DescribePxfsUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfsUsersResponse
   */
  async describePxfsUsersWithOptions(request: $_model.DescribePxfsUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfsUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfsUsers",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfsUsersResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfsUsersResponse({}));
  }

  /**
   * Queries the tenant identity of the Agent file service.
   * 
   * @remarks
   * Queries the tenant identity of the Agent file service.
   * 
   * @param request - DescribePxfsUsersRequest
   * @returns DescribePxfsUsersResponse
   */
  async describePxfsUsers(request: $_model.DescribePxfsUsersRequest): Promise<$_model.DescribePxfsUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfsUsersWithOptions(request, runtime);
  }

  /**
   * Queries PXFuse instance information.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribePxfuseInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfuseInfoResponse
   */
  async describePxfuseInfoWithOptions(request: $_model.DescribePxfuseInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfuseInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfuseInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfuseInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfuseInfoResponse({}));
  }

  /**
   * Queries PXFuse instance information.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribePxfuseInfoRequest
   * @returns DescribePxfuseInfoResponse
   */
  async describePxfuseInfo(request: $_model.DescribePxfuseInfoRequest): Promise<$_model.DescribePxfuseInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfuseInfoWithOptions(request, runtime);
  }

  /**
   * Queries the whitelist of a PXFuse instance.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribePxfuseSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribePxfuseSecurityIpsResponse
   */
  async describePxfuseSecurityIpsWithOptions(request: $_model.DescribePxfuseSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribePxfuseSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribePxfuseSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribePxfuseSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribePxfuseSecurityIpsResponse({}));
  }

  /**
   * Queries the whitelist of a PXFuse instance.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribePxfuseSecurityIpsRequest
   * @returns DescribePxfuseSecurityIpsResponse
   */
  async describePxfuseSecurityIps(request: $_model.DescribePxfuseSecurityIpsRequest): Promise<$_model.DescribePxfuseSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describePxfuseSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Queries the list of virtual private clouds (VPCs) available for PolarDB-X.
   * 
   * @remarks
   * Retrieves the list of virtual private clouds (VPCs) available in your account for instances, so that you can select an appropriate network environment when creating or managing database instances.
   * 
   * @param request - DescribeRdsVpcsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRdsVpcsResponse
   */
  async describeRdsVpcsWithOptions(request: $_model.DescribeRdsVpcsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRdsVpcsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRdsVpcs",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRdsVpcsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRdsVpcsResponse({}));
  }

  /**
   * Queries the list of virtual private clouds (VPCs) available for PolarDB-X.
   * 
   * @remarks
   * Retrieves the list of virtual private clouds (VPCs) available in your account for instances, so that you can select an appropriate network environment when creating or managing database instances.
   * 
   * @param request - DescribeRdsVpcsRequest
   * @returns DescribeRdsVpcsResponse
   */
  async describeRdsVpcs(request: $_model.DescribeRdsVpcsRequest): Promise<$_model.DescribeRdsVpcsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRdsVpcsWithOptions(request, runtime);
  }

  /**
   * Queries the list of vSwitches available for an ApsaraDB RDS instance in a virtual private cloud (VPC).
   * 
   * @remarks
   * Retrieves the list of virtual private clouds (VPCs) available in your account to help you select an appropriate network environment when you create or manage database instances.
   * 
   * @param request - DescribeRdsVswitchesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRdsVswitchesResponse
   */
  async describeRdsVswitchesWithOptions(request: $_model.DescribeRdsVswitchesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRdsVswitchesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRdsVswitches",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRdsVswitchesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRdsVswitchesResponse({}));
  }

  /**
   * Queries the list of vSwitches available for an ApsaraDB RDS instance in a virtual private cloud (VPC).
   * 
   * @remarks
   * Retrieves the list of virtual private clouds (VPCs) available in your account to help you select an appropriate network environment when you create or manage database instances.
   * 
   * @param request - DescribeRdsVswitchesRequest
   * @returns DescribeRdsVswitchesResponse
   */
  async describeRdsVswitches(request: $_model.DescribeRdsVswitchesRequest): Promise<$_model.DescribeRdsVswitchesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRdsVswitchesWithOptions(request, runtime);
  }

  /**
   * Queries the list of regions.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2020-02-02",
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
   * Queries the list of regions.
   * @returns DescribeRegionsResponse
   */
  async describeRegions(): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(runtime);
  }

  /**
   * Queries the details of the replication latency inspection task for an instance.
   * 
   * @remarks
   * During the data synchronization phase, proactively initiates a diagnostic task for the replication task to check for anomalies such as latency, interruption, and data inconsistency.
   * 
   * @param request - DescribeRplInspectionTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRplInspectionTaskResponse
   */
  async describeRplInspectionTaskWithOptions(request: $_model.DescribeRplInspectionTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRplInspectionTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.failPageNumber)) {
      query["FailPageNumber"] = request.failPageNumber;
    }

    if (!$dara.isNull(request.failPageSize)) {
      query["FailPageSize"] = request.failPageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    if (!$dara.isNull(request.successPageNumber)) {
      query["SuccessPageNumber"] = request.successPageNumber;
    }

    if (!$dara.isNull(request.successPageSize)) {
      query["SuccessPageSize"] = request.successPageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRplInspectionTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRplInspectionTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRplInspectionTaskResponse({}));
  }

  /**
   * Queries the details of the replication latency inspection task for an instance.
   * 
   * @remarks
   * During the data synchronization phase, proactively initiates a diagnostic task for the replication task to check for anomalies such as latency, interruption, and data inconsistency.
   * 
   * @param request - DescribeRplInspectionTaskRequest
   * @returns DescribeRplInspectionTaskResponse
   */
  async describeRplInspectionTask(request: $_model.DescribeRplInspectionTaskRequest): Promise<$_model.DescribeRplInspectionTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRplInspectionTaskWithOptions(request, runtime);
  }

  /**
   * Displays the progress of a scale-out migration task.
   * 
   * @param request - DescribeScaleOutMigrateTaskListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeScaleOutMigrateTaskListResponse
   */
  async describeScaleOutMigrateTaskListWithOptions(request: $_model.DescribeScaleOutMigrateTaskListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeScaleOutMigrateTaskListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeScaleOutMigrateTaskList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeScaleOutMigrateTaskListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeScaleOutMigrateTaskListResponse({}));
  }

  /**
   * Displays the progress of a scale-out migration task.
   * 
   * @param request - DescribeScaleOutMigrateTaskListRequest
   * @returns DescribeScaleOutMigrateTaskListResponse
   */
  async describeScaleOutMigrateTaskList(request: $_model.DescribeScaleOutMigrateTaskListRequest): Promise<$_model.DescribeScaleOutMigrateTaskListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeScaleOutMigrateTaskListWithOptions(request, runtime);
  }

  /**
   * Queries the IP address whitelists of an instance.
   * 
   * @param request - DescribeSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityIpsResponse
   */
  async describeSecurityIpsWithOptions(request: $_model.DescribeSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityIpsResponse({}));
  }

  /**
   * Queries the IP address whitelists of an instance.
   * 
   * @param request - DescribeSecurityIpsRequest
   * @returns DescribeSecurityIpsResponse
   */
  async describeSecurityIps(request: $_model.DescribeSecurityIpsRequest): Promise<$_model.DescribeSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Queries the status of a service account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DescribeServiceAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServiceAccountResponse
   */
  async describeServiceAccountWithOptions(request: $_model.DescribeServiceAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServiceAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServiceAccount",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServiceAccountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServiceAccountResponse({}));
  }

  /**
   * Queries the status of a service account.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DescribeServiceAccountRequest
   * @returns DescribeServiceAccountResponse
   */
  async describeServiceAccount(request: $_model.DescribeServiceAccountRequest): Promise<$_model.DescribeServiceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeServiceAccountWithOptions(request, runtime);
  }

  /**
   * Queries the storage space usage details of an instance, including the total capacity, used space, and remaining space.
   * 
   * @param request - DescribeShowStorageInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeShowStorageInfoResponse
   */
  async describeShowStorageInfoWithOptions(request: $_model.DescribeShowStorageInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeShowStorageInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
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
      action: "DescribeShowStorageInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeShowStorageInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeShowStorageInfoResponse({}));
  }

  /**
   * Queries the storage space usage details of an instance, including the total capacity, used space, and remaining space.
   * 
   * @param request - DescribeShowStorageInfoRequest
   * @returns DescribeShowStorageInfoResponse
   */
  async describeShowStorageInfo(request: $_model.DescribeShowStorageInfoRequest): Promise<$_model.DescribeShowStorageInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeShowStorageInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of slow SQL queries on compute nodes and storage nodes of PolarDB-X.
   * 
   * @param request - DescribeSlowLogRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSlowLogRecordsResponse
   */
  async describeSlowLogRecordsWithOptions(request: $_model.DescribeSlowLogRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSlowLogRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.characterType)) {
      query["CharacterType"] = request.characterType;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.DBName)) {
      query["DBName"] = request.DBName;
    }

    if (!$dara.isNull(request.DBNodeIds)) {
      query["DBNodeIds"] = request.DBNodeIds;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSlowLogRecords",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSlowLogRecordsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSlowLogRecordsResponse({}));
  }

  /**
   * Queries the details of slow SQL queries on compute nodes and storage nodes of PolarDB-X.
   * 
   * @param request - DescribeSlowLogRecordsRequest
   * @returns DescribeSlowLogRecordsResponse
   */
  async describeSlowLogRecords(request: $_model.DescribeSlowLogRecordsRequest): Promise<$_model.DescribeSlowLogRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSlowLogRecordsWithOptions(request, runtime);
  }

  /**
   * Retrieves SQL audit information.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeSqlAuditInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSqlAuditInfoResponse
   */
  async describeSqlAuditInfoWithOptions(request: $_model.DescribeSqlAuditInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSqlAuditInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.auditAccountName)) {
      query["AuditAccountName"] = request.auditAccountName;
    }

    if (!$dara.isNull(request.auditAccountPassword)) {
      query["AuditAccountPassword"] = request.auditAccountPassword;
    }

    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSqlAuditInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSqlAuditInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSqlAuditInfoResponse({}));
  }

  /**
   * Retrieves SQL audit information.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - DescribeSqlAuditInfoRequest
   * @returns DescribeSqlAuditInfoResponse
   */
  async describeSqlAuditInfo(request: $_model.DescribeSqlAuditInfoRequest): Promise<$_model.DescribeSqlAuditInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSqlAuditInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of SQL flashback tasks by calling the DescribeSqlFlashbackTaskList operation.
   * 
   * @param request - DescribeSqlFlashbackTaskListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSqlFlashbackTaskListResponse
   */
  async describeSqlFlashbackTaskListWithOptions(request: $_model.DescribeSqlFlashbackTaskListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSqlFlashbackTaskListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.polardbxInstanceId)) {
      query["PolardbxInstanceId"] = request.polardbxInstanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSqlFlashbackTaskList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSqlFlashbackTaskListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSqlFlashbackTaskListResponse({}));
  }

  /**
   * Queries the list of SQL flashback tasks by calling the DescribeSqlFlashbackTaskList operation.
   * 
   * @param request - DescribeSqlFlashbackTaskListRequest
   * @returns DescribeSqlFlashbackTaskListResponse
   */
  async describeSqlFlashbackTaskList(request: $_model.DescribeSqlFlashbackTaskListRequest): Promise<$_model.DescribeSqlFlashbackTaskListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSqlFlashbackTaskListWithOptions(request, runtime);
  }

  /**
   * Queries the details of storage pools, including capacity, usage, and status.
   * 
   * @param request - DescribeStoragePoolInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStoragePoolInfoResponse
   */
  async describeStoragePoolInfoWithOptions(request: $_model.DescribeStoragePoolInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStoragePoolInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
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
      action: "DescribeStoragePoolInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStoragePoolInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStoragePoolInfoResponse({}));
  }

  /**
   * Queries the details of storage pools, including capacity, usage, and status.
   * 
   * @param request - DescribeStoragePoolInfoRequest
   * @returns DescribeStoragePoolInfoResponse
   */
  async describeStoragePoolInfo(request: $_model.DescribeStoragePoolInfoRequest): Promise<$_model.DescribeStoragePoolInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStoragePoolInfoWithOptions(request, runtime);
  }

  /**
   * Queries the details of a database structure import task.
   * 
   * @remarks
   * The CreateDataImportTask operation creates a data import task. It supports importing SQL or CSV files stored in OSS, on ECS instances, or directly passed in the request into a target database instance. By specifying the instance ID, database name, engine type, data source (such as the OSS path), and import type, the system asynchronously or synchronously performs data write operations. This operation is applicable to scenarios such as data migration, initialization, and data backfilling. It returns a task ID for subsequent status query and management.
   * 
   * @param request - DescribeStructureImportTaskInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStructureImportTaskInfoResponse
   */
  async describeStructureImportTaskInfoWithOptions(request: $_model.DescribeStructureImportTaskInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStructureImportTaskInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeStructureImportTaskInfo",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStructureImportTaskInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStructureImportTaskInfoResponse({}));
  }

  /**
   * Queries the details of a database structure import task.
   * 
   * @remarks
   * The CreateDataImportTask operation creates a data import task. It supports importing SQL or CSV files stored in OSS, on ECS instances, or directly passed in the request into a target database instance. By specifying the instance ID, database name, engine type, data source (such as the OSS path), and import type, the system asynchronously or synchronously performs data write operations. This operation is applicable to scenarios such as data migration, initialization, and data backfilling. It returns a task ID for subsequent status query and management.
   * 
   * @param request - DescribeStructureImportTaskInfoRequest
   * @returns DescribeStructureImportTaskInfoResponse
   */
  async describeStructureImportTaskInfo(request: $_model.DescribeStructureImportTaskInfoRequest): Promise<$_model.DescribeStructureImportTaskInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStructureImportTaskInfoWithOptions(request, runtime);
  }

  /**
   * Queries the Supabase API key.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all logs whose log record end time is after the query start time and whose log record start time is before the query end time.
   * - If DownloadLink is not NULL, you can use this URL to download the backup file. The URL is valid for 2 days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeSupabaseApiKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSupabaseApiKeyResponse
   */
  async describeSupabaseApiKeyWithOptions(request: $_model.DescribeSupabaseApiKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSupabaseApiKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSupabaseApiKey",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSupabaseApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSupabaseApiKeyResponse({}));
  }

  /**
   * Queries the Supabase API key.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all logs whose log record end time is after the query start time and whose log record start time is before the query end time.
   * - If DownloadLink is not NULL, you can use this URL to download the backup file. The URL is valid for 2 days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeSupabaseApiKeyRequest
   * @returns DescribeSupabaseApiKeyResponse
   */
  async describeSupabaseApiKey(request: $_model.DescribeSupabaseApiKeyRequest): Promise<$_model.DescribeSupabaseApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSupabaseApiKeyWithOptions(request, runtime);
  }

  /**
   * Queries the details of a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - DescribeSupabaseInstanceAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSupabaseInstanceAttributeResponse
   */
  async describeSupabaseInstanceAttributeWithOptions(request: $_model.DescribeSupabaseInstanceAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSupabaseInstanceAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSupabaseInstanceAttribute",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSupabaseInstanceAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSupabaseInstanceAttributeResponse({}));
  }

  /**
   * Queries the details of a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - DescribeSupabaseInstanceAttributeRequest
   * @returns DescribeSupabaseInstanceAttributeResponse
   */
  async describeSupabaseInstanceAttribute(request: $_model.DescribeSupabaseInstanceAttributeRequest): Promise<$_model.DescribeSupabaseInstanceAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSupabaseInstanceAttributeWithOptions(request, runtime);
  }

  /**
   * Queries a list of Supabase instances.
   * 
   * @remarks
   * Retrieves the list of custom endpoints configured by the user to facilitate the management and viewing of private connections or VPC endpoint service settings.
   * 
   * @param request - DescribeSupabaseInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSupabaseInstancesResponse
   */
  async describeSupabaseInstancesWithOptions(request: $_model.DescribeSupabaseInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSupabaseInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSupabaseInstances",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSupabaseInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSupabaseInstancesResponse({}));
  }

  /**
   * Queries a list of Supabase instances.
   * 
   * @remarks
   * Retrieves the list of custom endpoints configured by the user to facilitate the management and viewing of private connections or VPC endpoint service settings.
   * 
   * @param request - DescribeSupabaseInstancesRequest
   * @returns DescribeSupabaseInstancesResponse
   */
  async describeSupabaseInstances(request: $_model.DescribeSupabaseInstancesRequest): Promise<$_model.DescribeSupabaseInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSupabaseInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the Supabase IP whitelist.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose log record end time is after the query start time and whose log record start time is before the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for 2 days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeSupabaseIpWhitelistRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSupabaseIpWhitelistResponse
   */
  async describeSupabaseIpWhitelistWithOptions(request: $_model.DescribeSupabaseIpWhitelistRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSupabaseIpWhitelistResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSupabaseIpWhitelist",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSupabaseIpWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSupabaseIpWhitelistResponse({}));
  }

  /**
   * Queries the Supabase IP whitelist.
   * 
   * @remarks
   * - Binary log files are retained for 15 days by default.
   * - The returned log list includes all log records whose log record end time is after the query start time and whose log record start time is before the query end time.
   * - If DownloadLink is not NULL, you can download the backup file by using this URL. The URL is valid for 2 days after it is generated. Download the file before it expires.
   * 
   * @param request - DescribeSupabaseIpWhitelistRequest
   * @returns DescribeSupabaseIpWhitelistResponse
   */
  async describeSupabaseIpWhitelist(request: $_model.DescribeSupabaseIpWhitelistRequest): Promise<$_model.DescribeSupabaseIpWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSupabaseIpWhitelistWithOptions(request, runtime);
  }

  /**
   * Retrieves tag information.
   * 
   * @param request - DescribeTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTagsResponse
   */
  async describeTagsWithOptions(request: $_model.DescribeTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTags",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTagsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTagsResponse({}));
  }

  /**
   * Retrieves tag information.
   * 
   * @param request - DescribeTagsRequest
   * @returns DescribeTagsResponse
   */
  async describeTags(request: $_model.DescribeTagsRequest): Promise<$_model.DescribeTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTagsWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of tasks for an instance.
   * 
   * @param request - DescribeTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTasksResponse
   */
  async describeTasksWithOptions(request: $_model.DescribeTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTasks",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTasksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTasksResponse({}));
  }

  /**
   * Retrieves the list of tasks for an instance.
   * 
   * @param request - DescribeTasksRequest
   * @returns DescribeTasksResponse
   */
  async describeTasks(request: $_model.DescribeTasksRequest): Promise<$_model.DescribeTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTasksWithOptions(request, runtime);
  }

  /**
   * Queries the current status of a task that upgrades or converts a standard instance to an Enterprise instance.
   * 
   * @param request - DescribeTransformStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTransformStatusResponse
   */
  async describeTransformStatusWithOptions(request: $_model.DescribeTransformStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTransformStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.queryReport)) {
      query["QueryReport"] = request.queryReport;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTransformStatus",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTransformStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTransformStatusResponse({}));
  }

  /**
   * Queries the current status of a task that upgrades or converts a standard instance to an Enterprise instance.
   * 
   * @param request - DescribeTransformStatusRequest
   * @returns DescribeTransformStatusResponse
   */
  async describeTransformStatus(request: $_model.DescribeTransformStatusRequest): Promise<$_model.DescribeTransformStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTransformStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of user TDE keys.
   * 
   * @param request - DescribeUserEncryptionKeyListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUserEncryptionKeyListResponse
   */
  async describeUserEncryptionKeyListWithOptions(request: $_model.DescribeUserEncryptionKeyListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUserEncryptionKeyListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUserEncryptionKeyList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUserEncryptionKeyListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUserEncryptionKeyListResponse({}));
  }

  /**
   * Retrieves the list of user TDE keys.
   * 
   * @param request - DescribeUserEncryptionKeyListRequest
   * @returns DescribeUserEncryptionKeyListResponse
   */
  async describeUserEncryptionKeyList(request: $_model.DescribeUserEncryptionKeyListRequest): Promise<$_model.DescribeUserEncryptionKeyListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUserEncryptionKeyListWithOptions(request, runtime);
  }

  /**
   * Disables public network access to PolarDB-X Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DisableOpenSearchPublicEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableOpenSearchPublicEndpointResponse
   */
  async disableOpenSearchPublicEndpointWithOptions(request: $_model.DisableOpenSearchPublicEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableOpenSearchPublicEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableOpenSearchPublicEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableOpenSearchPublicEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DisableOpenSearchPublicEndpointResponse({}));
  }

  /**
   * Disables public network access to PolarDB-X Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - DisableOpenSearchPublicEndpointRequest
   * @returns DisableOpenSearchPublicEndpointResponse
   */
  async disableOpenSearchPublicEndpoint(request: $_model.DisableOpenSearchPublicEndpointRequest): Promise<$_model.DisableOpenSearchPublicEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableOpenSearchPublicEndpointWithOptions(request, runtime);
  }

  /**
   * Disables the three-role mode.
   * 
   * @param request - DisableRightsSeparationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableRightsSeparationResponse
   */
  async disableRightsSeparationWithOptions(request: $_model.DisableRightsSeparationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableRightsSeparationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dbaAccountName)) {
      query["DbaAccountName"] = request.dbaAccountName;
    }

    if (!$dara.isNull(request.dbaAccountPassword)) {
      query["DbaAccountPassword"] = request.dbaAccountPassword;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableRightsSeparation",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableRightsSeparationResponse>(await this.callApi(params, req, runtime), new $_model.DisableRightsSeparationResponse({}));
  }

  /**
   * Disables the three-role mode.
   * 
   * @param request - DisableRightsSeparationRequest
   * @returns DisableRightsSeparationResponse
   */
  async disableRightsSeparation(request: $_model.DisableRightsSeparationRequest): Promise<$_model.DisableRightsSeparationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableRightsSeparationWithOptions(request, runtime);
  }

  /**
   * Disables the SQL audit feature.
   * 
   * @remarks
   * > After the SQL audit and analysis feature is disabled, data is no longer written to Simple Log Service. However, you can still view historical data, which incurs storage and indexing fees. You can delete all data to deactivate Simple Log Service. After Simple Log Service is deactivated, no further fees are incurred. For more information about deactivating Simple Log Service, see [Deactivate Simple Log Service](https://help.aliyun.com/document_detail/90650.html).
   * 
   * @param request - DisableSqlAuditRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableSqlAuditResponse
   */
  async disableSqlAuditWithOptions(request: $_model.DisableSqlAuditRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableSqlAuditResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.auditAccountName)) {
      query["AuditAccountName"] = request.auditAccountName;
    }

    if (!$dara.isNull(request.auditAccountPassword)) {
      query["AuditAccountPassword"] = request.auditAccountPassword;
    }

    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableSqlAudit",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableSqlAuditResponse>(await this.callApi(params, req, runtime), new $_model.DisableSqlAuditResponse({}));
  }

  /**
   * Disables the SQL audit feature.
   * 
   * @remarks
   * > After the SQL audit and analysis feature is disabled, data is no longer written to Simple Log Service. However, you can still view historical data, which incurs storage and indexing fees. You can delete all data to deactivate Simple Log Service. After Simple Log Service is deactivated, no further fees are incurred. For more information about deactivating Simple Log Service, see [Deactivate Simple Log Service](https://help.aliyun.com/document_detail/90650.html).
   * 
   * @param request - DisableSqlAuditRequest
   * @returns DisableSqlAuditResponse
   */
  async disableSqlAudit(request: $_model.DisableSqlAuditRequest): Promise<$_model.DisableSqlAuditResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableSqlAuditWithOptions(request, runtime);
  }

  /**
   * Enables public network access for PolarDB-X Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - EnableOpenSearchPublicEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableOpenSearchPublicEndpointResponse
   */
  async enableOpenSearchPublicEndpointWithOptions(request: $_model.EnableOpenSearchPublicEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableOpenSearchPublicEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableOpenSearchPublicEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableOpenSearchPublicEndpointResponse>(await this.callApi(params, req, runtime), new $_model.EnableOpenSearchPublicEndpointResponse({}));
  }

  /**
   * Enables public network access for PolarDB-X Search.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - EnableOpenSearchPublicEndpointRequest
   * @returns EnableOpenSearchPublicEndpointResponse
   */
  async enableOpenSearchPublicEndpoint(request: $_model.EnableOpenSearchPublicEndpointRequest): Promise<$_model.EnableOpenSearchPublicEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableOpenSearchPublicEndpointWithOptions(request, runtime);
  }

  /**
   * Enables the three-role mode.
   * 
   * @param request - EnableRightsSeparationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableRightsSeparationResponse
   */
  async enableRightsSeparationWithOptions(request: $_model.EnableRightsSeparationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableRightsSeparationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.auditAccountDescription)) {
      query["AuditAccountDescription"] = request.auditAccountDescription;
    }

    if (!$dara.isNull(request.auditAccountName)) {
      query["AuditAccountName"] = request.auditAccountName;
    }

    if (!$dara.isNull(request.auditAccountPassword)) {
      query["AuditAccountPassword"] = request.auditAccountPassword;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountDescription)) {
      query["SecurityAccountDescription"] = request.securityAccountDescription;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableRightsSeparation",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableRightsSeparationResponse>(await this.callApi(params, req, runtime), new $_model.EnableRightsSeparationResponse({}));
  }

  /**
   * Enables the three-role mode.
   * 
   * @param request - EnableRightsSeparationRequest
   * @returns EnableRightsSeparationResponse
   */
  async enableRightsSeparation(request: $_model.EnableRightsSeparationRequest): Promise<$_model.EnableRightsSeparationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableRightsSeparationWithOptions(request, runtime);
  }

  /**
   * Enables the SQL audit feature.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - EnableSqlAuditRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableSqlAuditResponse
   */
  async enableSqlAuditWithOptions(request: $_model.EnableSqlAuditRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableSqlAuditResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.auditAccountName)) {
      query["AuditAccountName"] = request.auditAccountName;
    }

    if (!$dara.isNull(request.auditAccountPassword)) {
      query["AuditAccountPassword"] = request.auditAccountPassword;
    }

    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.expireAfterDays)) {
      query["ExpireAfterDays"] = request.expireAfterDays;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableSqlAudit",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableSqlAuditResponse>(await this.callApi(params, req, runtime), new $_model.EnableSqlAuditResponse({}));
  }

  /**
   * Enables the SQL audit feature.
   * 
   * @remarks
   * > * The SQL audit and analysis feature of PolarDB-X 2.0 is free of charge. However, Simple Log Service charges fees for storage space, read traffic, number of requests, data transformation, and data shipping. For more information about the SQL audit feature, see [Enable SQL audit and analysis](https://help.aliyun.com/document_detail/184619.html).
   * 
   * @param request - EnableSqlAuditRequest
   * @returns EnableSqlAuditResponse
   */
  async enableSqlAudit(request: $_model.EnableSqlAuditRequest): Promise<$_model.EnableSqlAuditResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableSqlAuditWithOptions(request, runtime);
  }

  /**
   * Executes a metadata query.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - ExecuteMetaQueryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteMetaQueryResponse
   */
  async executeMetaQueryWithOptions(request: $_model.ExecuteMetaQueryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteMetaQueryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maxResultRows)) {
      query["MaxResultRows"] = request.maxResultRows;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sql)) {
      query["Sql"] = request.sql;
    }

    if (!$dara.isNull(request.storageInstId)) {
      query["StorageInstId"] = request.storageInstId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteMetaQuery",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteMetaQueryResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteMetaQueryResponse({}));
  }

  /**
   * Executes a metadata query.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access to the domain name.
   * 
   * @param request - ExecuteMetaQueryRequest
   * @returns ExecuteMetaQueryResponse
   */
  async executeMetaQuery(request: $_model.ExecuteMetaQueryRequest): Promise<$_model.ExecuteMetaQueryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.executeMetaQueryWithOptions(request, runtime);
  }

  /**
   * Queries the list of PXFS tenants.
   * 
   * @remarks
   * Queries the list of PXFS tenants under a specified PolarDB-X instance and returns the tenant quota, throttling, and usage information.
   * 
   * @param request - ListPxfsTenantsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPxfsTenantsResponse
   */
  async listPxfsTenantsWithOptions(request: $_model.ListPxfsTenantsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPxfsTenantsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPxfsTenants",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPxfsTenantsResponse>(await this.callApi(params, req, runtime), new $_model.ListPxfsTenantsResponse({}));
  }

  /**
   * Queries the list of PXFS tenants.
   * 
   * @remarks
   * Queries the list of PXFS tenants under a specified PolarDB-X instance and returns the tenant quota, throttling, and usage information.
   * 
   * @param request - ListPxfsTenantsRequest
   * @returns ListPxfsTenantsResponse
   */
  async listPxfsTenants(request: $_model.ListPxfsTenantsRequest): Promise<$_model.ListPxfsTenantsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPxfsTenantsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of tags.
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
      version: "2020-02-02",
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
   * Retrieves a list of tags.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Migrates an instance from one zone to another.
   * 
   * @param request - MigrateDBInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MigrateDBInstanceResponse
   */
  async migrateDBInstanceWithOptions(request: $_model.MigrateDBInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MigrateDBInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.primaryZoneId)) {
      query["PrimaryZoneId"] = request.primaryZoneId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.secondaryZoneId)) {
      query["SecondaryZoneId"] = request.secondaryZoneId;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    if (!$dara.isNull(request.tertiaryZoneId)) {
      query["TertiaryZoneId"] = request.tertiaryZoneId;
    }

    if (!$dara.isNull(request.topologyType)) {
      query["TopologyType"] = request.topologyType;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vswitchId)) {
      query["VswitchId"] = request.vswitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MigrateDBInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MigrateDBInstanceResponse>(await this.callApi(params, req, runtime), new $_model.MigrateDBInstanceResponse({}));
  }

  /**
   * Migrates an instance from one zone to another.
   * 
   * @param request - MigrateDBInstanceRequest
   * @returns MigrateDBInstanceResponse
   */
  async migrateDBInstance(request: $_model.MigrateDBInstanceRequest): Promise<$_model.MigrateDBInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.migrateDBInstanceWithOptions(request, runtime);
  }

  /**
   * Modifies the description of an account by calling the ModifyAccountDescription operation.
   * 
   * @param request - ModifyAccountDescriptionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAccountDescriptionResponse
   */
  async modifyAccountDescriptionWithOptions(request: $_model.ModifyAccountDescriptionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAccountDescriptionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountDescription)) {
      query["AccountDescription"] = request.accountDescription;
    }

    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAccountDescription",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAccountDescriptionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAccountDescriptionResponse({}));
  }

  /**
   * Modifies the description of an account by calling the ModifyAccountDescription operation.
   * 
   * @param request - ModifyAccountDescriptionRequest
   * @returns ModifyAccountDescriptionResponse
   */
  async modifyAccountDescription(request: $_model.ModifyAccountDescriptionRequest): Promise<$_model.ModifyAccountDescriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAccountDescriptionWithOptions(request, runtime);
  }

  /**
   * Modifies the permissions of a standard account.
   * 
   * @param request - ModifyAccountPrivilegeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAccountPrivilegeResponse
   */
  async modifyAccountPrivilegeWithOptions(request: $_model.ModifyAccountPrivilegeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAccountPrivilegeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPrivilege)) {
      query["AccountPrivilege"] = request.accountPrivilege;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAccountPrivilege",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAccountPrivilegeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAccountPrivilegeResponse({}));
  }

  /**
   * Modifies the permissions of a standard account.
   * 
   * @param request - ModifyAccountPrivilegeRequest
   * @returns ModifyAccountPrivilegeResponse
   */
  async modifyAccountPrivilege(request: $_model.ModifyAccountPrivilegeRequest): Promise<$_model.ModifyAccountPrivilegeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAccountPrivilegeWithOptions(request, runtime);
  }

  /**
   * Modifies the time configuration for O&M events.
   * 
   * @param request - ModifyActiveOperationMaintainConfRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyActiveOperationMaintainConfResponse
   */
  async modifyActiveOperationMaintainConfWithOptions(request: $_model.ModifyActiveOperationMaintainConfRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyActiveOperationMaintainConfResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyActiveOperationMaintainConf",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyActiveOperationMaintainConfResponse>(await this.callApi(params, req, runtime), new $_model.ModifyActiveOperationMaintainConfResponse({}));
  }

  /**
   * Modifies the time configuration for O&M events.
   * 
   * @param request - ModifyActiveOperationMaintainConfRequest
   * @returns ModifyActiveOperationMaintainConfResponse
   */
  async modifyActiveOperationMaintainConf(request: $_model.ModifyActiveOperationMaintainConfRequest): Promise<$_model.ModifyActiveOperationMaintainConfResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyActiveOperationMaintainConfWithOptions(request, runtime);
  }

  /**
   * Modifies the execution time of O&M events.
   * 
   * @param request - ModifyActiveOperationTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyActiveOperationTasksResponse
   */
  async modifyActiveOperationTasksWithOptions(request: $_model.ModifyActiveOperationTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyActiveOperationTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ids)) {
      query["Ids"] = request.ids;
    }

    if (!$dara.isNull(request.immediateStart)) {
      query["ImmediateStart"] = request.immediateStart;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchTime)) {
      query["SwitchTime"] = request.switchTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyActiveOperationTasks",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyActiveOperationTasksResponse>(await this.callApi(params, req, runtime), new $_model.ModifyActiveOperationTasksResponse({}));
  }

  /**
   * Modifies the execution time of O&M events.
   * 
   * @param request - ModifyActiveOperationTasksRequest
   * @returns ModifyActiveOperationTasksResponse
   */
  async modifyActiveOperationTasks(request: $_model.ModifyActiveOperationTasksRequest): Promise<$_model.ModifyActiveOperationTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyActiveOperationTasksWithOptions(request, runtime);
  }

  /**
   * Modifies the CDC configuration.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyCdcClassRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyCdcClassResponse
   */
  async modifyCdcClassWithOptions(request: $_model.ModifyCdcClassRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyCdcClassResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.CDCNodeCount)) {
      query["CDCNodeCount"] = request.CDCNodeCount;
    }

    if (!$dara.isNull(request.cdcClass)) {
      query["CdcClass"] = request.cdcClass;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyCdcClass",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyCdcClassResponse>(await this.callApi(params, req, runtime), new $_model.ModifyCdcClassResponse({}));
  }

  /**
   * Modifies the CDC configuration.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyCdcClassRequest
   * @returns ModifyCdcClassResponse
   */
  async modifyCdcClass(request: $_model.ModifyCdcClassRequest): Promise<$_model.ModifyCdcClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyCdcClassWithOptions(request, runtime);
  }

  /**
   * Modifies the column store specifications.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyColumnarClassRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyColumnarClassResponse
   */
  async modifyColumnarClassWithOptions(request: $_model.ModifyColumnarClassRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyColumnarClassResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.columnarClass)) {
      query["ColumnarClass"] = request.columnarClass;
    }

    if (!$dara.isNull(request.columnarNodeCount)) {
      query["ColumnarNodeCount"] = request.columnarNodeCount;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyColumnarClass",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyColumnarClassResponse>(await this.callApi(params, req, runtime), new $_model.ModifyColumnarClassResponse({}));
  }

  /**
   * Modifies the column store specifications.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyColumnarClassRequest
   * @returns ModifyColumnarClassResponse
   */
  async modifyColumnarClass(request: $_model.ModifyColumnarClassRequest): Promise<$_model.ModifyColumnarClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyColumnarClassWithOptions(request, runtime);
  }

  /**
   * Synchronously modifies the whitelists for the context service and dashboard.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyContext0SecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyContext0SecurityIpsResponse
   */
  async modifyContext0SecurityIpsWithOptions(request: $_model.ModifyContext0SecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyContext0SecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyContext0SecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyContext0SecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyContext0SecurityIpsResponse({}));
  }

  /**
   * Synchronously modifies the whitelists for the context service and dashboard.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyContext0SecurityIpsRequest
   * @returns ModifyContext0SecurityIpsResponse
   */
  async modifyContext0SecurityIps(request: $_model.ModifyContext0SecurityIpsRequest): Promise<$_model.ModifyContext0SecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyContext0SecurityIpsWithOptions(request, runtime);
  }

  /**
   * Modifies the whitelist for a ContextDB-X service ReplicaSet.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyContextDBSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyContextDBSecurityIpsResponse
   */
  async modifyContextDBSecurityIpsWithOptions(request: $_model.ModifyContextDBSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyContextDBSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyContextDBSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyContextDBSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyContextDBSecurityIpsResponse({}));
  }

  /**
   * Modifies the whitelist for a ContextDB-X service ReplicaSet.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyContextDBSecurityIpsRequest
   * @returns ModifyContextDBSecurityIpsResponse
   */
  async modifyContextDBSecurityIps(request: $_model.ModifyContextDBSecurityIpsRequest): Promise<$_model.ModifyContextDBSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyContextDBSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of a custom endpoint.
   * 
   * @remarks
   * In PolarDB-X, in addition to the default primary endpoint and read-only endpoint, you can create custom endpoints to implement more flexible read/write splitting, load balancing, or business isolation strategies. The ModifyCustomEndpoint operation allows you to dynamically adjust the attributes of these custom endpoints without restarting the instance.
   * 
   * @param request - ModifyCustomEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyCustomEndpointResponse
   */
  async modifyCustomEndpointWithOptions(request: $_model.ModifyCustomEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyCustomEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customEndpointId)) {
      query["CustomEndpointId"] = request.customEndpointId;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.nodeAutoEnter)) {
      query["NodeAutoEnter"] = request.nodeAutoEnter;
    }

    if (!$dara.isNull(request.nodeIds)) {
      query["NodeIds"] = request.nodeIds;
    }

    if (!$dara.isNull(request.nodeRole)) {
      query["NodeRole"] = request.nodeRole;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyCustomEndpoint",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyCustomEndpointResponse>(await this.callApi(params, req, runtime), new $_model.ModifyCustomEndpointResponse({}));
  }

  /**
   * Modifies the configuration of a custom endpoint.
   * 
   * @remarks
   * In PolarDB-X, in addition to the default primary endpoint and read-only endpoint, you can create custom endpoints to implement more flexible read/write splitting, load balancing, or business isolation strategies. The ModifyCustomEndpoint operation allows you to dynamically adjust the attributes of these custom endpoints without restarting the instance.
   * 
   * @param request - ModifyCustomEndpointRequest
   * @returns ModifyCustomEndpointResponse
   */
  async modifyCustomEndpoint(request: $_model.ModifyCustomEndpointRequest): Promise<$_model.ModifyCustomEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyCustomEndpointWithOptions(request, runtime);
  }

  /**
   * Modifies the network configurations of a custom network endpoint, such as the subnet, security group, and public network access settings.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access through the domain name.
   * 
   * @param request - ModifyCustomEndpointNetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyCustomEndpointNetResponse
   */
  async modifyCustomEndpointNetWithOptions(request: $_model.ModifyCustomEndpointNetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyCustomEndpointNetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connPrefix)) {
      query["ConnPrefix"] = request.connPrefix;
    }

    if (!$dara.isNull(request.customEndpointId)) {
      query["CustomEndpointId"] = request.customEndpointId;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyCustomEndpointNet",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyCustomEndpointNetResponse>(await this.callApi(params, req, runtime), new $_model.ModifyCustomEndpointNetResponse({}));
  }

  /**
   * Modifies the network configurations of a custom network endpoint, such as the subnet, security group, and public network access settings.
   * 
   * @remarks
   * Deletes the custom endpoint of a specified database instance and disables access through the domain name.
   * 
   * @param request - ModifyCustomEndpointNetRequest
   * @returns ModifyCustomEndpointNetResponse
   */
  async modifyCustomEndpointNet(request: $_model.ModifyCustomEndpointNetRequest): Promise<$_model.ModifyCustomEndpointNetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyCustomEndpointNetWithOptions(request, runtime);
  }

  /**
   * Modifies the specifications of an instance.
   * 
   * @param request - ModifyDBInstanceClassRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDBInstanceClassResponse
   */
  async modifyDBInstanceClassWithOptions(request: $_model.ModifyDBInstanceClassRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDBInstanceClassResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alignStoragePrimaryAzone)) {
      query["AlignStoragePrimaryAzone"] = request.alignStoragePrimaryAzone;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.cnClass)) {
      query["CnClass"] = request.cnClass;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dnClass)) {
      query["DnClass"] = request.dnClass;
    }

    if (!$dara.isNull(request.dnStorageSpace)) {
      query["DnStorageSpace"] = request.dnStorageSpace;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.specifiedDNScale)) {
      query["SpecifiedDNScale"] = request.specifiedDNScale;
    }

    if (!$dara.isNull(request.specifiedDNSpecMapJson)) {
      query["SpecifiedDNSpecMapJson"] = request.specifiedDNSpecMapJson;
    }

    if (!$dara.isNull(request.storageType)) {
      query["StorageType"] = request.storageType;
    }

    if (!$dara.isNull(request.switchTime)) {
      query["SwitchTime"] = request.switchTime;
    }

    if (!$dara.isNull(request.switchTimeMode)) {
      query["SwitchTimeMode"] = request.switchTimeMode;
    }

    if (!$dara.isNull(request.targetDBInstanceClass)) {
      query["TargetDBInstanceClass"] = request.targetDBInstanceClass;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDBInstanceClass",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDBInstanceClassResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDBInstanceClassResponse({}));
  }

  /**
   * Modifies the specifications of an instance.
   * 
   * @param request - ModifyDBInstanceClassRequest
   * @returns ModifyDBInstanceClassResponse
   */
  async modifyDBInstanceClass(request: $_model.ModifyDBInstanceClassRequest): Promise<$_model.ModifyDBInstanceClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDBInstanceClassWithOptions(request, runtime);
  }

  /**
   * Calls the ModifyDBInstanceConfig operation to modify an instance configuration item.
   * 
   * @param request - ModifyDBInstanceConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDBInstanceConfigResponse
   */
  async modifyDBInstanceConfigWithOptions(request: $_model.ModifyDBInstanceConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDBInstanceConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.configName)) {
      query["ConfigName"] = request.configName;
    }

    if (!$dara.isNull(request.configValue)) {
      query["ConfigValue"] = request.configValue;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDBInstanceConfig",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDBInstanceConfigResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDBInstanceConfigResponse({}));
  }

  /**
   * Calls the ModifyDBInstanceConfig operation to modify an instance configuration item.
   * 
   * @param request - ModifyDBInstanceConfigRequest
   * @returns ModifyDBInstanceConfigResponse
   */
  async modifyDBInstanceConfig(request: $_model.ModifyDBInstanceConfigRequest): Promise<$_model.ModifyDBInstanceConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDBInstanceConfigWithOptions(request, runtime);
  }

  /**
   * Modifies the connection string of an instance endpoint.
   * 
   * @param request - ModifyDBInstanceConnectionStringRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDBInstanceConnectionStringResponse
   */
  async modifyDBInstanceConnectionStringWithOptions(request: $_model.ModifyDBInstanceConnectionStringRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDBInstanceConnectionStringResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionString)) {
      query["ConnectionString"] = request.connectionString;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.newPort)) {
      query["NewPort"] = request.newPort;
    }

    if (!$dara.isNull(request.newPrefix)) {
      query["NewPrefix"] = request.newPrefix;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDBInstanceConnectionString",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDBInstanceConnectionStringResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDBInstanceConnectionStringResponse({}));
  }

  /**
   * Modifies the connection string of an instance endpoint.
   * 
   * @param request - ModifyDBInstanceConnectionStringRequest
   * @returns ModifyDBInstanceConnectionStringResponse
   */
  async modifyDBInstanceConnectionString(request: $_model.ModifyDBInstanceConnectionStringRequest): Promise<$_model.ModifyDBInstanceConnectionStringResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDBInstanceConnectionStringWithOptions(request, runtime);
  }

  /**
   * Calls the ModifyDBInstanceDescription operation to modify the description of an instance.
   * 
   * @param request - ModifyDBInstanceDescriptionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDBInstanceDescriptionResponse
   */
  async modifyDBInstanceDescriptionWithOptions(request: $_model.ModifyDBInstanceDescriptionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDBInstanceDescriptionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceDescription)) {
      query["DBInstanceDescription"] = request.DBInstanceDescription;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDBInstanceDescription",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDBInstanceDescriptionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDBInstanceDescriptionResponse({}));
  }

  /**
   * Calls the ModifyDBInstanceDescription operation to modify the description of an instance.
   * 
   * @param request - ModifyDBInstanceDescriptionRequest
   * @returns ModifyDBInstanceDescriptionResponse
   */
  async modifyDBInstanceDescription(request: $_model.ModifyDBInstanceDescriptionRequest): Promise<$_model.ModifyDBInstanceDescriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDBInstanceDescriptionWithOptions(request, runtime);
  }

  /**
   * Modifies the maintenance window of an instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyDBInstanceMaintainTimeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDBInstanceMaintainTimeResponse
   */
  async modifyDBInstanceMaintainTimeWithOptions(request: $_model.ModifyDBInstanceMaintainTimeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDBInstanceMaintainTimeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maintainTime)) {
      query["MaintainTime"] = request.maintainTime;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDBInstanceMaintainTime",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDBInstanceMaintainTimeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDBInstanceMaintainTimeResponse({}));
  }

  /**
   * Modifies the maintenance window of an instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyDBInstanceMaintainTimeRequest
   * @returns ModifyDBInstanceMaintainTimeResponse
   */
  async modifyDBInstanceMaintainTime(request: $_model.ModifyDBInstanceMaintainTimeRequest): Promise<$_model.ModifyDBInstanceMaintainTimeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDBInstanceMaintainTimeWithOptions(request, runtime);
  }

  /**
   * Modifies the virtual IP address or network properties of a database instance. This operation supports changing the internal IP address, adjusting the subnet, and migrating across zones.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyDBInstanceVipRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDBInstanceVipResponse
   */
  async modifyDBInstanceVipWithOptions(request: $_model.ModifyDBInstanceVipRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDBInstanceVipResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceClusterName)) {
      query["InstanceClusterName"] = request.instanceClusterName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDBInstanceVip",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDBInstanceVipResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDBInstanceVipResponse({}));
  }

  /**
   * Modifies the virtual IP address or network properties of a database instance. This operation supports changing the internal IP address, adjusting the subnet, and migrating across zones.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyDBInstanceVipRequest
   * @returns ModifyDBInstanceVipResponse
   */
  async modifyDBInstanceVip(request: $_model.ModifyDBInstanceVipRequest): Promise<$_model.ModifyDBInstanceVipResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDBInstanceVipWithOptions(request, runtime);
  }

  /**
   * Modifies the description of a database.
   * 
   * @param request - ModifyDatabaseDescriptionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDatabaseDescriptionResponse
   */
  async modifyDatabaseDescriptionWithOptions(request: $_model.ModifyDatabaseDescriptionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDatabaseDescriptionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dbDescription)) {
      query["DbDescription"] = request.dbDescription;
    }

    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDatabaseDescription",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDatabaseDescriptionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDatabaseDescriptionResponse({}));
  }

  /**
   * Modifies the description of a database.
   * 
   * @param request - ModifyDatabaseDescriptionRequest
   * @returns ModifyDatabaseDescriptionResponse
   */
  async modifyDatabaseDescription(request: $_model.ModifyDatabaseDescriptionRequest): Promise<$_model.ModifyDatabaseDescriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDatabaseDescriptionWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration or migration parameters of a database engine migration task, such as the source database, destination database, migration objects, or migration mode.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyEngineMigrationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyEngineMigrationResponse
   */
  async modifyEngineMigrationWithOptions(request: $_model.ModifyEngineMigrationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyEngineMigrationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.connectionStrings)) {
      query["ConnectionStrings"] = request.connectionStrings;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.newMasterDBInstanceName)) {
      query["NewMasterDBInstanceName"] = request.newMasterDBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sourceDBInstanceName)) {
      query["SourceDBInstanceName"] = request.sourceDBInstanceName;
    }

    if (!$dara.isNull(request.swapConnectionString)) {
      query["SwapConnectionString"] = request.swapConnectionString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyEngineMigration",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyEngineMigrationResponse>(await this.callApi(params, req, runtime), new $_model.ModifyEngineMigrationResponse({}));
  }

  /**
   * Modifies the configuration or migration parameters of a database engine migration task, such as the source database, destination database, migration objects, or migration mode.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyEngineMigrationRequest
   * @returns ModifyEngineMigrationResponse
   */
  async modifyEngineMigration(request: $_model.ModifyEngineMigrationRequest): Promise<$_model.ModifyEngineMigrationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyEngineMigrationWithOptions(request, runtime);
  }

  /**
   * Modifies the memory engine whitelist.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyMem0SecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyMem0SecurityIpsResponse
   */
  async modifyMem0SecurityIpsWithOptions(request: $_model.ModifyMem0SecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyMem0SecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyMem0SecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyMem0SecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyMem0SecurityIpsResponse({}));
  }

  /**
   * Modifies the memory engine whitelist.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyMem0SecurityIpsRequest
   * @returns ModifyMem0SecurityIpsResponse
   */
  async modifyMem0SecurityIps(request: $_model.ModifyMem0SecurityIpsRequest): Promise<$_model.ModifyMem0SecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyMem0SecurityIpsWithOptions(request, runtime);
  }

  /**
   * Switches the access protocol (HTTP/HTTPS) for PolarDB-X Search.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyOpenSearchAccessProtocolRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyOpenSearchAccessProtocolResponse
   */
  async modifyOpenSearchAccessProtocolWithOptions(request: $_model.ModifyOpenSearchAccessProtocolRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyOpenSearchAccessProtocolResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.protocol)) {
      query["Protocol"] = request.protocol;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyOpenSearchAccessProtocol",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyOpenSearchAccessProtocolResponse>(await this.callApi(params, req, runtime), new $_model.ModifyOpenSearchAccessProtocolResponse({}));
  }

  /**
   * Switches the access protocol (HTTP/HTTPS) for PolarDB-X Search.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyOpenSearchAccessProtocolRequest
   * @returns ModifyOpenSearchAccessProtocolResponse
   */
  async modifyOpenSearchAccessProtocol(request: $_model.ModifyOpenSearchAccessProtocolRequest): Promise<$_model.ModifyOpenSearchAccessProtocolResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyOpenSearchAccessProtocolWithOptions(request, runtime);
  }

  /**
   * Modifies the specifications of a PolarDB-X Search instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyOpenSearchClassRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyOpenSearchClassResponse
   */
  async modifyOpenSearchClassWithOptions(request: $_model.ModifyOpenSearchClassRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyOpenSearchClassResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceDiskSize)) {
      query["DBInstanceDiskSize"] = request.DBInstanceDiskSize;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchClassCode)) {
      query["SearchClassCode"] = request.searchClassCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyOpenSearchClass",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyOpenSearchClassResponse>(await this.callApi(params, req, runtime), new $_model.ModifyOpenSearchClassResponse({}));
  }

  /**
   * Modifies the specifications of a PolarDB-X Search instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyOpenSearchClassRequest
   * @returns ModifyOpenSearchClassResponse
   */
  async modifyOpenSearchClass(request: $_model.ModifyOpenSearchClassRequest): Promise<$_model.ModifyOpenSearchClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyOpenSearchClassWithOptions(request, runtime);
  }

  /**
   * Modifies a PolarDB-X Search whitelist group.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyOpenSearchWhitelistGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyOpenSearchWhitelistGroupResponse
   */
  async modifyOpenSearchWhitelistGroupWithOptions(request: $_model.ModifyOpenSearchWhitelistGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyOpenSearchWhitelistGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.IPs)) {
      query["IPs"] = request.IPs;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyOpenSearchWhitelistGroup",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyOpenSearchWhitelistGroupResponse>(await this.callApi(params, req, runtime), new $_model.ModifyOpenSearchWhitelistGroupResponse({}));
  }

  /**
   * Modifies a PolarDB-X Search whitelist group.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyOpenSearchWhitelistGroupRequest
   * @returns ModifyOpenSearchWhitelistGroupResponse
   */
  async modifyOpenSearchWhitelistGroup(request: $_model.ModifyOpenSearchWhitelistGroupRequest): Promise<$_model.ModifyOpenSearchWhitelistGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyOpenSearchWhitelistGroupWithOptions(request, runtime);
  }

  /**
   * Modifies the parameters of an instance, including the compute and storage layer parameters.
   * 
   * @param request - ModifyParameterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyParameterResponse
   */
  async modifyParameterWithOptions(request: $_model.ModifyParameterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyParameterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.paramLevel)) {
      query["ParamLevel"] = request.paramLevel;
    }

    if (!$dara.isNull(request.parameterGroupId)) {
      query["ParameterGroupId"] = request.parameterGroupId;
    }

    if (!$dara.isNull(request.parameters)) {
      query["Parameters"] = request.parameters;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyParameter",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyParameterResponse>(await this.callApi(params, req, runtime), new $_model.ModifyParameterResponse({}));
  }

  /**
   * Modifies the parameters of an instance, including the compute and storage layer parameters.
   * 
   * @param request - ModifyParameterRequest
   * @returns ModifyParameterResponse
   */
  async modifyParameter(request: $_model.ModifyParameterRequest): Promise<$_model.ModifyParameterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyParameterWithOptions(request, runtime);
  }

  /**
   * Modifies the whitelist for the Agent file service.
   * 
   * @remarks
   * Modifies the whitelist for the Agent file service.
   * 
   * @param request - ModifyPxfsSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPxfsSecurityIpsResponse
   */
  async modifyPxfsSecurityIpsWithOptions(request: $_model.ModifyPxfsSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPxfsSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPxfsSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPxfsSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPxfsSecurityIpsResponse({}));
  }

  /**
   * Modifies the whitelist for the Agent file service.
   * 
   * @remarks
   * Modifies the whitelist for the Agent file service.
   * 
   * @param request - ModifyPxfsSecurityIpsRequest
   * @returns ModifyPxfsSecurityIpsResponse
   */
  async modifyPxfsSecurityIps(request: $_model.ModifyPxfsSecurityIpsRequest): Promise<$_model.ModifyPxfsSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPxfsSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Adjusts the quotas of a PXFS tenant.
   * 
   * @remarks
   * Adjusts the storage capacity quota, file count quota, maximum request rate, and maximum write bandwidth of a specified PXFS tenant. Parameters that are not passed remain unchanged.
   * 
   * @param request - ModifyPxfsTenantQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPxfsTenantQuotaResponse
   */
  async modifyPxfsTenantQuotaWithOptions(request: $_model.ModifyPxfsTenantQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPxfsTenantQuotaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.quotaBytes)) {
      query["QuotaBytes"] = request.quotaBytes;
    }

    if (!$dara.isNull(request.quotaFiles)) {
      query["QuotaFiles"] = request.quotaFiles;
    }

    if (!$dara.isNull(request.rateLimitRps)) {
      query["RateLimitRps"] = request.rateLimitRps;
    }

    if (!$dara.isNull(request.rateLimitWbps)) {
      query["RateLimitWbps"] = request.rateLimitWbps;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPxfsTenantQuota",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPxfsTenantQuotaResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPxfsTenantQuotaResponse({}));
  }

  /**
   * Adjusts the quotas of a PXFS tenant.
   * 
   * @remarks
   * Adjusts the storage capacity quota, file count quota, maximum request rate, and maximum write bandwidth of a specified PXFS tenant. Parameters that are not passed remain unchanged.
   * 
   * @param request - ModifyPxfsTenantQuotaRequest
   * @returns ModifyPxfsTenantQuotaResponse
   */
  async modifyPxfsTenantQuota(request: $_model.ModifyPxfsTenantQuotaRequest): Promise<$_model.ModifyPxfsTenantQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPxfsTenantQuotaWithOptions(request, runtime);
  }

  /**
   * Modifies the whitelist of a PXFuse node.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyPxfuseSecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPxfuseSecurityIpsResponse
   */
  async modifyPxfuseSecurityIpsWithOptions(request: $_model.ModifyPxfuseSecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPxfuseSecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPxfuseSecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPxfuseSecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPxfuseSecurityIpsResponse({}));
  }

  /**
   * Modifies the whitelist of a PXFuse node.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyPxfuseSecurityIpsRequest
   * @returns ModifyPxfuseSecurityIpsResponse
   */
  async modifyPxfuseSecurityIps(request: $_model.ModifyPxfuseSecurityIpsRequest): Promise<$_model.ModifyPxfuseSecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPxfuseSecurityIpsWithOptions(request, runtime);
  }

  /**
   * Calls the ModifySecurityIps operation to modify the whitelist of an instance.
   * 
   * @param request - ModifySecurityIpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySecurityIpsResponse
   */
  async modifySecurityIpsWithOptions(request: $_model.ModifySecurityIpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySecurityIpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySecurityIps",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySecurityIpsResponse>(await this.callApi(params, req, runtime), new $_model.ModifySecurityIpsResponse({}));
  }

  /**
   * Calls the ModifySecurityIps operation to modify the whitelist of an instance.
   * 
   * @param request - ModifySecurityIpsRequest
   * @returns ModifySecurityIpsResponse
   */
  async modifySecurityIps(request: $_model.ModifySecurityIpsRequest): Promise<$_model.ModifySecurityIpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySecurityIpsWithOptions(request, runtime);
  }

  /**
   * Modifies the password for the Supabase dashboard.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifySupabaseDashboardPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySupabaseDashboardPasswordResponse
   */
  async modifySupabaseDashboardPasswordWithOptions(request: $_model.ModifySupabaseDashboardPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySupabaseDashboardPasswordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.newPassword)) {
      query["NewPassword"] = request.newPassword;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySupabaseDashboardPassword",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySupabaseDashboardPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ModifySupabaseDashboardPasswordResponse({}));
  }

  /**
   * Modifies the password for the Supabase dashboard.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifySupabaseDashboardPasswordRequest
   * @returns ModifySupabaseDashboardPasswordResponse
   */
  async modifySupabaseDashboardPassword(request: $_model.ModifySupabaseDashboardPasswordRequest): Promise<$_model.ModifySupabaseDashboardPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySupabaseDashboardPasswordWithOptions(request, runtime);
  }

  /**
   * Modifies the Supabase IP whitelist.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifySupabaseSecurityIPListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySupabaseSecurityIPListResponse
   */
  async modifySupabaseSecurityIPListWithOptions(request: $_model.ModifySupabaseSecurityIPListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySupabaseSecurityIPListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.modifyMode)) {
      query["ModifyMode"] = request.modifyMode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityIPList)) {
      query["SecurityIPList"] = request.securityIPList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySupabaseSecurityIPList",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySupabaseSecurityIPListResponse>(await this.callApi(params, req, runtime), new $_model.ModifySupabaseSecurityIPListResponse({}));
  }

  /**
   * Modifies the Supabase IP whitelist.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifySupabaseSecurityIPListRequest
   * @returns ModifySupabaseSecurityIPListResponse
   */
  async modifySupabaseSecurityIPList(request: $_model.ModifySupabaseSecurityIPListRequest): Promise<$_model.ModifySupabaseSecurityIPListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySupabaseSecurityIPListWithOptions(request, runtime);
  }

  /**
   * Performs a pre-check and feasibility assessment on a recovery task before executing SQL flashback recovery.
   * 
   * @param request - PreCheckSqlFlashbackTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreCheckSqlFlashbackTaskResponse
   */
  async preCheckSqlFlashbackTaskWithOptions(request: $_model.PreCheckSqlFlashbackTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PreCheckSqlFlashbackTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.polardbxInstanceId)) {
      query["PolardbxInstanceId"] = request.polardbxInstanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreCheckSqlFlashbackTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreCheckSqlFlashbackTaskResponse>(await this.callApi(params, req, runtime), new $_model.PreCheckSqlFlashbackTaskResponse({}));
  }

  /**
   * Performs a pre-check and feasibility assessment on a recovery task before executing SQL flashback recovery.
   * 
   * @param request - PreCheckSqlFlashbackTaskRequest
   * @returns PreCheckSqlFlashbackTaskResponse
   */
  async preCheckSqlFlashbackTask(request: $_model.PreCheckSqlFlashbackTaskRequest): Promise<$_model.PreCheckSqlFlashbackTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.preCheckSqlFlashbackTaskWithOptions(request, runtime);
  }

  /**
   * Queries column store audit logs.
   * 
   * @remarks
   * ***
   * 
   * @param request - QueryColumnarLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryColumnarLogResponse
   */
  async queryColumnarLogWithOptions(request: $_model.QueryColumnarLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryColumnarLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maxResultRows)) {
      query["MaxResultRows"] = request.maxResultRows;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.SQL)) {
      query["SQL"] = request.SQL;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryColumnarLog",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryColumnarLogResponse>(await this.callApi(params, req, runtime), new $_model.QueryColumnarLogResponse({}));
  }

  /**
   * Queries column store audit logs.
   * 
   * @remarks
   * ***
   * 
   * @param request - QueryColumnarLogRequest
   * @returns QueryColumnarLogResponse
   */
  async queryColumnarLog(request: $_model.QueryColumnarLogRequest): Promise<$_model.QueryColumnarLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryColumnarLogWithOptions(request, runtime);
  }

  /**
   * Streams the complete column store audit logs.
   * 
   * @remarks
   * ***
   * 
   * @param request - QueryColumnarLogSSERequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryColumnarLogSSEResponse
   */
  async *queryColumnarLogSSEWithSSE(request: $_model.QueryColumnarLogSSERequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.QueryColumnarLogSSEResponse, any, unknown> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maxResultRows)) {
      query["MaxResultRows"] = request.maxResultRows;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.SQL)) {
      query["SQL"] = request.SQL;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryColumnarLogSSE",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.QueryColumnarLogSSEResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.QueryColumnarLogSSEResponse({}));
      }

    }
  }

  /**
   * Streams the complete column store audit logs.
   * 
   * @remarks
   * ***
   * 
   * @param request - QueryColumnarLogSSERequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryColumnarLogSSEResponse
   */
  async queryColumnarLogSSEWithOptions(request: $_model.QueryColumnarLogSSERequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryColumnarLogSSEResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.maxResultRows)) {
      query["MaxResultRows"] = request.maxResultRows;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.SQL)) {
      query["SQL"] = request.SQL;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryColumnarLogSSE",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryColumnarLogSSEResponse>(await this.callApi(params, req, runtime), new $_model.QueryColumnarLogSSEResponse({}));
  }

  /**
   * Streams the complete column store audit logs.
   * 
   * @remarks
   * ***
   * 
   * @param request - QueryColumnarLogSSERequest
   * @returns QueryColumnarLogSSEResponse
   */
  async queryColumnarLogSSE(request: $_model.QueryColumnarLogSSERequest): Promise<$_model.QueryColumnarLogSSEResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryColumnarLogSSEWithOptions(request, runtime);
  }

  /**
   * Retrieves the database and table definitions, sessions, transactions, locks, and running status of a PolarDB-X instance based on the query type, and returns the results for the specified page.
   * 
   * @remarks
   * Specify the target instance and `Key`. The API operation executes the corresponding read-only SHOW query based on the `Key`. To specify a database or table, pass the original name, and the API operation constructs the query. If you call this operation as a RAM user, you must have the `polardbx:QueryShow` permission on the target instance.
   * For Enterprise Edition, compute nodes are queried. For Standard Edition, the primary storage node is queried. Available query types, `Full` parameter support, and returned columns vary based on the version and kernel capabilities. If the target instance cannot execute the selected query, the API operation may return `UnsupportedCapability`.
   * Each pagination request triggers a new query. Real-time data such as sessions, locks, and transactions may change between calls. If a single query returns more than 5,000 rows or a single page exceeds 60 KiB, `MetaQueryResultExceeded` is returned. If a single page is too large, reduce `PageSize`.
   * The following table lists the default SQL statements executed. `{db}` and `{table}` are derived from `DatabaseName` and `TableName`, respectively. Queries that require a database name but do not specify it in the SQL statement are executed in the specified database. If `Full=true` is specified, the API operation uses `SHOW FULL`, and support is determined by the target kernel. `?` represents the bound variable name.
   * | Key | Query content | Name parameters | Corresponding SQL |
   * | --- | --- | --- | --- |
   * | `DATABASES` | Database list | None | `SHOW DATABASES` |
   * | `CREATE_DATABASE` | Database definition | Database name | `` SHOW CREATE DATABASE `{db}` `` |
   * | `CREATE_TABLE` | Table definition | Database name, table name | `` SHOW CREATE TABLE `{db}`.`{table}` `` |
   * | `TABLES` | List of tables and views in the database | Database name | `` SHOW TABLES FROM `{db}` `` |
   * | `BROADCASTS` | Broadcast table list | Database name | `SHOW BROADCASTS` |
   * | `TABLEGROUP` | Table group information | Database name | `SHOW TABLEGROUP` |
   * | `TOPOLOGY` | Physical topology of the table | Database name, table name | `` SHOW TOPOLOGY FROM `{db}`.`{table}` `` |
   * | `TABLE_INFO` | Detailed information of the table | Database name, table name | `` SHOW TABLE INFO `{db}`.`{table}` `` |
   * | `STORAGE` | Storage node information | None | `SHOW STORAGE` |
   * | `DS` | Data source information | None | `SHOW DS` |
   * | `PROCESSLIST` | Sessions and executing statements | None | `SHOW PROCESSLIST` |
   * | `PHYSICAL_PROCESSLIST` | Sessions on physical storage nodes | None | `SHOW PHYSICAL_PROCESSLIST` |
   * | `TRANS` | Active transactions | Database name | `SHOW TRANS` |
   * | `COLUMNAR_TRANS` | Column store transactions | Database name | `SHOW COLUMNAR TRANS` |
   * | `LOCAL_DEADLOCKS` | Local deadlocks | None | `SHOW LOCAL DEADLOCKS` |
   * | `GLOBAL_DEADLOCKS` | Global deadlocks | None | `SHOW GLOBAL DEADLOCKS` |
   * | `METADATA_LOCK` | Metadata locks of the table | Database name, table name | `` SHOW METADATA LOCK `{db}`.`{table}` `` |
   * | `VARIABLES` | Global variables | Variable name | `SHOW GLOBAL VARIABLES`. If `VariableName` is specified, `SHOW GLOBAL VARIABLES WHERE Variable_name = ?` is executed. |
   * | `STATS` | Instance running statistics | None | `SHOW STATS` |
   * | `DDL` | DDL job list | Database name | `SHOW DDL` |
   * | `DDL_RESULT` | DDL job execution results | Database name | `SHOW DDL RESULT` |
   * | `DDL_STATUS` | DDL job execution status | Database name | `SHOW DDL STATUS` |
   * | `CCL_RULES` | Concurrency control rules | None | `SHOW CCL_RULES` |
   * | `SEQUENCES` | Sequence list | Database name | `SHOW SEQUENCES` |
   * 
   * @param request - QueryShowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryShowResponse
   */
  async queryShowWithOptions(request: $_model.QueryShowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryShowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceId)) {
      query["DBInstanceId"] = request.DBInstanceId;
    }

    if (!$dara.isNull(request.databaseName)) {
      query["DatabaseName"] = request.databaseName;
    }

    if (!$dara.isNull(request.full)) {
      query["Full"] = request.full;
    }

    if (!$dara.isNull(request.key)) {
      query["Key"] = request.key;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tableName)) {
      query["TableName"] = request.tableName;
    }

    if (!$dara.isNull(request.variableName)) {
      query["VariableName"] = request.variableName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryShow",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryShowResponse>(await this.callApi(params, req, runtime), new $_model.QueryShowResponse({}));
  }

  /**
   * Retrieves the database and table definitions, sessions, transactions, locks, and running status of a PolarDB-X instance based on the query type, and returns the results for the specified page.
   * 
   * @remarks
   * Specify the target instance and `Key`. The API operation executes the corresponding read-only SHOW query based on the `Key`. To specify a database or table, pass the original name, and the API operation constructs the query. If you call this operation as a RAM user, you must have the `polardbx:QueryShow` permission on the target instance.
   * For Enterprise Edition, compute nodes are queried. For Standard Edition, the primary storage node is queried. Available query types, `Full` parameter support, and returned columns vary based on the version and kernel capabilities. If the target instance cannot execute the selected query, the API operation may return `UnsupportedCapability`.
   * Each pagination request triggers a new query. Real-time data such as sessions, locks, and transactions may change between calls. If a single query returns more than 5,000 rows or a single page exceeds 60 KiB, `MetaQueryResultExceeded` is returned. If a single page is too large, reduce `PageSize`.
   * The following table lists the default SQL statements executed. `{db}` and `{table}` are derived from `DatabaseName` and `TableName`, respectively. Queries that require a database name but do not specify it in the SQL statement are executed in the specified database. If `Full=true` is specified, the API operation uses `SHOW FULL`, and support is determined by the target kernel. `?` represents the bound variable name.
   * | Key | Query content | Name parameters | Corresponding SQL |
   * | --- | --- | --- | --- |
   * | `DATABASES` | Database list | None | `SHOW DATABASES` |
   * | `CREATE_DATABASE` | Database definition | Database name | `` SHOW CREATE DATABASE `{db}` `` |
   * | `CREATE_TABLE` | Table definition | Database name, table name | `` SHOW CREATE TABLE `{db}`.`{table}` `` |
   * | `TABLES` | List of tables and views in the database | Database name | `` SHOW TABLES FROM `{db}` `` |
   * | `BROADCASTS` | Broadcast table list | Database name | `SHOW BROADCASTS` |
   * | `TABLEGROUP` | Table group information | Database name | `SHOW TABLEGROUP` |
   * | `TOPOLOGY` | Physical topology of the table | Database name, table name | `` SHOW TOPOLOGY FROM `{db}`.`{table}` `` |
   * | `TABLE_INFO` | Detailed information of the table | Database name, table name | `` SHOW TABLE INFO `{db}`.`{table}` `` |
   * | `STORAGE` | Storage node information | None | `SHOW STORAGE` |
   * | `DS` | Data source information | None | `SHOW DS` |
   * | `PROCESSLIST` | Sessions and executing statements | None | `SHOW PROCESSLIST` |
   * | `PHYSICAL_PROCESSLIST` | Sessions on physical storage nodes | None | `SHOW PHYSICAL_PROCESSLIST` |
   * | `TRANS` | Active transactions | Database name | `SHOW TRANS` |
   * | `COLUMNAR_TRANS` | Column store transactions | Database name | `SHOW COLUMNAR TRANS` |
   * | `LOCAL_DEADLOCKS` | Local deadlocks | None | `SHOW LOCAL DEADLOCKS` |
   * | `GLOBAL_DEADLOCKS` | Global deadlocks | None | `SHOW GLOBAL DEADLOCKS` |
   * | `METADATA_LOCK` | Metadata locks of the table | Database name, table name | `` SHOW METADATA LOCK `{db}`.`{table}` `` |
   * | `VARIABLES` | Global variables | Variable name | `SHOW GLOBAL VARIABLES`. If `VariableName` is specified, `SHOW GLOBAL VARIABLES WHERE Variable_name = ?` is executed. |
   * | `STATS` | Instance running statistics | None | `SHOW STATS` |
   * | `DDL` | DDL job list | Database name | `SHOW DDL` |
   * | `DDL_RESULT` | DDL job execution results | Database name | `SHOW DDL RESULT` |
   * | `DDL_STATUS` | DDL job execution status | Database name | `SHOW DDL STATUS` |
   * | `CCL_RULES` | Concurrency control rules | None | `SHOW CCL_RULES` |
   * | `SEQUENCES` | Sequence list | Database name | `SHOW SEQUENCES` |
   * 
   * @param request - QueryShowRequest
   * @returns QueryShowResponse
   */
  async queryShow(request: $_model.QueryShowRequest): Promise<$_model.QueryShowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryShowWithOptions(request, runtime);
  }

  /**
   * Refreshes the metadata of an import task.
   * 
   * @param request - RefreshImportMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshImportMetaResponse
   */
  async refreshImportMetaWithOptions(request: $_model.RefreshImportMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshImportMetaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshImportMeta",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RefreshImportMetaResponse>(await this.callApi(params, req, runtime), new $_model.RefreshImportMetaResponse({}));
  }

  /**
   * Refreshes the metadata of an import task.
   * 
   * @param request - RefreshImportMetaRequest
   * @returns RefreshImportMetaResponse
   */
  async refreshImportMeta(request: $_model.RefreshImportMetaRequest): Promise<$_model.RefreshImportMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.refreshImportMetaWithOptions(request, runtime);
  }

  /**
   * Calls the ReleaseColdDataVolume operation.
   * 
   * @param request - ReleaseColdDataVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseColdDataVolumeResponse
   */
  async releaseColdDataVolumeWithOptions(request: $_model.ReleaseColdDataVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseColdDataVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseColdDataVolume",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseColdDataVolumeResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseColdDataVolumeResponse({}));
  }

  /**
   * Calls the ReleaseColdDataVolume operation.
   * 
   * @param request - ReleaseColdDataVolumeRequest
   * @returns ReleaseColdDataVolumeResponse
   */
  async releaseColdDataVolume(request: $_model.ReleaseColdDataVolumeRequest): Promise<$_model.ReleaseColdDataVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseColdDataVolumeWithOptions(request, runtime);
  }

  /**
   * Closes the public network connection of a specified physical ReplicaSet for the context service.
   * 
   * @remarks
   * This operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - ReleaseContext0PublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseContext0PublicConnectionResponse
   */
  async releaseContext0PublicConnectionWithOptions(request: $_model.ReleaseContext0PublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseContext0PublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentConnectionString)) {
      query["CurrentConnectionString"] = request.currentConnectionString;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseContext0PublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseContext0PublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseContext0PublicConnectionResponse({}));
  }

  /**
   * Closes the public network connection of a specified physical ReplicaSet for the context service.
   * 
   * @remarks
   * This operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - ReleaseContext0PublicConnectionRequest
   * @returns ReleaseContext0PublicConnectionResponse
   */
  async releaseContext0PublicConnection(request: $_model.ReleaseContext0PublicConnectionRequest): Promise<$_model.ReleaseContext0PublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseContext0PublicConnectionWithOptions(request, runtime);
  }

  /**
   * Closes the public network connection for the ContextDB-X service ReplicaSet.
   * 
   * @remarks
   * This API operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - ReleaseContextDBPublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseContextDBPublicConnectionResponse
   */
  async releaseContextDBPublicConnectionWithOptions(request: $_model.ReleaseContextDBPublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseContextDBPublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentConnectionString)) {
      query["CurrentConnectionString"] = request.currentConnectionString;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.nodeType)) {
      query["NodeType"] = request.nodeType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseContextDBPublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseContextDBPublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseContextDBPublicConnectionResponse({}));
  }

  /**
   * Closes the public network connection for the ContextDB-X service ReplicaSet.
   * 
   * @remarks
   * This API operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - ReleaseContextDBPublicConnectionRequest
   * @returns ReleaseContextDBPublicConnectionResponse
   */
  async releaseContextDBPublicConnection(request: $_model.ReleaseContextDBPublicConnectionRequest): Promise<$_model.ReleaseContextDBPublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseContextDBPublicConnectionWithOptions(request, runtime);
  }

  /**
   * Releases the public network connection of an instance.
   * 
   * @param request - ReleaseInstancePublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseInstancePublicConnectionResponse
   */
  async releaseInstancePublicConnectionWithOptions(request: $_model.ReleaseInstancePublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseInstancePublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentConnectionString)) {
      query["CurrentConnectionString"] = request.currentConnectionString;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseInstancePublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseInstancePublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseInstancePublicConnectionResponse({}));
  }

  /**
   * Releases the public network connection of an instance.
   * 
   * @param request - ReleaseInstancePublicConnectionRequest
   * @returns ReleaseInstancePublicConnectionResponse
   */
  async releaseInstancePublicConnection(request: $_model.ReleaseInstancePublicConnectionRequest): Promise<$_model.ReleaseInstancePublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseInstancePublicConnectionWithOptions(request, runtime);
  }

  /**
   * Releases the public domain name for a Mem0 instance.
   * 
   * @remarks
   * This operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - ReleaseMem0PublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleaseMem0PublicConnectionResponse
   */
  async releaseMem0PublicConnectionWithOptions(request: $_model.ReleaseMem0PublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleaseMem0PublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentConnectionString)) {
      query["CurrentConnectionString"] = request.currentConnectionString;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleaseMem0PublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleaseMem0PublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.ReleaseMem0PublicConnectionResponse({}));
  }

  /**
   * Releases the public domain name for a Mem0 instance.
   * 
   * @remarks
   * This operation verifies that no active connections exist before a rollback task to ensure operational security.
   * 
   * @param request - ReleaseMem0PublicConnectionRequest
   * @returns ReleaseMem0PublicConnectionResponse
   */
  async releaseMem0PublicConnection(request: $_model.ReleaseMem0PublicConnectionRequest): Promise<$_model.ReleaseMem0PublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releaseMem0PublicConnectionWithOptions(request, runtime);
  }

  /**
   * Disables the public network connection for the Agent file service.
   * 
   * @remarks
   * Disables the public network connection for the Agent file service.
   * 
   * @param request - ReleasePxfsPublicConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReleasePxfsPublicConnectionResponse
   */
  async releasePxfsPublicConnectionWithOptions(request: $_model.ReleasePxfsPublicConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReleasePxfsPublicConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReleasePxfsPublicConnection",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReleasePxfsPublicConnectionResponse>(await this.callApi(params, req, runtime), new $_model.ReleasePxfsPublicConnectionResponse({}));
  }

  /**
   * Disables the public network connection for the Agent file service.
   * 
   * @remarks
   * Disables the public network connection for the Agent file service.
   * 
   * @param request - ReleasePxfsPublicConnectionRequest
   * @returns ReleasePxfsPublicConnectionResponse
   */
  async releasePxfsPublicConnection(request: $_model.ReleasePxfsPublicConnectionRequest): Promise<$_model.ReleasePxfsPublicConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.releasePxfsPublicConnectionWithOptions(request, runtime);
  }

  /**
   * Resets the password of an account.
   * 
   * @param request - ResetAccountPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetAccountPasswordResponse
   */
  async resetAccountPasswordWithOptions(request: $_model.ResetAccountPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetAccountPasswordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPassword)) {
      query["AccountPassword"] = request.accountPassword;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetAccountPassword",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetAccountPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetAccountPasswordResponse({}));
  }

  /**
   * Resets the password of an account.
   * 
   * @param request - ResetAccountPasswordRequest
   * @returns ResetAccountPasswordResponse
   */
  async resetAccountPassword(request: $_model.ResetAccountPasswordRequest): Promise<$_model.ResetAccountPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetAccountPasswordWithOptions(request, runtime);
  }

  /**
   * Resets the password of an account.
   * 
   * @remarks
   * ***
   * 
   * @param request - ResetAccountPasswordRestrictRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetAccountPasswordRestrictResponse
   */
  async resetAccountPasswordRestrictWithOptions(request: $_model.ResetAccountPasswordRestrictRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetAccountPasswordRestrictResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPassword)) {
      query["AccountPassword"] = request.accountPassword;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.securityAccountName)) {
      query["SecurityAccountName"] = request.securityAccountName;
    }

    if (!$dara.isNull(request.securityAccountPassword)) {
      query["SecurityAccountPassword"] = request.securityAccountPassword;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetAccountPasswordRestrict",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetAccountPasswordRestrictResponse>(await this.callApi(params, req, runtime), new $_model.ResetAccountPasswordRestrictResponse({}));
  }

  /**
   * Resets the password of an account.
   * 
   * @remarks
   * ***
   * 
   * @param request - ResetAccountPasswordRestrictRequest
   * @returns ResetAccountPasswordRestrictResponse
   */
  async resetAccountPasswordRestrict(request: $_model.ResetAccountPasswordRestrictRequest): Promise<$_model.ResetAccountPasswordRestrictResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetAccountPasswordRestrictWithOptions(request, runtime);
  }

  /**
   * Resets the API key of the memory engine.
   * 
   * @remarks
   * ***
   * 
   * @param request - ResetMem0AccountPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetMem0AccountPasswordResponse
   */
  async resetMem0AccountPasswordWithOptions(request: $_model.ResetMem0AccountPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetMem0AccountPasswordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.mem0ApiKey)) {
      query["Mem0ApiKey"] = request.mem0ApiKey;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetMem0AccountPassword",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetMem0AccountPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetMem0AccountPasswordResponse({}));
  }

  /**
   * Resets the API key of the memory engine.
   * 
   * @remarks
   * ***
   * 
   * @param request - ResetMem0AccountPasswordRequest
   * @returns ResetMem0AccountPasswordResponse
   */
  async resetMem0AccountPassword(request: $_model.ResetMem0AccountPasswordRequest): Promise<$_model.ResetMem0AccountPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetMem0AccountPasswordWithOptions(request, runtime);
  }

  /**
   * Resets the password of a PolarDB-X Search instance without requiring the old password. RAM permission verification is required.
   * 
   * @remarks
   * ***
   * 
   * @param request - ResetOpenSearchPasswordRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetOpenSearchPasswordResponse
   */
  async resetOpenSearchPasswordWithOptions(request: $_model.ResetOpenSearchPasswordRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetOpenSearchPasswordResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accountName)) {
      query["AccountName"] = request.accountName;
    }

    if (!$dara.isNull(request.accountPassword)) {
      query["AccountPassword"] = request.accountPassword;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetOpenSearchPassword",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetOpenSearchPasswordResponse>(await this.callApi(params, req, runtime), new $_model.ResetOpenSearchPasswordResponse({}));
  }

  /**
   * Resets the password of a PolarDB-X Search instance without requiring the old password. RAM permission verification is required.
   * 
   * @remarks
   * ***
   * 
   * @param request - ResetOpenSearchPasswordRequest
   * @returns ResetOpenSearchPasswordResponse
   */
  async resetOpenSearchPassword(request: $_model.ResetOpenSearchPasswordRequest): Promise<$_model.ResetOpenSearchPasswordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetOpenSearchPasswordWithOptions(request, runtime);
  }

  /**
   * Restarts an instance by calling the RestartDBInstance operation.
   * 
   * @param request - RestartDBInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartDBInstanceResponse
   */
  async restartDBInstanceWithOptions(request: $_model.RestartDBInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartDBInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartDBInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartDBInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RestartDBInstanceResponse({}));
  }

  /**
   * Restarts an instance by calling the RestartDBInstance operation.
   * 
   * @param request - RestartDBInstanceRequest
   * @returns RestartDBInstanceResponse
   */
  async restartDBInstance(request: $_model.RestartDBInstanceRequest): Promise<$_model.RestartDBInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartDBInstanceWithOptions(request, runtime);
  }

  /**
   * Restarts a data import task.
   * 
   * @param request - RestartDataImportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartDataImportTaskResponse
   */
  async restartDataImportTaskWithOptions(request: $_model.RestartDataImportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartDataImportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartDataImportTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartDataImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.RestartDataImportTaskResponse({}));
  }

  /**
   * Restarts a data import task.
   * 
   * @param request - RestartDataImportTaskRequest
   * @returns RestartDataImportTaskResponse
   */
  async restartDataImportTask(request: $_model.RestartDataImportTaskRequest): Promise<$_model.RestartDataImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartDataImportTaskWithOptions(request, runtime);
  }

  /**
   * Restarts a PolarDB-X Search instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - RestartOpenSearchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartOpenSearchResponse
   */
  async restartOpenSearchWithOptions(request: $_model.RestartOpenSearchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartOpenSearchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartOpenSearch",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartOpenSearchResponse>(await this.callApi(params, req, runtime), new $_model.RestartOpenSearchResponse({}));
  }

  /**
   * Restarts a PolarDB-X Search instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - RestartOpenSearchRequest
   * @returns RestartOpenSearchResponse
   */
  async restartOpenSearch(request: $_model.RestartOpenSearchRequest): Promise<$_model.RestartOpenSearchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartOpenSearchWithOptions(request, runtime);
  }

  /**
   * Restarts an Agent file service instance.
   * 
   * @remarks
   * Restarts an Agent file service instance.
   * 
   * @param request - RestartPxfsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartPxfsResponse
   */
  async restartPxfsWithOptions(request: $_model.RestartPxfsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartPxfsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartPxfs",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartPxfsResponse>(await this.callApi(params, req, runtime), new $_model.RestartPxfsResponse({}));
  }

  /**
   * Restarts an Agent file service instance.
   * 
   * @remarks
   * Restarts an Agent file service instance.
   * 
   * @param request - RestartPxfsRequest
   * @returns RestartPxfsResponse
   */
  async restartPxfs(request: $_model.RestartPxfsRequest): Promise<$_model.RestartPxfsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartPxfsWithOptions(request, runtime);
  }

  /**
   * Restarts a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - RestartSupabaseInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartSupabaseInstanceResponse
   */
  async restartSupabaseInstanceWithOptions(request: $_model.RestartSupabaseInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartSupabaseInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartSupabaseInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartSupabaseInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RestartSupabaseInstanceResponse({}));
  }

  /**
   * Restarts a Supabase instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - RestartSupabaseInstanceRequest
   * @returns RestartSupabaseInstanceResponse
   */
  async restartSupabaseInstance(request: $_model.RestartSupabaseInstanceRequest): Promise<$_model.RestartSupabaseInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartSupabaseInstanceWithOptions(request, runtime);
  }

  /**
   * Clones a PolarDB-X instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - RestoreDBInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestoreDBInstanceResponse
   */
  async restoreDBInstanceWithOptions(request: $_model.RestoreDBInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestoreDBInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoRenew)) {
      query["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.backupSetId)) {
      query["BackupSetId"] = request.backupSetId;
    }

    if (!$dara.isNull(request.backupSetRegion)) {
      query["BackupSetRegion"] = request.backupSetRegion;
    }

    if (!$dara.isNull(request.CNNodeCount)) {
      query["CNNodeCount"] = request.CNNodeCount;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.cloneInstanceName)) {
      query["CloneInstanceName"] = request.cloneInstanceName;
    }

    if (!$dara.isNull(request.cnClass)) {
      query["CnClass"] = request.cnClass;
    }

    if (!$dara.isNull(request.DBNodeClass)) {
      query["DBNodeClass"] = request.DBNodeClass;
    }

    if (!$dara.isNull(request.DBNodeCount)) {
      query["DBNodeCount"] = request.DBNodeCount;
    }

    if (!$dara.isNull(request.DNNodeCount)) {
      query["DNNodeCount"] = request.DNNodeCount;
    }

    if (!$dara.isNull(request.dnClass)) {
      query["DnClass"] = request.dnClass;
    }

    if (!$dara.isNull(request.engineVersion)) {
      query["EngineVersion"] = request.engineVersion;
    }

    if (!$dara.isNull(request.gdnRole)) {
      query["GdnRole"] = request.gdnRole;
    }

    if (!$dara.isNull(request.networkType)) {
      query["NetworkType"] = request.networkType;
    }

    if (!$dara.isNull(request.payType)) {
      query["PayType"] = request.payType;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.primaryZone)) {
      query["PrimaryZone"] = request.primaryZone;
    }

    if (!$dara.isNull(request.recoveryTypeCode)) {
      query["RecoveryTypeCode"] = request.recoveryTypeCode;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.restoreTime)) {
      query["RestoreTime"] = request.restoreTime;
    }

    if (!$dara.isNull(request.secondaryZone)) {
      query["SecondaryZone"] = request.secondaryZone;
    }

    if (!$dara.isNull(request.series)) {
      query["Series"] = request.series;
    }

    if (!$dara.isNull(request.serverlessConfiguration)) {
      query["ServerlessConfiguration"] = request.serverlessConfiguration;
    }

    if (!$dara.isNull(request.sourceInstanceRegion)) {
      query["SourceInstanceRegion"] = request.sourceInstanceRegion;
    }

    if (!$dara.isNull(request.storageType)) {
      query["StorageType"] = request.storageType;
    }

    if (!$dara.isNull(request.targetMode)) {
      query["TargetMode"] = request.targetMode;
    }

    if (!$dara.isNull(request.tertiaryZone)) {
      query["TertiaryZone"] = request.tertiaryZone;
    }

    if (!$dara.isNull(request.topologyType)) {
      query["TopologyType"] = request.topologyType;
    }

    if (!$dara.isNull(request.usedTime)) {
      query["UsedTime"] = request.usedTime;
    }

    if (!$dara.isNull(request.VPCId)) {
      query["VPCId"] = request.VPCId;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestoreDBInstance",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestoreDBInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RestoreDBInstanceResponse({}));
  }

  /**
   * Clones a PolarDB-X instance.
   * 
   * @remarks
   * ***
   * 
   * @param request - RestoreDBInstanceRequest
   * @returns RestoreDBInstanceResponse
   */
  async restoreDBInstance(request: $_model.RestoreDBInstanceRequest): Promise<$_model.RestoreDBInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restoreDBInstanceWithOptions(request, runtime);
  }

  /**
   * Revokes an access token for the Agent file service.
   * 
   * @remarks
   * Revokes an access token for the Agent file service.
   * 
   * @param request - RevokePxfsAccessTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokePxfsAccessTokenResponse
   */
  async revokePxfsAccessTokenWithOptions(request: $_model.RevokePxfsAccessTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RevokePxfsAccessTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["TenantId"] = request.tenantId;
    }

    if (!$dara.isNull(request.tokenId)) {
      query["TokenId"] = request.tokenId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokePxfsAccessToken",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RevokePxfsAccessTokenResponse>(await this.callApi(params, req, runtime), new $_model.RevokePxfsAccessTokenResponse({}));
  }

  /**
   * Revokes an access token for the Agent file service.
   * 
   * @remarks
   * Revokes an access token for the Agent file service.
   * 
   * @param request - RevokePxfsAccessTokenRequest
   * @returns RevokePxfsAccessTokenResponse
   */
  async revokePxfsAccessToken(request: $_model.RevokePxfsAccessTokenRequest): Promise<$_model.RevokePxfsAccessTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.revokePxfsAccessTokenWithOptions(request, runtime);
  }

  /**
   * Scales down nodes in a PolarDB-X Search cluster.
   * 
   * @remarks
   * ***
   * 
   * @param request - ScaleInOpenSearchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ScaleInOpenSearchResponse
   */
  async scaleInOpenSearchWithOptions(request: $_model.ScaleInOpenSearchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ScaleInOpenSearchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchNodeCount)) {
      query["SearchNodeCount"] = request.searchNodeCount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ScaleInOpenSearch",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ScaleInOpenSearchResponse>(await this.callApi(params, req, runtime), new $_model.ScaleInOpenSearchResponse({}));
  }

  /**
   * Scales down nodes in a PolarDB-X Search cluster.
   * 
   * @remarks
   * ***
   * 
   * @param request - ScaleInOpenSearchRequest
   * @returns ScaleInOpenSearchResponse
   */
  async scaleInOpenSearch(request: $_model.ScaleInOpenSearchRequest): Promise<$_model.ScaleInOpenSearchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.scaleInOpenSearchWithOptions(request, runtime);
  }

  /**
   * Scales out nodes in a PolarDB-X Search cluster.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - ScaleOutOpenSearchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ScaleOutOpenSearchResponse
   */
  async scaleOutOpenSearchWithOptions(request: $_model.ScaleOutOpenSearchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ScaleOutOpenSearchResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchNodeCount)) {
      query["SearchNodeCount"] = request.searchNodeCount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ScaleOutOpenSearch",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ScaleOutOpenSearchResponse>(await this.callApi(params, req, runtime), new $_model.ScaleOutOpenSearchResponse({}));
  }

  /**
   * Scales out nodes in a PolarDB-X Search cluster.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - ScaleOutOpenSearchRequest
   * @returns ScaleOutOpenSearchResponse
   */
  async scaleOutOpenSearch(request: $_model.ScaleOutOpenSearchRequest): Promise<$_model.ScaleOutOpenSearchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.scaleOutOpenSearchWithOptions(request, runtime);
  }

  /**
   * Skips the current step.
   * 
   * @param request - SkipCurrentStepRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SkipCurrentStepResponse
   */
  async skipCurrentStepWithOptions(request: $_model.SkipCurrentStepRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SkipCurrentStepResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.currentStep)) {
      query["CurrentStep"] = request.currentStep;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SkipCurrentStep",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SkipCurrentStepResponse>(await this.callApi(params, req, runtime), new $_model.SkipCurrentStepResponse({}));
  }

  /**
   * Skips the current step.
   * 
   * @param request - SkipCurrentStepRequest
   * @returns SkipCurrentStepResponse
   */
  async skipCurrentStep(request: $_model.SkipCurrentStepRequest): Promise<$_model.SkipCurrentStepResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.skipCurrentStepWithOptions(request, runtime);
  }

  /**
   * Starts a database cutover for a database migration or synchronization task.
   * 
   * @param request - StartSwitchDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartSwitchDatabaseResponse
   */
  async startSwitchDatabaseWithOptions(request: $_model.StartSwitchDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartSwitchDatabaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dstMainConnectString)) {
      query["DstMainConnectString"] = request.dstMainConnectString;
    }

    if (!$dara.isNull(request.dstMainPort)) {
      query["DstMainPort"] = request.dstMainPort;
    }

    if (!$dara.isNull(request.isModifyEndpoint)) {
      query["IsModifyEndpoint"] = request.isModifyEndpoint;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    if (!$dara.isNull(request.srcMainConnectString)) {
      query["SrcMainConnectString"] = request.srcMainConnectString;
    }

    if (!$dara.isNull(request.srcMainPort)) {
      query["SrcMainPort"] = request.srcMainPort;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartSwitchDatabase",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartSwitchDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.StartSwitchDatabaseResponse({}));
  }

  /**
   * Starts a database cutover for a database migration or synchronization task.
   * 
   * @param request - StartSwitchDatabaseRequest
   * @returns StartSwitchDatabaseResponse
   */
  async startSwitchDatabase(request: $_model.StartSwitchDatabaseRequest): Promise<$_model.StartSwitchDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startSwitchDatabaseWithOptions(request, runtime);
  }

  /**
   * Stops a data import task.
   * 
   * @param request - StopDataImportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopDataImportTaskResponse
   */
  async stopDataImportTaskWithOptions(request: $_model.StopDataImportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopDataImportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.slinkTaskId)) {
      query["SlinkTaskId"] = request.slinkTaskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopDataImportTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopDataImportTaskResponse>(await this.callApi(params, req, runtime), new $_model.StopDataImportTaskResponse({}));
  }

  /**
   * Stops a data import task.
   * 
   * @param request - StopDataImportTaskRequest
   * @returns StopDataImportTaskResponse
   */
  async stopDataImportTask(request: $_model.StopDataImportTaskRequest): Promise<$_model.StopDataImportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopDataImportTaskWithOptions(request, runtime);
  }

  /**
   * Creates a SQL flashback task by calling the SubmitSqlFlashbackTask operation.
   * 
   * @param request - SubmitSqlFlashbackTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSqlFlashbackTaskResponse
   */
  async submitSqlFlashbackTaskWithOptions(request: $_model.SubmitSqlFlashbackTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSqlFlashbackTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dbName)) {
      query["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.polardbxInstanceId)) {
      query["PolardbxInstanceId"] = request.polardbxInstanceId;
    }

    if (!$dara.isNull(request.recallRestoreType)) {
      query["RecallRestoreType"] = request.recallRestoreType;
    }

    if (!$dara.isNull(request.recallType)) {
      query["RecallType"] = request.recallType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.sqlPk)) {
      query["SqlPk"] = request.sqlPk;
    }

    if (!$dara.isNull(request.sqlType)) {
      query["SqlType"] = request.sqlType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.tableName)) {
      query["TableName"] = request.tableName;
    }

    if (!$dara.isNull(request.traceId)) {
      query["TraceId"] = request.traceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSqlFlashbackTask",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSqlFlashbackTaskResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSqlFlashbackTaskResponse({}));
  }

  /**
   * Creates a SQL flashback task by calling the SubmitSqlFlashbackTask operation.
   * 
   * @param request - SubmitSqlFlashbackTaskRequest
   * @returns SubmitSqlFlashbackTaskResponse
   */
  async submitSqlFlashbackTask(request: $_model.SubmitSqlFlashbackTaskRequest): Promise<$_model.SubmitSqlFlashbackTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitSqlFlashbackTaskWithOptions(request, runtime);
  }

  /**
   * Switches the zone of the primary node for a PolarDB-X instance.
   * 
   * @param request - SwitchDBInstanceHARequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SwitchDBInstanceHAResponse
   */
  async switchDBInstanceHAWithOptions(request: $_model.SwitchDBInstanceHARequest, runtime: $dara.RuntimeOptions): Promise<$_model.SwitchDBInstanceHAResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchTime)) {
      query["SwitchTime"] = request.switchTime;
    }

    if (!$dara.isNull(request.switchTimeMode)) {
      query["SwitchTimeMode"] = request.switchTimeMode;
    }

    if (!$dara.isNull(request.targetPrimaryAzoneId)) {
      query["TargetPrimaryAzoneId"] = request.targetPrimaryAzoneId;
    }

    if (!$dara.isNull(request.targetPrimaryRegionId)) {
      query["TargetPrimaryRegionId"] = request.targetPrimaryRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SwitchDBInstanceHA",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SwitchDBInstanceHAResponse>(await this.callApi(params, req, runtime), new $_model.SwitchDBInstanceHAResponse({}));
  }

  /**
   * Switches the zone of the primary node for a PolarDB-X instance.
   * 
   * @param request - SwitchDBInstanceHARequest
   * @returns SwitchDBInstanceHAResponse
   */
  async switchDBInstanceHA(request: $_model.SwitchDBInstanceHARequest): Promise<$_model.SwitchDBInstanceHAResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.switchDBInstanceHAWithOptions(request, runtime);
  }

  /**
   * Performs a primary/secondary switchover for a global database network (GDN).
   * 
   * @param request - SwitchGdnMemberRoleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SwitchGdnMemberRoleResponse
   */
  async switchGdnMemberRoleWithOptions(request: $_model.SwitchGdnMemberRoleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SwitchGdnMemberRoleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.dstMainConnectString)) {
      query["DstMainConnectString"] = request.dstMainConnectString;
    }

    if (!$dara.isNull(request.dstMainPort)) {
      query["DstMainPort"] = request.dstMainPort;
    }

    if (!$dara.isNull(request.isModifyEndpoint)) {
      query["IsModifyEndpoint"] = request.isModifyEndpoint;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.srcMainConnectString)) {
      query["SrcMainConnectString"] = request.srcMainConnectString;
    }

    if (!$dara.isNull(request.srcMainPort)) {
      query["SrcMainPort"] = request.srcMainPort;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    if (!$dara.isNull(request.taskTimeout)) {
      query["TaskTimeout"] = request.taskTimeout;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SwitchGdnMemberRole",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SwitchGdnMemberRoleResponse>(await this.callApi(params, req, runtime), new $_model.SwitchGdnMemberRoleResponse({}));
  }

  /**
   * Performs a primary/secondary switchover for a global database network (GDN).
   * 
   * @param request - SwitchGdnMemberRoleRequest
   * @returns SwitchGdnMemberRoleResponse
   */
  async switchGdnMemberRole(request: $_model.SwitchGdnMemberRoleRequest): Promise<$_model.SwitchGdnMemberRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.switchGdnMemberRoleWithOptions(request, runtime);
  }

  /**
   * Calls the TagResources operation to add tags to resources.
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
      version: "2020-02-02",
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
   * Calls the TagResources operation to add tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Removes tags from resources.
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
      version: "2020-02-02",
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
   * Removes tags from resources.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies the backup policy of an instance.
   * 
   * @param request - UpdateBackupPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBackupPolicyResponse
   */
  async updateBackupPolicyWithOptions(request: $_model.UpdateBackupPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBackupPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backupPeriod)) {
      query["BackupPeriod"] = request.backupPeriod;
    }

    if (!$dara.isNull(request.backupPlanBegin)) {
      query["BackupPlanBegin"] = request.backupPlanBegin;
    }

    if (!$dara.isNull(request.backupSetRetention)) {
      query["BackupSetRetention"] = request.backupSetRetention;
    }

    if (!$dara.isNull(request.backupType)) {
      query["BackupType"] = request.backupType;
    }

    if (!$dara.isNull(request.backupWay)) {
      query["BackupWay"] = request.backupWay;
    }

    if (!$dara.isNull(request.coldDataBackupInterval)) {
      query["ColdDataBackupInterval"] = request.coldDataBackupInterval;
    }

    if (!$dara.isNull(request.coldDataBackupRetention)) {
      query["ColdDataBackupRetention"] = request.coldDataBackupRetention;
    }

    if (!$dara.isNull(request.crossRegionDataBackupRetention)) {
      query["CrossRegionDataBackupRetention"] = request.crossRegionDataBackupRetention;
    }

    if (!$dara.isNull(request.crossRegionFilterValue)) {
      query["CrossRegionFilterValue"] = request.crossRegionFilterValue;
    }

    if (!$dara.isNull(request.crossRegionLogBackupRetention)) {
      query["CrossRegionLogBackupRetention"] = request.crossRegionLogBackupRetention;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.destCrossRegion)) {
      query["DestCrossRegion"] = request.destCrossRegion;
    }

    if (!$dara.isNull(request.enableImmutableBackup)) {
      query["EnableImmutableBackup"] = request.enableImmutableBackup;
    }

    if (!$dara.isNull(request.forceCleanOnHighSpaceUsage)) {
      query["ForceCleanOnHighSpaceUsage"] = request.forceCleanOnHighSpaceUsage;
    }

    if (!$dara.isNull(request.isCrossRegionDataBackupEnabled)) {
      query["IsCrossRegionDataBackupEnabled"] = request.isCrossRegionDataBackupEnabled;
    }

    if (!$dara.isNull(request.isCrossRegionLogBackupEnabled)) {
      query["IsCrossRegionLogBackupEnabled"] = request.isCrossRegionLogBackupEnabled;
    }

    if (!$dara.isNull(request.isEnabled)) {
      query["IsEnabled"] = request.isEnabled;
    }

    if (!$dara.isNull(request.localLogRetention)) {
      query["LocalLogRetention"] = request.localLogRetention;
    }

    if (!$dara.isNull(request.localLogRetentionNumber)) {
      query["LocalLogRetentionNumber"] = request.localLogRetentionNumber;
    }

    if (!$dara.isNull(request.logLocalRetentionSpace)) {
      query["LogLocalRetentionSpace"] = request.logLocalRetentionSpace;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.removeLogRetention)) {
      query["RemoveLogRetention"] = request.removeLogRetention;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBackupPolicy",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBackupPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBackupPolicyResponse({}));
  }

  /**
   * Modifies the backup policy of an instance.
   * 
   * @param request - UpdateBackupPolicyRequest
   * @returns UpdateBackupPolicyResponse
   */
  async updateBackupPolicy(request: $_model.UpdateBackupPolicyRequest): Promise<$_model.UpdateBackupPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateBackupPolicyWithOptions(request, runtime);
  }

  /**
   * Modifies instance labels.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - UpdateCustinsParamRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCustinsParamResponse
   */
  async updateCustinsParamWithOptions(request: $_model.UpdateCustinsParamRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCustinsParamResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.value)) {
      query["Value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCustinsParam",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCustinsParamResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCustinsParamResponse({}));
  }

  /**
   * Modifies instance labels.
   * 
   * @remarks
   * <props="china">For more information about instance accounts, see [Account management](https://help.aliyun.com/document_detail/172163.html).
   * 
   * @param request - UpdateCustinsParamRequest
   * @returns UpdateCustinsParamResponse
   */
  async updateCustinsParam(request: $_model.UpdateCustinsParamRequest): Promise<$_model.UpdateCustinsParamResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateCustinsParamWithOptions(request, runtime);
  }

  /**
   * Updates the SSL configuration of an instance.
   * 
   * @param request - UpdateDBInstanceSSLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDBInstanceSSLResponse
   */
  async updateDBInstanceSSLWithOptions(request: $_model.UpdateDBInstanceSSLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDBInstanceSSLResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.certCommonName)) {
      query["CertCommonName"] = request.certCommonName;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.enableSSL)) {
      query["EnableSSL"] = request.enableSSL;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDBInstanceSSL",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDBInstanceSSLResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDBInstanceSSLResponse({}));
  }

  /**
   * Updates the SSL configuration of an instance.
   * 
   * @param request - UpdateDBInstanceSSLRequest
   * @returns UpdateDBInstanceSSLResponse
   */
  async updateDBInstanceSSL(request: $_model.UpdateDBInstanceSSLRequest): Promise<$_model.UpdateDBInstanceSSLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDBInstanceSSLWithOptions(request, runtime);
  }

  /**
   * Enables Transparent Data Encryption (TDE) for an instance.
   * 
   * @param request - UpdateDBInstanceTDERequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDBInstanceTDEResponse
   */
  async updateDBInstanceTDEWithOptions(request: $_model.UpdateDBInstanceTDERequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDBInstanceTDEResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.encryptionKey)) {
      query["EncryptionKey"] = request.encryptionKey;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.roleArn)) {
      query["RoleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.TDEStatus)) {
      query["TDEStatus"] = request.TDEStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDBInstanceTDE",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDBInstanceTDEResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDBInstanceTDEResponse({}));
  }

  /**
   * Enables Transparent Data Encryption (TDE) for an instance.
   * 
   * @param request - UpdateDBInstanceTDERequest
   * @returns UpdateDBInstanceTDEResponse
   */
  async updateDBInstanceTDE(request: $_model.UpdateDBInstanceTDERequest): Promise<$_model.UpdateDBInstanceTDEResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDBInstanceTDEWithOptions(request, runtime);
  }

  /**
   * Changes the number of nodes for a PolarDB-X instance, including scaling out and scaling in. This request generates an order.
   * 
   * @param request - UpdatePolarDBXInstanceNodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePolarDBXInstanceNodeResponse
   */
  async updatePolarDBXInstanceNodeWithOptions(request: $_model.UpdatePolarDBXInstanceNodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePolarDBXInstanceNodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.addDNSpec)) {
      query["AddDNSpec"] = request.addDNSpec;
    }

    if (!$dara.isNull(request.CNNodeCount)) {
      query["CNNodeCount"] = request.CNNodeCount;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.DNNodeCount)) {
      query["DNNodeCount"] = request.DNNodeCount;
    }

    if (!$dara.isNull(request.dbInstanceNodeCount)) {
      query["DbInstanceNodeCount"] = request.dbInstanceNodeCount;
    }

    if (!$dara.isNull(request.deleteDNIds)) {
      query["DeleteDNIds"] = request.deleteDNIds;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.storagePoolName)) {
      query["StoragePoolName"] = request.storagePoolName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePolarDBXInstanceNode",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePolarDBXInstanceNodeResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePolarDBXInstanceNodeResponse({}));
  }

  /**
   * Changes the number of nodes for a PolarDB-X instance, including scaling out and scaling in. This request generates an order.
   * 
   * @param request - UpdatePolarDBXInstanceNodeRequest
   * @returns UpdatePolarDBXInstanceNodeResponse
   */
  async updatePolarDBXInstanceNode(request: $_model.UpdatePolarDBXInstanceNodeRequest): Promise<$_model.UpdatePolarDBXInstanceNodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePolarDBXInstanceNodeWithOptions(request, runtime);
  }

  /**
   * Upgrades the version of a PolarDB-X CDC node.
   * 
   * @param request - UpgradeCDCVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeCDCVersionResponse
   */
  async upgradeCDCVersionWithOptions(request: $_model.UpgradeCDCVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeCDCVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cdcDbVersion)) {
      query["CdcDbVersion"] = request.cdcDbVersion;
    }

    if (!$dara.isNull(request.cdcMinorVersion)) {
      query["CdcMinorVersion"] = request.cdcMinorVersion;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeCDCVersion",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeCDCVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeCDCVersionResponse({}));
  }

  /**
   * Upgrades the version of a PolarDB-X CDC node.
   * 
   * @param request - UpgradeCDCVersionRequest
   * @returns UpgradeCDCVersionResponse
   */
  async upgradeCDCVersion(request: $_model.UpgradeCDCVersionRequest): Promise<$_model.UpgradeCDCVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeCDCVersionWithOptions(request, runtime);
  }

  /**
   * Updates the column store version.
   * 
   * @param request - UpgradeColumnarVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeColumnarVersionResponse
   */
  async upgradeColumnarVersionWithOptions(request: $_model.UpgradeColumnarVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeColumnarVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.columnarVersion)) {
      query["ColumnarVersion"] = request.columnarVersion;
    }

    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeColumnarVersion",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeColumnarVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeColumnarVersionResponse({}));
  }

  /**
   * Updates the column store version.
   * 
   * @param request - UpgradeColumnarVersionRequest
   * @returns UpgradeColumnarVersionResponse
   */
  async upgradeColumnarVersion(request: $_model.UpgradeColumnarVersionRequest): Promise<$_model.UpgradeColumnarVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeColumnarVersionWithOptions(request, runtime);
  }

  /**
   * Invokes the UpgradeDBInstanceKernelVersion operation to update the kernel version of an instance.
   * 
   * @param request - UpgradeDBInstanceKernelVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeDBInstanceKernelVersionResponse
   */
  async upgradeDBInstanceKernelVersionWithOptions(request: $_model.UpgradeDBInstanceKernelVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeDBInstanceKernelVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.minorVersion)) {
      query["MinorVersion"] = request.minorVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.switchMode)) {
      query["SwitchMode"] = request.switchMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeDBInstanceKernelVersion",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeDBInstanceKernelVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeDBInstanceKernelVersionResponse({}));
  }

  /**
   * Invokes the UpgradeDBInstanceKernelVersion operation to update the kernel version of an instance.
   * 
   * @param request - UpgradeDBInstanceKernelVersionRequest
   * @returns UpgradeDBInstanceKernelVersionResponse
   */
  async upgradeDBInstanceKernelVersion(request: $_model.UpgradeDBInstanceKernelVersionRequest): Promise<$_model.UpgradeDBInstanceKernelVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeDBInstanceKernelVersionWithOptions(request, runtime);
  }

  /**
   * Upgrades the minor version of the Agent file service.
   * 
   * @remarks
   * Upgrades the minor version of the Agent file service.
   * 
   * @param request - UpgradePxfsVersionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradePxfsVersionResponse
   */
  async upgradePxfsVersionWithOptions(request: $_model.UpgradePxfsVersionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradePxfsVersionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DBInstanceName)) {
      query["DBInstanceName"] = request.DBInstanceName;
    }

    if (!$dara.isNull(request.minorVersion)) {
      query["MinorVersion"] = request.minorVersion;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradePxfsVersion",
      version: "2020-02-02",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradePxfsVersionResponse>(await this.callApi(params, req, runtime), new $_model.UpgradePxfsVersionResponse({}));
  }

  /**
   * Upgrades the minor version of the Agent file service.
   * 
   * @remarks
   * Upgrades the minor version of the Agent file service.
   * 
   * @param request - UpgradePxfsVersionRequest
   * @returns UpgradePxfsVersionResponse
   */
  async upgradePxfsVersion(request: $_model.UpgradePxfsVersionRequest): Promise<$_model.UpgradePxfsVersionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradePxfsVersionWithOptions(request, runtime);
  }

}
