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
    this._productId = "smc";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("smc", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Associates a migration source with a workgroup.
   * 
   * @remarks
   * A migration source can be associated with only one workgroup.
   * 
   * @param request - AssociateSourceServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AssociateSourceServersResponse
   */
  async associateSourceServersWithOptions(request: $_model.AssociateSourceServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AssociateSourceServersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.workgroupId)) {
      query["WorkgroupId"] = request.workgroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AssociateSourceServers",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AssociateSourceServersResponse>(await this.callApi(params, req, runtime), new $_model.AssociateSourceServersResponse({}));
  }

  /**
   * Associates a migration source with a workgroup.
   * 
   * @remarks
   * A migration source can be associated with only one workgroup.
   * 
   * @param request - AssociateSourceServersRequest
   * @returns AssociateSourceServersResponse
   */
  async associateSourceServers(request: $_model.AssociateSourceServersRequest): Promise<$_model.AssociateSourceServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.associateSourceServersWithOptions(request, runtime);
  }

  /**
   * Creates an activation code.
   * 
   * @remarks
   * If you need an activation code to import a migration source, call this operation to create one.
   * 
   * @param request - CreateAccessTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAccessTokenResponse
   */
  async createAccessTokenWithOptions(request: $_model.CreateAccessTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAccessTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.count)) {
      query["Count"] = request.count;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.timeToLiveInDays)) {
      query["TimeToLiveInDays"] = request.timeToLiveInDays;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAccessToken",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAccessTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateAccessTokenResponse({}));
  }

  /**
   * Creates an activation code.
   * 
   * @remarks
   * If you need an activation code to import a migration source, call this operation to create one.
   * 
   * @param request - CreateAccessTokenRequest
   * @returns CreateAccessTokenResponse
   */
  async createAccessToken(request: $_model.CreateAccessTokenRequest): Promise<$_model.CreateAccessTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAccessTokenWithOptions(request, runtime);
  }

  /**
   * Server Migration Center (SMC) lets you migrate an Alibaba Cloud Elastic Compute Service (ECS) instance to a different zone within the same region and change its instance type, including the vCPU and memory, within the same instance family. This feature helps you meet business requirements for instance migration and specification changes. Call this operation to create a cross-zone migration job.
   * 
   * @remarks
   * For more information about the limits and effects of cross-zone migration, see [Cross-zone migration](https://help.aliyun.com/document_detail/476797.html).
   * 
   * @param request - CreateCrossZoneMigrationJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCrossZoneMigrationJobResponse
   */
  async createCrossZoneMigrationJobWithOptions(request: $_model.CreateCrossZoneMigrationJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCrossZoneMigrationJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoPay)) {
      query["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.disk)) {
      query["Disk"] = request.disk;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.targetInstanceType)) {
      query["TargetInstanceType"] = request.targetInstanceType;
    }

    if (!$dara.isNull(request.targetVSwitchId)) {
      query["TargetVSwitchId"] = request.targetVSwitchId;
    }

    if (!$dara.isNull(request.targetZoneId)) {
      query["TargetZoneId"] = request.targetZoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCrossZoneMigrationJob",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCrossZoneMigrationJobResponse>(await this.callApi(params, req, runtime), new $_model.CreateCrossZoneMigrationJobResponse({}));
  }

  /**
   * Server Migration Center (SMC) lets you migrate an Alibaba Cloud Elastic Compute Service (ECS) instance to a different zone within the same region and change its instance type, including the vCPU and memory, within the same instance family. This feature helps you meet business requirements for instance migration and specification changes. Call this operation to create a cross-zone migration job.
   * 
   * @remarks
   * For more information about the limits and effects of cross-zone migration, see [Cross-zone migration](https://help.aliyun.com/document_detail/476797.html).
   * 
   * @param request - CreateCrossZoneMigrationJobRequest
   * @returns CreateCrossZoneMigrationJobResponse
   */
  async createCrossZoneMigrationJob(request: $_model.CreateCrossZoneMigrationJobRequest): Promise<$_model.CreateCrossZoneMigrationJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCrossZoneMigrationJobWithOptions(request, runtime);
  }

  /**
   * Creates a migration task for a migration source.
   * 
   * @remarks
   * ## Operation description
   * - You can only create a migration task for a migration source that is in the Available state.
   * - Each migration source can be associated with only one migration task that is not in the Finished state. Unfinished states include Ready, Running, Stopped, Waiting, InError, and Expired.
   * - Each Alibaba Cloud account can create up to 1,000 migration tasks.
   * - If the migration target type is Image, you must specify the ImageName, SystemDiskSize, and DataDisk parameters.
   * - If you migrate data over a VPC internal network, the VSwitchId parameter is required and the VpcId parameter is optional.
   * - The migration target of a migration source can be a Docker container image, which enables low-cost migration of containerized applications.
   * 
   * @param request - CreateReplicationJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateReplicationJobResponse
   */
  async createReplicationJobWithOptions(request: $_model.CreateReplicationJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateReplicationJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.containerNamespace)) {
      query["ContainerNamespace"] = request.containerNamespace;
    }

    if (!$dara.isNull(request.containerRepository)) {
      query["ContainerRepository"] = request.containerRepository;
    }

    if (!$dara.isNull(request.containerTag)) {
      query["ContainerTag"] = request.containerTag;
    }

    if (!$dara.isNull(request.dataDisk)) {
      query["DataDisk"] = request.dataDisk;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.disks)) {
      query["Disks"] = request.disks;
    }

    if (!$dara.isNull(request.frequency)) {
      query["Frequency"] = request.frequency;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceRamRole)) {
      query["InstanceRamRole"] = request.instanceRamRole;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.jobType)) {
      query["JobType"] = request.jobType;
    }

    if (!$dara.isNull(request.launchParameters)) {
      query["LaunchParameters"] = request.launchParameters;
    }

    if (!$dara.isNull(request.launchTemplateId)) {
      query["LaunchTemplateId"] = request.launchTemplateId;
    }

    if (!$dara.isNull(request.launchTemplateVersion)) {
      query["LaunchTemplateVersion"] = request.launchTemplateVersion;
    }

    if (!$dara.isNull(request.licenseType)) {
      query["LicenseType"] = request.licenseType;
    }

    if (!$dara.isNull(request.maxNumberOfImageToKeep)) {
      query["MaxNumberOfImageToKeep"] = request.maxNumberOfImageToKeep;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.netMode)) {
      query["NetMode"] = request.netMode;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.replicationParameters)) {
      query["ReplicationParameters"] = request.replicationParameters;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.runOnce)) {
      query["RunOnce"] = request.runOnce;
    }

    if (!$dara.isNull(request.scheduledStartTime)) {
      query["ScheduledStartTime"] = request.scheduledStartTime;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.systemDiskPart)) {
      query["SystemDiskPart"] = request.systemDiskPart;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      query["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.targetType)) {
      query["TargetType"] = request.targetType;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.validTime)) {
      query["ValidTime"] = request.validTime;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateReplicationJob",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateReplicationJobResponse>(await this.callApi(params, req, runtime), new $_model.CreateReplicationJobResponse({}));
  }

  /**
   * Creates a migration task for a migration source.
   * 
   * @remarks
   * ## Operation description
   * - You can only create a migration task for a migration source that is in the Available state.
   * - Each migration source can be associated with only one migration task that is not in the Finished state. Unfinished states include Ready, Running, Stopped, Waiting, InError, and Expired.
   * - Each Alibaba Cloud account can create up to 1,000 migration tasks.
   * - If the migration target type is Image, you must specify the ImageName, SystemDiskSize, and DataDisk parameters.
   * - If you migrate data over a VPC internal network, the VSwitchId parameter is required and the VpcId parameter is optional.
   * - The migration target of a migration source can be a Docker container image, which enables low-cost migration of containerized applications.
   * 
   * @param request - CreateReplicationJobRequest
   * @returns CreateReplicationJobResponse
   */
  async createReplicationJob(request: $_model.CreateReplicationJobRequest): Promise<$_model.CreateReplicationJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createReplicationJobWithOptions(request, runtime);
  }

  /**
   * Creates a workgroup to manage the lifecycle of multiple migration tasks simultaneously, which is suitable for scenarios that require batch server migration.
   * 
   * @remarks
   * - Each Alibaba Cloud account can create up to 50 workgroups.
   * - A workgroup can be associated with up to 50 migration sources.
   * - A migration source can be associated with only one workgroup.
   * 
   * @param request - CreateWorkgroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateWorkgroupResponse
   */
  async createWorkgroupWithOptions(request: $_model.CreateWorkgroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateWorkgroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateWorkgroup",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateWorkgroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateWorkgroupResponse({}));
  }

  /**
   * Creates a workgroup to manage the lifecycle of multiple migration tasks simultaneously, which is suitable for scenarios that require batch server migration.
   * 
   * @remarks
   * - Each Alibaba Cloud account can create up to 50 workgroups.
   * - A workgroup can be associated with up to 50 migration sources.
   * - A migration source can be associated with only one workgroup.
   * 
   * @param request - CreateWorkgroupRequest
   * @returns CreateWorkgroupResponse
   */
  async createWorkgroup(request: $_model.CreateWorkgroupRequest): Promise<$_model.CreateWorkgroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createWorkgroupWithOptions(request, runtime);
  }

  /**
   * Stops the periodic execution of a specified incremental migration job and completes the migration.
   * 
   * @remarks
   * ## Description
   * - The incremental migration job must be in the Waiting state.
   * - When you call this operation, the incremental migration job stops running periodically. The SyncData parameter determines the next action. If SyncData is `false`, no more data is migrated. If `SyncData` is `true`, a final full data migration is performed. The job is then completed after the intermediate resources are automatically released.
   * 
   * @param request - CutOverReplicationJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CutOverReplicationJobResponse
   */
  async cutOverReplicationJobWithOptions(request: $_model.CutOverReplicationJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CutOverReplicationJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.syncData)) {
      query["SyncData"] = request.syncData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CutOverReplicationJob",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CutOverReplicationJobResponse>(await this.callApi(params, req, runtime), new $_model.CutOverReplicationJobResponse({}));
  }

  /**
   * Stops the periodic execution of a specified incremental migration job and completes the migration.
   * 
   * @remarks
   * ## Description
   * - The incremental migration job must be in the Waiting state.
   * - When you call this operation, the incremental migration job stops running periodically. The SyncData parameter determines the next action. If SyncData is `false`, no more data is migrated. If `SyncData` is `true`, a final full data migration is performed. The job is then completed after the intermediate resources are automatically released.
   * 
   * @param request - CutOverReplicationJobRequest
   * @returns CutOverReplicationJobResponse
   */
  async cutOverReplicationJob(request: $_model.CutOverReplicationJobRequest): Promise<$_model.CutOverReplicationJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cutOverReplicationJobWithOptions(request, runtime);
  }

  /**
   * Deletes an activation code.
   * 
   * @remarks
   * You can delete an activation code when it is no longer needed for importing migration sources or has expired.
   * 
   * @param request - DeleteAccessTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAccessTokenResponse
   */
  async deleteAccessTokenWithOptions(request: $_model.DeleteAccessTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAccessTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessTokenId)) {
      query["AccessTokenId"] = request.accessTokenId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAccessToken",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAccessTokenResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAccessTokenResponse({}));
  }

  /**
   * Deletes an activation code.
   * 
   * @remarks
   * You can delete an activation code when it is no longer needed for importing migration sources or has expired.
   * 
   * @param request - DeleteAccessTokenRequest
   * @returns DeleteAccessTokenResponse
   */
  async deleteAccessToken(request: $_model.DeleteAccessTokenRequest): Promise<$_model.DeleteAccessTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAccessTokenWithOptions(request, runtime);
  }

  /**
   * Deletes a migration task.
   * 
   * @remarks
   * ## Operation description
   * - Deleted migration nodes cannot be recovered.
   * - After a migration node is deleted, automatic release of created related resources, such as intermediate instances, is triggered.
   * 
   * @param request - DeleteReplicationJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteReplicationJobResponse
   */
  async deleteReplicationJobWithOptions(request: $_model.DeleteReplicationJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteReplicationJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteReplicationJob",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteReplicationJobResponse>(await this.callApi(params, req, runtime), new $_model.DeleteReplicationJobResponse({}));
  }

  /**
   * Deletes a migration task.
   * 
   * @remarks
   * ## Operation description
   * - Deleted migration nodes cannot be recovered.
   * - After a migration node is deleted, automatic release of created related resources, such as intermediate instances, is triggered.
   * 
   * @param request - DeleteReplicationJobRequest
   * @returns DeleteReplicationJobResponse
   */
  async deleteReplicationJob(request: $_model.DeleteReplicationJobRequest): Promise<$_model.DeleteReplicationJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteReplicationJobWithOptions(request, runtime);
  }

  /**
   * Deletes a migration source.
   * 
   * @remarks
   * ## Operation description
   * - You cannot delete a migration source if it is associated with a migration task in the Running state.
   * - If a migration source is associated with a migration task in a state other than Running, you must set `Force=true` to delete the migration source.
   * 
   * @param request - DeleteSourceServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSourceServerResponse
   */
  async deleteSourceServerWithOptions(request: $_model.DeleteSourceServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSourceServerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.force)) {
      query["Force"] = request.force;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSourceServer",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSourceServerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSourceServerResponse({}));
  }

  /**
   * Deletes a migration source.
   * 
   * @remarks
   * ## Operation description
   * - You cannot delete a migration source if it is associated with a migration task in the Running state.
   * - If a migration source is associated with a migration task in a state other than Running, you must set `Force=true` to delete the migration source.
   * 
   * @param request - DeleteSourceServerRequest
   * @returns DeleteSourceServerResponse
   */
  async deleteSourceServer(request: $_model.DeleteSourceServerRequest): Promise<$_model.DeleteSourceServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSourceServerWithOptions(request, runtime);
  }

  /**
   * Deletes a workgroup if it is no longer needed.
   * 
   * @remarks
   * Before deleting a workgroup, you must delete or dissociate the migration sources in the workgroup. Otherwise, the workgroup cannot be deleted. For more information, see [Delete a migration source](https://help.aliyun.com/document_detail/2402124.html).
   * 
   * @param request - DeleteWorkgroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkgroupResponse
   */
  async deleteWorkgroupWithOptions(request: $_model.DeleteWorkgroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkgroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.workgroupId)) {
      query["WorkgroupId"] = request.workgroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkgroup",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkgroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkgroupResponse({}));
  }

  /**
   * Deletes a workgroup if it is no longer needed.
   * 
   * @remarks
   * Before deleting a workgroup, you must delete or dissociate the migration sources in the workgroup. Otherwise, the workgroup cannot be deleted. For more information, see [Delete a migration source](https://help.aliyun.com/document_detail/2402124.html).
   * 
   * @param request - DeleteWorkgroupRequest
   * @returns DeleteWorkgroupResponse
   */
  async deleteWorkgroup(request: $_model.DeleteWorkgroupRequest): Promise<$_model.DeleteWorkgroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteWorkgroupWithOptions(request, runtime);
  }

  /**
   * Queries the details of one or more migration tasks.
   * 
   * @remarks
   * ## Operation description
   * - Request parameters act as filters and are connected by logical AND operators. If a parameter is left empty, the filter does not take effect.
   * - The migration destination of a migration source can be a Docker container image, which enables low-cost migration of containerized applications. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @param request - DescribeReplicationJobsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeReplicationJobsResponse
   */
  async describeReplicationJobsWithOptions(request: $_model.DescribeReplicationJobsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeReplicationJobsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.businessStatus)) {
      query["BusinessStatus"] = request.businessStatus;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.jobType)) {
      query["JobType"] = request.jobType;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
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

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeReplicationJobs",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeReplicationJobsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeReplicationJobsResponse({}));
  }

  /**
   * Queries the details of one or more migration tasks.
   * 
   * @remarks
   * ## Operation description
   * - Request parameters act as filters and are connected by logical AND operators. If a parameter is left empty, the filter does not take effect.
   * - The migration destination of a migration source can be a Docker container image, which enables low-cost migration of containerized applications. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @param request - DescribeReplicationJobsRequest
   * @returns DescribeReplicationJobsResponse
   */
  async describeReplicationJobs(request: $_model.DescribeReplicationJobsRequest): Promise<$_model.DescribeReplicationJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeReplicationJobsWithOptions(request, runtime);
  }

  /**
   * Queries the details of one or more migration sources.
   * 
   * @remarks
   * ## Operation description
   * Request parameters act as filters and are connected by the logical AND operator. If a parameter is left empty, the filter does not take effect.
   * 
   * @param request - DescribeSourceServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSourceServersResponse
   */
  async describeSourceServersWithOptions(request: $_model.DescribeSourceServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSourceServersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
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

    if (!$dara.isNull(request.relatedJobType)) {
      query["RelatedJobType"] = request.relatedJobType;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.workgroupId)) {
      query["WorkgroupId"] = request.workgroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSourceServers",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSourceServersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSourceServersResponse({}));
  }

  /**
   * Queries the details of one or more migration sources.
   * 
   * @remarks
   * ## Operation description
   * Request parameters act as filters and are connected by the logical AND operator. If a parameter is left empty, the filter does not take effect.
   * 
   * @param request - DescribeSourceServersRequest
   * @returns DescribeSourceServersResponse
   */
  async describeSourceServers(request: $_model.DescribeSourceServersRequest): Promise<$_model.DescribeSourceServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSourceServersWithOptions(request, runtime);
  }

  /**
   * Queries the details of workgroups, including the workgroup names, descriptions, and alert information.
   * 
   * @param request - DescribeWorkgroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeWorkgroupsResponse
   */
  async describeWorkgroupsWithOptions(request: $_model.DescribeWorkgroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeWorkgroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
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

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.workgroupId)) {
      query["WorkgroupId"] = request.workgroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeWorkgroups",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeWorkgroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeWorkgroupsResponse({}));
  }

  /**
   * Queries the details of workgroups, including the workgroup names, descriptions, and alert information.
   * 
   * @param request - DescribeWorkgroupsRequest
   * @returns DescribeWorkgroupsResponse
   */
  async describeWorkgroups(request: $_model.DescribeWorkgroupsRequest): Promise<$_model.DescribeWorkgroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeWorkgroupsWithOptions(request, runtime);
  }

  /**
   * You can call the DisableAccessToken operation to disable an activation code.
   * 
   * @remarks
   * If you suspect that an activation code is compromised, call this operation to disable it. A disabled activation code cannot be used to register new migration sources. Existing migration sources are not affected.
   * 
   * @param request - DisableAccessTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableAccessTokenResponse
   */
  async disableAccessTokenWithOptions(request: $_model.DisableAccessTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableAccessTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessTokenId)) {
      query["AccessTokenId"] = request.accessTokenId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableAccessToken",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableAccessTokenResponse>(await this.callApi(params, req, runtime), new $_model.DisableAccessTokenResponse({}));
  }

  /**
   * You can call the DisableAccessToken operation to disable an activation code.
   * 
   * @remarks
   * If you suspect that an activation code is compromised, call this operation to disable it. A disabled activation code cannot be used to register new migration sources. Existing migration sources are not affected.
   * 
   * @param request - DisableAccessTokenRequest
   * @returns DisableAccessTokenResponse
   */
  async disableAccessToken(request: $_model.DisableAccessTokenRequest): Promise<$_model.DisableAccessTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableAccessTokenWithOptions(request, runtime);
  }

  /**
   * Dissociates a migration source from a workgroup if the migration source no longer requires batch migration through the workgroup or if the workgroup needs to be deleted.
   * 
   * @param request - DisassociateSourceServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisassociateSourceServersResponse
   */
  async disassociateSourceServersWithOptions(request: $_model.DisassociateSourceServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisassociateSourceServersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    if (!$dara.isNull(request.workgroupId)) {
      query["WorkgroupId"] = request.workgroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisassociateSourceServers",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisassociateSourceServersResponse>(await this.callApi(params, req, runtime), new $_model.DisassociateSourceServersResponse({}));
  }

  /**
   * Dissociates a migration source from a workgroup if the migration source no longer requires batch migration through the workgroup or if the workgroup needs to be deleted.
   * 
   * @param request - DisassociateSourceServersRequest
   * @returns DisassociateSourceServersResponse
   */
  async disassociateSourceServers(request: $_model.DisassociateSourceServersRequest): Promise<$_model.DisassociateSourceServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disassociateSourceServersWithOptions(request, runtime);
  }

  /**
   * Queries the created activation codes and their usage.
   * 
   * @remarks
   * Queries the created activation codes and their usage.
   * The status of an activation code can be activated, unactivated, or expired.
   * 
   * @param request - ListAccessTokensRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAccessTokensResponse
   */
  async listAccessTokensWithOptions(request: $_model.ListAccessTokensRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAccessTokensResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessTokenId)) {
      query["AccessTokenId"] = request.accessTokenId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAccessTokens",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAccessTokensResponse>(await this.callApi(params, req, runtime), new $_model.ListAccessTokensResponse({}));
  }

  /**
   * Queries the created activation codes and their usage.
   * 
   * @remarks
   * Queries the created activation codes and their usage.
   * The status of an activation code can be activated, unactivated, or expired.
   * 
   * @param request - ListAccessTokensRequest
   * @returns ListAccessTokensResponse
   */
  async listAccessTokens(request: $_model.ListAccessTokensRequest): Promise<$_model.ListAccessTokensResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAccessTokensWithOptions(request, runtime);
  }

  /**
   * Queries the tags bound to one or more Server Migration Center (SMC) resources, including migration sources and migration tasks.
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

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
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
      version: "2019-06-01",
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
   * Queries the tags bound to one or more Server Migration Center (SMC) resources, including migration sources and migration tasks.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies the attributes of a migration task.
   * 
   * @remarks
   * ## Operation description
   * Before you modify a migration task, read the following precautions:
   * - You can modify the `Name` and `Description` parameters throughout the lifecycle of the migration task.
   * - You can modify the `Frequency` and `MaxNumberOfImageToKeep` parameters only before the migration task is executed or when the task is in the `Waiting` state.
   * - You can modify other parameters only before the migration task is executed.
   * 
   * @param request - ModifyReplicationJobAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyReplicationJobAttributeResponse
   */
  async modifyReplicationJobAttributeWithOptions(request: $_model.ModifyReplicationJobAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyReplicationJobAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.containerNamespace)) {
      query["ContainerNamespace"] = request.containerNamespace;
    }

    if (!$dara.isNull(request.containerRepository)) {
      query["ContainerRepository"] = request.containerRepository;
    }

    if (!$dara.isNull(request.containerTag)) {
      query["ContainerTag"] = request.containerTag;
    }

    if (!$dara.isNull(request.dataDisk)) {
      query["DataDisk"] = request.dataDisk;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.frequency)) {
      query["Frequency"] = request.frequency;
    }

    if (!$dara.isNull(request.imageName)) {
      query["ImageName"] = request.imageName;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceRamRole)) {
      query["InstanceRamRole"] = request.instanceRamRole;
    }

    if (!$dara.isNull(request.instanceType)) {
      query["InstanceType"] = request.instanceType;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.launchParameters)) {
      query["LaunchParameters"] = request.launchParameters;
    }

    if (!$dara.isNull(request.launchTemplateId)) {
      query["LaunchTemplateId"] = request.launchTemplateId;
    }

    if (!$dara.isNull(request.launchTemplateVersion)) {
      query["LaunchTemplateVersion"] = request.launchTemplateVersion;
    }

    if (!$dara.isNull(request.maxNumberOfImageToKeep)) {
      query["MaxNumberOfImageToKeep"] = request.maxNumberOfImageToKeep;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.netMode)) {
      query["NetMode"] = request.netMode;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.replicationParameters)) {
      query["ReplicationParameters"] = request.replicationParameters;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.scheduledStartTime)) {
      query["ScheduledStartTime"] = request.scheduledStartTime;
    }

    if (!$dara.isNull(request.systemDiskPart)) {
      query["SystemDiskPart"] = request.systemDiskPart;
    }

    if (!$dara.isNull(request.systemDiskSize)) {
      query["SystemDiskSize"] = request.systemDiskSize;
    }

    if (!$dara.isNull(request.targetType)) {
      query["TargetType"] = request.targetType;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.validTime)) {
      query["ValidTime"] = request.validTime;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyReplicationJobAttribute",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyReplicationJobAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyReplicationJobAttributeResponse({}));
  }

  /**
   * Modifies the attributes of a migration task.
   * 
   * @remarks
   * ## Operation description
   * Before you modify a migration task, read the following precautions:
   * - You can modify the `Name` and `Description` parameters throughout the lifecycle of the migration task.
   * - You can modify the `Frequency` and `MaxNumberOfImageToKeep` parameters only before the migration task is executed or when the task is in the `Waiting` state.
   * - You can modify other parameters only before the migration task is executed.
   * 
   * @param request - ModifyReplicationJobAttributeRequest
   * @returns ModifyReplicationJobAttributeResponse
   */
  async modifyReplicationJobAttribute(request: $_model.ModifyReplicationJobAttributeRequest): Promise<$_model.ModifyReplicationJobAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyReplicationJobAttributeWithOptions(request, runtime);
  }

  /**
   * The ModifySourceServerAttribute operation modifies the name and description of a migration source.
   * 
   * @remarks
   * ## Description
   * You can modify the name and description of a migration source regardless of its status.
   * 
   * @param request - ModifySourceServerAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySourceServerAttributeResponse
   */
  async modifySourceServerAttributeWithOptions(request: $_model.ModifySourceServerAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySourceServerAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.sourceId)) {
      query["SourceId"] = request.sourceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySourceServerAttribute",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySourceServerAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifySourceServerAttributeResponse({}));
  }

  /**
   * The ModifySourceServerAttribute operation modifies the name and description of a migration source.
   * 
   * @remarks
   * ## Description
   * You can modify the name and description of a migration source regardless of its status.
   * 
   * @param request - ModifySourceServerAttributeRequest
   * @returns ModifySourceServerAttributeResponse
   */
  async modifySourceServerAttribute(request: $_model.ModifySourceServerAttributeRequest): Promise<$_model.ModifySourceServerAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySourceServerAttributeWithOptions(request, runtime);
  }

  /**
   * Modifies the name and description of a workgroup.
   * 
   * @param request - ModifyWorkgroupAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyWorkgroupAttributeResponse
   */
  async modifyWorkgroupAttributeWithOptions(request: $_model.ModifyWorkgroupAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyWorkgroupAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.workgroupId)) {
      query["WorkgroupId"] = request.workgroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyWorkgroupAttribute",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyWorkgroupAttributeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyWorkgroupAttributeResponse({}));
  }

  /**
   * Modifies the name and description of a workgroup.
   * 
   * @param request - ModifyWorkgroupAttributeRequest
   * @returns ModifyWorkgroupAttributeResponse
   */
  async modifyWorkgroupAttribute(request: $_model.ModifyWorkgroupAttributeRequest): Promise<$_model.ModifyWorkgroupAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyWorkgroupAttributeWithOptions(request, runtime);
  }

  /**
   * Starts a migration task.
   * 
   * @remarks
   * ## Operation description
   * You can call this API operation to start a migration task only when the task is in the **Ready**, **Stopped**, or **InError** state.
   * 
   * @param request - StartReplicationJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartReplicationJobResponse
   */
  async startReplicationJobWithOptions(request: $_model.StartReplicationJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartReplicationJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartReplicationJob",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartReplicationJobResponse>(await this.callApi(params, req, runtime), new $_model.StartReplicationJobResponse({}));
  }

  /**
   * Starts a migration task.
   * 
   * @remarks
   * ## Operation description
   * You can call this API operation to start a migration task only when the task is in the **Ready**, **Stopped**, or **InError** state.
   * 
   * @param request - StartReplicationJobRequest
   * @returns StartReplicationJobResponse
   */
  async startReplicationJob(request: $_model.StartReplicationJobRequest): Promise<$_model.StartReplicationJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startReplicationJobWithOptions(request, runtime);
  }

  /**
   * Stops a migration task.
   * 
   * @remarks
   * ## Operation description
   * You can use this API operation to stop a migration task only when it is in the Running and Syncing state.
   * 
   * @param request - StopReplicationJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopReplicationJobResponse
   */
  async stopReplicationJobWithOptions(request: $_model.StopReplicationJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopReplicationJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopReplicationJob",
      version: "2019-06-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopReplicationJobResponse>(await this.callApi(params, req, runtime), new $_model.StopReplicationJobResponse({}));
  }

  /**
   * Stops a migration task.
   * 
   * @remarks
   * ## Operation description
   * You can use this API operation to stop a migration task only when it is in the Running and Syncing state.
   * 
   * @param request - StopReplicationJobRequest
   * @returns StopReplicationJobResponse
   */
  async stopReplicationJob(request: $_model.StopReplicationJobRequest): Promise<$_model.StopReplicationJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopReplicationJobWithOptions(request, runtime);
  }

  /**
   * Creates and attaches tags to a list of specified Server Migration Center (SMC) resources, including migration sources and migration tasks.
   * 
   * @remarks
   * ## Operation description
   * You can attach up to 20 tags to each SMC resource.
   * Before attaching tags, Alibaba Cloud checks the number of existing tags on the resource. If the limit is exceeded, an error message is returned.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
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
      version: "2019-06-01",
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
   * Creates and attaches tags to a list of specified Server Migration Center (SMC) resources, including migration sources and migration tasks.
   * 
   * @remarks
   * ## Operation description
   * You can attach up to 20 tags to each SMC resource.
   * Before attaching tags, Alibaba Cloud checks the number of existing tags on the resource. If the limit is exceeded, an error message is returned.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Detaches and deletes tags from the specified Server Migration Center (SMC) resources, including migration sources and migration tasks.
   * 
   * @remarks
   * If tags are no longer in use, you can use this operation to detach and delete tags from migration sources and migration tasks.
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

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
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
      version: "2019-06-01",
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
   * Detaches and deletes tags from the specified Server Migration Center (SMC) resources, including migration sources and migration tasks.
   * 
   * @remarks
   * If tags are no longer in use, you can use this operation to detach and delete tags from migration sources and migration tasks.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

}
