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
    this._productId = "Kvcachestore";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("kvcachestore", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Mounts multiple KVCache instances to the virtualization side in batches.
   * 
   * @remarks
   * This operation is asynchronous. A return value of Attaching indicates that the request is accepted. Call ListKVCacheStoreAttachInfo to query the mount records. When the record status changes to Attached, the mounting is complete.
   * * The KVCacheStore must be in the Available or InUse state before it can be mounted.
   * 
   * @param request - AttachKVCacheStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AttachKVCacheStoreResponse
   */
  async attachKVCacheStoreWithOptions(request: $_model.AttachKVCacheStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AttachKVCacheStoreResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.arns)) {
      query["Arns"] = request.arns;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceIds)) {
      query["ResourceIds"] = request.resourceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AttachKVCacheStore",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AttachKVCacheStoreResponse>(await this.callApi(params, req, runtime), new $_model.AttachKVCacheStoreResponse({}));
  }

  /**
   * Mounts multiple KVCache instances to the virtualization side in batches.
   * 
   * @remarks
   * This operation is asynchronous. A return value of Attaching indicates that the request is accepted. Call ListKVCacheStoreAttachInfo to query the mount records. When the record status changes to Attached, the mounting is complete.
   * * The KVCacheStore must be in the Available or InUse state before it can be mounted.
   * 
   * @param request - AttachKVCacheStoreRequest
   * @returns AttachKVCacheStoreResponse
   */
  async attachKVCacheStore(request: $_model.AttachKVCacheStoreRequest): Promise<$_model.AttachKVCacheStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.attachKVCacheStoreWithOptions(request, runtime);
  }

  /**
   * Creates a KVCacheInstance.
   * 
   * @remarks
   * This operation is asynchronous. After a successful response is returned, the KVCacheStore enters the Creating state. You can call the GetKVCacheStore or ListKVCacheStores operation to query the status of the KVCacheStore. The KVCacheStore becomes available after its status changes to Available.
   * * Use ClientToken to ensure request idempotence in case of network exceptions. If you make repeated calls with the same ClientToken and request parameters, the same KVCacheStore ID and order ID are returned. If the request parameters change, an IdempotentParameterMismatch error is returned.
   * * Creating a KVCacheStore synchronously generates an order. The operation returns an OrderId. You can view the order in the Expenses and Costs console. For more information, see View and manage orders.
   * 
   * @param request - CreateKVCacheStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateKVCacheStoreResponse
   */
  async createKVCacheStoreWithOptions(request: $_model.CreateKVCacheStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateKVCacheStoreResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.capacity)) {
      query["Capacity"] = request.capacity;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.hpnZone)) {
      query["HpnZone"] = request.hpnZone;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.paymentType)) {
      query["PaymentType"] = request.paymentType;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateKVCacheStore",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateKVCacheStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateKVCacheStoreResponse({}));
  }

  /**
   * Creates a KVCacheInstance.
   * 
   * @remarks
   * This operation is asynchronous. After a successful response is returned, the KVCacheStore enters the Creating state. You can call the GetKVCacheStore or ListKVCacheStores operation to query the status of the KVCacheStore. The KVCacheStore becomes available after its status changes to Available.
   * * Use ClientToken to ensure request idempotence in case of network exceptions. If you make repeated calls with the same ClientToken and request parameters, the same KVCacheStore ID and order ID are returned. If the request parameters change, an IdempotentParameterMismatch error is returned.
   * * Creating a KVCacheStore synchronously generates an order. The operation returns an OrderId. You can view the order in the Expenses and Costs console. For more information, see View and manage orders.
   * 
   * @param request - CreateKVCacheStoreRequest
   * @returns CreateKVCacheStoreResponse
   */
  async createKVCacheStore(request: $_model.CreateKVCacheStoreRequest): Promise<$_model.CreateKVCacheStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createKVCacheStoreWithOptions(request, runtime);
  }

  /**
   * Deletes a KVCacheInstance instance.
   * 
   * @remarks
   * The delete operation is irreversible. Data in the KVCacheStore will be cleared and cannot be recovered. Proceed with caution.
   * * Billing stops after the deletion process starts.
   * * The KVCacheStore to be deleted cannot be in the Creating state.
   * * The KVCacheStore to be deleted cannot have mount records in the Attaching or Attached state.
   * 
   * @param request - DeleteKVCacheStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteKVCacheStoreResponse
   */
  async deleteKVCacheStoreWithOptions(request: $_model.DeleteKVCacheStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteKVCacheStoreResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.kvcsId)) {
      query["KvcsId"] = request.kvcsId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteKVCacheStore",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteKVCacheStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteKVCacheStoreResponse({}));
  }

  /**
   * Deletes a KVCacheInstance instance.
   * 
   * @remarks
   * The delete operation is irreversible. Data in the KVCacheStore will be cleared and cannot be recovered. Proceed with caution.
   * * Billing stops after the deletion process starts.
   * * The KVCacheStore to be deleted cannot be in the Creating state.
   * * The KVCacheStore to be deleted cannot have mount records in the Attaching or Attached state.
   * 
   * @param request - DeleteKVCacheStoreRequest
   * @returns DeleteKVCacheStoreResponse
   */
  async deleteKVCacheStore(request: $_model.DeleteKVCacheStoreRequest): Promise<$_model.DeleteKVCacheStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteKVCacheStoreWithOptions(request, runtime);
  }

  /**
   * Queries the regions where KVCacheStore is enabled.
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

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2026-06-17",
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
   * Queries the regions where KVCacheStore is enabled.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * Queries the available zones for KVCacheStore in a specified region.
   * 
   * @param request - DescribeZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZonesResponse
   */
  async describeZonesWithOptions(request: $_model.DescribeZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZonesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZones",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZonesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZonesResponse({}));
  }

  /**
   * Queries the available zones for KVCacheStore in a specified region.
   * 
   * @param request - DescribeZonesRequest
   * @returns DescribeZonesResponse
   */
  async describeZones(request: $_model.DescribeZonesRequest): Promise<$_model.DescribeZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZonesWithOptions(request, runtime);
  }

  /**
   * Detaches multiple KVCache instances from the virtualization side.
   * 
   * @remarks
   * This operation is asynchronous. A return value of Detaching indicates that the request is accepted. Call ListKVCacheStoreAttachInfo to query the mount records. If no record is found for the specified KvcsId and VscId, the detach operation is complete.
   * 
   * @param request - DetachKVCacheStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DetachKVCacheStoreResponse
   */
  async detachKVCacheStoreWithOptions(request: $_model.DetachKVCacheStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DetachKVCacheStoreResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceIds)) {
      query["ResourceIds"] = request.resourceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DetachKVCacheStore",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DetachKVCacheStoreResponse>(await this.callApi(params, req, runtime), new $_model.DetachKVCacheStoreResponse({}));
  }

  /**
   * Detaches multiple KVCache instances from the virtualization side.
   * 
   * @remarks
   * This operation is asynchronous. A return value of Detaching indicates that the request is accepted. Call ListKVCacheStoreAttachInfo to query the mount records. If no record is found for the specified KvcsId and VscId, the detach operation is complete.
   * 
   * @param request - DetachKVCacheStoreRequest
   * @returns DetachKVCacheStoreResponse
   */
  async detachKVCacheStore(request: $_model.DetachKVCacheStoreRequest): Promise<$_model.DetachKVCacheStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.detachKVCacheStoreWithOptions(request, runtime);
  }

  /**
   * Queries the details of a KvCacheStore instance.
   * 
   * @param request - GetKVCacheStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetKVCacheStoreResponse
   */
  async getKVCacheStoreWithOptions(request: $_model.GetKVCacheStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetKVCacheStoreResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.kvcsId)) {
      query["KvcsId"] = request.kvcsId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetKVCacheStore",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetKVCacheStoreResponse>(await this.callApi(params, req, runtime), new $_model.GetKVCacheStoreResponse({}));
  }

  /**
   * Queries the details of a KvCacheStore instance.
   * 
   * @param request - GetKVCacheStoreRequest
   * @returns GetKVCacheStoreResponse
   */
  async getKVCacheStore(request: $_model.GetKVCacheStoreRequest): Promise<$_model.GetKVCacheStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getKVCacheStoreWithOptions(request, runtime);
  }

  /**
   * Queries the mount information of KVCache instances in batches.
   * 
   * @remarks
   * This operation has no status restrictions on KVCacheStore. If the KVCacheStore is in the Creating state, an empty list is returned.
   * * A KVCacheStore can be mounted to multiple VSCs. Multiple mount records may be returned for each KVCacheStore.
   * * This operation supports batch queries. You can query up to 100 KVCacheStores in a single call.
   * * This operation supports page number-based pagination (PageNumber and PageSize) and cursor-based pagination (NextToken and MaxResults). If both sets of pagination parameters are provided, cursor-based pagination takes precedence.
   * 
   * @param request - ListKVCacheStoreAttachInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKVCacheStoreAttachInfoResponse
   */
  async listKVCacheStoreAttachInfoWithOptions(request: $_model.ListKVCacheStoreAttachInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKVCacheStoreAttachInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.kvcsIds)) {
      query["KvcsIds"] = request.kvcsIds;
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

    if (!$dara.isNull(request.vscId)) {
      query["VscId"] = request.vscId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKVCacheStoreAttachInfo",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKVCacheStoreAttachInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListKVCacheStoreAttachInfoResponse({}));
  }

  /**
   * Queries the mount information of KVCache instances in batches.
   * 
   * @remarks
   * This operation has no status restrictions on KVCacheStore. If the KVCacheStore is in the Creating state, an empty list is returned.
   * * A KVCacheStore can be mounted to multiple VSCs. Multiple mount records may be returned for each KVCacheStore.
   * * This operation supports batch queries. You can query up to 100 KVCacheStores in a single call.
   * * This operation supports page number-based pagination (PageNumber and PageSize) and cursor-based pagination (NextToken and MaxResults). If both sets of pagination parameters are provided, cursor-based pagination takes precedence.
   * 
   * @param request - ListKVCacheStoreAttachInfoRequest
   * @returns ListKVCacheStoreAttachInfoResponse
   */
  async listKVCacheStoreAttachInfo(request: $_model.ListKVCacheStoreAttachInfoRequest): Promise<$_model.ListKVCacheStoreAttachInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKVCacheStoreAttachInfoWithOptions(request, runtime);
  }

  /**
   * Queries the list of available HpnZones for a specified KVCacheStore instance.
   * 
   * @remarks
   * This operation queries available HpnZones for a KVCacheStore instance. Use this operation to query optional HPN cluster IDs before you scale out or migrate a KVCacheStore instance.
   * 
   * @param request - ListKVCacheStoreAvailableHpnZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKVCacheStoreAvailableHpnZonesResponse
   */
  async listKVCacheStoreAvailableHpnZonesWithOptions(request: $_model.ListKVCacheStoreAvailableHpnZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKVCacheStoreAvailableHpnZonesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.kvcsIds)) {
      query["KvcsIds"] = request.kvcsIds;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKVCacheStoreAvailableHpnZones",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKVCacheStoreAvailableHpnZonesResponse>(await this.callApi(params, req, runtime), new $_model.ListKVCacheStoreAvailableHpnZonesResponse({}));
  }

  /**
   * Queries the list of available HpnZones for a specified KVCacheStore instance.
   * 
   * @remarks
   * This operation queries available HpnZones for a KVCacheStore instance. Use this operation to query optional HPN cluster IDs before you scale out or migrate a KVCacheStore instance.
   * 
   * @param request - ListKVCacheStoreAvailableHpnZonesRequest
   * @returns ListKVCacheStoreAvailableHpnZonesResponse
   */
  async listKVCacheStoreAvailableHpnZones(request: $_model.ListKVCacheStoreAvailableHpnZonesRequest): Promise<$_model.ListKVCacheStoreAvailableHpnZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKVCacheStoreAvailableHpnZonesWithOptions(request, runtime);
  }

  /**
   * Queries the available VSC resources associated with a specified KVCacheStore instance.
   * 
   * @param request - ListKVCacheStoreAvailableVscsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKVCacheStoreAvailableVscsResponse
   */
  async listKVCacheStoreAvailableVscsWithOptions(request: $_model.ListKVCacheStoreAvailableVscsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKVCacheStoreAvailableVscsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.arns)) {
      query["Arns"] = request.arns;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.kvcsId)) {
      query["KvcsId"] = request.kvcsId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKVCacheStoreAvailableVscs",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKVCacheStoreAvailableVscsResponse>(await this.callApi(params, req, runtime), new $_model.ListKVCacheStoreAvailableVscsResponse({}));
  }

  /**
   * Queries the available VSC resources associated with a specified KVCacheStore instance.
   * 
   * @param request - ListKVCacheStoreAvailableVscsRequest
   * @returns ListKVCacheStoreAvailableVscsResponse
   */
  async listKVCacheStoreAvailableVscs(request: $_model.ListKVCacheStoreAvailableVscsRequest): Promise<$_model.ListKVCacheStoreAvailableVscsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKVCacheStoreAvailableVscsWithOptions(request, runtime);
  }

  /**
   * Queries a list of KVCache instances.
   * 
   * @remarks
   * Supports two pagination methods: page number pagination (PageNumber + PageSize) and cursor pagination (NextToken + MaxResults). If both are provided, page number pagination takes precedence.
   * 
   * @param request - ListKVCacheStoresRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKVCacheStoresResponse
   */
  async listKVCacheStoresWithOptions(request: $_model.ListKVCacheStoresRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKVCacheStoresResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.kvcsIds)) {
      query["KvcsIds"] = request.kvcsIds;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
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

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKVCacheStores",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKVCacheStoresResponse>(await this.callApi(params, req, runtime), new $_model.ListKVCacheStoresResponse({}));
  }

  /**
   * Queries a list of KVCache instances.
   * 
   * @remarks
   * Supports two pagination methods: page number pagination (PageNumber + PageSize) and cursor pagination (NextToken + MaxResults). If both are provided, page number pagination takes precedence.
   * 
   * @param request - ListKVCacheStoresRequest
   * @returns ListKVCacheStoresResponse
   */
  async listKVCacheStores(request: $_model.ListKVCacheStoresRequest): Promise<$_model.ListKVCacheStoresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKVCacheStoresWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of a KVCacheStore.
   * 
   * @remarks
   * You can modify the Name, Description, and Capacity. The cluster ID (HpnZone) cannot be modified after creation.
   * * Modifying the Capacity triggers a specification change order, and the API returns an OrderId. Modifying only the Name or Description does not generate an order.
   * 
   * @param request - UpdateKVCacheStoreRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKVCacheStoreResponse
   */
  async updateKVCacheStoreWithOptions(request: $_model.UpdateKVCacheStoreRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKVCacheStoreResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.capacity)) {
      query["Capacity"] = request.capacity;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.kvcsId)) {
      query["KvcsId"] = request.kvcsId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKVCacheStore",
      version: "2026-06-17",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKVCacheStoreResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKVCacheStoreResponse({}));
  }

  /**
   * Modifies the attributes of a KVCacheStore.
   * 
   * @remarks
   * You can modify the Name, Description, and Capacity. The cluster ID (HpnZone) cannot be modified after creation.
   * * Modifying the Capacity triggers a specification change order, and the API returns an OrderId. Modifying only the Name or Description does not generate an order.
   * 
   * @param request - UpdateKVCacheStoreRequest
   * @returns UpdateKVCacheStoreResponse
   */
  async updateKVCacheStore(request: $_model.UpdateKVCacheStoreRequest): Promise<$_model.UpdateKVCacheStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateKVCacheStoreWithOptions(request, runtime);
  }

}
