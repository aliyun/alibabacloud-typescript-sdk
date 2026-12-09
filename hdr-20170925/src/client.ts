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
    this._productId = "hdr";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("hdr", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds instances to a protection group.
   * 
   * @param request - AddProtectionEntitiesIntoGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddProtectionEntitiesIntoGroupResponse
   */
  async addProtectionEntitiesIntoGroupWithOptions(request: $_model.AddProtectionEntitiesIntoGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddProtectionEntitiesIntoGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentPort)) {
      body["AgentPort"] = request.agentPort;
    }

    if (!$dara.isNull(request.deletionProtection)) {
      body["DeletionProtection"] = request.deletionProtection;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceIds)) {
      body["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.storageSetId)) {
      body["StorageSetId"] = request.storageSetId;
    }

    if (!$dara.isNull(request.storageSetPartitionNumber)) {
      body["StorageSetPartitionNumber"] = request.storageSetPartitionNumber;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddProtectionEntitiesIntoGroup",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddProtectionEntitiesIntoGroupResponse>(await this.callApi(params, req, runtime), new $_model.AddProtectionEntitiesIntoGroupResponse({}));
  }

  /**
   * Adds instances to a protection group.
   * 
   * @param request - AddProtectionEntitiesIntoGroupRequest
   * @returns AddProtectionEntitiesIntoGroupResponse
   */
  async addProtectionEntitiesIntoGroup(request: $_model.AddProtectionEntitiesIntoGroupRequest): Promise<$_model.AddProtectionEntitiesIntoGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addProtectionEntitiesIntoGroupWithOptions(request, runtime);
  }

  /**
   * Replaces the recovery point.
   * 
   * @param request - ChangeRecoveryPointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeRecoveryPointResponse
   */
  async changeRecoveryPointWithOptions(request: $_model.ChangeRecoveryPointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeRecoveryPointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eipAddressId)) {
      query["EipAddressId"] = request.eipAddressId;
    }

    if (!$dara.isNull(request.recoveryCpu)) {
      query["RecoveryCpu"] = request.recoveryCpu;
    }

    if (!$dara.isNull(request.recoveryEssdPerformanceLevel)) {
      query["RecoveryEssdPerformanceLevel"] = request.recoveryEssdPerformanceLevel;
    }

    if (!$dara.isNull(request.recoveryInstanceName)) {
      query["RecoveryInstanceName"] = request.recoveryInstanceName;
    }

    if (!$dara.isNull(request.recoveryInstanceType)) {
      query["RecoveryInstanceType"] = request.recoveryInstanceType;
    }

    if (!$dara.isNull(request.recoveryIpAddress)) {
      query["RecoveryIpAddress"] = request.recoveryIpAddress;
    }

    if (!$dara.isNull(request.recoveryMemory)) {
      query["RecoveryMemory"] = request.recoveryMemory;
    }

    if (!$dara.isNull(request.recoveryNetwork)) {
      query["RecoveryNetwork"] = request.recoveryNetwork;
    }

    if (!$dara.isNull(request.recoveryPointId)) {
      query["RecoveryPointId"] = request.recoveryPointId;
    }

    if (!$dara.isNull(request.recoveryPointTime)) {
      query["RecoveryPointTime"] = request.recoveryPointTime;
    }

    if (!$dara.isNull(request.recoveryPostScriptContent)) {
      query["RecoveryPostScriptContent"] = request.recoveryPostScriptContent;
    }

    if (!$dara.isNull(request.recoveryPostScriptType)) {
      query["RecoveryPostScriptType"] = request.recoveryPostScriptType;
    }

    if (!$dara.isNull(request.recoveryReserveIp)) {
      query["RecoveryReserveIp"] = request.recoveryReserveIp;
    }

    if (!$dara.isNull(request.recoveryUseDhcp)) {
      query["RecoveryUseDhcp"] = request.recoveryUseDhcp;
    }

    if (!$dara.isNull(request.recoveryUseEssd)) {
      query["RecoveryUseEssd"] = request.recoveryUseEssd;
    }

    if (!$dara.isNull(request.recoveryUseSsd)) {
      query["RecoveryUseSsd"] = request.recoveryUseSsd;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeRecoveryPoint",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeRecoveryPointResponse>(await this.callApi(params, req, runtime), new $_model.ChangeRecoveryPointResponse({}));
  }

  /**
   * Replaces the recovery point.
   * 
   * @param request - ChangeRecoveryPointRequest
   * @returns ChangeRecoveryPointResponse
   */
  async changeRecoveryPoint(request: $_model.ChangeRecoveryPointRequest): Promise<$_model.ChangeRecoveryPointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeRecoveryPointWithOptions(request, runtime);
  }

  /**
   * Confirms a failover.
   * 
   * @param request - CommitFailoverRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CommitFailoverResponse
   */
  async commitFailoverWithOptions(request: $_model.CommitFailoverRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CommitFailoverResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CommitFailover",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CommitFailoverResponse>(await this.callApi(params, req, runtime), new $_model.CommitFailoverResponse({}));
  }

  /**
   * Confirms a failover.
   * 
   * @param request - CommitFailoverRequest
   * @returns CommitFailoverResponse
   */
  async commitFailover(request: $_model.CommitFailoverRequest): Promise<$_model.CommitFailoverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.commitFailoverWithOptions(request, runtime);
  }

  /**
   * Creates a site pair.
   * 
   * @param request - CreateDrSitePairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDrSitePairResponse
   */
  async createDrSitePairWithOptions(request: $_model.CreateDrSitePairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDrSitePairResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoCreateDrVpc)) {
      body["AutoCreateDrVpc"] = request.autoCreateDrVpc;
    }

    if (!$dara.isNull(request.primarySiteCloudId)) {
      body["PrimarySiteCloudId"] = request.primarySiteCloudId;
    }

    if (!$dara.isNull(request.primarySiteName)) {
      body["PrimarySiteName"] = request.primarySiteName;
    }

    if (!$dara.isNull(request.primarySiteRegionId)) {
      body["PrimarySiteRegionId"] = request.primarySiteRegionId;
    }

    if (!$dara.isNull(request.primarySiteType)) {
      body["PrimarySiteType"] = request.primarySiteType;
    }

    if (!$dara.isNull(request.primarySiteVpcId)) {
      body["PrimarySiteVpcId"] = request.primarySiteVpcId;
    }

    if (!$dara.isNull(request.primarySiteZoneId)) {
      body["PrimarySiteZoneId"] = request.primarySiteZoneId;
    }

    if (!$dara.isNull(request.replicationType)) {
      body["ReplicationType"] = request.replicationType;
    }

    if (!$dara.isNull(request.secondarySiteCloudId)) {
      body["SecondarySiteCloudId"] = request.secondarySiteCloudId;
    }

    if (!$dara.isNull(request.secondarySiteName)) {
      body["SecondarySiteName"] = request.secondarySiteName;
    }

    if (!$dara.isNull(request.secondarySiteRegionId)) {
      body["SecondarySiteRegionId"] = request.secondarySiteRegionId;
    }

    if (!$dara.isNull(request.secondarySiteType)) {
      body["SecondarySiteType"] = request.secondarySiteType;
    }

    if (!$dara.isNull(request.secondarySiteVpcId)) {
      body["SecondarySiteVpcId"] = request.secondarySiteVpcId;
    }

    if (!$dara.isNull(request.secondarySiteZoneId)) {
      body["SecondarySiteZoneId"] = request.secondarySiteZoneId;
    }

    if (!$dara.isNull(request.sitePairType)) {
      body["SitePairType"] = request.sitePairType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDrSitePair",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDrSitePairResponse>(await this.callApi(params, req, runtime), new $_model.CreateDrSitePairResponse({}));
  }

  /**
   * Creates a site pair.
   * 
   * @param request - CreateDrSitePairRequest
   * @returns CreateDrSitePairResponse
   */
  async createDrSitePair(request: $_model.CreateDrSitePairRequest): Promise<$_model.CreateDrSitePairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDrSitePairWithOptions(request, runtime);
  }

  /**
   * Creates a network mapping.
   * 
   * @param request - CreateNetworkMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNetworkMappingResponse
   */
  async createNetworkMappingWithOptions(request: $_model.CreateNetworkMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNetworkMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.primaryInfrastructureId)) {
      body["PrimaryInfrastructureId"] = request.primaryInfrastructureId;
    }

    if (!$dara.isNull(request.primaryNetworkId)) {
      body["PrimaryNetworkId"] = request.primaryNetworkId;
    }

    if (!$dara.isNull(request.secondaryInfrastructureId)) {
      body["SecondaryInfrastructureId"] = request.secondaryInfrastructureId;
    }

    if (!$dara.isNull(request.secondaryNetworkId)) {
      body["SecondaryNetworkId"] = request.secondaryNetworkId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    if (!$dara.isNull(request.zoneMappingId)) {
      body["ZoneMappingId"] = request.zoneMappingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNetworkMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNetworkMappingResponse>(await this.callApi(params, req, runtime), new $_model.CreateNetworkMappingResponse({}));
  }

  /**
   * Creates a network mapping.
   * 
   * @param request - CreateNetworkMappingRequest
   * @returns CreateNetworkMappingResponse
   */
  async createNetworkMapping(request: $_model.CreateNetworkMappingRequest): Promise<$_model.CreateNetworkMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNetworkMappingWithOptions(request, runtime);
  }

  /**
   * Create a protection group.
   * 
   * @param request - CreateProtectionGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProtectionGroupResponse
   */
  async createProtectionGroupWithOptions(request: $_model.CreateProtectionGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProtectionGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.drStorageSetId)) {
      body["DrStorageSetId"] = request.drStorageSetId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.primaryInfrastructureId)) {
      body["PrimaryInfrastructureId"] = request.primaryInfrastructureId;
    }

    if (!$dara.isNull(request.primaryZoneId)) {
      body["PrimaryZoneId"] = request.primaryZoneId;
    }

    if (!$dara.isNull(request.productStorageSetId)) {
      body["ProductStorageSetId"] = request.productStorageSetId;
    }

    if (!$dara.isNull(request.replicaBandwidth)) {
      body["ReplicaBandwidth"] = request.replicaBandwidth;
    }

    if (!$dara.isNull(request.rpo)) {
      body["Rpo"] = request.rpo;
    }

    if (!$dara.isNull(request.secondaryInfrastructureId)) {
      body["SecondaryInfrastructureId"] = request.secondaryInfrastructureId;
    }

    if (!$dara.isNull(request.secondaryZoneId)) {
      body["SecondaryZoneId"] = request.secondaryZoneId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProtectionGroup",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProtectionGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateProtectionGroupResponse({}));
  }

  /**
   * Create a protection group.
   * 
   * @param request - CreateProtectionGroupRequest
   * @returns CreateProtectionGroupResponse
   */
  async createProtectionGroup(request: $_model.CreateProtectionGroupRequest): Promise<$_model.CreateProtectionGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProtectionGroupWithOptions(request, runtime);
  }

  /**
   * Creates a recovery plan.
   * 
   * @param request - CreateRecoveryPlanRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRecoveryPlanResponse
   */
  async createRecoveryPlanWithOptions(request: $_model.CreateRecoveryPlanRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRecoveryPlanResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.direction)) {
      query["Direction"] = request.direction;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRecoveryPlan",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.CreateRecoveryPlanResponse({}));
  }

  /**
   * Creates a recovery plan.
   * 
   * @param request - CreateRecoveryPlanRequest
   * @returns CreateRecoveryPlanResponse
   */
  async createRecoveryPlan(request: $_model.CreateRecoveryPlanRequest): Promise<$_model.CreateRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createRecoveryPlanWithOptions(request, runtime);
  }

  /**
   * Creates a security group mapping.
   * 
   * @param request - CreateSecurityGroupMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSecurityGroupMappingResponse
   */
  async createSecurityGroupMappingWithOptions(request: $_model.CreateSecurityGroupMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSecurityGroupMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoCreateSecurityGroup)) {
      body["AutoCreateSecurityGroup"] = request.autoCreateSecurityGroup;
    }

    if (!$dara.isNull(request.autoSyncRule)) {
      body["AutoSyncRule"] = request.autoSyncRule;
    }

    if (!$dara.isNull(request.createSecurityGroupName)) {
      body["CreateSecurityGroupName"] = request.createSecurityGroupName;
    }

    if (!$dara.isNull(request.primaryInfrastructureId)) {
      body["PrimaryInfrastructureId"] = request.primaryInfrastructureId;
    }

    if (!$dara.isNull(request.primarySecurityGroupId)) {
      body["PrimarySecurityGroupId"] = request.primarySecurityGroupId;
    }

    if (!$dara.isNull(request.secondaryInfrastructureId)) {
      body["SecondaryInfrastructureId"] = request.secondaryInfrastructureId;
    }

    if (!$dara.isNull(request.secondarySecurityGroupId)) {
      body["SecondarySecurityGroupId"] = request.secondarySecurityGroupId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    if (!$dara.isNull(request.zoneMappingId)) {
      body["ZoneMappingId"] = request.zoneMappingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSecurityGroupMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSecurityGroupMappingResponse>(await this.callApi(params, req, runtime), new $_model.CreateSecurityGroupMappingResponse({}));
  }

  /**
   * Creates a security group mapping.
   * 
   * @param request - CreateSecurityGroupMappingRequest
   * @returns CreateSecurityGroupMappingResponse
   */
  async createSecurityGroupMapping(request: $_model.CreateSecurityGroupMappingRequest): Promise<$_model.CreateSecurityGroupMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSecurityGroupMappingWithOptions(request, runtime);
  }

  /**
   * Creates a disaster recovery site pair.
   * 
   * @param request - CreateSitePairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSitePairResponse
   */
  async createSitePairWithOptions(request: $_model.CreateSitePairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSitePairResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.primarySiteName)) {
      query["PrimarySiteName"] = request.primarySiteName;
    }

    if (!$dara.isNull(request.primarySiteRegionId)) {
      query["PrimarySiteRegionId"] = request.primarySiteRegionId;
    }

    if (!$dara.isNull(request.primarySiteType)) {
      query["PrimarySiteType"] = request.primarySiteType;
    }

    if (!$dara.isNull(request.primarySiteVpcId)) {
      query["PrimarySiteVpcId"] = request.primarySiteVpcId;
    }

    if (!$dara.isNull(request.primarySiteZoneId)) {
      query["PrimarySiteZoneId"] = request.primarySiteZoneId;
    }

    if (!$dara.isNull(request.secondarySiteName)) {
      query["SecondarySiteName"] = request.secondarySiteName;
    }

    if (!$dara.isNull(request.secondarySiteRegionId)) {
      query["SecondarySiteRegionId"] = request.secondarySiteRegionId;
    }

    if (!$dara.isNull(request.secondarySiteType)) {
      query["SecondarySiteType"] = request.secondarySiteType;
    }

    if (!$dara.isNull(request.secondarySiteVpcId)) {
      query["SecondarySiteVpcId"] = request.secondarySiteVpcId;
    }

    if (!$dara.isNull(request.secondarySiteZoneId)) {
      query["SecondarySiteZoneId"] = request.secondarySiteZoneId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.sitePairType)) {
      query["SitePairType"] = request.sitePairType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSitePair",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSitePairResponse>(await this.callApi(params, req, runtime), new $_model.CreateSitePairResponse({}));
  }

  /**
   * Creates a disaster recovery site pair.
   * 
   * @param request - CreateSitePairRequest
   * @returns CreateSitePairResponse
   */
  async createSitePair(request: $_model.CreateSitePairRequest): Promise<$_model.CreateSitePairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSitePairWithOptions(request, runtime);
  }

  /**
   * Creates a zone mapping.
   * 
   * @param request - CreateZoneMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateZoneMappingResponse
   */
  async createZoneMappingWithOptions(request: $_model.CreateZoneMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateZoneMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.primaryZoneId)) {
      body["PrimaryZoneId"] = request.primaryZoneId;
    }

    if (!$dara.isNull(request.secondaryZoneId)) {
      body["SecondaryZoneId"] = request.secondaryZoneId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateZoneMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateZoneMappingResponse>(await this.callApi(params, req, runtime), new $_model.CreateZoneMappingResponse({}));
  }

  /**
   * Creates a zone mapping.
   * 
   * @param request - CreateZoneMappingRequest
   * @returns CreateZoneMappingResponse
   */
  async createZoneMapping(request: $_model.CreateZoneMappingRequest): Promise<$_model.CreateZoneMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createZoneMappingWithOptions(request, runtime);
  }

  /**
   * Deletes a site pair.
   * 
   * @param request - DeleteDrSitePairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDrSitePairResponse
   */
  async deleteDrSitePairWithOptions(request: $_model.DeleteDrSitePairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDrSitePairResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDrSitePair",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDrSitePairResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDrSitePairResponse({}));
  }

  /**
   * Deletes a site pair.
   * 
   * @param request - DeleteDrSitePairRequest
   * @returns DeleteDrSitePairResponse
   */
  async deleteDrSitePair(request: $_model.DeleteDrSitePairRequest): Promise<$_model.DeleteDrSitePairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDrSitePairWithOptions(request, runtime);
  }

  /**
   * Deletes a network mapping.
   * 
   * @param request - DeleteNetworkMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNetworkMappingResponse
   */
  async deleteNetworkMappingWithOptions(request: $_model.DeleteNetworkMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNetworkMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.networkMappingId)) {
      body["NetworkMappingId"] = request.networkMappingId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNetworkMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNetworkMappingResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNetworkMappingResponse({}));
  }

  /**
   * Deletes a network mapping.
   * 
   * @param request - DeleteNetworkMappingRequest
   * @returns DeleteNetworkMappingResponse
   */
  async deleteNetworkMapping(request: $_model.DeleteNetworkMappingRequest): Promise<$_model.DeleteNetworkMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNetworkMappingWithOptions(request, runtime);
  }

  /**
   * Deletes a protection group.
   * 
   * @param request - DeleteProtectionGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProtectionGroupResponse
   */
  async deleteProtectionGroupWithOptions(request: $_model.DeleteProtectionGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProtectionGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProtectionGroup",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProtectionGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProtectionGroupResponse({}));
  }

  /**
   * Deletes a protection group.
   * 
   * @param request - DeleteProtectionGroupRequest
   * @returns DeleteProtectionGroupResponse
   */
  async deleteProtectionGroup(request: $_model.DeleteProtectionGroupRequest): Promise<$_model.DeleteProtectionGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProtectionGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a specified recovery plan based on the recovery plan ID.
   * 
   * @param request - DeleteRecoveryPlanRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRecoveryPlanResponse
   */
  async deleteRecoveryPlanWithOptions(request: $_model.DeleteRecoveryPlanRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRecoveryPlanResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.recoveryPlanId)) {
      query["RecoveryPlanId"] = request.recoveryPlanId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRecoveryPlan",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRecoveryPlanResponse({}));
  }

  /**
   * Deletes a specified recovery plan based on the recovery plan ID.
   * 
   * @param request - DeleteRecoveryPlanRequest
   * @returns DeleteRecoveryPlanResponse
   */
  async deleteRecoveryPlan(request: $_model.DeleteRecoveryPlanRequest): Promise<$_model.DeleteRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteRecoveryPlanWithOptions(request, runtime);
  }

  /**
   * Deletes a security group mapping.
   * 
   * @param request - DeleteSecurityGroupMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSecurityGroupMappingResponse
   */
  async deleteSecurityGroupMappingWithOptions(request: $_model.DeleteSecurityGroupMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSecurityGroupMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.securityGroupMappingId)) {
      body["SecurityGroupMappingId"] = request.securityGroupMappingId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSecurityGroupMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSecurityGroupMappingResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSecurityGroupMappingResponse({}));
  }

  /**
   * Deletes a security group mapping.
   * 
   * @param request - DeleteSecurityGroupMappingRequest
   * @returns DeleteSecurityGroupMappingResponse
   */
  async deleteSecurityGroupMapping(request: $_model.DeleteSecurityGroupMappingRequest): Promise<$_model.DeleteSecurityGroupMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSecurityGroupMappingWithOptions(request, runtime);
  }

  /**
   * Deletes a site pair.
   * 
   * @param request - DeleteSitePairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSitePairResponse
   */
  async deleteSitePairWithOptions(request: $_model.DeleteSitePairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSitePairResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSitePair",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSitePairResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSitePairResponse({}));
  }

  /**
   * Deletes a site pair.
   * 
   * @param request - DeleteSitePairRequest
   * @returns DeleteSitePairResponse
   */
  async deleteSitePair(request: $_model.DeleteSitePairRequest): Promise<$_model.DeleteSitePairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSitePairWithOptions(request, runtime);
  }

  /**
   * Deletes a zone mapping.
   * 
   * @param request - DeleteZoneMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteZoneMappingResponse
   */
  async deleteZoneMappingWithOptions(request: $_model.DeleteZoneMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteZoneMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.zoneMappingId)) {
      body["ZoneMappingId"] = request.zoneMappingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteZoneMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteZoneMappingResponse>(await this.callApi(params, req, runtime), new $_model.DeleteZoneMappingResponse({}));
  }

  /**
   * Deletes a zone mapping.
   * 
   * @param request - DeleteZoneMappingRequest
   * @returns DeleteZoneMappingResponse
   */
  async deleteZoneMapping(request: $_model.DeleteZoneMappingRequest): Promise<$_model.DeleteZoneMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteZoneMappingWithOptions(request, runtime);
  }

  /**
   * Queries the available instance types for scenarios such as disaster recovery drills, failover, and failback.
   * 
   * @param request - DescribeAvailableInstanceTypesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAvailableInstanceTypesResponse
   */
  async describeAvailableInstanceTypesWithOptions(request: $_model.DescribeAvailableInstanceTypesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAvailableInstanceTypesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.chargeType)) {
      query["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.diskType)) {
      query["DiskType"] = request.diskType;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.ioOptimized)) {
      query["IoOptimized"] = request.ioOptimized;
    }

    if (!$dara.isNull(request.network)) {
      query["Network"] = request.network;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.sortBy)) {
      query["SortBy"] = request.sortBy;
    }

    if (!$dara.isNull(request.userClient)) {
      query["UserClient"] = request.userClient;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAvailableInstanceTypes",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAvailableInstanceTypesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAvailableInstanceTypesResponse({}));
  }

  /**
   * Queries the available instance types for scenarios such as disaster recovery drills, failover, and failback.
   * 
   * @param request - DescribeAvailableInstanceTypesRequest
   * @returns DescribeAvailableInstanceTypesResponse
   */
  async describeAvailableInstanceTypes(request: $_model.DescribeAvailableInstanceTypesRequest): Promise<$_model.DescribeAvailableInstanceTypesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAvailableInstanceTypesWithOptions(request, runtime);
  }

  /**
   * Queries the disaster recovery site pairs.
   * 
   * @param request - DescribeDrSitePairsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDrSitePairsResponse
   */
  async describeDrSitePairsWithOptions(request: $_model.DescribeDrSitePairsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDrSitePairsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sitePairIds)) {
      body["SitePairIds"] = request.sitePairIds;
    }

    if (!$dara.isNull(request.sitePairType)) {
      body["SitePairType"] = request.sitePairType;
    }

    if (!$dara.isNull(request.statistics)) {
      body["Statistics"] = request.statistics;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDrSitePairs",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDrSitePairsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDrSitePairsResponse({}));
  }

  /**
   * Queries the disaster recovery site pairs.
   * 
   * @param request - DescribeDrSitePairsRequest
   * @returns DescribeDrSitePairsResponse
   */
  async describeDrSitePairs(request: $_model.DescribeDrSitePairsRequest): Promise<$_model.DescribeDrSitePairsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDrSitePairsWithOptions(request, runtime);
  }

  /**
   * Queries the site infrastructure information. Hybrid Disaster Recovery supports IDC-to-cloud disaster recovery, cross-region disaster recovery, and cross-zone disaster recovery. The infrastructure used by sites varies across scenarios. For example, the source site for IDC-to-cloud disaster recovery may use physical servers or vCenter as the infrastructure, whereas cross-region and cross-zone disaster recovery primarily use Alibaba Cloud as the infrastructure.
   * 
   * @param request - DescribeInfrastructuresRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInfrastructuresResponse
   */
  async describeInfrastructuresWithOptions(request: $_model.DescribeInfrastructuresRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInfrastructuresResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.siteId)) {
      query["SiteId"] = request.siteId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInfrastructures",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInfrastructuresResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInfrastructuresResponse({}));
  }

  /**
   * Queries the site infrastructure information. Hybrid Disaster Recovery supports IDC-to-cloud disaster recovery, cross-region disaster recovery, and cross-zone disaster recovery. The infrastructure used by sites varies across scenarios. For example, the source site for IDC-to-cloud disaster recovery may use physical servers or vCenter as the infrastructure, whereas cross-region and cross-zone disaster recovery primarily use Alibaba Cloud as the infrastructure.
   * 
   * @param request - DescribeInfrastructuresRequest
   * @returns DescribeInfrastructuresResponse
   */
  async describeInfrastructures(request: $_model.DescribeInfrastructuresRequest): Promise<$_model.DescribeInfrastructuresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInfrastructuresWithOptions(request, runtime);
  }

  /**
   * Queries the network mappings.
   * 
   * @param request - DescribeNetworkMappingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNetworkMappingsResponse
   */
  async describeNetworkMappingsWithOptions(request: $_model.DescribeNetworkMappingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNetworkMappingsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.networkMappingId)) {
      body["NetworkMappingId"] = request.networkMappingId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    if (!$dara.isNull(request.zoneMappingId)) {
      body["ZoneMappingId"] = request.zoneMappingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNetworkMappings",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNetworkMappingsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNetworkMappingsResponse({}));
  }

  /**
   * Queries the network mappings.
   * 
   * @param request - DescribeNetworkMappingsRequest
   * @returns DescribeNetworkMappingsResponse
   */
  async describeNetworkMappings(request: $_model.DescribeNetworkMappingsRequest): Promise<$_model.DescribeNetworkMappingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNetworkMappingsWithOptions(request, runtime);
  }

  /**
   * Queries a list of protected instances.
   * 
   * @deprecated OpenAPI DescribeProtectionEntities is deprecated, please use hdr::2017-09-25::DescribeProtectionInstances instead.
   * 
   * @param request - DescribeProtectionEntitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProtectionEntitiesResponse
   */
  async describeProtectionEntitiesWithOptions(request: $_model.DescribeProtectionEntitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProtectionEntitiesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.protectionInstanceId)) {
      body["ProtectionInstanceId"] = request.protectionInstanceId;
    }

    if (!$dara.isNull(request.statuses)) {
      body["Statuses"] = request.statuses;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProtectionEntities",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProtectionEntitiesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProtectionEntitiesResponse({}));
  }

  /**
   * Queries a list of protected instances.
   * 
   * @deprecated OpenAPI DescribeProtectionEntities is deprecated, please use hdr::2017-09-25::DescribeProtectionInstances instead.
   * 
   * @param request - DescribeProtectionEntitiesRequest
   * @returns DescribeProtectionEntitiesResponse
   */
  // Deprecated
  async describeProtectionEntities(request: $_model.DescribeProtectionEntitiesRequest): Promise<$_model.DescribeProtectionEntitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProtectionEntitiesWithOptions(request, runtime);
  }

  /**
   * Queries a list of protection groups.
   * 
   * @param request - DescribeProtectionGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProtectionGroupsResponse
   */
  async describeProtectionGroupsWithOptions(request: $_model.DescribeProtectionGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProtectionGroupsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.directions)) {
      body["Directions"] = request.directions;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.remoteCloudId)) {
      body["RemoteCloudId"] = request.remoteCloudId;
    }

    if (!$dara.isNull(request.replicationTypes)) {
      body["ReplicationTypes"] = request.replicationTypes;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.sitePairTypes)) {
      body["SitePairTypes"] = request.sitePairTypes;
    }

    if (!$dara.isNull(request.statuses)) {
      body["Statuses"] = request.statuses;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProtectionGroups",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProtectionGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProtectionGroupsResponse({}));
  }

  /**
   * Queries a list of protection groups.
   * 
   * @param request - DescribeProtectionGroupsRequest
   * @returns DescribeProtectionGroupsResponse
   */
  async describeProtectionGroups(request: $_model.DescribeProtectionGroupsRequest): Promise<$_model.DescribeProtectionGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProtectionGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the details of a recovery plan.
   * 
   * @param request - DescribeRecoveryPlanRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRecoveryPlanResponse
   */
  async describeRecoveryPlanWithOptions(request: $_model.DescribeRecoveryPlanRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRecoveryPlanResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.recoveryPlanId)) {
      query["RecoveryPlanId"] = request.recoveryPlanId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRecoveryPlan",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRecoveryPlanResponse({}));
  }

  /**
   * Queries the details of a recovery plan.
   * 
   * @param request - DescribeRecoveryPlanRequest
   * @returns DescribeRecoveryPlanResponse
   */
  async describeRecoveryPlan(request: $_model.DescribeRecoveryPlanRequest): Promise<$_model.DescribeRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRecoveryPlanWithOptions(request, runtime);
  }

  /**
   * Queries the recovery plans in a site pair.
   * 
   * @param request - DescribeRecoveryPlansRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRecoveryPlansResponse
   */
  async describeRecoveryPlansWithOptions(request: $_model.DescribeRecoveryPlansRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRecoveryPlansResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRecoveryPlans",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRecoveryPlansResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRecoveryPlansResponse({}));
  }

  /**
   * Queries the recovery plans in a site pair.
   * 
   * @param request - DescribeRecoveryPlansRequest
   * @returns DescribeRecoveryPlansResponse
   */
  async describeRecoveryPlans(request: $_model.DescribeRecoveryPlansRequest): Promise<$_model.DescribeRecoveryPlansResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRecoveryPlansWithOptions(request, runtime);
  }

  /**
   * Queries available recovery points.
   * 
   * @param request - DescribeRecoveryPointsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRecoveryPointsResponse
   */
  async describeRecoveryPointsWithOptions(request: $_model.DescribeRecoveryPointsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRecoveryPointsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRecoveryPoints",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRecoveryPointsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRecoveryPointsResponse({}));
  }

  /**
   * Queries available recovery points.
   * 
   * @param request - DescribeRecoveryPointsRequest
   * @returns DescribeRecoveryPointsResponse
   */
  async describeRecoveryPoints(request: $_model.DescribeRecoveryPointsRequest): Promise<$_model.DescribeRecoveryPointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRecoveryPointsWithOptions(request, runtime);
  }

  /**
   * Queries protected servers.
   * 
   * @param request - DescribeServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServerResponse
   */
  async describeServerWithOptions(request: $_model.DescribeServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServer",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServerResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServerResponse({}));
  }

  /**
   * Queries protected servers.
   * 
   * @param request - DescribeServerRequest
   * @returns DescribeServerResponse
   */
  async describeServer(request: $_model.DescribeServerRequest): Promise<$_model.DescribeServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeServerWithOptions(request, runtime);
  }

  /**
   * Queries protected servers.
   * 
   * @param request - DescribeServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeServersResponse
   */
  async describeServersWithOptions(request: $_model.DescribeServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeServersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverIds)) {
      query["ServerIds"] = request.serverIds;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeServers",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeServersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeServersResponse({}));
  }

  /**
   * Queries protected servers.
   * 
   * @param request - DescribeServersRequest
   * @returns DescribeServersResponse
   */
  async describeServers(request: $_model.DescribeServersRequest): Promise<$_model.DescribeServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeServersWithOptions(request, runtime);
  }

  /**
   * Queries the site information.
   * 
   * @param request - DescribeSiteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteResponse
   */
  async describeSiteWithOptions(request: $_model.DescribeSiteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.siteId)) {
      query["SiteId"] = request.siteId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSite",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteResponse({}));
  }

  /**
   * Queries the site information.
   * 
   * @param request - DescribeSiteRequest
   * @returns DescribeSiteResponse
   */
  async describeSite(request: $_model.DescribeSiteRequest): Promise<$_model.DescribeSiteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteWithOptions(request, runtime);
  }

  /**
   * Queries site pair information.
   * 
   * @param request - DescribeSitePairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSitePairResponse
   */
  async describeSitePairWithOptions(request: $_model.DescribeSitePairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSitePairResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSitePair",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSitePairResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSitePairResponse({}));
  }

  /**
   * Queries site pair information.
   * 
   * @param request - DescribeSitePairRequest
   * @returns DescribeSitePairResponse
   */
  async describeSitePair(request: $_model.DescribeSitePairRequest): Promise<$_model.DescribeSitePairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSitePairWithOptions(request, runtime);
  }

  /**
   * Queries the security group mappings of a site pair.
   * 
   * @param request - DescribeSitePairSecurityGroupMappingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSitePairSecurityGroupMappingsResponse
   */
  async describeSitePairSecurityGroupMappingsWithOptions(request: $_model.DescribeSitePairSecurityGroupMappingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSitePairSecurityGroupMappingsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.securityGroupMappingId)) {
      body["SecurityGroupMappingId"] = request.securityGroupMappingId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSitePairSecurityGroupMappings",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSitePairSecurityGroupMappingsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSitePairSecurityGroupMappingsResponse({}));
  }

  /**
   * Queries the security group mappings of a site pair.
   * 
   * @param request - DescribeSitePairSecurityGroupMappingsRequest
   * @returns DescribeSitePairSecurityGroupMappingsResponse
   */
  async describeSitePairSecurityGroupMappings(request: $_model.DescribeSitePairSecurityGroupMappingsRequest): Promise<$_model.DescribeSitePairSecurityGroupMappingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSitePairSecurityGroupMappingsWithOptions(request, runtime);
  }

  /**
   * Query performance statistics for a site.
   * 
   * @param request - DescribeSitePairStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSitePairStatisticsResponse
   */
  async describeSitePairStatisticsWithOptions(request: $_model.DescribeSitePairStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSitePairStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSitePairStatistics",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSitePairStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSitePairStatisticsResponse({}));
  }

  /**
   * Query performance statistics for a site.
   * 
   * @param request - DescribeSitePairStatisticsRequest
   * @returns DescribeSitePairStatisticsResponse
   */
  async describeSitePairStatistics(request: $_model.DescribeSitePairStatisticsRequest): Promise<$_model.DescribeSitePairStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSitePairStatisticsWithOptions(request, runtime);
  }

  /**
   * Query site pair information.
   * 
   * @param request - DescribeSitePairsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSitePairsResponse
   */
  async describeSitePairsWithOptions(request: $_model.DescribeSitePairsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSitePairsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.sitePairType)) {
      query["SitePairType"] = request.sitePairType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSitePairs",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSitePairsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSitePairsResponse({}));
  }

  /**
   * Query site pair information.
   * 
   * @param request - DescribeSitePairsRequest
   * @returns DescribeSitePairsResponse
   */
  async describeSitePairs(request: $_model.DescribeSitePairsRequest): Promise<$_model.DescribeSitePairsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSitePairsWithOptions(request, runtime);
  }

  /**
   * Queries the overview information.
   * 
   * @param request - DescribeSummaryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSummaryResponse
   */
  async describeSummaryWithOptions(request: $_model.DescribeSummaryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSummaryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSummary",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSummaryResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSummaryResponse({}));
  }

  /**
   * Queries the overview information.
   * 
   * @param request - DescribeSummaryRequest
   * @returns DescribeSummaryResponse
   */
  async describeSummary(request: $_model.DescribeSummaryRequest): Promise<$_model.DescribeSummaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSummaryWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified task by task ID.
   * 
   * @param request - DescribeTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTaskResponse
   */
  async describeTaskWithOptions(request: $_model.DescribeTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTask",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTaskResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTaskResponse({}));
  }

  /**
   * Queries the details of a specified task by task ID.
   * 
   * @param request - DescribeTaskRequest
   * @returns DescribeTaskResponse
   */
  async describeTask(request: $_model.DescribeTaskRequest): Promise<$_model.DescribeTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTaskWithOptions(request, runtime);
  }

  /**
   * Lists tasks.
   * 
   * @param request - DescribeTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTasksResponse
   */
  async describeTasksWithOptions(request: $_model.DescribeTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.sortBy)) {
      query["SortBy"] = request.sortBy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTasks",
      version: "2017-09-25",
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
   * Lists tasks.
   * 
   * @param request - DescribeTasksRequest
   * @returns DescribeTasksResponse
   */
  async describeTasks(request: $_model.DescribeTasksRequest): Promise<$_model.DescribeTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTasksWithOptions(request, runtime);
  }

  /**
   * Queries the list of zone mappings.
   * 
   * @param request - DescribeZoneMappingsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeZoneMappingsResponse
   */
  async describeZoneMappingsWithOptions(request: $_model.DescribeZoneMappingsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeZoneMappingsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    if (!$dara.isNull(request.zoneMappingId)) {
      body["ZoneMappingId"] = request.zoneMappingId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeZoneMappings",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeZoneMappingsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeZoneMappingsResponse({}));
  }

  /**
   * Queries the list of zone mappings.
   * 
   * @param request - DescribeZoneMappingsRequest
   * @returns DescribeZoneMappingsResponse
   */
  async describeZoneMappings(request: $_model.DescribeZoneMappingsRequest): Promise<$_model.DescribeZoneMappingsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeZoneMappingsWithOptions(request, runtime);
  }

  /**
   * Stop replication.
   * 
   * @param request - DisableReplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableReplicationResponse
   */
  async disableReplicationWithOptions(request: $_model.DisableReplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableReplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableReplication",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableReplicationResponse>(await this.callApi(params, req, runtime), new $_model.DisableReplicationResponse({}));
  }

  /**
   * Stop replication.
   * 
   * @param request - DisableReplicationRequest
   * @returns DisableReplicationResponse
   */
  async disableReplication(request: $_model.DisableReplicationRequest): Promise<$_model.DisableReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableReplicationWithOptions(request, runtime);
  }

  /**
   * Starts replication.
   * 
   * @param request - EnableReplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableReplicationResponse
   */
  async enableReplicationWithOptions(request: $_model.EnableReplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableReplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.crashConsistentPointPolicy)) {
      query["CrashConsistentPointPolicy"] = request.crashConsistentPointPolicy;
    }

    if (!$dara.isNull(request.recoveryNetwork)) {
      query["RecoveryNetwork"] = request.recoveryNetwork;
    }

    if (!$dara.isNull(request.replicationNetwork)) {
      query["ReplicationNetwork"] = request.replicationNetwork;
    }

    if (!$dara.isNull(request.replicationUseEssd)) {
      query["ReplicationUseEssd"] = request.replicationUseEssd;
    }

    if (!$dara.isNull(request.replicationUseSsd)) {
      query["ReplicationUseSsd"] = request.replicationUseSsd;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableReplication",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableReplicationResponse>(await this.callApi(params, req, runtime), new $_model.EnableReplicationResponse({}));
  }

  /**
   * Starts replication.
   * 
   * @param request - EnableReplicationRequest
   * @returns EnableReplicationResponse
   */
  async enableReplication(request: $_model.EnableReplicationRequest): Promise<$_model.EnableReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableReplicationWithOptions(request, runtime);
  }

  /**
   * Failback.
   * 
   * @param request - FailbackRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FailbackResponse
   */
  async failbackWithOptions(request: $_model.FailbackRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FailbackResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.recoveryCpu)) {
      query["RecoveryCpu"] = request.recoveryCpu;
    }

    if (!$dara.isNull(request.recoveryInfrastructureId)) {
      query["RecoveryInfrastructureId"] = request.recoveryInfrastructureId;
    }

    if (!$dara.isNull(request.recoveryInstanceName)) {
      query["RecoveryInstanceName"] = request.recoveryInstanceName;
    }

    if (!$dara.isNull(request.recoveryInstanceType)) {
      query["RecoveryInstanceType"] = request.recoveryInstanceType;
    }

    if (!$dara.isNull(request.recoveryIpAddress)) {
      query["RecoveryIpAddress"] = request.recoveryIpAddress;
    }

    if (!$dara.isNull(request.recoveryMemory)) {
      query["RecoveryMemory"] = request.recoveryMemory;
    }

    if (!$dara.isNull(request.recoveryNetwork)) {
      query["RecoveryNetwork"] = request.recoveryNetwork;
    }

    if (!$dara.isNull(request.recoveryPointId)) {
      query["RecoveryPointId"] = request.recoveryPointId;
    }

    if (!$dara.isNull(request.recoveryPostScriptContent)) {
      query["RecoveryPostScriptContent"] = request.recoveryPostScriptContent;
    }

    if (!$dara.isNull(request.recoveryPostScriptType)) {
      query["RecoveryPostScriptType"] = request.recoveryPostScriptType;
    }

    if (!$dara.isNull(request.recoveryReserveIp)) {
      query["RecoveryReserveIp"] = request.recoveryReserveIp;
    }

    if (!$dara.isNull(request.recoveryUseDhcp)) {
      query["RecoveryUseDhcp"] = request.recoveryUseDhcp;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "Failback",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FailbackResponse>(await this.callApi(params, req, runtime), new $_model.FailbackResponse({}));
  }

  /**
   * Failback.
   * 
   * @param request - FailbackRequest
   * @returns FailbackResponse
   */
  async failback(request: $_model.FailbackRequest): Promise<$_model.FailbackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.failbackWithOptions(request, runtime);
  }

  /**
   * Performs a forced failover.
   * 
   * @param request - ForcedFailoverRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ForcedFailoverResponse
   */
  async forcedFailoverWithOptions(request: $_model.ForcedFailoverRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ForcedFailoverResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eipAddressId)) {
      query["EipAddressId"] = request.eipAddressId;
    }

    if (!$dara.isNull(request.recoveryCpu)) {
      query["RecoveryCpu"] = request.recoveryCpu;
    }

    if (!$dara.isNull(request.recoveryEssdPerformanceLevel)) {
      query["RecoveryEssdPerformanceLevel"] = request.recoveryEssdPerformanceLevel;
    }

    if (!$dara.isNull(request.recoveryInstanceName)) {
      query["RecoveryInstanceName"] = request.recoveryInstanceName;
    }

    if (!$dara.isNull(request.recoveryInstanceType)) {
      query["RecoveryInstanceType"] = request.recoveryInstanceType;
    }

    if (!$dara.isNull(request.recoveryIpAddress)) {
      query["RecoveryIpAddress"] = request.recoveryIpAddress;
    }

    if (!$dara.isNull(request.recoveryMemory)) {
      query["RecoveryMemory"] = request.recoveryMemory;
    }

    if (!$dara.isNull(request.recoveryNetwork)) {
      query["RecoveryNetwork"] = request.recoveryNetwork;
    }

    if (!$dara.isNull(request.recoveryPointId)) {
      query["RecoveryPointId"] = request.recoveryPointId;
    }

    if (!$dara.isNull(request.recoveryPointTime)) {
      query["RecoveryPointTime"] = request.recoveryPointTime;
    }

    if (!$dara.isNull(request.recoveryPostScriptContent)) {
      query["RecoveryPostScriptContent"] = request.recoveryPostScriptContent;
    }

    if (!$dara.isNull(request.recoveryPostScriptType)) {
      query["RecoveryPostScriptType"] = request.recoveryPostScriptType;
    }

    if (!$dara.isNull(request.recoveryReserveIp)) {
      query["RecoveryReserveIp"] = request.recoveryReserveIp;
    }

    if (!$dara.isNull(request.recoveryUseDhcp)) {
      query["RecoveryUseDhcp"] = request.recoveryUseDhcp;
    }

    if (!$dara.isNull(request.recoveryUseEssd)) {
      query["RecoveryUseEssd"] = request.recoveryUseEssd;
    }

    if (!$dara.isNull(request.recoveryUseSsd)) {
      query["RecoveryUseSsd"] = request.recoveryUseSsd;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ForcedFailover",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ForcedFailoverResponse>(await this.callApi(params, req, runtime), new $_model.ForcedFailoverResponse({}));
  }

  /**
   * Performs a forced failover.
   * 
   * @param request - ForcedFailoverRequest
   * @returns ForcedFailoverResponse
   */
  async forcedFailover(request: $_model.ForcedFailoverRequest): Promise<$_model.ForcedFailoverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.forcedFailoverWithOptions(request, runtime);
  }

  /**
   * Add servers to protection.
   * 
   * @param request - RegisterServersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RegisterServersResponse
   */
  async registerServersWithOptions(request: $_model.RegisterServersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RegisterServersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentPort)) {
      query["AgentPort"] = request.agentPort;
    }

    if (!$dara.isNull(request.serverInstancesInfo)) {
      query["ServerInstancesInfo"] = request.serverInstancesInfo;
    }

    if (!$dara.isNull(request.sitePairId)) {
      query["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RegisterServers",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RegisterServersResponse>(await this.callApi(params, req, runtime), new $_model.RegisterServersResponse({}));
  }

  /**
   * Add servers to protection.
   * 
   * @param request - RegisterServersRequest
   * @returns RegisterServersResponse
   */
  async registerServers(request: $_model.RegisterServersRequest): Promise<$_model.RegisterServersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.registerServersWithOptions(request, runtime);
  }

  /**
   * Removes protected instances from a protection group.
   * 
   * @param request - RemoveProtectionEntitiesFromGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveProtectionEntitiesFromGroupResponse
   */
  async removeProtectionEntitiesFromGroupWithOptions(request: $_model.RemoveProtectionEntitiesFromGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveProtectionEntitiesFromGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deletionProtection)) {
      body["DeletionProtection"] = request.deletionProtection;
    }

    if (!$dara.isNull(request.entityIds)) {
      body["EntityIds"] = request.entityIds;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveProtectionEntitiesFromGroup",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveProtectionEntitiesFromGroupResponse>(await this.callApi(params, req, runtime), new $_model.RemoveProtectionEntitiesFromGroupResponse({}));
  }

  /**
   * Removes protected instances from a protection group.
   * 
   * @param request - RemoveProtectionEntitiesFromGroupRequest
   * @returns RemoveProtectionEntitiesFromGroupResponse
   */
  async removeProtectionEntitiesFromGroup(request: $_model.RemoveProtectionEntitiesFromGroupRequest): Promise<$_model.RemoveProtectionEntitiesFromGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeProtectionEntitiesFromGroupWithOptions(request, runtime);
  }

  /**
   * Stops reverse replication.
   * 
   * @param request - ReversedDisableReplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReversedDisableReplicationResponse
   */
  async reversedDisableReplicationWithOptions(request: $_model.ReversedDisableReplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReversedDisableReplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReversedDisableReplication",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReversedDisableReplicationResponse>(await this.callApi(params, req, runtime), new $_model.ReversedDisableReplicationResponse({}));
  }

  /**
   * Stops reverse replication.
   * 
   * @param request - ReversedDisableReplicationRequest
   * @returns ReversedDisableReplicationResponse
   */
  async reversedDisableReplication(request: $_model.ReversedDisableReplicationRequest): Promise<$_model.ReversedDisableReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reversedDisableReplicationWithOptions(request, runtime);
  }

  /**
   * Start reverse replication.
   * 
   * @param request - ReversedEnableReplicationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReversedEnableReplicationResponse
   */
  async reversedEnableReplicationWithOptions(request: $_model.ReversedEnableReplicationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReversedEnableReplicationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appConsistentPointPolicy)) {
      query["AppConsistentPointPolicy"] = request.appConsistentPointPolicy;
    }

    if (!$dara.isNull(request.crashConsistentPointPolicy)) {
      query["CrashConsistentPointPolicy"] = request.crashConsistentPointPolicy;
    }

    if (!$dara.isNull(request.recoveryNetwork)) {
      query["RecoveryNetwork"] = request.recoveryNetwork;
    }

    if (!$dara.isNull(request.replicationComputeResource)) {
      query["ReplicationComputeResource"] = request.replicationComputeResource;
    }

    if (!$dara.isNull(request.replicationDatastore)) {
      query["ReplicationDatastore"] = request.replicationDatastore;
    }

    if (!$dara.isNull(request.replicationDns)) {
      query["ReplicationDns"] = request.replicationDns;
    }

    if (!$dara.isNull(request.replicationGateway)) {
      query["ReplicationGateway"] = request.replicationGateway;
    }

    if (!$dara.isNull(request.replicationInfrastructureId)) {
      query["ReplicationInfrastructureId"] = request.replicationInfrastructureId;
    }

    if (!$dara.isNull(request.replicationIpAddress)) {
      query["ReplicationIpAddress"] = request.replicationIpAddress;
    }

    if (!$dara.isNull(request.replicationLocation)) {
      query["ReplicationLocation"] = request.replicationLocation;
    }

    if (!$dara.isNull(request.replicationNetMask)) {
      query["ReplicationNetMask"] = request.replicationNetMask;
    }

    if (!$dara.isNull(request.replicationNetwork)) {
      query["ReplicationNetwork"] = request.replicationNetwork;
    }

    if (!$dara.isNull(request.replicationUseDhcp)) {
      query["ReplicationUseDhcp"] = request.replicationUseDhcp;
    }

    if (!$dara.isNull(request.replicationUseOriginalInstance)) {
      query["ReplicationUseOriginalInstance"] = request.replicationUseOriginalInstance;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    if (!$dara.isNull(request.shadowInstanceType)) {
      query["ShadowInstanceType"] = request.shadowInstanceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReversedEnableReplication",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReversedEnableReplicationResponse>(await this.callApi(params, req, runtime), new $_model.ReversedEnableReplicationResponse({}));
  }

  /**
   * Start reverse replication.
   * 
   * @param request - ReversedEnableReplicationRequest
   * @returns ReversedEnableReplicationResponse
   */
  async reversedEnableReplication(request: $_model.ReversedEnableReplicationRequest): Promise<$_model.ReversedEnableReplicationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reversedEnableReplicationWithOptions(request, runtime);
  }

  /**
   * Reverse-registers a protected instance. This operation registers a protected instance that has completed a failover from the destination site back to the source site to prepare for reverse replication and failback.
   * 
   * @param request - ReversedRegisterServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReversedRegisterServerResponse
   */
  async reversedRegisterServerWithOptions(request: $_model.ReversedRegisterServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReversedRegisterServerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentVersion)) {
      query["AgentVersion"] = request.agentVersion;
    }

    if (!$dara.isNull(request.bootMode)) {
      query["BootMode"] = request.bootMode;
    }

    if (!$dara.isNull(request.cpu)) {
      query["Cpu"] = request.cpu;
    }

    if (!$dara.isNull(request.disks)) {
      query["Disks"] = request.disks;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.hostname)) {
      query["Hostname"] = request.hostname;
    }

    if (!$dara.isNull(request.ipAddress)) {
      query["IpAddress"] = request.ipAddress;
    }

    if (!$dara.isNull(request.memory)) {
      query["Memory"] = request.memory;
    }

    if (!$dara.isNull(request.osDetail)) {
      query["OsDetail"] = request.osDetail;
    }

    if (!$dara.isNull(request.osType)) {
      query["OsType"] = request.osType;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    if (!$dara.isNull(request.userUid)) {
      query["UserUid"] = request.userUid;
    }

    if (!$dara.isNull(request.volumes)) {
      query["Volumes"] = request.volumes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReversedRegisterServer",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReversedRegisterServerResponse>(await this.callApi(params, req, runtime), new $_model.ReversedRegisterServerResponse({}));
  }

  /**
   * Reverse-registers a protected instance. This operation registers a protected instance that has completed a failover from the destination site back to the source site to prepare for reverse replication and failback.
   * 
   * @param request - ReversedRegisterServerRequest
   * @returns ReversedRegisterServerResponse
   */
  async reversedRegisterServer(request: $_model.ReversedRegisterServerRequest): Promise<$_model.ReversedRegisterServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reversedRegisterServerWithOptions(request, runtime);
  }

  /**
   * Cleans up the disaster recovery drills environment.
   * 
   * @param request - TestCleanupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TestCleanupResponse
   */
  async testCleanupWithOptions(request: $_model.TestCleanupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TestCleanupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TestCleanup",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TestCleanupResponse>(await this.callApi(params, req, runtime), new $_model.TestCleanupResponse({}));
  }

  /**
   * Cleans up the disaster recovery drills environment.
   * 
   * @param request - TestCleanupRequest
   * @returns TestCleanupResponse
   */
  async testCleanup(request: $_model.TestCleanupRequest): Promise<$_model.TestCleanupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.testCleanupWithOptions(request, runtime);
  }

  /**
   * Performs a disaster recovery drill.
   * 
   * @param request - TestFailoverRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TestFailoverResponse
   */
  async testFailoverWithOptions(request: $_model.TestFailoverRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TestFailoverResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eipAddressId)) {
      query["EipAddressId"] = request.eipAddressId;
    }

    if (!$dara.isNull(request.recoveryCpu)) {
      query["RecoveryCpu"] = request.recoveryCpu;
    }

    if (!$dara.isNull(request.recoveryEssdPerformanceLevel)) {
      query["RecoveryEssdPerformanceLevel"] = request.recoveryEssdPerformanceLevel;
    }

    if (!$dara.isNull(request.recoveryInstanceName)) {
      query["RecoveryInstanceName"] = request.recoveryInstanceName;
    }

    if (!$dara.isNull(request.recoveryInstanceType)) {
      query["RecoveryInstanceType"] = request.recoveryInstanceType;
    }

    if (!$dara.isNull(request.recoveryIpAddress)) {
      query["RecoveryIpAddress"] = request.recoveryIpAddress;
    }

    if (!$dara.isNull(request.recoveryMemory)) {
      query["RecoveryMemory"] = request.recoveryMemory;
    }

    if (!$dara.isNull(request.recoveryNetwork)) {
      query["RecoveryNetwork"] = request.recoveryNetwork;
    }

    if (!$dara.isNull(request.recoveryPointId)) {
      query["RecoveryPointId"] = request.recoveryPointId;
    }

    if (!$dara.isNull(request.recoveryPointTime)) {
      query["RecoveryPointTime"] = request.recoveryPointTime;
    }

    if (!$dara.isNull(request.recoveryPostScriptContent)) {
      query["RecoveryPostScriptContent"] = request.recoveryPostScriptContent;
    }

    if (!$dara.isNull(request.recoveryPostScriptType)) {
      query["RecoveryPostScriptType"] = request.recoveryPostScriptType;
    }

    if (!$dara.isNull(request.recoveryReserveIp)) {
      query["RecoveryReserveIp"] = request.recoveryReserveIp;
    }

    if (!$dara.isNull(request.recoveryUseDhcp)) {
      query["RecoveryUseDhcp"] = request.recoveryUseDhcp;
    }

    if (!$dara.isNull(request.recoveryUseEssd)) {
      query["RecoveryUseEssd"] = request.recoveryUseEssd;
    }

    if (!$dara.isNull(request.recoveryUseSsd)) {
      query["RecoveryUseSsd"] = request.recoveryUseSsd;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TestFailover",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TestFailoverResponse>(await this.callApi(params, req, runtime), new $_model.TestFailoverResponse({}));
  }

  /**
   * Performs a disaster recovery drill.
   * 
   * @param request - TestFailoverRequest
   * @returns TestFailoverResponse
   */
  async testFailover(request: $_model.TestFailoverRequest): Promise<$_model.TestFailoverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.testFailoverWithOptions(request, runtime);
  }

  /**
   * Reverse register the instance that completed failover. This operation registers the instance from the destination site back to the source site to prepare the system for reverse replication and failback.
   * 
   * @param request - TriggerReversedRegisterRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TriggerReversedRegisterResponse
   */
  async triggerReversedRegisterWithOptions(request: $_model.TriggerReversedRegisterRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TriggerReversedRegisterResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TriggerReversedRegister",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TriggerReversedRegisterResponse>(await this.callApi(params, req, runtime), new $_model.TriggerReversedRegisterResponse({}));
  }

  /**
   * Reverse register the instance that completed failover. This operation registers the instance from the destination site back to the source site to prepare the system for reverse replication and failback.
   * 
   * @param request - TriggerReversedRegisterRequest
   * @returns TriggerReversedRegisterResponse
   */
  async triggerReversedRegister(request: $_model.TriggerReversedRegisterRequest): Promise<$_model.TriggerReversedRegisterResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.triggerReversedRegisterWithOptions(request, runtime);
  }

  /**
   * Removes a protected server from the backup service.
   * 
   * @param request - UnregisterServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnregisterServerResponse
   */
  async unregisterServerWithOptions(request: $_model.UnregisterServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnregisterServerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverId)) {
      query["ServerId"] = request.serverId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnregisterServer",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnregisterServerResponse>(await this.callApi(params, req, runtime), new $_model.UnregisterServerResponse({}));
  }

  /**
   * Removes a protected server from the backup service.
   * 
   * @param request - UnregisterServerRequest
   * @returns UnregisterServerResponse
   */
  async unregisterServer(request: $_model.UnregisterServerRequest): Promise<$_model.UnregisterServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unregisterServerWithOptions(request, runtime);
  }

  /**
   * Updates the site pair information.
   * 
   * @param request - UpdateDrSitePairRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDrSitePairResponse
   */
  async updateDrSitePairWithOptions(request: $_model.UpdateDrSitePairRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDrSitePairResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.primarySiteName)) {
      body["PrimarySiteName"] = request.primarySiteName;
    }

    if (!$dara.isNull(request.secondarySiteName)) {
      body["SecondarySiteName"] = request.secondarySiteName;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDrSitePair",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDrSitePairResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDrSitePairResponse({}));
  }

  /**
   * Updates the site pair information.
   * 
   * @param request - UpdateDrSitePairRequest
   * @returns UpdateDrSitePairResponse
   */
  async updateDrSitePair(request: $_model.UpdateDrSitePairRequest): Promise<$_model.UpdateDrSitePairResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDrSitePairWithOptions(request, runtime);
  }

  /**
   * Updates a network mapping.
   * 
   * @param request - UpdateNetworkMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNetworkMappingResponse
   */
  async updateNetworkMappingWithOptions(request: $_model.UpdateNetworkMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNetworkMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.drInfrastructureId)) {
      body["DrInfrastructureId"] = request.drInfrastructureId;
    }

    if (!$dara.isNull(request.networkMappingId)) {
      body["NetworkMappingId"] = request.networkMappingId;
    }

    if (!$dara.isNull(request.primaryNetworkId)) {
      body["PrimaryNetworkId"] = request.primaryNetworkId;
    }

    if (!$dara.isNull(request.productInfrastructureId)) {
      body["ProductInfrastructureId"] = request.productInfrastructureId;
    }

    if (!$dara.isNull(request.secondaryNetworkId)) {
      body["SecondaryNetworkId"] = request.secondaryNetworkId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNetworkMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNetworkMappingResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNetworkMappingResponse({}));
  }

  /**
   * Updates a network mapping.
   * 
   * @param request - UpdateNetworkMappingRequest
   * @returns UpdateNetworkMappingResponse
   */
  async updateNetworkMapping(request: $_model.UpdateNetworkMappingRequest): Promise<$_model.UpdateNetworkMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateNetworkMappingWithOptions(request, runtime);
  }

  /**
   * Updates the information of a protection group.
   * 
   * @param request - UpdateProtectionGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProtectionGroupResponse
   */
  async updateProtectionGroupWithOptions(request: $_model.UpdateProtectionGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProtectionGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.drStorageSetId)) {
      body["DrStorageSetId"] = request.drStorageSetId;
    }

    if (!$dara.isNull(request.groupId)) {
      body["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      body["Name"] = request.name;
    }

    if (!$dara.isNull(request.productStorageSetId)) {
      body["ProductStorageSetId"] = request.productStorageSetId;
    }

    if (!$dara.isNull(request.replicaBandwidth)) {
      body["ReplicaBandwidth"] = request.replicaBandwidth;
    }

    if (!$dara.isNull(request.rpo)) {
      body["Rpo"] = request.rpo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProtectionGroup",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProtectionGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProtectionGroupResponse({}));
  }

  /**
   * Updates the information of a protection group.
   * 
   * @param request - UpdateProtectionGroupRequest
   * @returns UpdateProtectionGroupResponse
   */
  async updateProtectionGroup(request: $_model.UpdateProtectionGroupRequest): Promise<$_model.UpdateProtectionGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProtectionGroupWithOptions(request, runtime);
  }

  /**
   * Modifies the content of a recovery plan.
   * 
   * @param request - UpdateRecoveryPlanRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateRecoveryPlanResponse
   */
  async updateRecoveryPlanWithOptions(request: $_model.UpdateRecoveryPlanRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateRecoveryPlanResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.recoveryPlanId)) {
      query["RecoveryPlanId"] = request.recoveryPlanId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateRecoveryPlan",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.UpdateRecoveryPlanResponse({}));
  }

  /**
   * Modifies the content of a recovery plan.
   * 
   * @param request - UpdateRecoveryPlanRequest
   * @returns UpdateRecoveryPlanResponse
   */
  async updateRecoveryPlan(request: $_model.UpdateRecoveryPlanRequest): Promise<$_model.UpdateRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateRecoveryPlanWithOptions(request, runtime);
  }

  /**
   * Updates the security group mapping.
   * 
   * @param request - UpdateSecurityGroupMappingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSecurityGroupMappingResponse
   */
  async updateSecurityGroupMappingWithOptions(request: $_model.UpdateSecurityGroupMappingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSecurityGroupMappingResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoCreateSecurityGroup)) {
      body["AutoCreateSecurityGroup"] = request.autoCreateSecurityGroup;
    }

    if (!$dara.isNull(request.autoSyncRule)) {
      body["AutoSyncRule"] = request.autoSyncRule;
    }

    if (!$dara.isNull(request.createSecurityGroupName)) {
      body["CreateSecurityGroupName"] = request.createSecurityGroupName;
    }

    if (!$dara.isNull(request.drInfrastructureId)) {
      body["DrInfrastructureId"] = request.drInfrastructureId;
    }

    if (!$dara.isNull(request.primarySecurityGroupId)) {
      body["PrimarySecurityGroupId"] = request.primarySecurityGroupId;
    }

    if (!$dara.isNull(request.productInfrastructureId)) {
      body["ProductInfrastructureId"] = request.productInfrastructureId;
    }

    if (!$dara.isNull(request.secondarySecurityGroupId)) {
      body["SecondarySecurityGroupId"] = request.secondarySecurityGroupId;
    }

    if (!$dara.isNull(request.securityGroupMappingId)) {
      body["SecurityGroupMappingId"] = request.securityGroupMappingId;
    }

    if (!$dara.isNull(request.sitePairId)) {
      body["SitePairId"] = request.sitePairId;
    }

    if (!$dara.isNull(request.siteScopeType)) {
      body["SiteScopeType"] = request.siteScopeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSecurityGroupMapping",
      version: "2017-09-25",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSecurityGroupMappingResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSecurityGroupMappingResponse({}));
  }

  /**
   * Updates the security group mapping.
   * 
   * @param request - UpdateSecurityGroupMappingRequest
   * @returns UpdateSecurityGroupMappingResponse
   */
  async updateSecurityGroupMapping(request: $_model.UpdateSecurityGroupMappingRequest): Promise<$_model.UpdateSecurityGroupMappingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSecurityGroupMappingWithOptions(request, runtime);
  }

}
