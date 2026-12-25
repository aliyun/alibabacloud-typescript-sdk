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
    this._productId = "DlfNext";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dlfnext", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Updates the data catalog.
   * 
   * @param request - AlterCatalogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterCatalogResponse
   */
  async alterCatalogWithOptions(catalog: string, request: $_model.AlterCatalogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterCatalogResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removals)) {
      body["removals"] = request.removals;
    }

    if (!$dara.isNull(request.updates)) {
      body["updates"] = request.updates;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterCatalog",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/${$dara.URL.percentEncode(catalog)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AlterCatalogResponse>(await this.callApi(params, req, runtime), new $_model.AlterCatalogResponse({}));
  }

  /**
   * Updates the data catalog.
   * 
   * @param request - AlterCatalogRequest
   * @returns AlterCatalogResponse
   */
  async alterCatalog(catalog: string, request: $_model.AlterCatalogRequest): Promise<$_model.AlterCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterCatalogWithOptions(catalog, request, headers, runtime);
  }

  /**
   * Updates a database.
   * 
   * @param request - AlterDatabaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterDatabaseResponse
   */
  async alterDatabaseWithOptions(catalogId: string, database: string, request: $_model.AlterDatabaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removals)) {
      body["removals"] = request.removals;
    }

    if (!$dara.isNull(request.updates)) {
      body["updates"] = request.updates;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterDatabase",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AlterDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.AlterDatabaseResponse({}));
  }

  /**
   * Updates a database.
   * 
   * @param request - AlterDatabaseRequest
   * @returns AlterDatabaseResponse
   */
  async alterDatabase(catalogId: string, database: string, request: $_model.AlterDatabaseRequest): Promise<$_model.AlterDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterDatabaseWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Transitions the storage class of a specified partition or restores the partition.
   * 
   * @remarks
   * Performs an asynchronous commit for a restore (TO_RESTORE) or storage class transform (TO_STANDARD, TO_IA, TO_ARCHIVE, or TO_COLD_ARCHIVE) action for a specified registered partition.
   * For automatic transitions between hot and cold partitions, configure lifecycle rules in the console to automatically execute them. This operation is primarily used to manually restore cold archive or archive partitions on demand before reading, or to occasionally adjust the storage class of a single partition.
   * If a partition was transitioned to archive or cold archive less than 2 days ago and requires early restoration, invoke RefreshPartitionStorage to confirm that archiving is complete (storageRefreshStatus is CONFIRMED) before initiating the restore.
   * 
   * @param request - AlterPartitionStorageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterPartitionStorageResponse
   */
  async alterPartitionStorageWithOptions(catalogId: string, database: string, table: string, request: $_model.AlterPartitionStorageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterPartitionStorageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.partitionName)) {
      body["partitionName"] = request.partitionName;
    }

    if (!$dara.isNull(request.storageAction)) {
      body["storageAction"] = request.storageAction;
    }

    if (!$dara.isNull(request.storageActionParams)) {
      body["storageActionParams"] = request.storageActionParams;
    }

    if (!$dara.isNull(request.storageClass)) {
      body["storageClass"] = request.storageClass;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterPartitionStorage",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/partitions/storage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterPartitionStorageResponse>(await this.callApi(params, req, runtime), new $_model.AlterPartitionStorageResponse({}));
  }

  /**
   * Transitions the storage class of a specified partition or restores the partition.
   * 
   * @remarks
   * Performs an asynchronous commit for a restore (TO_RESTORE) or storage class transform (TO_STANDARD, TO_IA, TO_ARCHIVE, or TO_COLD_ARCHIVE) action for a specified registered partition.
   * For automatic transitions between hot and cold partitions, configure lifecycle rules in the console to automatically execute them. This operation is primarily used to manually restore cold archive or archive partitions on demand before reading, or to occasionally adjust the storage class of a single partition.
   * If a partition was transitioned to archive or cold archive less than 2 days ago and requires early restoration, invoke RefreshPartitionStorage to confirm that archiving is complete (storageRefreshStatus is CONFIRMED) before initiating the restore.
   * 
   * @param request - AlterPartitionStorageRequest
   * @returns AlterPartitionStorageResponse
   */
  async alterPartitionStorage(catalogId: string, database: string, table: string, request: $_model.AlterPartitionStorageRequest): Promise<$_model.AlterPartitionStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterPartitionStorageWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Updates a receiver.
   * 
   * @param request - AlterReceiverRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterReceiverResponse
   */
  async alterReceiverWithOptions(receiver: string, request: $_model.AlterReceiverRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterReceiverResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      body["comment"] = request.comment;
    }

    if (!$dara.isNull(request.receiverName)) {
      body["receiverName"] = request.receiverName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterReceiver",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/receivers/${$dara.URL.percentEncode(receiver)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterReceiverResponse>(await this.callApi(params, req, runtime), new $_model.AlterReceiverResponse({}));
  }

  /**
   * Updates a receiver.
   * 
   * @param request - AlterReceiverRequest
   * @returns AlterReceiverResponse
   */
  async alterReceiver(receiver: string, request: $_model.AlterReceiverRequest): Promise<$_model.AlterReceiverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterReceiverWithOptions(receiver, request, headers, runtime);
  }

  /**
   * Updates a share.
   * 
   * @param request - AlterShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterShareResponse
   */
  async alterShareWithOptions(share: string, request: $_model.AlterShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterShareResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      body["comment"] = request.comment;
    }

    if (!$dara.isNull(request.enableWrite)) {
      body["enableWrite"] = request.enableWrite;
    }

    if (!$dara.isNull(request.shareName)) {
      body["shareName"] = request.shareName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterShare",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterShareResponse>(await this.callApi(params, req, runtime), new $_model.AlterShareResponse({}));
  }

  /**
   * Updates a share.
   * 
   * @param request - AlterShareRequest
   * @returns AlterShareResponse
   */
  async alterShare(share: string, request: $_model.AlterShareRequest): Promise<$_model.AlterShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterShareWithOptions(share, request, headers, runtime);
  }

  /**
   * Updates the receivers in a share.
   * 
   * @param request - AlterShareReceiversRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterShareReceiversResponse
   */
  async alterShareReceiversWithOptions(share: string, request: $_model.AlterShareReceiversRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterShareReceiversResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addedReceivers)) {
      body["addedReceivers"] = request.addedReceivers;
    }

    if (!$dara.isNull(request.removedReceivers)) {
      body["removedReceivers"] = request.removedReceivers;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterShareReceivers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}/receivers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterShareReceiversResponse>(await this.callApi(params, req, runtime), new $_model.AlterShareReceiversResponse({}));
  }

  /**
   * Updates the receivers in a share.
   * 
   * @param request - AlterShareReceiversRequest
   * @returns AlterShareReceiversResponse
   */
  async alterShareReceivers(share: string, request: $_model.AlterShareReceiversRequest): Promise<$_model.AlterShareReceiversResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterShareReceiversWithOptions(share, request, headers, runtime);
  }

  /**
   * Modifies shared resources.
   * 
   * @param request - AlterShareResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterShareResourcesResponse
   */
  async alterShareResourcesWithOptions(share: string, request: $_model.AlterShareResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterShareResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.catalogId)) {
      body["catalogId"] = request.catalogId;
    }

    if (!$dara.isNull(request.shareResourceList)) {
      body["shareResourceList"] = request.shareResourceList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterShareResources",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}/resources`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterShareResourcesResponse>(await this.callApi(params, req, runtime), new $_model.AlterShareResourcesResponse({}));
  }

  /**
   * Modifies shared resources.
   * 
   * @param request - AlterShareResourcesRequest
   * @returns AlterShareResourcesResponse
   */
  async alterShareResources(share: string, request: $_model.AlterShareResourcesRequest): Promise<$_model.AlterShareResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterShareResourcesWithOptions(share, request, headers, runtime);
  }

  /**
   * Updates table information in the data lake by name.
   * 
   * @param request - AlterTableRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterTableResponse
   */
  async alterTableWithOptions(catalogId: string, database: string, table: string, request: $_model.AlterTableRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterTableResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.changes)) {
      body["changes"] = request.changes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterTable",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterTableResponse>(await this.callApi(params, req, runtime), new $_model.AlterTableResponse({}));
  }

  /**
   * Updates table information in the data lake by name.
   * 
   * @param request - AlterTableRequest
   * @returns AlterTableResponse
   */
  async alterTable(catalogId: string, database: string, table: string, request: $_model.AlterTableRequest): Promise<$_model.AlterTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterTableWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Changes the table schema.
   * 
   * @param request - AlterTableSchemaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterTableSchemaResponse
   */
  async alterTableSchemaWithOptions(catalogId: string, database: string, table: string, request: $_model.AlterTableSchemaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterTableSchemaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.schema)) {
      body["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterTableSchema",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/schema`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterTableSchemaResponse>(await this.callApi(params, req, runtime), new $_model.AlterTableSchemaResponse({}));
  }

  /**
   * Changes the table schema.
   * 
   * @param request - AlterTableSchemaRequest
   * @returns AlterTableSchemaResponse
   */
  async alterTableSchema(catalogId: string, database: string, table: string, request: $_model.AlterTableSchemaRequest): Promise<$_model.AlterTableSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterTableSchemaWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Converts the storage class of a specified non-partitioned table or restores the table.
   * 
   * @remarks
   * Submits a restore or storage class conversion action for a non-partitioned table. Valid actions include TO_RESTORE, TO_STANDARD, TO_IA, TO_ARCHIVE, and TO_COLD_ARCHIVE. If the table was converted to Archive or Cold Archive less than 2 days ago and needs to be restored in advance, call RefreshTableStorage to confirm that the archiving is complete (storageRefreshStatus is CONFIRMED) before initiating the restore.
   * 
   * @param request - AlterTableStorageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AlterTableStorageResponse
   */
  async alterTableStorageWithOptions(catalogId: string, database: string, table: string, request: $_model.AlterTableStorageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AlterTableStorageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.storageAction)) {
      body["storageAction"] = request.storageAction;
    }

    if (!$dara.isNull(request.storageActionParams)) {
      body["storageActionParams"] = request.storageActionParams;
    }

    if (!$dara.isNull(request.storageClass)) {
      body["storageClass"] = request.storageClass;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AlterTableStorage",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/storage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.AlterTableStorageResponse>(await this.callApi(params, req, runtime), new $_model.AlterTableStorageResponse({}));
  }

  /**
   * Converts the storage class of a specified non-partitioned table or restores the table.
   * 
   * @remarks
   * Submits a restore or storage class conversion action for a non-partitioned table. Valid actions include TO_RESTORE, TO_STANDARD, TO_IA, TO_ARCHIVE, and TO_COLD_ARCHIVE. If the table was converted to Archive or Cold Archive less than 2 days ago and needs to be restored in advance, call RefreshTableStorage to confirm that the archiving is complete (storageRefreshStatus is CONFIRMED) before initiating the restore.
   * 
   * @param request - AlterTableStorageRequest
   * @returns AlterTableStorageResponse
   */
  async alterTableStorage(catalogId: string, database: string, table: string, request: $_model.AlterTableStorageRequest): Promise<$_model.AlterTableStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.alterTableStorageWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Grants permissions in batches.
   * 
   * @param request - BatchGrantPermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchGrantPermissionsResponse
   */
  async batchGrantPermissionsWithOptions(catalogId: string, request: $_model.BatchGrantPermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchGrantPermissionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.permissions)) {
      body["permissions"] = request.permissions;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchGrantPermissions",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/permissions/${$dara.URL.percentEncode(catalogId)}/batchgrant`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchGrantPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.BatchGrantPermissionsResponse({}));
  }

  /**
   * Grants permissions in batches.
   * 
   * @param request - BatchGrantPermissionsRequest
   * @returns BatchGrantPermissionsResponse
   */
  async batchGrantPermissions(catalogId: string, request: $_model.BatchGrantPermissionsRequest): Promise<$_model.BatchGrantPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchGrantPermissionsWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Revokes authorizations in batches.
   * 
   * @param request - BatchRevokePermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchRevokePermissionsResponse
   */
  async batchRevokePermissionsWithOptions(catalogId: string, request: $_model.BatchRevokePermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.BatchRevokePermissionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.permissions)) {
      body["permissions"] = request.permissions;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchRevokePermissions",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/permissions/${$dara.URL.percentEncode(catalogId)}/batchrevoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchRevokePermissionsResponse>(await this.callApi(params, req, runtime), new $_model.BatchRevokePermissionsResponse({}));
  }

  /**
   * Revokes authorizations in batches.
   * 
   * @param request - BatchRevokePermissionsRequest
   * @returns BatchRevokePermissionsResponse
   */
  async batchRevokePermissions(catalogId: string, request: $_model.BatchRevokePermissionsRequest): Promise<$_model.BatchRevokePermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.batchRevokePermissionsWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Creates a data catalog.
   * 
   * @param request - CreateCatalogRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCatalogResponse
   */
  async createCatalogWithOptions(request: $_model.CreateCatalogRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCatalogResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isShared)) {
      body["isShared"] = request.isShared;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.options)) {
      body["options"] = request.options;
    }

    if (!$dara.isNull(request.shareId)) {
      body["shareId"] = request.shareId;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCatalog",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCatalogResponse>(await this.callApi(params, req, runtime), new $_model.CreateCatalogResponse({}));
  }

  /**
   * Creates a data catalog.
   * 
   * @param request - CreateCatalogRequest
   * @returns CreateCatalogResponse
   */
  async createCatalog(request: $_model.CreateCatalogRequest): Promise<$_model.CreateCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCatalogWithOptions(request, headers, runtime);
  }

  /**
   * Creates a database.
   * 
   * @param request - CreateDatabaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDatabaseResponse
   */
  async createDatabaseWithOptions(catalogId: string, request: $_model.CreateDatabaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.options)) {
      body["options"] = request.options;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDatabase",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.CreateDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.CreateDatabaseResponse({}));
  }

  /**
   * Creates a database.
   * 
   * @param request - CreateDatabaseRequest
   * @returns CreateDatabaseResponse
   */
  async createDatabase(catalogId: string, request: $_model.CreateDatabaseRequest): Promise<$_model.CreateDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDatabaseWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Creates a recipient.
   * 
   * @param request - CreateReceiverRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateReceiverResponse
   */
  async createReceiverWithOptions(request: $_model.CreateReceiverRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateReceiverResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      body["comment"] = request.comment;
    }

    if (!$dara.isNull(request.receiverName)) {
      body["receiverName"] = request.receiverName;
    }

    if (!$dara.isNull(request.receiverTenantId)) {
      body["receiverTenantId"] = request.receiverTenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateReceiver",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/receivers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.CreateReceiverResponse>(await this.callApi(params, req, runtime), new $_model.CreateReceiverResponse({}));
  }

  /**
   * Creates a recipient.
   * 
   * @param request - CreateReceiverRequest
   * @returns CreateReceiverResponse
   */
  async createReceiver(request: $_model.CreateReceiverRequest): Promise<$_model.CreateReceiverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createReceiverWithOptions(request, headers, runtime);
  }

  /**
   * Creates a role.
   * 
   * @param request - CreateRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRoleResponse
   */
  async createRoleWithOptions(request: $_model.CreateRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRoleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.roleName)) {
      body["roleName"] = request.roleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRole",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.CreateRoleResponse>(await this.callApi(params, req, runtime), new $_model.CreateRoleResponse({}));
  }

  /**
   * Creates a role.
   * 
   * @param request - CreateRoleRequest
   * @returns CreateRoleResponse
   */
  async createRole(request: $_model.CreateRoleRequest): Promise<$_model.CreateRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createRoleWithOptions(request, headers, runtime);
  }

  /**
   * Creates a share.
   * 
   * @param request - CreateShareRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateShareResponse
   */
  async createShareWithOptions(request: $_model.CreateShareRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateShareResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comment)) {
      body["comment"] = request.comment;
    }

    if (!$dara.isNull(request.enableWrite)) {
      body["enableWrite"] = request.enableWrite;
    }

    if (!$dara.isNull(request.shareName)) {
      body["shareName"] = request.shareName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateShare",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.CreateShareResponse>(await this.callApi(params, req, runtime), new $_model.CreateShareResponse({}));
  }

  /**
   * Creates a share.
   * 
   * @param request - CreateShareRequest
   * @returns CreateShareResponse
   */
  async createShare(request: $_model.CreateShareRequest): Promise<$_model.CreateShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createShareWithOptions(request, headers, runtime);
  }

  /**
   * Creates a data table in a data lake.
   * 
   * @param request - CreateTableRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTableResponse
   */
  async createTableWithOptions(catalogId: string, database: string, request: $_model.CreateTableRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTableResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.identifier)) {
      body["identifier"] = request.identifier;
    }

    if (!$dara.isNull(request.schema)) {
      body["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTable",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.CreateTableResponse>(await this.callApi(params, req, runtime), new $_model.CreateTableResponse({}));
  }

  /**
   * Creates a data table in a data lake.
   * 
   * @param request - CreateTableRequest
   * @returns CreateTableResponse
   */
  async createTable(catalogId: string, database: string, request: $_model.CreateTableRequest): Promise<$_model.CreateTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTableWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Deletes a role.
   * 
   * @param request - DeleteRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRoleResponse
   */
  async deleteRoleWithOptions(request: $_model.DeleteRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRoleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.rolePrincipal)) {
      query["rolePrincipal"] = request.rolePrincipal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRole",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DeleteRoleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRoleResponse({}));
  }

  /**
   * Deletes a role.
   * 
   * @param request - DeleteRoleRequest
   * @returns DeleteRoleResponse
   */
  async deleteRole(request: $_model.DeleteRoleRequest): Promise<$_model.DeleteRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteRoleWithOptions(request, headers, runtime);
  }

  /**
   * Queries the regions where DLF is activated.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/service/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries the regions where DLF is activated.
   * @returns DescribeRegionsResponse
   */
  async describeRegions(): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeRegionsWithOptions(headers, runtime);
  }

  /**
   * Deletes a data lake data catalog. The deletion fails unless the following conditions are met: all tables and self-managed databases in the catalog are deleted, and at least 24 hours have passed since the databases and tables were deleted.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DropCatalogResponse
   */
  async dropCatalogWithOptions(catalog: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DropCatalogResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DropCatalog",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/${$dara.URL.percentEncode(catalog)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DropCatalogResponse>(await this.callApi(params, req, runtime), new $_model.DropCatalogResponse({}));
  }

  /**
   * Deletes a data lake data catalog. The deletion fails unless the following conditions are met: all tables and self-managed databases in the catalog are deleted, and at least 24 hours have passed since the databases and tables were deleted.
   * @returns DropCatalogResponse
   */
  async dropCatalog(catalog: string): Promise<$_model.DropCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.dropCatalogWithOptions(catalog, headers, runtime);
  }

  /**
   * Deletes a database in a data lake.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DropDatabaseResponse
   */
  async dropDatabaseWithOptions(catalogId: string, database: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DropDatabaseResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DropDatabase",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DropDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.DropDatabaseResponse({}));
  }

  /**
   * Deletes a database in a data lake.
   * @returns DropDatabaseResponse
   */
  async dropDatabase(catalogId: string, database: string): Promise<$_model.DropDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.dropDatabaseWithOptions(catalogId, database, headers, runtime);
  }

  /**
   * Deletes a recipient.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DropReceiverResponse
   */
  async dropReceiverWithOptions(receiver: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DropReceiverResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DropReceiver",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/receivers/${$dara.URL.percentEncode(receiver)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DropReceiverResponse>(await this.callApi(params, req, runtime), new $_model.DropReceiverResponse({}));
  }

  /**
   * Deletes a recipient.
   * @returns DropReceiverResponse
   */
  async dropReceiver(receiver: string): Promise<$_model.DropReceiverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.dropReceiverWithOptions(receiver, headers, runtime);
  }

  /**
   * Deletes a share.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DropShareResponse
   */
  async dropShareWithOptions(share: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DropShareResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DropShare",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DropShareResponse>(await this.callApi(params, req, runtime), new $_model.DropShareResponse({}));
  }

  /**
   * Deletes a share.
   * @returns DropShareResponse
   */
  async dropShare(share: string): Promise<$_model.DropShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.dropShareWithOptions(share, headers, runtime);
  }

  /**
   * Deletes a table in a data lake.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DropTableResponse
   */
  async dropTableWithOptions(catalogId: string, database: string, table: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DropTableResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DropTable",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.DropTableResponse>(await this.callApi(params, req, runtime), new $_model.DropTableResponse({}));
  }

  /**
   * Deletes a table in a data lake.
   * @returns DropTableResponse
   */
  async dropTable(catalogId: string, database: string, table: string): Promise<$_model.DropTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.dropTableWithOptions(catalogId, database, table, headers, runtime);
  }

  /**
   * Retrieves the tenant access control settings.
   * 
   * @param request - GetAccessControlSettingsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAccessControlSettingsResponse
   */
  async getAccessControlSettingsWithOptions(request: $_model.GetAccessControlSettingsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAccessControlSettingsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAccessControlSettings",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/access-control-settings`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAccessControlSettingsResponse>(await this.callApi(params, req, runtime), new $_model.GetAccessControlSettingsResponse({}));
  }

  /**
   * Retrieves the tenant access control settings.
   * 
   * @param request - GetAccessControlSettingsRequest
   * @returns GetAccessControlSettingsResponse
   */
  async getAccessControlSettings(request: $_model.GetAccessControlSettingsRequest): Promise<$_model.GetAccessControlSettingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAccessControlSettingsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of the data catalog.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogResponse
   */
  async getCatalogWithOptions(catalog: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalog",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/${$dara.URL.percentEncode(catalog)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogResponse({}));
  }

  /**
   * Retrieves the details of the data catalog.
   * @returns GetCatalogResponse
   */
  async getCatalog(catalog: string): Promise<$_model.GetCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCatalogWithOptions(catalog, headers, runtime);
  }

  /**
   * Retrieves the details of a data catalog.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogByIdResponse
   */
  async getCatalogByIdWithOptions(id: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogByIdResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogById",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/id/${$dara.URL.percentEncode(id)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogByIdResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogByIdResponse({}));
  }

  /**
   * Retrieves the details of a data catalog.
   * @returns GetCatalogByIdResponse
   */
  async getCatalogById(id: string): Promise<$_model.GetCatalogByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCatalogByIdWithOptions(id, headers, runtime);
  }

  /**
   * Retrieves the DLF data access role ARN and KMS key policy authorization statement required to configure BYOK SSE KMS for a catalog. This operation returns the DLF data access role and KMS key policy authorization statement required to configure BYOK SSE KMS. The customer master key is configured at the catalog level through oss.sse.kms.key-id. When creating a table, you can enable SSE KMS for the table by setting the table property oss.sse.kms.enabled=true. Tables with KMS encryption enabled and tables without encryption can coexist under the same catalog.
   * 
   * @remarks
   * This operation returns the DLF data access role and KMS key policy authorization statement required to configure BYOK SSE KMS. The customer master key is configured at the catalog level through oss.sse.kms.key-id. When creating a table, you can enable SSE KMS for the table by setting the table property oss.sse.kms.enabled=true. Tables with KMS encryption enabled and tables without encryption can coexist under the same catalog.
   * 
   * @param request - GetCatalogKmsGrantsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogKmsGrantsResponse
   */
  async getCatalogKmsGrantsWithOptions(catalog: string, request: $_model.GetCatalogKmsGrantsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogKmsGrantsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogKmsGrants",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/${$dara.URL.percentEncode(catalog)}/kms/grants`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogKmsGrantsResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogKmsGrantsResponse({}));
  }

  /**
   * Retrieves the DLF data access role ARN and KMS key policy authorization statement required to configure BYOK SSE KMS for a catalog. This operation returns the DLF data access role and KMS key policy authorization statement required to configure BYOK SSE KMS. The customer master key is configured at the catalog level through oss.sse.kms.key-id. When creating a table, you can enable SSE KMS for the table by setting the table property oss.sse.kms.enabled=true. Tables with KMS encryption enabled and tables without encryption can coexist under the same catalog.
   * 
   * @remarks
   * This operation returns the DLF data access role and KMS key policy authorization statement required to configure BYOK SSE KMS. The customer master key is configured at the catalog level through oss.sse.kms.key-id. When creating a table, you can enable SSE KMS for the table by setting the table property oss.sse.kms.enabled=true. Tables with KMS encryption enabled and tables without encryption can coexist under the same catalog.
   * 
   * @param request - GetCatalogKmsGrantsRequest
   * @returns GetCatalogKmsGrantsResponse
   */
  async getCatalogKmsGrants(catalog: string, request: $_model.GetCatalogKmsGrantsRequest): Promise<$_model.GetCatalogKmsGrantsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCatalogKmsGrantsWithOptions(catalog, request, headers, runtime);
  }

  /**
   * Retrieves the storage overview of a data catalog.
   * 
   * @param request - GetCatalogSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogSummaryResponse
   */
  async getCatalogSummaryWithOptions(catalogId: string, request: $_model.GetCatalogSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogSummary",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/storage-summary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogSummaryResponse({}));
  }

  /**
   * Retrieves the storage overview of a data catalog.
   * 
   * @param request - GetCatalogSummaryRequest
   * @returns GetCatalogSummaryResponse
   */
  async getCatalogSummary(catalogId: string, request: $_model.GetCatalogSummaryRequest): Promise<$_model.GetCatalogSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCatalogSummaryWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Retrieves the storage overview trends of a data catalog.
   * 
   * @param request - GetCatalogSummaryTrendRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogSummaryTrendResponse
   */
  async getCatalogSummaryTrendWithOptions(catalogId: string, request: $_model.GetCatalogSummaryTrendRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogSummaryTrendResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endDate)) {
      query["endDate"] = request.endDate;
    }

    if (!$dara.isNull(request.startDate)) {
      query["startDate"] = request.startDate;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogSummaryTrend",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/storage-summary/trend`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogSummaryTrendResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogSummaryTrendResponse({}));
  }

  /**
   * Retrieves the storage overview trends of a data catalog.
   * 
   * @param request - GetCatalogSummaryTrendRequest
   * @returns GetCatalogSummaryTrendResponse
   */
  async getCatalogSummaryTrend(catalogId: string, request: $_model.GetCatalogSummaryTrendRequest): Promise<$_model.GetCatalogSummaryTrendResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCatalogSummaryTrendWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Obtains temporary access credentials for a data lake catalog.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCatalogTokenResponse
   */
  async getCatalogTokenWithOptions(catalog: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCatalogTokenResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCatalogToken",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/${$dara.URL.percentEncode(catalog)}/token`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCatalogTokenResponse>(await this.callApi(params, req, runtime), new $_model.GetCatalogTokenResponse({}));
  }

  /**
   * Obtains temporary access credentials for a data lake catalog.
   * @returns GetCatalogTokenResponse
   */
  async getCatalogToken(catalog: string): Promise<$_model.GetCatalogTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCatalogTokenWithOptions(catalog, headers, runtime);
  }

  /**
   * Retrieves the details of a specific database in a data lake.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDatabaseResponse
   */
  async getDatabaseWithOptions(catalogId: string, database: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDatabaseResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDatabase",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.GetDatabaseResponse({}));
  }

  /**
   * Retrieves the details of a specific database in a data lake.
   * @returns GetDatabaseResponse
   */
  async getDatabase(catalogId: string, database: string): Promise<$_model.GetDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDatabaseWithOptions(catalogId, database, headers, runtime);
  }

  /**
   * Retrieves the database storage overview.
   * 
   * @param request - GetDatabaseSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDatabaseSummaryResponse
   */
  async getDatabaseSummaryWithOptions(catalogId: string, database: string, request: $_model.GetDatabaseSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDatabaseSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDatabaseSummary",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/storage-summary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDatabaseSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetDatabaseSummaryResponse({}));
  }

  /**
   * Retrieves the database storage overview.
   * 
   * @param request - GetDatabaseSummaryRequest
   * @returns GetDatabaseSummaryResponse
   */
  async getDatabaseSummary(catalogId: string, database: string, request: $_model.GetDatabaseSummaryRequest): Promise<$_model.GetDatabaseSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDatabaseSummaryWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Queries the Iceberg database.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIcebergNamespaceResponse
   */
  async getIcebergNamespaceWithOptions(catalogId: string, namespace: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIcebergNamespaceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIcebergNamespace",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/iceberg/dlf/v1/${$dara.URL.percentEncode(catalogId)}/namespaces/${$dara.URL.percentEncode(namespace)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIcebergNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.GetIcebergNamespaceResponse({}));
  }

  /**
   * Queries the Iceberg database.
   * @returns GetIcebergNamespaceResponse
   */
  async getIcebergNamespace(catalogId: string, namespace: string): Promise<$_model.GetIcebergNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIcebergNamespaceWithOptions(catalogId, namespace, headers, runtime);
  }

  /**
   * Retrieves the details of a table.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIcebergTableResponse
   */
  async getIcebergTableWithOptions(catalogId: string, namespace: string, table: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIcebergTableResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIcebergTable",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/iceberg/dlf/v1/${$dara.URL.percentEncode(catalogId)}/namespaces/${$dara.URL.percentEncode(namespace)}/tables/${$dara.URL.percentEncode(table)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIcebergTableResponse>(await this.callApi(params, req, runtime), new $_model.GetIcebergTableResponse({}));
  }

  /**
   * Retrieves the details of a table.
   * @returns GetIcebergTableResponse
   */
  async getIcebergTable(catalogId: string, namespace: string, table: string): Promise<$_model.GetIcebergTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIcebergTableWithOptions(catalogId, namespace, table, headers, runtime);
  }

  /**
   * Retrieves a query.
   * 
   * @param request - GetQueryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetQueryResponse
   */
  async getQueryWithOptions(queryId: string, request: $_model.GetQueryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetQueryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetQuery",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/query/${$dara.URL.percentEncode(queryId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetQueryResponse>(await this.callApi(params, req, runtime), new $_model.GetQueryResponse({}));
  }

  /**
   * Retrieves a query.
   * 
   * @param request - GetQueryRequest
   * @returns GetQueryResponse
   */
  async getQuery(queryId: string, request: $_model.GetQueryRequest): Promise<$_model.GetQueryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getQueryWithOptions(queryId, request, headers, runtime);
  }

  /**
   * Retrieves a receiver.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetReceiverResponse
   */
  async getReceiverWithOptions(receiver: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetReceiverResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetReceiver",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/receivers/${$dara.URL.percentEncode(receiver)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetReceiverResponse>(await this.callApi(params, req, runtime), new $_model.GetReceiverResponse({}));
  }

  /**
   * Retrieves a receiver.
   * @returns GetReceiverResponse
   */
  async getReceiver(receiver: string): Promise<$_model.GetReceiverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getReceiverWithOptions(receiver, headers, runtime);
  }

  /**
   * Queries the DLF activation status of in a region.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRegionStatusResponse
   */
  async getRegionStatusWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRegionStatusResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRegionStatus",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/service/status`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRegionStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetRegionStatusResponse({}));
  }

  /**
   * Queries the DLF activation status of in a region.
   * @returns GetRegionStatusResponse
   */
  async getRegionStatus(): Promise<$_model.GetRegionStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRegionStatusWithOptions(headers, runtime);
  }

  /**
   * Retrieves a role.
   * 
   * @param request - GetRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRoleResponse
   */
  async getRoleWithOptions(request: $_model.GetRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRoleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.rolePrincipal)) {
      query["rolePrincipal"] = request.rolePrincipal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRole",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRoleResponse>(await this.callApi(params, req, runtime), new $_model.GetRoleResponse({}));
  }

  /**
   * Retrieves a role.
   * 
   * @param request - GetRoleRequest
   * @returns GetRoleResponse
   */
  async getRole(request: $_model.GetRoleRequest): Promise<$_model.GetRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRoleWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a share.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetShareResponse
   */
  async getShareWithOptions(share: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetShareResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetShare",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetShareResponse>(await this.callApi(params, req, runtime), new $_model.GetShareResponse({}));
  }

  /**
   * Retrieves a share.
   * @returns GetShareResponse
   */
  async getShare(share: string): Promise<$_model.GetShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getShareWithOptions(share, headers, runtime);
  }

  /**
   * Retrieves the details of a data table in a data lake.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableResponse
   */
  async getTableWithOptions(catalogId: string, database: string, table: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTable",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableResponse>(await this.callApi(params, req, runtime), new $_model.GetTableResponse({}));
  }

  /**
   * Retrieves the details of a data table in a data lake.
   * @returns GetTableResponse
   */
  async getTable(catalogId: string, database: string, table: string): Promise<$_model.GetTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTableWithOptions(catalogId, database, table, headers, runtime);
  }

  /**
   * Queries the compaction details of a table.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableCompactionResponse
   */
  async getTableCompactionWithOptions(catalogId: string, database: string, table: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableCompactionResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableCompaction",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/compaction`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableCompactionResponse>(await this.callApi(params, req, runtime), new $_model.GetTableCompactionResponse({}));
  }

  /**
   * Queries the compaction details of a table.
   * @returns GetTableCompactionResponse
   */
  async getTableCompaction(catalogId: string, database: string, table: string): Promise<$_model.GetTableCompactionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTableCompactionWithOptions(catalogId, database, table, headers, runtime);
  }

  /**
   * Retrieves a table snapshot.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableSnapshotResponse
   */
  async getTableSnapshotWithOptions(catalogId: string, database: string, table: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableSnapshotResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableSnapshot",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/snapshot`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableSnapshotResponse>(await this.callApi(params, req, runtime), new $_model.GetTableSnapshotResponse({}));
  }

  /**
   * Retrieves a table snapshot.
   * @returns GetTableSnapshotResponse
   */
  async getTableSnapshot(catalogId: string, database: string, table: string): Promise<$_model.GetTableSnapshotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTableSnapshotWithOptions(catalogId, database, table, headers, runtime);
  }

  /**
   * Retrieves the table storage overview.
   * 
   * @param request - GetTableSummaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableSummaryResponse
   */
  async getTableSummaryWithOptions(catalogId: string, database: string, table: string, request: $_model.GetTableSummaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableSummaryResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.date)) {
      query["date"] = request.date;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableSummary",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/storage-summary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableSummaryResponse>(await this.callApi(params, req, runtime), new $_model.GetTableSummaryResponse({}));
  }

  /**
   * Retrieves the table storage overview.
   * 
   * @param request - GetTableSummaryRequest
   * @returns GetTableSummaryResponse
   */
  async getTableSummary(catalogId: string, database: string, table: string, request: $_model.GetTableSummaryRequest): Promise<$_model.GetTableSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTableSummaryWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Obtains temporary access credentials for a data lake table.
   * 
   * @param request - GetTableTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTableTokenResponse
   */
  async getTableTokenWithOptions(catalogId: string, database: string, table: string, request: $_model.GetTableTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTableTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.isInternal)) {
      query["isInternal"] = request.isInternal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTableToken",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/token`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTableTokenResponse>(await this.callApi(params, req, runtime), new $_model.GetTableTokenResponse({}));
  }

  /**
   * Obtains temporary access credentials for a data lake table.
   * 
   * @param request - GetTableTokenRequest
   * @returns GetTableTokenResponse
   */
  async getTableToken(catalogId: string, database: string, table: string, request: $_model.GetTableTokenRequest): Promise<$_model.GetTableTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTableTokenWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Retrieves a user.
   * 
   * @param request - GetUserRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserResponse
   */
  async getUserWithOptions(request: $_model.GetUserRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.userPrincipal)) {
      query["userPrincipal"] = request.userPrincipal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUser",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/users`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserResponse>(await this.callApi(params, req, runtime), new $_model.GetUserResponse({}));
  }

  /**
   * Retrieves a user.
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
   * Retrieves the VPC configuration.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetVpcConfigResponse
   */
  async getVpcConfigWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetVpcConfigResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetVpcConfig",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/vpc`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetVpcConfigResponse>(await this.callApi(params, req, runtime), new $_model.GetVpcConfigResponse({}));
  }

  /**
   * Retrieves the VPC configuration.
   * @returns GetVpcConfigResponse
   */
  async getVpcConfig(): Promise<$_model.GetVpcConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getVpcConfigWithOptions(headers, runtime);
  }

  /**
   * Grants role permissions to users in batches.
   * 
   * @param request - GrantRoleToUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GrantRoleToUsersResponse
   */
  async grantRoleToUsersWithOptions(request: $_model.GrantRoleToUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GrantRoleToUsersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.rolePrincipal)) {
      body["rolePrincipal"] = request.rolePrincipal;
    }

    if (!$dara.isNull(request.userPrincipals)) {
      body["userPrincipals"] = request.userPrincipals;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GrantRoleToUsers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles/grant`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.GrantRoleToUsersResponse>(await this.callApi(params, req, runtime), new $_model.GrantRoleToUsersResponse({}));
  }

  /**
   * Grants role permissions to users in batches.
   * 
   * @param request - GrantRoleToUsersRequest
   * @returns GrantRoleToUsersResponse
   */
  async grantRoleToUsers(request: $_model.GrantRoleToUsersRequest): Promise<$_model.GrantRoleToUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.grantRoleToUsersWithOptions(request, headers, runtime);
  }

  /**
   * Lists data catalogs.
   * 
   * @param request - ListCatalogsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCatalogsResponse
   */
  async listCatalogsWithOptions(request: $_model.ListCatalogsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCatalogsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.catalogNamePattern)) {
      query["catalogNamePattern"] = request.catalogNamePattern;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCatalogs",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCatalogsResponse>(await this.callApi(params, req, runtime), new $_model.ListCatalogsResponse({}));
  }

  /**
   * Lists data catalogs.
   * 
   * @param request - ListCatalogsRequest
   * @returns ListCatalogsResponse
   */
  async listCatalogs(request: $_model.ListCatalogsRequest): Promise<$_model.ListCatalogsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCatalogsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the list of databases in the data lake by using paging.
   * 
   * @remarks
   * This operation returns the Data Lake Formation (DLF) data access role and Key Management Service (KMS) key policy authorization statements required to configure Bring Your Own Key (BYOK) server-side encryption (SSE) with KMS. The customer master key is configured at the catalog level by using the oss.sse.kms.key-id property. When you create a table, you can enable SSE-KMS for the table by setting the table property oss.sse.kms.enabled to true. Tables with KMS encryption enabled and tables without encryption can coexist in the same catalog.
   * 
   * @param request - ListDatabaseDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatabaseDetailsResponse
   */
  async listDatabaseDetailsWithOptions(catalogId: string, request: $_model.ListDatabaseDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatabaseDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.databaseNamePattern)) {
      query["databaseNamePattern"] = request.databaseNamePattern;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatabaseDetails",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/database-details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatabaseDetailsResponse>(await this.callApi(params, req, runtime), new $_model.ListDatabaseDetailsResponse({}));
  }

  /**
   * Performs a paged query to retrieve the list of databases in the data lake by using paging.
   * 
   * @remarks
   * This operation returns the Data Lake Formation (DLF) data access role and Key Management Service (KMS) key policy authorization statements required to configure Bring Your Own Key (BYOK) server-side encryption (SSE) with KMS. The customer master key is configured at the catalog level by using the oss.sse.kms.key-id property. When you create a table, you can enable SSE-KMS for the table by setting the table property oss.sse.kms.enabled to true. Tables with KMS encryption enabled and tables without encryption can coexist in the same catalog.
   * 
   * @param request - ListDatabaseDetailsRequest
   * @returns ListDatabaseDetailsResponse
   */
  async listDatabaseDetails(catalogId: string, request: $_model.ListDatabaseDetailsRequest): Promise<$_model.ListDatabaseDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDatabaseDetailsWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Lists databases.
   * 
   * @param request - ListDatabasesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatabasesResponse
   */
  async listDatabasesWithOptions(catalogId: string, request: $_model.ListDatabasesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatabasesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.databaseNamePattern)) {
      query["databaseNamePattern"] = request.databaseNamePattern;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatabases",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatabasesResponse>(await this.callApi(params, req, runtime), new $_model.ListDatabasesResponse({}));
  }

  /**
   * Lists databases.
   * 
   * @param request - ListDatabasesRequest
   * @returns ListDatabasesResponse
   */
  async listDatabases(catalogId: string, request: $_model.ListDatabasesRequest): Promise<$_model.ListDatabasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDatabasesWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Lists functions.
   * 
   * @param request - ListFunctionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFunctionsResponse
   */
  async listFunctionsWithOptions(catalogId: string, database: string, request: $_model.ListFunctionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListFunctionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.functionNamePattern)) {
      query["functionNamePattern"] = request.functionNamePattern;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFunctions",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/functions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFunctionsResponse>(await this.callApi(params, req, runtime), new $_model.ListFunctionsResponse({}));
  }

  /**
   * Lists functions.
   * 
   * @param request - ListFunctionsRequest
   * @returns ListFunctionsResponse
   */
  async listFunctions(catalogId: string, database: string, request: $_model.ListFunctionsRequest): Promise<$_model.ListFunctionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listFunctionsWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Queries the list of Iceberg databases.
   * 
   * @param request - ListIcebergNamespaceDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIcebergNamespaceDetailsResponse
   */
  async listIcebergNamespaceDetailsWithOptions(catalogId: string, request: $_model.ListIcebergNamespaceDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIcebergNamespaceDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namespaceNamePattern)) {
      query["namespaceNamePattern"] = request.namespaceNamePattern;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIcebergNamespaceDetails",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/iceberg/dlf/v1/${$dara.URL.percentEncode(catalogId)}/namespace-details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIcebergNamespaceDetailsResponse>(await this.callApi(params, req, runtime), new $_model.ListIcebergNamespaceDetailsResponse({}));
  }

  /**
   * Queries the list of Iceberg databases.
   * 
   * @param request - ListIcebergNamespaceDetailsRequest
   * @returns ListIcebergNamespaceDetailsResponse
   */
  async listIcebergNamespaceDetails(catalogId: string, request: $_model.ListIcebergNamespaceDetailsRequest): Promise<$_model.ListIcebergNamespaceDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIcebergNamespaceDetailsWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Lists the snapshots of an Iceberg table.
   * 
   * @param request - ListIcebergSnapshotsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIcebergSnapshotsResponse
   */
  async listIcebergSnapshotsWithOptions(catalogId: string, namespace: string, table: string, request: $_model.ListIcebergSnapshotsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIcebergSnapshotsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIcebergSnapshots",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/iceberg/dlf/v1/${$dara.URL.percentEncode(catalogId)}/namespaces/${$dara.URL.percentEncode(namespace)}/tables/${$dara.URL.percentEncode(table)}/snapshots`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIcebergSnapshotsResponse>(await this.callApi(params, req, runtime), new $_model.ListIcebergSnapshotsResponse({}));
  }

  /**
   * Lists the snapshots of an Iceberg table.
   * 
   * @param request - ListIcebergSnapshotsRequest
   * @returns ListIcebergSnapshotsResponse
   */
  async listIcebergSnapshots(catalogId: string, namespace: string, table: string, request: $_model.ListIcebergSnapshotsRequest): Promise<$_model.ListIcebergSnapshotsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIcebergSnapshotsWithOptions(catalogId, namespace, table, request, headers, runtime);
  }

  /**
   * Queries the details of Iceberg tables.
   * 
   * @param request - ListIcebergTableDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIcebergTableDetailsResponse
   */
  async listIcebergTableDetailsWithOptions(catalogId: string, namespace: string, request: $_model.ListIcebergTableDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIcebergTableDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.tableNamePattern)) {
      query["tableNamePattern"] = request.tableNamePattern;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIcebergTableDetails",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/iceberg/dlf/v1/${$dara.URL.percentEncode(catalogId)}/namespaces/${$dara.URL.percentEncode(namespace)}/table-details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIcebergTableDetailsResponse>(await this.callApi(params, req, runtime), new $_model.ListIcebergTableDetailsResponse({}));
  }

  /**
   * Queries the details of Iceberg tables.
   * 
   * @param request - ListIcebergTableDetailsRequest
   * @returns ListIcebergTableDetailsResponse
   */
  async listIcebergTableDetails(catalogId: string, namespace: string, request: $_model.ListIcebergTableDetailsRequest): Promise<$_model.ListIcebergTableDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIcebergTableDetailsWithOptions(catalogId, namespace, request, headers, runtime);
  }

  /**
   * Retrieves the partition storage overview list.
   * 
   * @param request - ListPartitionSummariesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPartitionSummariesResponse
   */
  async listPartitionSummariesWithOptions(catalogId: string, database: string, table: string, request: $_model.ListPartitionSummariesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPartitionSummariesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.partitionNamePattern)) {
      query["partitionNamePattern"] = request.partitionNamePattern;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPartitionSummaries",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/partitions/storage-summary`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPartitionSummariesResponse>(await this.callApi(params, req, runtime), new $_model.ListPartitionSummariesResponse({}));
  }

  /**
   * Retrieves the partition storage overview list.
   * 
   * @param request - ListPartitionSummariesRequest
   * @returns ListPartitionSummariesResponse
   */
  async listPartitionSummaries(catalogId: string, database: string, table: string, request: $_model.ListPartitionSummariesRequest): Promise<$_model.ListPartitionSummariesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPartitionSummariesWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Retrieves the list of partitions for a data table.
   * 
   * @param request - ListPartitionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPartitionsResponse
   */
  async listPartitionsWithOptions(catalogId: string, database: string, table: string, request: $_model.ListPartitionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPartitionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.partitionNamePattern)) {
      query["partitionNamePattern"] = request.partitionNamePattern;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPartitions",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/partitions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPartitionsResponse>(await this.callApi(params, req, runtime), new $_model.ListPartitionsResponse({}));
  }

  /**
   * Retrieves the list of partitions for a data table.
   * 
   * @param request - ListPartitionsRequest
   * @returns ListPartitionsResponse
   */
  async listPartitions(catalogId: string, database: string, table: string, request: $_model.ListPartitionsRequest): Promise<$_model.ListPartitionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPartitionsWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Retrieves a list of partitions by name.
   * 
   * @param request - ListPartitionsByNamesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPartitionsByNamesResponse
   */
  async listPartitionsByNamesWithOptions(catalogId: string, database: string, table: string, request: $_model.ListPartitionsByNamesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPartitionsByNamesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.specs)) {
      body["specs"] = request.specs;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPartitionsByNames",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/partitions/list-by-names`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPartitionsByNamesResponse>(await this.callApi(params, req, runtime), new $_model.ListPartitionsByNamesResponse({}));
  }

  /**
   * Retrieves a list of partitions by name.
   * 
   * @param request - ListPartitionsByNamesRequest
   * @returns ListPartitionsByNamesResponse
   */
  async listPartitionsByNames(catalogId: string, database: string, table: string, request: $_model.ListPartitionsByNamesRequest): Promise<$_model.ListPartitionsByNamesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPartitionsByNamesWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Retrieves the permissions for a specified resource or principal.
   * 
   * @param request - ListPermissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPermissionsResponse
   */
  async listPermissionsWithOptions(catalogId: string, request: $_model.ListPermissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPermissionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.database)) {
      query["database"] = request.database;
    }

    if (!$dara.isNull(request.function)) {
      query["function"] = request.function;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.principal)) {
      query["principal"] = request.principal;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.table)) {
      query["table"] = request.table;
    }

    if (!$dara.isNull(request.view)) {
      query["view"] = request.view;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPermissions",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/permissions/${$dara.URL.percentEncode(catalogId)}/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListPermissionsResponse({}));
  }

  /**
   * Retrieves the permissions for a specified resource or principal.
   * 
   * @param request - ListPermissionsRequest
   * @returns ListPermissionsResponse
   */
  async listPermissions(catalogId: string, request: $_model.ListPermissionsRequest): Promise<$_model.ListPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPermissionsWithOptions(catalogId, request, headers, runtime);
  }

  /**
   * Retrieves a list of provided shares.
   * 
   * @param request - ListProvidedSharesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListProvidedSharesResponse
   */
  async listProvidedSharesWithOptions(request: $_model.ListProvidedSharesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListProvidedSharesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListProvidedShares",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/list/provided`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListProvidedSharesResponse>(await this.callApi(params, req, runtime), new $_model.ListProvidedSharesResponse({}));
  }

  /**
   * Retrieves a list of provided shares.
   * 
   * @param request - ListProvidedSharesRequest
   * @returns ListProvidedSharesResponse
   */
  async listProvidedShares(request: $_model.ListProvidedSharesRequest): Promise<$_model.ListProvidedSharesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listProvidedSharesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of accepted shares.
   * 
   * @param request - ListReceivedSharesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListReceivedSharesResponse
   */
  async listReceivedSharesWithOptions(request: $_model.ListReceivedSharesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListReceivedSharesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListReceivedShares",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/list/received`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListReceivedSharesResponse>(await this.callApi(params, req, runtime), new $_model.ListReceivedSharesResponse({}));
  }

  /**
   * Retrieves the list of accepted shares.
   * 
   * @param request - ListReceivedSharesRequest
   * @returns ListReceivedSharesResponse
   */
  async listReceivedShares(request: $_model.ListReceivedSharesRequest): Promise<$_model.ListReceivedSharesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listReceivedSharesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of recipients.
   * 
   * @param request - ListReceiversRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListReceiversResponse
   */
  async listReceiversWithOptions(request: $_model.ListReceiversRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListReceiversResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.receiverName)) {
      query["receiverName"] = request.receiverName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListReceivers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/receivers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListReceiversResponse>(await this.callApi(params, req, runtime), new $_model.ListReceiversResponse({}));
  }

  /**
   * Retrieves a list of recipients.
   * 
   * @param request - ListReceiversRequest
   * @returns ListReceiversResponse
   */
  async listReceivers(request: $_model.ListReceiversRequest): Promise<$_model.ListReceiversResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listReceiversWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of users for a role.
   * 
   * @param request - ListRoleUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRoleUsersResponse
   */
  async listRoleUsersWithOptions(request: $_model.ListRoleUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRoleUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.rolePrincipal)) {
      query["rolePrincipal"] = request.rolePrincipal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRoleUsers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles/users/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRoleUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListRoleUsersResponse({}));
  }

  /**
   * Retrieves the list of users for a role.
   * 
   * @param request - ListRoleUsersRequest
   * @returns ListRoleUsersResponse
   */
  async listRoleUsers(request: $_model.ListRoleUsersRequest): Promise<$_model.ListRoleUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRoleUsersWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of roles.
   * 
   * @param request - ListRolesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRolesResponse
   */
  async listRolesWithOptions(request: $_model.ListRolesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRolesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.roleName)) {
      query["roleName"] = request.roleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRoles",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListRolesResponse({}));
  }

  /**
   * Retrieves a list of roles.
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
   * Retrieves the list of receivers in a share.
   * 
   * @param request - ListShareReceiversRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListShareReceiversResponse
   */
  async listShareReceiversWithOptions(share: string, request: $_model.ListShareReceiversRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListShareReceiversResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListShareReceivers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}/receivers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListShareReceiversResponse>(await this.callApi(params, req, runtime), new $_model.ListShareReceiversResponse({}));
  }

  /**
   * Retrieves the list of receivers in a share.
   * 
   * @param request - ListShareReceiversRequest
   * @returns ListShareReceiversResponse
   */
  async listShareReceivers(share: string, request: $_model.ListShareReceiversRequest): Promise<$_model.ListShareReceiversResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listShareReceiversWithOptions(share, request, headers, runtime);
  }

  /**
   * Retrieves a list of shared resources.
   * 
   * @param request - ListShareResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListShareResourcesResponse
   */
  async listShareResourcesWithOptions(share: string, request: $_model.ListShareResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListShareResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListShareResources",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/share/shares/${$dara.URL.percentEncode(share)}/resources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListShareResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListShareResourcesResponse({}));
  }

  /**
   * Retrieves a list of shared resources.
   * 
   * @param request - ListShareResourcesRequest
   * @returns ListShareResourcesResponse
   */
  async listShareResources(share: string, request: $_model.ListShareResourcesRequest): Promise<$_model.ListShareResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listShareResourcesWithOptions(share, request, headers, runtime);
  }

  /**
   * Lists the snapshots of a table.
   * 
   * @param request - ListSnapshotsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSnapshotsResponse
   */
  async listSnapshotsWithOptions(catalogId: string, database: string, table: string, request: $_model.ListSnapshotsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSnapshotsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSnapshots",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/snapshots`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSnapshotsResponse>(await this.callApi(params, req, runtime), new $_model.ListSnapshotsResponse({}));
  }

  /**
   * Lists the snapshots of a table.
   * 
   * @param request - ListSnapshotsRequest
   * @returns ListSnapshotsResponse
   */
  async listSnapshots(catalogId: string, database: string, table: string, request: $_model.ListSnapshotsRequest): Promise<$_model.ListSnapshotsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSnapshotsWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Retrieves a list of table details.
   * 
   * @param request - ListTableDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTableDetailsResponse
   */
  async listTableDetailsWithOptions(catalogId: string, database: string, request: $_model.ListTableDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTableDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.tableNamePattern)) {
      query["tableNamePattern"] = request.tableNamePattern;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTableDetails",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/table-details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTableDetailsResponse>(await this.callApi(params, req, runtime), new $_model.ListTableDetailsResponse({}));
  }

  /**
   * Retrieves a list of table details.
   * 
   * @param request - ListTableDetailsRequest
   * @returns ListTableDetailsResponse
   */
  async listTableDetails(catalogId: string, database: string, request: $_model.ListTableDetailsRequest): Promise<$_model.ListTableDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTableDetailsWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Retrieves a list of tables in the data lake.
   * 
   * @param request - ListTablesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTablesResponse
   */
  async listTablesWithOptions(catalogId: string, database: string, request: $_model.ListTablesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTablesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.tableNamePattern)) {
      query["tableNamePattern"] = request.tableNamePattern;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTables",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTablesResponse>(await this.callApi(params, req, runtime), new $_model.ListTablesResponse({}));
  }

  /**
   * Retrieves a list of tables in the data lake.
   * 
   * @param request - ListTablesRequest
   * @returns ListTablesResponse
   */
  async listTables(catalogId: string, database: string, request: $_model.ListTablesRequest): Promise<$_model.ListTablesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTablesWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Retrieves a list of user roles.
   * 
   * @param request - ListUserRolesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserRolesResponse
   */
  async listUserRolesWithOptions(request: $_model.ListUserRolesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserRolesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.userPrincipal)) {
      query["userPrincipal"] = request.userPrincipal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserRoles",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/users/roles/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserRolesResponse>(await this.callApi(params, req, runtime), new $_model.ListUserRolesResponse({}));
  }

  /**
   * Retrieves a list of user roles.
   * 
   * @param request - ListUserRolesRequest
   * @returns ListUserRolesResponse
   */
  async listUserRoles(request: $_model.ListUserRolesRequest): Promise<$_model.ListUserRolesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUserRolesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of users.
   * 
   * @param request - ListUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUsersResponse
   */
  async listUsersWithOptions(request: $_model.ListUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUsersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.userName)) {
      query["userName"] = request.userName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUsers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/users/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUsersResponse>(await this.callApi(params, req, runtime), new $_model.ListUsersResponse({}));
  }

  /**
   * Retrieves a list of users.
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
   * Retrieves a list of view details.
   * 
   * @param request - ListViewDetailsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListViewDetailsResponse
   */
  async listViewDetailsWithOptions(catalogId: string, database: string, request: $_model.ListViewDetailsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListViewDetailsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.viewNamePattern)) {
      query["viewNamePattern"] = request.viewNamePattern;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListViewDetails",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/view-details`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListViewDetailsResponse>(await this.callApi(params, req, runtime), new $_model.ListViewDetailsResponse({}));
  }

  /**
   * Retrieves a list of view details.
   * 
   * @param request - ListViewDetailsRequest
   * @returns ListViewDetailsResponse
   */
  async listViewDetails(catalogId: string, database: string, request: $_model.ListViewDetailsRequest): Promise<$_model.ListViewDetailsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listViewDetailsWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * Retrieves the list of view names.
   * 
   * @param request - ListViewsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListViewsResponse
   */
  async listViewsWithOptions(catalogId: string, database: string, request: $_model.ListViewsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListViewsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.pageToken)) {
      query["pageToken"] = request.pageToken;
    }

    if (!$dara.isNull(request.viewNamePattern)) {
      query["viewNamePattern"] = request.viewNamePattern;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListViews",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/views`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListViewsResponse>(await this.callApi(params, req, runtime), new $_model.ListViewsResponse({}));
  }

  /**
   * Retrieves the list of view names.
   * 
   * @param request - ListViewsRequest
   * @returns ListViewsResponse
   */
  async listViews(catalogId: string, database: string, request: $_model.ListViewsRequest): Promise<$_model.ListViewsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listViewsWithOptions(catalogId, database, request, headers, runtime);
  }

  /**
   * 刷新单个分区的存储状态
   * 
   * @remarks
   * 主动触发对指定登记分区底层数据文件实际存储状态的核验。
   * 常用于在分区刚转为归档（ARCHIVE）或冷归档（COLD_ARCHIVE）未满 2 天时提前确认归档完成以解除解冻等待限制，或在解冻等待（TO_RESTORE_WAITING）期间主动同步最新状态。
   * 核验为异步执行，请求受理成功后返回 HTTP 200（响应体为空 JSON 对象），可通过 ListPartitionsByNames 或 ListPartitions 查询分区的 storageRefreshStatus（PENDING 表示核验中、CONFIRMED 表示已确认一致、UNCONFIRMED 表示底层仍在沉降或解冻中、FAILED 表示核验失败）及最新存储状态。
   * 
   * @param request - RefreshPartitionStorageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshPartitionStorageResponse
   */
  async refreshPartitionStorageWithOptions(catalogId: string, database: string, table: string, request: $_model.RefreshPartitionStorageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshPartitionStorageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.partitionName)) {
      body["partitionName"] = request.partitionName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshPartitionStorage",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/partitions/refresh-storage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.RefreshPartitionStorageResponse>(await this.callApi(params, req, runtime), new $_model.RefreshPartitionStorageResponse({}));
  }

  /**
   * 刷新单个分区的存储状态
   * 
   * @remarks
   * 主动触发对指定登记分区底层数据文件实际存储状态的核验。
   * 常用于在分区刚转为归档（ARCHIVE）或冷归档（COLD_ARCHIVE）未满 2 天时提前确认归档完成以解除解冻等待限制，或在解冻等待（TO_RESTORE_WAITING）期间主动同步最新状态。
   * 核验为异步执行，请求受理成功后返回 HTTP 200（响应体为空 JSON 对象），可通过 ListPartitionsByNames 或 ListPartitions 查询分区的 storageRefreshStatus（PENDING 表示核验中、CONFIRMED 表示已确认一致、UNCONFIRMED 表示底层仍在沉降或解冻中、FAILED 表示核验失败）及最新存储状态。
   * 
   * @param request - RefreshPartitionStorageRequest
   * @returns RefreshPartitionStorageResponse
   */
  async refreshPartitionStorage(catalogId: string, database: string, table: string, request: $_model.RefreshPartitionStorageRequest): Promise<$_model.RefreshPartitionStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.refreshPartitionStorageWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Refreshes the storage status of a specified non-partitioned table.
   * 
   * @remarks
   * Proactively triggers the verification of the actual storage status of the underlying data files for non-partitioned internal tables whose storage types are managed at the table level. This operation is commonly used to confirm the completion of archiving in advance to initiate a restore operation when a table has been converted to ARCHIVE or COLD_ARCHIVE for less than two days, or to proactively synchronize the latest status during the TO_RESTORE_WAITING period. The verification is executed asynchronously. After the request is successfully accepted, an HTTP 200 status code is returned with an empty JSON object in the response body. You can call the GetTable operation to query the storageRefreshStatus of the table (PENDING indicates that the verification is in progress, CONFIRMED indicates that consistency is confirmed, UNCONFIRMED indicates that the underlying data is still transitioning or being restored, and FAILED indicates that the verification failed) and the latest storage status.
   * 
   * @param request - RefreshTableStorageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshTableStorageResponse
   */
  async refreshTableStorageWithOptions(catalogId: string, database: string, table: string, request: $_model.RefreshTableStorageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshTableStorageResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshTableStorage",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/refresh-storage`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.RefreshTableStorageResponse>(await this.callApi(params, req, runtime), new $_model.RefreshTableStorageResponse({}));
  }

  /**
   * Refreshes the storage status of a specified non-partitioned table.
   * 
   * @remarks
   * Proactively triggers the verification of the actual storage status of the underlying data files for non-partitioned internal tables whose storage types are managed at the table level. This operation is commonly used to confirm the completion of archiving in advance to initiate a restore operation when a table has been converted to ARCHIVE or COLD_ARCHIVE for less than two days, or to proactively synchronize the latest status during the TO_RESTORE_WAITING period. The verification is executed asynchronously. After the request is successfully accepted, an HTTP 200 status code is returned with an empty JSON object in the response body. You can call the GetTable operation to query the storageRefreshStatus of the table (PENDING indicates that the verification is in progress, CONFIRMED indicates that consistency is confirmed, UNCONFIRMED indicates that the underlying data is still transitioning or being restored, and FAILED indicates that the verification failed) and the latest storage status.
   * 
   * @param request - RefreshTableStorageRequest
   * @returns RefreshTableStorageResponse
   */
  async refreshTableStorage(catalogId: string, database: string, table: string, request: $_model.RefreshTableStorageRequest): Promise<$_model.RefreshTableStorageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.refreshTableStorageWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Syncs users.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RefreshUserSyncResponse
   */
  async refreshUserSyncWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RefreshUserSyncResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "RefreshUserSync",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/usersync`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.RefreshUserSyncResponse>(await this.callApi(params, req, runtime), new $_model.RefreshUserSyncResponse({}));
  }

  /**
   * Syncs users.
   * @returns RefreshUserSyncResponse
   */
  async refreshUserSync(): Promise<$_model.RefreshUserSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.refreshUserSyncWithOptions(headers, runtime);
  }

  /**
   * Removes multiple users from a role.
   * 
   * @param request - RevokeRoleFromUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RevokeRoleFromUsersResponse
   */
  async revokeRoleFromUsersWithOptions(request: $_model.RevokeRoleFromUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RevokeRoleFromUsersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.rolePrincipal)) {
      body["rolePrincipal"] = request.rolePrincipal;
    }

    if (!$dara.isNull(request.userPrincipals)) {
      body["userPrincipals"] = request.userPrincipals;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RevokeRoleFromUsers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles/revoke`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.RevokeRoleFromUsersResponse>(await this.callApi(params, req, runtime), new $_model.RevokeRoleFromUsersResponse({}));
  }

  /**
   * Removes multiple users from a role.
   * 
   * @param request - RevokeRoleFromUsersRequest
   * @returns RevokeRoleFromUsersResponse
   */
  async revokeRoleFromUsers(request: $_model.RevokeRoleFromUsersRequest): Promise<$_model.RevokeRoleFromUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.revokeRoleFromUsersWithOptions(request, headers, runtime);
  }

  /**
   * Rolls back a table.
   * 
   * @param request - RollbackTableRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RollbackTableResponse
   */
  async rollbackTableWithOptions(catalogId: string, database: string, table: string, request: $_model.RollbackTableRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RollbackTableResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instant)) {
      body["instant"] = request.instant;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RollbackTable",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/${$dara.URL.percentEncode(catalogId)}/databases/${$dara.URL.percentEncode(database)}/tables/${$dara.URL.percentEncode(table)}/rollback`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.RollbackTableResponse>(await this.callApi(params, req, runtime), new $_model.RollbackTableResponse({}));
  }

  /**
   * Rolls back a table.
   * 
   * @param request - RollbackTableRequest
   * @returns RollbackTableResponse
   */
  async rollbackTable(catalogId: string, database: string, table: string, request: $_model.RollbackTableRequest): Promise<$_model.RollbackTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.rollbackTableWithOptions(catalogId, database, table, request, headers, runtime);
  }

  /**
   * Submits a query.
   * 
   * @param request - SubmitQueryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitQueryResponse
   */
  async submitQueryWithOptions(request: $_model.SubmitQueryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitQueryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.defaultCatalog)) {
      body["defaultCatalog"] = request.defaultCatalog;
    }

    if (!$dara.isNull(request.defaultDatabase)) {
      body["defaultDatabase"] = request.defaultDatabase;
    }

    if (!$dara.isNull(request.limit)) {
      body["limit"] = request.limit;
    }

    if (!$dara.isNull(request.sql)) {
      body["sql"] = request.sql;
    }

    if (!$dara.isNull(request.tier)) {
      body["tier"] = request.tier;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitQuery",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitQueryResponse>(await this.callApi(params, req, runtime), new $_model.SubmitQueryResponse({}));
  }

  /**
   * Submits a query.
   * 
   * @param request - SubmitQueryRequest
   * @returns SubmitQueryResponse
   */
  async submitQuery(request: $_model.SubmitQueryRequest): Promise<$_model.SubmitQueryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.submitQueryWithOptions(request, headers, runtime);
  }

  /**
   * Subscribes to DLF in the current region.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubscribeResponse
   */
  async subscribeWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SubscribeResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "Subscribe",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/service/subscribe`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.SubscribeResponse>(await this.callApi(params, req, runtime), new $_model.SubscribeResponse({}));
  }

  /**
   * Subscribes to DLF in the current region.
   * @returns SubscribeResponse
   */
  async subscribe(): Promise<$_model.SubscribeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.subscribeWithOptions(headers, runtime);
  }

  /**
   * Deletes tags from resources.
   * 
   * @param tmpReq - UntagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(tmpReq: $_model.UntagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.UntagResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceId)) {
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "resourceId", "json");
    }

    if (!$dara.isNull(tmpReq.tagKey)) {
      request.tagKeyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tagKey, "tagKey", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      query["all"] = request.all;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["resourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKeyShrink)) {
      query["tagKey"] = request.tagKeyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/tags`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Deletes tags from resources.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.untagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Updates the tenant access control settings.
   * 
   * @param request - UpdateAccessControlSettingsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAccessControlSettingsResponse
   */
  async updateAccessControlSettingsWithOptions(request: $_model.UpdateAccessControlSettingsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAccessControlSettingsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.catalogVisibilityEnabled)) {
      body["catalogVisibilityEnabled"] = request.catalogVisibilityEnabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAccessControlSettings",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/access-control-settings`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.UpdateAccessControlSettingsResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAccessControlSettingsResponse({}));
  }

  /**
   * Updates the tenant access control settings.
   * 
   * @param request - UpdateAccessControlSettingsRequest
   * @returns UpdateAccessControlSettingsResponse
   */
  async updateAccessControlSettings(request: $_model.UpdateAccessControlSettingsRequest): Promise<$_model.UpdateAccessControlSettingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAccessControlSettingsWithOptions(request, headers, runtime);
  }

  /**
   * Updates a role.
   * 
   * @param request - UpdateRoleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRoleResponse
   */
  async updateRoleWithOptions(request: $_model.UpdateRoleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRoleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.rolePrincipal)) {
      body["rolePrincipal"] = request.rolePrincipal;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRole",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.UpdateRoleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRoleResponse({}));
  }

  /**
   * Updates a role.
   * 
   * @param request - UpdateRoleRequest
   * @returns UpdateRoleResponse
   */
  async updateRole(request: $_model.UpdateRoleRequest): Promise<$_model.UpdateRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateRoleWithOptions(request, headers, runtime);
  }

  /**
   * Updates role users.
   * 
   * @param request - UpdateRoleUsersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRoleUsersResponse
   */
  async updateRoleUsersWithOptions(request: $_model.UpdateRoleUsersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRoleUsersResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.rolePrincipal)) {
      body["rolePrincipal"] = request.rolePrincipal;
    }

    if (!$dara.isNull(request.userPrincipals)) {
      body["userPrincipals"] = request.userPrincipals;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRoleUsers",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/roles/users`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.UpdateRoleUsersResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRoleUsersResponse({}));
  }

  /**
   * Updates role users.
   * 
   * @param request - UpdateRoleUsersRequest
   * @returns UpdateRoleUsersResponse
   */
  async updateRoleUsers(request: $_model.UpdateRoleUsersRequest): Promise<$_model.UpdateRoleUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateRoleUsersWithOptions(request, headers, runtime);
  }

  /**
   * Updates the trusted VPC configuration.
   * 
   * @param request - UpdateVpcConfigRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateVpcConfigResponse
   */
  async updateVpcConfigWithOptions(request: $_model.UpdateVpcConfigRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateVpcConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.removals)) {
      body["removals"] = request.removals;
    }

    if (!$dara.isNull(request.updates)) {
      body["updates"] = request.updates;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateVpcConfig",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/auth/vpc`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "none",
    });
    return $dara.cast<$_model.UpdateVpcConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateVpcConfigResponse({}));
  }

  /**
   * Updates the trusted VPC configuration.
   * 
   * @param request - UpdateVpcConfigRequest
   * @returns UpdateVpcConfigResponse
   */
  async updateVpcConfig(request: $_model.UpdateVpcConfigRequest): Promise<$_model.UpdateVpcConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateVpcConfigWithOptions(request, headers, runtime);
  }

  /**
   * Validates the BYOK SSE-KMS configuration of a Catalog: performs an SSE-KMS write probe on the storage bucket using the issued temporary credentials. This operation only validates whether the specified customer master key (CMK) can be used for BYOK SSE-KMS of the Catalog. It does not automatically enable encryption for all tables in the Catalog. The CMK is configured at the Catalog level through oss.sse.kms.key-id. When creating a table, set the table property oss.sse.kms.enabled=true to enable SSE-KMS for the specified table.
   * 
   * @remarks
   * This operation only validates whether the specified customer master key (CMK) can be used for BYOK SSE-KMS of the Catalog. It does not automatically enable encryption for all tables in the Catalog. The CMK is configured at the Catalog level through oss.sse.kms.key-id. When creating a table, set the table property oss.sse.kms.enabled=true to enable SSE-KMS for the specified table.
   * 
   * @param request - VerifyCatalogKmsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyCatalogKmsResponse
   */
  async verifyCatalogKmsWithOptions(catalog: string, request: $_model.VerifyCatalogKmsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyCatalogKmsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.kmsKeyId)) {
      body["kmsKeyId"] = request.kmsKeyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyCatalogKms",
      version: "2025-03-10",
      protocol: "HTTPS",
      pathname: `/dlf/v1/catalogs/${$dara.URL.percentEncode(catalog)}/kms/verify`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyCatalogKmsResponse>(await this.callApi(params, req, runtime), new $_model.VerifyCatalogKmsResponse({}));
  }

  /**
   * Validates the BYOK SSE-KMS configuration of a Catalog: performs an SSE-KMS write probe on the storage bucket using the issued temporary credentials. This operation only validates whether the specified customer master key (CMK) can be used for BYOK SSE-KMS of the Catalog. It does not automatically enable encryption for all tables in the Catalog. The CMK is configured at the Catalog level through oss.sse.kms.key-id. When creating a table, set the table property oss.sse.kms.enabled=true to enable SSE-KMS for the specified table.
   * 
   * @remarks
   * This operation only validates whether the specified customer master key (CMK) can be used for BYOK SSE-KMS of the Catalog. It does not automatically enable encryption for all tables in the Catalog. The CMK is configured at the Catalog level through oss.sse.kms.key-id. When creating a table, set the table property oss.sse.kms.enabled=true to enable SSE-KMS for the specified table.
   * 
   * @param request - VerifyCatalogKmsRequest
   * @returns VerifyCatalogKmsResponse
   */
  async verifyCatalogKms(catalog: string, request: $_model.VerifyCatalogKmsRequest): Promise<$_model.VerifyCatalogKmsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyCatalogKmsWithOptions(catalog, request, headers, runtime);
  }

}
