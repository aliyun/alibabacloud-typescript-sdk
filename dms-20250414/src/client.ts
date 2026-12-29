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
    this._productId = "Dms";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dms", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Creates a data source that can be accessed by the Agent data gateway.
   * 
   * @remarks
   * Enter the connection and authentication information for the data source. The connection is automatically tested before saving. If the test succeeds, the data source is created and metadata synchronization starts.
   * 
   * @param request - AddAgenticDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddAgenticDataSourceResponse
   */
  async addAgenticDataSourceWithOptions(request: $_model.AddAgenticDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddAgenticDataSourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adbSparkResourceGroup)) {
      query["AdbSparkResourceGroup"] = request.adbSparkResourceGroup;
    }

    if (!$dara.isNull(request.alias)) {
      query["Alias"] = request.alias;
    }

    if (!$dara.isNull(request.authAccount)) {
      query["AuthAccount"] = request.authAccount;
    }

    if (!$dara.isNull(request.authPassword)) {
      query["AuthPassword"] = request.authPassword;
    }

    if (!$dara.isNull(request.authType)) {
      query["AuthType"] = request.authType;
    }

    if (!$dara.isNull(request.catalogName)) {
      query["CatalogName"] = request.catalogName;
    }

    if (!$dara.isNull(request.createMode)) {
      query["CreateMode"] = request.createMode;
    }

    if (!$dara.isNull(request.dbType)) {
      query["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.envType)) {
      query["EnvType"] = request.envType;
    }

    if (!$dara.isNull(request.host)) {
      query["Host"] = request.host;
    }

    if (!$dara.isNull(request.instanceResourceId)) {
      query["InstanceResourceId"] = request.instanceResourceId;
    }

    if (!$dara.isNull(request.instanceSource)) {
      query["InstanceSource"] = request.instanceSource;
    }

    if (!$dara.isNull(request.kmsSecret)) {
      query["KmsSecret"] = request.kmsSecret;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.roleArn)) {
      query["RoleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.schema)) {
      query["Schema"] = request.schema;
    }

    if (!$dara.isNull(request.snowflakeRole)) {
      query["SnowflakeRole"] = request.snowflakeRole;
    }

    if (!$dara.isNull(request.snowflakeWarehouse)) {
      query["SnowflakeWarehouse"] = request.snowflakeWarehouse;
    }

    if (!$dara.isNull(request.syncAlias)) {
      query["SyncAlias"] = request.syncAlias;
    }

    if (!$dara.isNull(request.useSsl)) {
      query["UseSsl"] = request.useSsl;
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
      action: "AddAgenticDataSource",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddAgenticDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.AddAgenticDataSourceResponse({}));
  }

  /**
   * Creates a data source that can be accessed by the Agent data gateway.
   * 
   * @remarks
   * Enter the connection and authentication information for the data source. The connection is automatically tested before saving. If the test succeeds, the data source is created and metadata synchronization starts.
   * 
   * @param request - AddAgenticDataSourceRequest
   * @returns AddAgenticDataSourceResponse
   */
  async addAgenticDataSource(request: $_model.AddAgenticDataSourceRequest): Promise<$_model.AddAgenticDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addAgenticDataSourceWithOptions(request, runtime);
  }

  /**
   * Adds a memory entry to a DataAgent.
   * 
   * @param request - AddDataAgentMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDataAgentMemoryResponse
   */
  async addDataAgentMemoryWithOptions(request: $_model.AddDataAgentMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDataAgentMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.fromId)) {
      query["FromId"] = request.fromId;
    }

    if (!$dara.isNull(request.label)) {
      query["Label"] = request.label;
    }

    if (!$dara.isNull(request.memFrom)) {
      query["MemFrom"] = request.memFrom;
    }

    if (!$dara.isNull(request.sessionUuid)) {
      query["SessionUuid"] = request.sessionUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDataAgentMemory",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDataAgentMemoryResponse>(await this.callApi(params, req, runtime), new $_model.AddDataAgentMemoryResponse({}));
  }

  /**
   * Adds a memory entry to a DataAgent.
   * 
   * @param request - AddDataAgentMemoryRequest
   * @returns AddDataAgentMemoryResponse
   */
  async addDataAgentMemory(request: $_model.AddDataAgentMemoryRequest): Promise<$_model.AddDataAgentMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDataAgentMemoryWithOptions(request, runtime);
  }

  /**
   * Adds a user to a specified workspace.
   * 
   * @param request - AddUserToDataAgentWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddUserToDataAgentWorkspaceResponse
   */
  async addUserToDataAgentWorkspaceWithOptions(request: $_model.AddUserToDataAgentWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddUserToDataAgentWorkspaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.memberId)) {
      query["MemberId"] = request.memberId;
    }

    if (!$dara.isNull(request.roleName)) {
      query["RoleName"] = request.roleName;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddUserToDataAgentWorkspace",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddUserToDataAgentWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.AddUserToDataAgentWorkspaceResponse({}));
  }

  /**
   * Adds a user to a specified workspace.
   * 
   * @param request - AddUserToDataAgentWorkspaceRequest
   * @returns AddUserToDataAgentWorkspaceResponse
   */
  async addUserToDataAgentWorkspace(request: $_model.AddUserToDataAgentWorkspaceRequest): Promise<$_model.AddUserToDataAgentWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addUserToDataAgentWorkspaceWithOptions(request, runtime);
  }

  /**
   * CheckDataAgentMemoryConfig - Queries the memory generation and usage configuration of a DataAgent.
   * 
   * @param request - CheckDataAgentMemoryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDataAgentMemoryConfigResponse
   */
  async checkDataAgentMemoryConfigWithOptions(request: $_model.CheckDataAgentMemoryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDataAgentMemoryConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDataAgentMemoryConfig",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDataAgentMemoryConfigResponse>(await this.callApi(params, req, runtime), new $_model.CheckDataAgentMemoryConfigResponse({}));
  }

  /**
   * CheckDataAgentMemoryConfig - Queries the memory generation and usage configuration of a DataAgent.
   * 
   * @param request - CheckDataAgentMemoryConfigRequest
   * @returns CheckDataAgentMemoryConfigResponse
   */
  async checkDataAgentMemoryConfig(request: $_model.CheckDataAgentMemoryConfigRequest): Promise<$_model.CheckDataAgentMemoryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDataAgentMemoryConfigWithOptions(request, runtime);
  }

  /**
   * Update an Airflow instance\\"s custom configuration
   * 
   * @remarks
   * Configure the airflow\\.cfg file for DMS Airflow.
   * 
   * @param tmpReq - ConfigAirflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigAirflowResponse
   */
  async configAirflowWithOptions(tmpReq: $_model.ConfigAirflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigAirflowResponse> {
    tmpReq.validate();
    let request = new $_model.ConfigAirflowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.customAirflowCfg)) {
      request.customAirflowCfgShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.customAirflowCfg, "CustomAirflowCfg", "simple");
    }

    let query = { };
    if (!$dara.isNull(request.airflowId)) {
      query["AirflowId"] = request.airflowId;
    }

    if (!$dara.isNull(request.customAirflowCfgShrink)) {
      query["CustomAirflowCfg"] = request.customAirflowCfgShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigAirflow",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigAirflowResponse>(await this.callApi(params, req, runtime), new $_model.ConfigAirflowResponse({}));
  }

  /**
   * Update an Airflow instance\\"s custom configuration
   * 
   * @remarks
   * Configure the airflow\\.cfg file for DMS Airflow.
   * 
   * @param request - ConfigAirflowRequest
   * @returns ConfigAirflowResponse
   */
  async configAirflow(request: $_model.ConfigAirflowRequest): Promise<$_model.ConfigAirflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configAirflowWithOptions(request, runtime);
  }

  /**
   * Configures memory generation and usage for a DataAgent.
   * 
   * @param request - ConfigDataAgentMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConfigDataAgentMemoryResponse
   */
  async configDataAgentMemoryWithOptions(request: $_model.ConfigDataAgentMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConfigDataAgentMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.enabled)) {
      query["Enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.recallEnabled)) {
      query["RecallEnabled"] = request.recallEnabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConfigDataAgentMemory",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConfigDataAgentMemoryResponse>(await this.callApi(params, req, runtime), new $_model.ConfigDataAgentMemoryResponse({}));
  }

  /**
   * Configures memory generation and usage for a DataAgent.
   * 
   * @param request - ConfigDataAgentMemoryRequest
   * @returns ConfigDataAgentMemoryResponse
   */
  async configDataAgentMemory(request: $_model.ConfigDataAgentMemoryRequest): Promise<$_model.ConfigDataAgentMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.configDataAgentMemoryWithOptions(request, runtime);
  }

  /**
   * Creates a Database Gateway agent identity.
   * 
   * @param request - CreateAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgentResponse
   */
  async createAgentWithOptions(request: $_model.CreateAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentName)) {
      query["AgentName"] = request.agentName;
    }

    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.expireAfterSeconds)) {
      query["ExpireAfterSeconds"] = request.expireAfterSeconds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgentResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgentResponse({}));
  }

  /**
   * Creates a Database Gateway agent identity.
   * 
   * @param request - CreateAgentRequest
   * @returns CreateAgentResponse
   */
  async createAgent(request: $_model.CreateAgentRequest): Promise<$_model.CreateAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAgentWithOptions(request, runtime);
  }

  /**
   * Creates a temporary credential for an agent to execute SQL statements.
   * 
   * @remarks
   * The credential is used to execute SQL statements through the data gateway (OneQuery) and can be restricted to the instance level or the database level.
   * Fixed properties of the credential:
   * - Validity period: 10 minutes after creation.
   * - Maximum number of connections: 500.
   * 
   * @param request - CreateAgenticSqlExecuteCredentialRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAgenticSqlExecuteCredentialResponse
   */
  async createAgenticSqlExecuteCredentialWithOptions(request: $_model.CreateAgenticSqlExecuteCredentialRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAgenticSqlExecuteCredentialResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogName)) {
      query["CatalogName"] = request.catalogName;
    }

    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.qualifiedName)) {
      query["QualifiedName"] = request.qualifiedName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAgenticSqlExecuteCredential",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAgenticSqlExecuteCredentialResponse>(await this.callApi(params, req, runtime), new $_model.CreateAgenticSqlExecuteCredentialResponse({}));
  }

  /**
   * Creates a temporary credential for an agent to execute SQL statements.
   * 
   * @remarks
   * The credential is used to execute SQL statements through the data gateway (OneQuery) and can be restricted to the instance level or the database level.
   * Fixed properties of the credential:
   * - Validity period: 10 minutes after creation.
   * - Maximum number of connections: 500.
   * 
   * @param request - CreateAgenticSqlExecuteCredentialRequest
   * @returns CreateAgenticSqlExecuteCredentialResponse
   */
  async createAgenticSqlExecuteCredential(request: $_model.CreateAgenticSqlExecuteCredentialRequest): Promise<$_model.CreateAgenticSqlExecuteCredentialResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAgenticSqlExecuteCredentialWithOptions(request, runtime);
  }

  /**
   * Creates an Airflow instance in a workspace.
   * 
   * @remarks
   * Creates an Airflow instance in a workspace.
   * 
   * @param tmpReq - CreateAirflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAirflowResponse
   */
  async createAirflowWithOptions(tmpReq: $_model.CreateAirflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAirflowResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAirflowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataMountInfoList)) {
      request.dataMountInfoListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataMountInfoList, "DataMountInfoList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.airflowName)) {
      query["AirflowName"] = request.airflowName;
    }

    if (!$dara.isNull(request.airflowVersion)) {
      query["AirflowVersion"] = request.airflowVersion;
    }

    if (!$dara.isNull(request.appSpec)) {
      query["AppSpec"] = request.appSpec;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dagsDir)) {
      query["DagsDir"] = request.dagsDir;
    }

    if (!$dara.isNull(request.dataMountInfoListShrink)) {
      query["DataMountInfoList"] = request.dataMountInfoListShrink;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableLineage)) {
      query["EnableLineage"] = request.enableLineage;
    }

    if (!$dara.isNull(request.enableServerless)) {
      query["EnableServerless"] = request.enableServerless;
    }

    if (!$dara.isNull(request.gracefulShutdownTimeout)) {
      query["GracefulShutdownTimeout"] = request.gracefulShutdownTimeout;
    }

    if (!$dara.isNull(request.lineageReplicas)) {
      query["LineageReplicas"] = request.lineageReplicas;
    }

    if (!$dara.isNull(request.lineageSpec)) {
      query["LineageSpec"] = request.lineageSpec;
    }

    if (!$dara.isNull(request.ossBucketName)) {
      query["OssBucketName"] = request.ossBucketName;
    }

    if (!$dara.isNull(request.ossPath)) {
      query["OssPath"] = request.ossPath;
    }

    if (!$dara.isNull(request.pluginsDir)) {
      query["PluginsDir"] = request.pluginsDir;
    }

    if (!$dara.isNull(request.requirementFile)) {
      query["RequirementFile"] = request.requirementFile;
    }

    if (!$dara.isNull(request.securityGroupId)) {
      query["SecurityGroupId"] = request.securityGroupId;
    }

    if (!$dara.isNull(request.startupFile)) {
      query["StartupFile"] = request.startupFile;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.workerServerlessReplicas)) {
      query["WorkerServerlessReplicas"] = request.workerServerlessReplicas;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    if (!$dara.isNull(request.zoneId)) {
      query["ZoneId"] = request.zoneId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAirflow",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAirflowResponse>(await this.callApi(params, req, runtime), new $_model.CreateAirflowResponse({}));
  }

  /**
   * Creates an Airflow instance in a workspace.
   * 
   * @remarks
   * Creates an Airflow instance in a workspace.
   * 
   * @param request - CreateAirflowRequest
   * @returns CreateAirflowResponse
   */
  async createAirflow(request: $_model.CreateAirflowRequest): Promise<$_model.CreateAirflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAirflowWithOptions(request, runtime);
  }

  /**
   * Obtains logon credentials for an Airflow instance hosted by Data Management Service (DMS). Use the returned token and host endpoint to construct a logon URL for the Airflow web UI.
   * 
   * @param request - CreateAirflowLoginTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAirflowLoginTokenResponse
   */
  async createAirflowLoginTokenWithOptions(request: $_model.CreateAirflowLoginTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAirflowLoginTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.airflowId)) {
      query["AirflowId"] = request.airflowId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAirflowLoginToken",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAirflowLoginTokenResponse>(await this.callApi(params, req, runtime), new $_model.CreateAirflowLoginTokenResponse({}));
  }

  /**
   * Obtains logon credentials for an Airflow instance hosted by Data Management Service (DMS). Use the returned token and host endpoint to construct a logon URL for the Airflow web UI.
   * 
   * @param request - CreateAirflowLoginTokenRequest
   * @returns CreateAirflowLoginTokenResponse
   */
  async createAirflowLoginToken(request: $_model.CreateAirflowLoginTokenRequest): Promise<$_model.CreateAirflowLoginTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAirflowLoginTokenWithOptions(request, runtime);
  }

  /**
   * Creates a custom agent in a personal space or workspace.
   * 
   * @param tmpReq - CreateCustomAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomAgentResponse
   */
  async createCustomAgentWithOptions(tmpReq: $_model.CreateCustomAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomAgentResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCustomAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.callbackConfig)) {
      request.callbackConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.callbackConfig, "CallbackConfig", "json");
    }

    if (!$dara.isNull(tmpReq.executionConfig)) {
      request.executionConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.executionConfig, "ExecutionConfig", "json");
    }

    if (!$dara.isNull(tmpReq.knowledgeConfigList)) {
      request.knowledgeConfigListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeConfigList, "KnowledgeConfigList", "json");
    }

    if (!$dara.isNull(tmpReq.knowledgeSemanticConfigList)) {
      request.knowledgeSemanticConfigListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeSemanticConfigList, "KnowledgeSemanticConfigList", "json");
    }

    if (!$dara.isNull(tmpReq.ontologyConfigList)) {
      request.ontologyConfigListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ontologyConfigList, "OntologyConfigList", "json");
    }

    if (!$dara.isNull(tmpReq.recommendQuestionList)) {
      request.recommendQuestionListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.recommendQuestionList, "RecommendQuestionList", "json");
    }

    if (!$dara.isNull(tmpReq.scheduleTaskConfig)) {
      request.scheduleTaskConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.scheduleTaskConfig, "ScheduleTaskConfig", "json");
    }

    if (!$dara.isNull(tmpReq.userSpecifiedSkillList)) {
      request.userSpecifiedSkillListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userSpecifiedSkillList, "UserSpecifiedSkillList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.callbackConfigShrink)) {
      query["CallbackConfig"] = request.callbackConfigShrink;
    }

    if (!$dara.isNull(request.createFrom)) {
      query["CreateFrom"] = request.createFrom;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.dataJson)) {
      query["DataJson"] = request.dataJson;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.executionConfigShrink)) {
      query["ExecutionConfig"] = request.executionConfigShrink;
    }

    if (!$dara.isNull(request.instruction)) {
      query["Instruction"] = request.instruction;
    }

    if (!$dara.isNull(request.knowledge)) {
      query["Knowledge"] = request.knowledge;
    }

    if (!$dara.isNull(request.knowledgeConfigListShrink)) {
      query["KnowledgeConfigList"] = request.knowledgeConfigListShrink;
    }

    if (!$dara.isNull(request.knowledgeSemanticConfigListShrink)) {
      query["KnowledgeSemanticConfigList"] = request.knowledgeSemanticConfigListShrink;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ontologyConfigListShrink)) {
      query["OntologyConfigList"] = request.ontologyConfigListShrink;
    }

    if (!$dara.isNull(request.recommendQuestionListShrink)) {
      query["RecommendQuestionList"] = request.recommendQuestionListShrink;
    }

    if (!$dara.isNull(request.relatedSessionId)) {
      query["RelatedSessionId"] = request.relatedSessionId;
    }

    if (!$dara.isNull(request.scheduleTaskConfigShrink)) {
      query["ScheduleTaskConfig"] = request.scheduleTaskConfigShrink;
    }

    if (!$dara.isNull(request.textReportConfig)) {
      query["TextReportConfig"] = request.textReportConfig;
    }

    if (!$dara.isNull(request.userSpecifiedSkillListShrink)) {
      query["UserSpecifiedSkillList"] = request.userSpecifiedSkillListShrink;
    }

    if (!$dara.isNull(request.webReportConfig)) {
      query["WebReportConfig"] = request.webReportConfig;
    }

    if (!$dara.isNull(request.webReportTheme)) {
      query["WebReportTheme"] = request.webReportTheme;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomAgentResponse({}));
  }

  /**
   * Creates a custom agent in a personal space or workspace.
   * 
   * @param request - CreateCustomAgentRequest
   * @returns CreateCustomAgentResponse
   */
  async createCustomAgent(request: $_model.CreateCustomAgentRequest): Promise<$_model.CreateCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCustomAgentWithOptions(request, runtime);
  }

  /**
   * Creates an accuracy test instance.
   * 
   * @param request - CreateDataAgentAccuracyTestRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentAccuracyTestResponse
   */
  async createDataAgentAccuracyTestWithOptions(request: $_model.CreateDataAgentAccuracyTestRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentAccuracyTestResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.dataset)) {
      query["Dataset"] = request.dataset;
    }

    if (!$dara.isNull(request.datasource)) {
      query["Datasource"] = request.datasource;
    }

    if (!$dara.isNull(request.desc)) {
      query["Desc"] = request.desc;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.evaluationPrompt)) {
      query["EvaluationPrompt"] = request.evaluationPrompt;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.maxConcurrent)) {
      query["MaxConcurrent"] = request.maxConcurrent;
    }

    if (!$dara.isNull(request.mode)) {
      query["Mode"] = request.mode;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.needDelete)) {
      query["NeedDelete"] = request.needDelete;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentAccuracyTest",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentAccuracyTestResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentAccuracyTestResponse({}));
  }

  /**
   * Creates an accuracy test instance.
   * 
   * @param request - CreateDataAgentAccuracyTestRequest
   * @returns CreateDataAgentAccuracyTestResponse
   */
  async createDataAgentAccuracyTest(request: $_model.CreateDataAgentAccuracyTestRequest): Promise<$_model.CreateDataAgentAccuracyTestResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentAccuracyTestWithOptions(request, runtime);
  }

  /**
   * Creates feedback for a DataAgent.
   * 
   * @param request - CreateDataAgentFeedbackRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentFeedbackResponse
   */
  async createDataAgentFeedbackWithOptions(request: $_model.CreateDataAgentFeedbackRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentFeedbackResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.feedbackContent)) {
      query["FeedbackContent"] = request.feedbackContent;
    }

    if (!$dara.isNull(request.feedbackType)) {
      query["FeedbackType"] = request.feedbackType;
    }

    if (!$dara.isNull(request.likeValue)) {
      query["LikeValue"] = request.likeValue;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.targetId)) {
      query["TargetId"] = request.targetId;
    }

    if (!$dara.isNull(request.targetType)) {
      query["TargetType"] = request.targetType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentFeedback",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentFeedbackResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentFeedbackResponse({}));
  }

  /**
   * Creates feedback for a DataAgent.
   * 
   * @param request - CreateDataAgentFeedbackRequest
   * @returns CreateDataAgentFeedbackResponse
   */
  async createDataAgentFeedback(request: $_model.CreateDataAgentFeedbackRequest): Promise<$_model.CreateDataAgentFeedbackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentFeedbackWithOptions(request, runtime);
  }

  /**
   * Creates a DataAgent knowledge base. The knowledge base creator has read and write permissions. Other workspace members have permission to use it.
   * 
   * @param request - CreateDataAgentKnowledgeBaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentKnowledgeBaseResponse
   */
  async createDataAgentKnowledgeBaseWithOptions(request: $_model.CreateDataAgentKnowledgeBaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentKnowledgeBaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.fromKbUuid)) {
      query["FromKbUuid"] = request.fromKbUuid;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentKnowledgeBase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentKnowledgeBaseResponse({}));
  }

  /**
   * Creates a DataAgent knowledge base. The knowledge base creator has read and write permissions. Other workspace members have permission to use it.
   * 
   * @param request - CreateDataAgentKnowledgeBaseRequest
   * @returns CreateDataAgentKnowledgeBaseResponse
   */
  async createDataAgentKnowledgeBase(request: $_model.CreateDataAgentKnowledgeBaseRequest): Promise<$_model.CreateDataAgentKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentKnowledgeBaseWithOptions(request, runtime);
  }

  /**
   * Creates a DataAgent session.
   * 
   * @param tmpReq - CreateDataAgentSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentSessionResponse
   */
  async createDataAgentSessionWithOptions(tmpReq: $_model.CreateDataAgentSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentSessionResponse> {
    tmpReq.validate();
    let request = new $_model.CreateDataAgentSessionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.sessionConfig)) {
      request.sessionConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sessionConfig, "SessionConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.file)) {
      query["File"] = request.file;
    }

    if (!$dara.isNull(request.sessionConfigShrink)) {
      query["SessionConfig"] = request.sessionConfigShrink;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentSession",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentSessionResponse({}));
  }

  /**
   * Creates a DataAgent session.
   * 
   * @param request - CreateDataAgentSessionRequest
   * @returns CreateDataAgentSessionResponse
   */
  async createDataAgentSession(request: $_model.CreateDataAgentSessionRequest): Promise<$_model.CreateDataAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentSessionWithOptions(request, runtime);
  }

  /**
   * Creates and registers a DataAgent skill.
   * 
   * @param request - CreateDataAgentSkillMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentSkillMetaResponse
   */
  async createDataAgentSkillMetaWithOptions(request: $_model.CreateDataAgentSkillMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentSkillMetaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.skillId)) {
      query["SkillId"] = request.skillId;
    }

    if (!$dara.isNull(request.skillName)) {
      query["SkillName"] = request.skillName;
    }

    if (!$dara.isNull(request.uploadLocation)) {
      query["UploadLocation"] = request.uploadLocation;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentSkillMeta",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentSkillMetaResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentSkillMetaResponse({}));
  }

  /**
   * Creates and registers a DataAgent skill.
   * 
   * @param request - CreateDataAgentSkillMetaRequest
   * @returns CreateDataAgentSkillMetaResponse
   */
  async createDataAgentSkillMeta(request: $_model.CreateDataAgentSkillMetaRequest): Promise<$_model.CreateDataAgentSkillMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentSkillMetaWithOptions(request, runtime);
  }

  /**
   * Creates a DataAgent theme.
   * 
   * @param request - CreateDataAgentThemeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentThemeResponse
   */
  async createDataAgentThemeWithOptions(request: $_model.CreateDataAgentThemeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentThemeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.fileFrom)) {
      query["FileFrom"] = request.fileFrom;
    }

    if (!$dara.isNull(request.themeId)) {
      query["ThemeId"] = request.themeId;
    }

    if (!$dara.isNull(request.themeName)) {
      query["ThemeName"] = request.themeName;
    }

    if (!$dara.isNull(request.themeType)) {
      query["ThemeType"] = request.themeType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentTheme",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentThemeResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentThemeResponse({}));
  }

  /**
   * Creates a DataAgent theme.
   * 
   * @param request - CreateDataAgentThemeRequest
   * @returns CreateDataAgentThemeResponse
   */
  async createDataAgentTheme(request: $_model.CreateDataAgentThemeRequest): Promise<$_model.CreateDataAgentThemeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentThemeWithOptions(request, runtime);
  }

  /**
   * Creates a DataAgent collaborative workspace.
   * 
   * @param request - CreateDataAgentWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataAgentWorkspaceResponse
   */
  async createDataAgentWorkspaceWithOptions(request: $_model.CreateDataAgentWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataAgentWorkspaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.isSessionShareEnabled)) {
      query["IsSessionShareEnabled"] = request.isSessionShareEnabled;
    }

    if (!$dara.isNull(request.workspaceDesc)) {
      query["WorkspaceDesc"] = request.workspaceDesc;
    }

    if (!$dara.isNull(request.workspaceName)) {
      query["WorkspaceName"] = request.workspaceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataAgentWorkspace",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataAgentWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataAgentWorkspaceResponse({}));
  }

  /**
   * Creates a DataAgent collaborative workspace.
   * 
   * @param request - CreateDataAgentWorkspaceRequest
   * @returns CreateDataAgentWorkspaceResponse
   */
  async createDataAgentWorkspace(request: $_model.CreateDataAgentWorkspaceRequest): Promise<$_model.CreateDataAgentWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDataAgentWorkspaceWithOptions(request, runtime);
  }

  /**
   * Creates an SQL template.
   * 
   * @param request - CreateOneMetaSqlTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOneMetaSqlTemplateResponse
   */
  async createOneMetaSqlTemplateWithOptions(request: $_model.CreateOneMetaSqlTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOneMetaSqlTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.expr)) {
      query["Expr"] = request.expr;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.sqlParams)) {
      query["SqlParams"] = request.sqlParams;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOneMetaSqlTemplate",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOneMetaSqlTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateOneMetaSqlTemplateResponse({}));
  }

  /**
   * Creates an SQL template.
   * 
   * @param request - CreateOneMetaSqlTemplateRequest
   * @returns CreateOneMetaSqlTemplateResponse
   */
  async createOneMetaSqlTemplate(request: $_model.CreateOneMetaSqlTemplateRequest): Promise<$_model.CreateOneMetaSqlTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createOneMetaSqlTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a data source and its associated metadata catalog.
   * 
   * @remarks
   * After deletion, the data source can no longer establish connections and cannot be recovered by calling the enable API operation.
   * 
   * @param request - DeleteAgenticDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgenticDataSourceResponse
   */
  async deleteAgenticDataSourceWithOptions(request: $_model.DeleteAgenticDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgenticDataSourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataSourceUuid)) {
      query["DataSourceUuid"] = request.dataSourceUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgenticDataSource",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgenticDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgenticDataSourceResponse({}));
  }

  /**
   * Deletes a data source and its associated metadata catalog.
   * 
   * @remarks
   * After deletion, the data source can no longer establish connections and cannot be recovered by calling the enable API operation.
   * 
   * @param request - DeleteAgenticDataSourceRequest
   * @returns DeleteAgenticDataSourceResponse
   */
  async deleteAgenticDataSource(request: $_model.DeleteAgenticDataSourceRequest): Promise<$_model.DeleteAgenticDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAgenticDataSourceWithOptions(request, runtime);
  }

  /**
   * Submits an asynchronous deletion request for a VPC endpoint and returns the acceptance result.
   * 
   * @remarks
   * After deletion, no new connections can be established for this data source, and it cannot be recovered by calling the enable operation.
   * 
   * @param request - DeleteAgenticVpcEndpointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAgenticVpcEndpointResponse
   */
  async deleteAgenticVpcEndpointWithOptions(request: $_model.DeleteAgenticVpcEndpointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAgenticVpcEndpointResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endpointId)) {
      query["EndpointId"] = request.endpointId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAgenticVpcEndpoint",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAgenticVpcEndpointResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAgenticVpcEndpointResponse({}));
  }

  /**
   * Submits an asynchronous deletion request for a VPC endpoint and returns the acceptance result.
   * 
   * @remarks
   * After deletion, no new connections can be established for this data source, and it cannot be recovered by calling the enable operation.
   * 
   * @param request - DeleteAgenticVpcEndpointRequest
   * @returns DeleteAgenticVpcEndpointResponse
   */
  async deleteAgenticVpcEndpoint(request: $_model.DeleteAgenticVpcEndpointRequest): Promise<$_model.DeleteAgenticVpcEndpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAgenticVpcEndpointWithOptions(request, runtime);
  }

  /**
   * Deletes an Airflow instance.
   * 
   * @param request - DeleteAirflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAirflowResponse
   */
  async deleteAirflowWithOptions(request: $_model.DeleteAirflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAirflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.airflowId)) {
      query["AirflowId"] = request.airflowId;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAirflow",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAirflowResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAirflowResponse({}));
  }

  /**
   * Deletes an Airflow instance.
   * 
   * @param request - DeleteAirflowRequest
   * @returns DeleteAirflowResponse
   */
  async deleteAirflow(request: $_model.DeleteAirflowRequest): Promise<$_model.DeleteAirflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAirflowWithOptions(request, runtime);
  }

  /**
   * Delete a custom agent in your personal workspace or a shared workspace. Note: Only custom agents that are newly created or offline can be deleted.
   * 
   * @param request - DeleteCustomAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomAgentResponse
   */
  async deleteCustomAgentWithOptions(request: $_model.DeleteCustomAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomAgentResponse({}));
  }

  /**
   * Delete a custom agent in your personal workspace or a shared workspace. Note: Only custom agents that are newly created or offline can be deleted.
   * 
   * @param request - DeleteCustomAgentRequest
   * @returns DeleteCustomAgentResponse
   */
  async deleteCustomAgent(request: $_model.DeleteCustomAgentRequest): Promise<$_model.DeleteCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomAgentWithOptions(request, runtime);
  }

  /**
   * Releases a DataAgent seat.
   * 
   * @param request - DeleteDataAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentResponse
   */
  async deleteDataAgentWithOptions(request: $_model.DeleteDataAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentResponse({}));
  }

  /**
   * Releases a DataAgent seat.
   * 
   * @param request - DeleteDataAgentRequest
   * @returns DeleteDataAgentResponse
   */
  async deleteDataAgent(request: $_model.DeleteDataAgentRequest): Promise<$_model.DeleteDataAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentWithOptions(request, runtime);
  }

  /**
   * Deletes an accuracy test configuration item.
   * 
   * @remarks
   * Deletes an accuracy test item.
   * 
   * @param request - DeleteDataAgentAccuracyTestRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentAccuracyTestResponse
   */
  async deleteDataAgentAccuracyTestWithOptions(request: $_model.DeleteDataAgentAccuracyTestRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentAccuracyTestResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestInsId)) {
      query["AccuracyTestInsId"] = request.accuracyTestInsId;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgentAccuracyTest",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentAccuracyTestResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentAccuracyTestResponse({}));
  }

  /**
   * Deletes an accuracy test configuration item.
   * 
   * @remarks
   * Deletes an accuracy test item.
   * 
   * @param request - DeleteDataAgentAccuracyTestRequest
   * @returns DeleteDataAgentAccuracyTestResponse
   */
  async deleteDataAgentAccuracyTest(request: $_model.DeleteDataAgentAccuracyTestRequest): Promise<$_model.DeleteDataAgentAccuracyTestResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentAccuracyTestWithOptions(request, runtime);
  }

  /**
   * Deletes a DataAgent knowledge base.
   * 
   * @param request - DeleteDataAgentKnowledgeBaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentKnowledgeBaseResponse
   */
  async deleteDataAgentKnowledgeBaseWithOptions(request: $_model.DeleteDataAgentKnowledgeBaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentKnowledgeBaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.kbUuid)) {
      query["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgentKnowledgeBase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentKnowledgeBaseResponse({}));
  }

  /**
   * Deletes a DataAgent knowledge base.
   * 
   * @param request - DeleteDataAgentKnowledgeBaseRequest
   * @returns DeleteDataAgentKnowledgeBaseResponse
   */
  async deleteDataAgentKnowledgeBase(request: $_model.DeleteDataAgentKnowledgeBaseRequest): Promise<$_model.DeleteDataAgentKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentKnowledgeBaseWithOptions(request, runtime);
  }

  /**
   * Deletes MCP Servers from a specified workspace.
   * 
   * @param tmpReq - DeleteDataAgentMcpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentMcpResponse
   */
  async deleteDataAgentMcpWithOptions(tmpReq: $_model.DeleteDataAgentMcpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentMcpResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteDataAgentMcpShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.mcpServerIds)) {
      request.mcpServerIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mcpServerIds, "McpServerIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.mcpServerIdsShrink)) {
      query["McpServerIds"] = request.mcpServerIdsShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgentMcp",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentMcpResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentMcpResponse({}));
  }

  /**
   * Deletes MCP Servers from a specified workspace.
   * 
   * @param request - DeleteDataAgentMcpRequest
   * @returns DeleteDataAgentMcpResponse
   */
  async deleteDataAgentMcp(request: $_model.DeleteDataAgentMcpRequest): Promise<$_model.DeleteDataAgentMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentMcpWithOptions(request, runtime);
  }

  /**
   * Deletes the memory of a DataAgent.
   * 
   * @param request - DeleteDataAgentMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentMemoryResponse
   */
  async deleteDataAgentMemoryWithOptions(request: $_model.DeleteDataAgentMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgentMemory",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentMemoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentMemoryResponse({}));
  }

  /**
   * Deletes the memory of a DataAgent.
   * 
   * @param request - DeleteDataAgentMemoryRequest
   * @returns DeleteDataAgentMemoryResponse
   */
  async deleteDataAgentMemory(request: $_model.DeleteDataAgentMemoryRequest): Promise<$_model.DeleteDataAgentMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentMemoryWithOptions(request, runtime);
  }

  /**
   * Deletes a DataAgent skill.
   * 
   * @param request - DeleteDataAgentSkillMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentSkillMetaResponse
   */
  async deleteDataAgentSkillMetaWithOptions(request: $_model.DeleteDataAgentSkillMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentSkillMetaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.skillId)) {
      query["SkillId"] = request.skillId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgentSkillMeta",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentSkillMetaResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentSkillMetaResponse({}));
  }

  /**
   * Deletes a DataAgent skill.
   * 
   * @param request - DeleteDataAgentSkillMetaRequest
   * @returns DeleteDataAgentSkillMetaResponse
   */
  async deleteDataAgentSkillMeta(request: $_model.DeleteDataAgentSkillMetaRequest): Promise<$_model.DeleteDataAgentSkillMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentSkillMetaWithOptions(request, runtime);
  }

  /**
   * Deletes a DataAgent workspace.
   * 
   * @param request - DeleteDataAgentWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataAgentWorkspaceResponse
   */
  async deleteDataAgentWorkspaceWithOptions(request: $_model.DeleteDataAgentWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataAgentWorkspaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataAgentWorkspace",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataAgentWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataAgentWorkspaceResponse({}));
  }

  /**
   * Deletes a DataAgent workspace.
   * 
   * @param request - DeleteDataAgentWorkspaceRequest
   * @returns DeleteDataAgentWorkspaceResponse
   */
  async deleteDataAgentWorkspace(request: $_model.DeleteDataAgentWorkspaceRequest): Promise<$_model.DeleteDataAgentWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDataAgentWorkspaceWithOptions(request, runtime);
  }

  /**
   * Deletes a document from a specified knowledge base.
   * 
   * @param request - DeleteDocumentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDocumentResponse
   */
  async deleteDocumentWithOptions(request: $_model.DeleteDocumentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDocumentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.documentName)) {
      body["DocumentName"] = request.documentName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDocument",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDocumentResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDocumentResponse({}));
  }

  /**
   * Deletes a document from a specified knowledge base.
   * 
   * @param request - DeleteDocumentRequest
   * @returns DeleteDocumentResponse
   */
  async deleteDocument(request: $_model.DeleteDocumentRequest): Promise<$_model.DeleteDocumentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDocumentWithOptions(request, runtime);
  }

  /**
   * Deletes chunks from a document in a knowledge base.
   * 
   * @param tmpReq - DeleteDocumentChunksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDocumentChunksResponse
   */
  async deleteDocumentChunksWithOptions(tmpReq: $_model.DeleteDocumentChunksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDocumentChunksResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteDocumentChunksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.chunkIds)) {
      request.chunkIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.chunkIds, "ChunkIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chunkIdsShrink)) {
      body["ChunkIds"] = request.chunkIdsShrink;
    }

    if (!$dara.isNull(request.documentName)) {
      body["DocumentName"] = request.documentName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDocumentChunks",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDocumentChunksResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDocumentChunksResponse({}));
  }

  /**
   * Deletes chunks from a document in a knowledge base.
   * 
   * @param request - DeleteDocumentChunksRequest
   * @returns DeleteDocumentChunksResponse
   */
  async deleteDocumentChunks(request: $_model.DeleteDocumentChunksRequest): Promise<$_model.DeleteDocumentChunksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDocumentChunksWithOptions(request, runtime);
  }

  /**
   * DeleteFileUpload
   * 
   * @param request - DeleteFileUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteFileUploadResponse
   */
  async deleteFileUploadWithOptions(request: $_model.DeleteFileUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteFileUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callFrom)) {
      query["CallFrom"] = request.callFrom;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteFileUpload",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteFileUploadResponse>(await this.callApi(params, req, runtime), new $_model.DeleteFileUploadResponse({}));
  }

  /**
   * DeleteFileUpload
   * 
   * @param request - DeleteFileUploadRequest
   * @returns DeleteFileUploadResponse
   */
  async deleteFileUpload(request: $_model.DeleteFileUploadRequest): Promise<$_model.DeleteFileUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteFileUploadWithOptions(request, runtime);
  }

  /**
   * Deletes an Ossie model from onemeta 3.0.
   * 
   * @param request - DeleteOneMetaOssieModelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOneMetaOssieModelResponse
   */
  async deleteOneMetaOssieModelWithOptions(request: $_model.DeleteOneMetaOssieModelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOneMetaOssieModelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.knowledgeUuid)) {
      query["KnowledgeUuid"] = request.knowledgeUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOneMetaOssieModel",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOneMetaOssieModelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOneMetaOssieModelResponse({}));
  }

  /**
   * Deletes an Ossie model from onemeta 3.0.
   * 
   * @param request - DeleteOneMetaOssieModelRequest
   * @returns DeleteOneMetaOssieModelResponse
   */
  async deleteOneMetaOssieModel(request: $_model.DeleteOneMetaOssieModelRequest): Promise<$_model.DeleteOneMetaOssieModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteOneMetaOssieModelWithOptions(request, runtime);
  }

  /**
   * Deletes a knowledge base in OneMeta 3.0.
   * 
   * @param request - DeleteOneMetaSqlTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOneMetaSqlTemplateResponse
   */
  async deleteOneMetaSqlTemplateWithOptions(request: $_model.DeleteOneMetaSqlTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOneMetaSqlTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.knowledgeUuid)) {
      query["KnowledgeUuid"] = request.knowledgeUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOneMetaSqlTemplate",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOneMetaSqlTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOneMetaSqlTemplateResponse({}));
  }

  /**
   * Deletes a knowledge base in OneMeta 3.0.
   * 
   * @param request - DeleteOneMetaSqlTemplateRequest
   * @returns DeleteOneMetaSqlTemplateResponse
   */
  async deleteOneMetaSqlTemplate(request: $_model.DeleteOneMetaSqlTemplateRequest): Promise<$_model.DeleteOneMetaSqlTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteOneMetaSqlTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a code file or directory from a workspace.
   * 
   * @remarks
   * This operation permanently removes a specified code file or directory.
   * 
   * @param request - DeleteWorkspaceCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkspaceCodeResponse
   */
  async deleteWorkspaceCodeWithOptions(request: $_model.DeleteWorkspaceCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkspaceCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.path)) {
      query["Path"] = request.path;
    }

    if (!$dara.isNull(request.repo)) {
      query["Repo"] = request.repo;
    }

    if (!$dara.isNull(request.symlink)) {
      query["Symlink"] = request.symlink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkspaceCode",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkspaceCodeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkspaceCodeResponse({}));
  }

  /**
   * Deletes a code file or directory from a workspace.
   * 
   * @remarks
   * This operation permanently removes a specified code file or directory.
   * 
   * @param request - DeleteWorkspaceCodeRequest
   * @returns DeleteWorkspaceCodeResponse
   */
  async deleteWorkspaceCode(request: $_model.DeleteWorkspaceCodeRequest): Promise<$_model.DeleteWorkspaceCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteWorkspaceCodeWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a custom agent by custom agent ID.
   * 
   * @param request - DescribeCustomAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomAgentResponse
   */
  async describeCustomAgentWithOptions(request: $_model.DescribeCustomAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomAgentResponse({}));
  }

  /**
   * Retrieves the details of a custom agent by custom agent ID.
   * 
   * @param request - DescribeCustomAgentRequest
   * @returns DescribeCustomAgentResponse
   */
  async describeCustomAgent(request: $_model.DescribeCustomAgentRequest): Promise<$_model.DescribeCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomAgentWithOptions(request, runtime);
  }

  /**
   * DescribeCustomAgentMonitorMetrics - Retrieves monitoring metrics data for custom agents, including trend data.
   * 
   * @param request - DescribeCustomAgentMonitorMetricsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomAgentMonitorMetricsResponse
   */
  async describeCustomAgentMonitorMetricsWithOptions(request: $_model.DescribeCustomAgentMonitorMetricsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomAgentMonitorMetricsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.granularity)) {
      query["Granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.queryType)) {
      query["QueryType"] = request.queryType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomAgentMonitorMetrics",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomAgentMonitorMetricsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomAgentMonitorMetricsResponse({}));
  }

  /**
   * DescribeCustomAgentMonitorMetrics - Retrieves monitoring metrics data for custom agents, including trend data.
   * 
   * @param request - DescribeCustomAgentMonitorMetricsRequest
   * @returns DescribeCustomAgentMonitorMetricsResponse
   */
  async describeCustomAgentMonitorMetrics(request: $_model.DescribeCustomAgentMonitorMetricsRequest): Promise<$_model.DescribeCustomAgentMonitorMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomAgentMonitorMetricsWithOptions(request, runtime);
  }

  /**
   * Queries DataAgent metrics.
   * 
   * @param request - DescribeDataAgentMetricsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataAgentMetricsResponse
   */
  async describeDataAgentMetricsWithOptions(request: $_model.DescribeDataAgentMetricsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataAgentMetricsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.metricNames)) {
      query["MetricNames"] = request.metricNames;
    }

    if (!$dara.isNull(request.metricType)) {
      query["MetricType"] = request.metricType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataAgentMetrics",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataAgentMetricsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataAgentMetricsResponse({}));
  }

  /**
   * Queries DataAgent metrics.
   * 
   * @param request - DescribeDataAgentMetricsRequest
   * @returns DescribeDataAgentMetricsResponse
   */
  async describeDataAgentMetrics(request: $_model.DescribeDataAgentMetricsRequest): Promise<$_model.DescribeDataAgentMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataAgentMetricsWithOptions(request, runtime);
  }

  /**
   * Retrieves the description of a DataAgent session.
   * 
   * @param request - DescribeDataAgentSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataAgentSessionResponse
   */
  async describeDataAgentSessionWithOptions(request: $_model.DescribeDataAgentSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataAgentSessionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataAgentSession",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataAgentSessionResponse({}));
  }

  /**
   * Retrieves the description of a DataAgent session.
   * 
   * @param request - DescribeDataAgentSessionRequest
   * @returns DescribeDataAgentSessionResponse
   */
  async describeDataAgentSession(request: $_model.DescribeDataAgentSessionRequest): Promise<$_model.DescribeDataAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataAgentSessionWithOptions(request, runtime);
  }

  /**
   * Retrieves the download link for a DataAgent skill.
   * 
   * @param request - DescribeDataAgentSkillDownloadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataAgentSkillDownloadResponse
   */
  async describeDataAgentSkillDownloadWithOptions(request: $_model.DescribeDataAgentSkillDownloadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataAgentSkillDownloadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.skillId)) {
      query["SkillId"] = request.skillId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataAgentSkillDownload",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataAgentSkillDownloadResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataAgentSkillDownloadResponse({}));
  }

  /**
   * Retrieves the download link for a DataAgent skill.
   * 
   * @param request - DescribeDataAgentSkillDownloadRequest
   * @returns DescribeDataAgentSkillDownloadResponse
   */
  async describeDataAgentSkillDownload(request: $_model.DescribeDataAgentSkillDownloadRequest): Promise<$_model.DescribeDataAgentSkillDownloadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataAgentSkillDownloadWithOptions(request, runtime);
  }

  /**
   * Invokes the DescribeDataAgentTheme operation to query the details of a single DataAgent theme, including the theme name, stage, source, common scenarios, description, and creation and modification times.
   * 
   * @param request - DescribeDataAgentThemeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataAgentThemeResponse
   */
  async describeDataAgentThemeWithOptions(request: $_model.DescribeDataAgentThemeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataAgentThemeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.themeId)) {
      query["ThemeId"] = request.themeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataAgentTheme",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataAgentThemeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataAgentThemeResponse({}));
  }

  /**
   * Invokes the DescribeDataAgentTheme operation to query the details of a single DataAgent theme, including the theme name, stage, source, common scenarios, description, and creation and modification times.
   * 
   * @param request - DescribeDataAgentThemeRequest
   * @returns DescribeDataAgentThemeResponse
   */
  async describeDataAgentTheme(request: $_model.DescribeDataAgentThemeRequest): Promise<$_model.DescribeDataAgentThemeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataAgentThemeWithOptions(request, runtime);
  }

  /**
   * Queries the computed data permissions of a specified user for administrators, including the default data access policy, table permissions, and row and column permissions.
   * 
   * @param tmpReq - DescribeDataAgentUserPermissionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDataAgentUserPermissionsResponse
   */
  async describeDataAgentUserPermissionsWithOptions(tmpReq: $_model.DescribeDataAgentUserPermissionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDataAgentUserPermissionsResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeDataAgentUserPermissionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.databaseScopes)) {
      request.databaseScopesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.databaseScopes, "DatabaseScopes", "json");
    }

    let query = { };
    if (!$dara.isNull(request.databaseScopesShrink)) {
      query["DatabaseScopes"] = request.databaseScopesShrink;
    }

    if (!$dara.isNull(request.userKey)) {
      query["UserKey"] = request.userKey;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDataAgentUserPermissions",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDataAgentUserPermissionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDataAgentUserPermissionsResponse({}));
  }

  /**
   * Queries the computed data permissions of a specified user for administrators, including the default data access policy, table permissions, and row and column permissions.
   * 
   * @param request - DescribeDataAgentUserPermissionsRequest
   * @returns DescribeDataAgentUserPermissionsResponse
   */
  async describeDataAgentUserPermissions(request: $_model.DescribeDataAgentUserPermissionsRequest): Promise<$_model.DescribeDataAgentUserPermissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDataAgentUserPermissionsWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a specific document.
   * 
   * @param request - DescribeDocumentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDocumentResponse
   */
  async describeDocumentWithOptions(request: $_model.DescribeDocumentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDocumentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.documentName)) {
      body["DocumentName"] = request.documentName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDocument",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDocumentResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDocumentResponse({}));
  }

  /**
   * Retrieves the details of a specific document.
   * 
   * @param request - DescribeDocumentRequest
   * @returns DescribeDocumentResponse
   */
  async describeDocument(request: $_model.DescribeDocumentRequest): Promise<$_model.DescribeDocumentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDocumentWithOptions(request, runtime);
  }

  /**
   * Retrieves the signature information for file uploads.
   * 
   * @param request - DescribeFileUploadSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFileUploadSignatureResponse
   */
  async describeFileUploadSignatureWithOptions(request: $_model.DescribeFileUploadSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFileUploadSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callFrom)) {
      query["CallFrom"] = request.callFrom;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFileUploadSignature",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFileUploadSignatureResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFileUploadSignatureResponse({}));
  }

  /**
   * Retrieves the signature information for file uploads.
   * 
   * @param request - DescribeFileUploadSignatureRequest
   * @returns DescribeFileUploadSignatureResponse
   */
  async describeFileUploadSignature(request: $_model.DescribeFileUploadSignatureRequest): Promise<$_model.DescribeFileUploadSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFileUploadSignatureWithOptions(request, runtime);
  }

  /**
   * Retrieves the statistics of a knowledge base.
   * 
   * @param request - DescribeKnowledgeBaseStatsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeKnowledgeBaseStatsResponse
   */
  async describeKnowledgeBaseStatsWithOptions(request: $_model.DescribeKnowledgeBaseStatsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeKnowledgeBaseStatsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.kbUuid)) {
      query["KbUuid"] = request.kbUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeKnowledgeBaseStats",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeKnowledgeBaseStatsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeKnowledgeBaseStatsResponse({}));
  }

  /**
   * Retrieves the statistics of a knowledge base.
   * 
   * @param request - DescribeKnowledgeBaseStatsRequest
   * @returns DescribeKnowledgeBaseStatsResponse
   */
  async describeKnowledgeBaseStats(request: $_model.DescribeKnowledgeBaseStatsRequest): Promise<$_model.DescribeKnowledgeBaseStatsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeKnowledgeBaseStatsWithOptions(request, runtime);
  }

  /**
   * Generates a signature to upload a document to a knowledge base.
   * 
   * @param request - DescribeKnowledgeBaseUploadSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeKnowledgeBaseUploadSignatureResponse
   */
  async describeKnowledgeBaseUploadSignatureWithOptions(request: $_model.DescribeKnowledgeBaseUploadSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeKnowledgeBaseUploadSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.kbUuid)) {
      query["KbUuid"] = request.kbUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeKnowledgeBaseUploadSignature",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeKnowledgeBaseUploadSignatureResponse>(await this.callApi(params, req, runtime), new $_model.DescribeKnowledgeBaseUploadSignatureResponse({}));
  }

  /**
   * Generates a signature to upload a document to a knowledge base.
   * 
   * @param request - DescribeKnowledgeBaseUploadSignatureRequest
   * @returns DescribeKnowledgeBaseUploadSignatureResponse
   */
  async describeKnowledgeBaseUploadSignature(request: $_model.DescribeKnowledgeBaseUploadSignatureRequest): Promise<$_model.DescribeKnowledgeBaseUploadSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeKnowledgeBaseUploadSignatureWithOptions(request, runtime);
  }

  /**
   * Retrieves the signature information for uploading skill files.
   * 
   * @param request - DescribeSkillFileUploadSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSkillFileUploadSignatureResponse
   */
  async describeSkillFileUploadSignatureWithOptions(request: $_model.DescribeSkillFileUploadSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSkillFileUploadSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSkillFileUploadSignature",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSkillFileUploadSignatureResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSkillFileUploadSignatureResponse({}));
  }

  /**
   * Retrieves the signature information for uploading skill files.
   * 
   * @param request - DescribeSkillFileUploadSignatureRequest
   * @returns DescribeSkillFileUploadSignatureResponse
   */
  async describeSkillFileUploadSignature(request: $_model.DescribeSkillFileUploadSignatureRequest): Promise<$_model.DescribeSkillFileUploadSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSkillFileUploadSignatureWithOptions(request, runtime);
  }

  /**
   * Processes the file upload callback.
   * 
   * @param request - FileUploadCallbackRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FileUploadCallbackResponse
   */
  async fileUploadCallbackWithOptions(request: $_model.FileUploadCallbackRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FileUploadCallbackResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callFrom)) {
      query["CallFrom"] = request.callFrom;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.fileSize)) {
      query["FileSize"] = request.fileSize;
    }

    if (!$dara.isNull(request.filename)) {
      query["Filename"] = request.filename;
    }

    if (!$dara.isNull(request.ossBucket)) {
      query["OssBucket"] = request.ossBucket;
    }

    if (!$dara.isNull(request.uploadLocation)) {
      query["UploadLocation"] = request.uploadLocation;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FileUploadCallback",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FileUploadCallbackResponse>(await this.callApi(params, req, runtime), new $_model.FileUploadCallbackResponse({}));
  }

  /**
   * Processes the file upload callback.
   * 
   * @param request - FileUploadCallbackRequest
   * @returns FileUploadCallbackResponse
   */
  async fileUploadCallback(request: $_model.FileUploadCallbackRequest): Promise<$_model.FileUploadCallbackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.fileUploadCallbackWithOptions(request, runtime);
  }

  /**
   * Queries the agent associated with an install token after redemption. Data is empty if the token has not been redeemed.
   * 
   * @remarks
   * Specify the install token issued by IssueAgenticInstallToken to query the agent generated or reused after the token is redeemed. The request fails if the install token does not exist. If the token has not been redeemed, or the associated credential or agent does not exist, the API call succeeds but Data is empty.
   * 
   * @param request - GetAgenticAgentByInstallTokenRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgenticAgentByInstallTokenResponse
   */
  async getAgenticAgentByInstallTokenWithOptions(request: $_model.GetAgenticAgentByInstallTokenRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgenticAgentByInstallTokenResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.installToken)) {
      query["InstallToken"] = request.installToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgenticAgentByInstallToken",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgenticAgentByInstallTokenResponse>(await this.callApi(params, req, runtime), new $_model.GetAgenticAgentByInstallTokenResponse({}));
  }

  /**
   * Queries the agent associated with an install token after redemption. Data is empty if the token has not been redeemed.
   * 
   * @remarks
   * Specify the install token issued by IssueAgenticInstallToken to query the agent generated or reused after the token is redeemed. The request fails if the install token does not exist. If the token has not been redeemed, or the associated credential or agent does not exist, the API call succeeds but Data is empty.
   * 
   * @param request - GetAgenticAgentByInstallTokenRequest
   * @returns GetAgenticAgentByInstallTokenResponse
   */
  async getAgenticAgentByInstallToken(request: $_model.GetAgenticAgentByInstallTokenRequest): Promise<$_model.GetAgenticAgentByInstallTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgenticAgentByInstallTokenWithOptions(request, runtime);
  }

  /**
   * Queries the details of an Agentic DMS catalog based on the catalog UUID.
   * 
   * @param request - GetAgenticCatalogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgenticCatalogResponse
   */
  async getAgenticCatalogWithOptions(request: $_model.GetAgenticCatalogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgenticCatalogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgenticCatalog",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgenticCatalogResponse>(await this.callApi(params, req, runtime), new $_model.GetAgenticCatalogResponse({}));
  }

  /**
   * Queries the details of an Agentic DMS catalog based on the catalog UUID.
   * 
   * @param request - GetAgenticCatalogRequest
   * @returns GetAgenticCatalogResponse
   */
  async getAgenticCatalog(request: $_model.GetAgenticCatalogRequest): Promise<$_model.GetAgenticCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgenticCatalogWithOptions(request, runtime);
  }

  /**
   * Queries the details of a data source by UUID.
   * 
   * @remarks
   * Queries the connection, authentication, status, and metadata catalog information of a specified data source under the current account. Only masked values are returned for passwords.
   * 
   * @param request - GetAgenticDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgenticDataSourceResponse
   */
  async getAgenticDataSourceWithOptions(request: $_model.GetAgenticDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgenticDataSourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dataSourceUuid)) {
      query["DataSourceUuid"] = request.dataSourceUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgenticDataSource",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgenticDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.GetAgenticDataSourceResponse({}));
  }

  /**
   * Queries the details of a data source by UUID.
   * 
   * @remarks
   * Queries the connection, authentication, status, and metadata catalog information of a specified data source under the current account. Only masked values are returned for passwords.
   * 
   * @param request - GetAgenticDataSourceRequest
   * @returns GetAgenticDataSourceResponse
   */
  async getAgenticDataSource(request: $_model.GetAgenticDataSourceRequest): Promise<$_model.GetAgenticDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgenticDataSourceWithOptions(request, runtime);
  }

  /**
   * Queries the details of a database in Agentic DMS by database UUID.
   * 
   * @param request - GetAgenticDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgenticDatabaseResponse
   */
  async getAgenticDatabaseWithOptions(request: $_model.GetAgenticDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgenticDatabaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgenticDatabase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgenticDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.GetAgenticDatabaseResponse({}));
  }

  /**
   * Queries the details of a database in Agentic DMS by database UUID.
   * 
   * @param request - GetAgenticDatabaseRequest
   * @returns GetAgenticDatabaseResponse
   */
  async getAgenticDatabase(request: $_model.GetAgenticDatabaseRequest): Promise<$_model.GetAgenticDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgenticDatabaseWithOptions(request, runtime);
  }

  /**
   * Queries the fields of a table based on the database UUID and the fully qualified name of the table.
   * 
   * @param request - GetAgenticTableColumnRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgenticTableColumnResponse
   */
  async getAgenticTableColumnWithOptions(request: $_model.GetAgenticTableColumnRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgenticTableColumnResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.tableQualifiedName)) {
      query["TableQualifiedName"] = request.tableQualifiedName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgenticTableColumn",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgenticTableColumnResponse>(await this.callApi(params, req, runtime), new $_model.GetAgenticTableColumnResponse({}));
  }

  /**
   * Queries the fields of a table based on the database UUID and the fully qualified name of the table.
   * 
   * @param request - GetAgenticTableColumnRequest
   * @returns GetAgenticTableColumnResponse
   */
  async getAgenticTableColumn(request: $_model.GetAgenticTableColumnRequest): Promise<$_model.GetAgenticTableColumnResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgenticTableColumnWithOptions(request, runtime);
  }

  /**
   * Queries the indexes of a table based on the database UUID and the fully qualified name of the table.
   * 
   * @param request - GetAgenticTableIndexRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAgenticTableIndexResponse
   */
  async getAgenticTableIndexWithOptions(request: $_model.GetAgenticTableIndexRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAgenticTableIndexResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.tableQualifiedName)) {
      query["TableQualifiedName"] = request.tableQualifiedName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAgenticTableIndex",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAgenticTableIndexResponse>(await this.callApi(params, req, runtime), new $_model.GetAgenticTableIndexResponse({}));
  }

  /**
   * Queries the indexes of a table based on the database UUID and the fully qualified name of the table.
   * 
   * @param request - GetAgenticTableIndexRequest
   * @returns GetAgenticTableIndexResponse
   */
  async getAgenticTableIndex(request: $_model.GetAgenticTableIndexRequest): Promise<$_model.GetAgenticTableIndexResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAgenticTableIndexWithOptions(request, runtime);
  }

  /**
   * Queries the details of an Airflow instance.
   * 
   * @param request - GetAirflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAirflowResponse
   */
  async getAirflowWithOptions(request: $_model.GetAirflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetAirflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.airflowId)) {
      query["AirflowId"] = request.airflowId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAirflow",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAirflowResponse>(await this.callApi(params, req, runtime), new $_model.GetAirflowResponse({}));
  }

  /**
   * Queries the details of an Airflow instance.
   * 
   * @param request - GetAirflowRequest
   * @returns GetAirflowResponse
   */
  async getAirflow(request: $_model.GetAirflowRequest): Promise<$_model.GetAirflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getAirflowWithOptions(request, runtime);
  }

  /**
   * Retrieves chat content from a specific checkpoint by specifying the session ID and AgentId.
   * 
   * @remarks
   * ## Request Description
   * - The response is returned as an SSE stream, where each event follows the `SSEEvent` schema and contains meta-information such as the message level.
   * - The `content` field in each SSE event may carry actual message text or a JSON object, depending on the value of `content_type`.
   * 
   * @param request - GetChatContentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetChatContentResponse
   */
  async *getChatContentWithSSE(request: $_model.GetChatContentRequest, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.GetChatContentResponse, any, unknown> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentId)) {
      query["AgentId"] = request.agentId;
    }

    if (!$dara.isNull(request.checkpoint)) {
      query["Checkpoint"] = request.checkpoint;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetChatContent",
      version: "2025-04-14",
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
        yield $dara.cast<$_model.GetChatContentResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.GetChatContentResponse({}));
      }

    }
  }

  /**
   * Retrieves chat content from a specific checkpoint by specifying the session ID and AgentId.
   * 
   * @remarks
   * ## Request Description
   * - The response is returned as an SSE stream, where each event follows the `SSEEvent` schema and contains meta-information such as the message level.
   * - The `content` field in each SSE event may carry actual message text or a JSON object, depending on the value of `content_type`.
   * 
   * @param request - GetChatContentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetChatContentResponse
   */
  async getChatContentWithOptions(request: $_model.GetChatContentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetChatContentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentId)) {
      query["AgentId"] = request.agentId;
    }

    if (!$dara.isNull(request.checkpoint)) {
      query["Checkpoint"] = request.checkpoint;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetChatContent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetChatContentResponse>(await this.callApi(params, req, runtime), new $_model.GetChatContentResponse({}));
  }

  /**
   * Retrieves chat content from a specific checkpoint by specifying the session ID and AgentId.
   * 
   * @remarks
   * ## Request Description
   * - The response is returned as an SSE stream, where each event follows the `SSEEvent` schema and contains meta-information such as the message level.
   * - The `content` field in each SSE event may carry actual message text or a JSON object, depending on the value of `content_type`.
   * 
   * @param request - GetChatContentRequest
   * @returns GetChatContentResponse
   */
  async getChatContent(request: $_model.GetChatContentRequest): Promise<$_model.GetChatContentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getChatContentWithOptions(request, runtime);
  }

  /**
   * Queries the details of an MCP Server by its ID, including the workspace, network, connection method, and running status.
   * 
   * @param request - GetDataAgentMcpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAgentMcpResponse
   */
  async getDataAgentMcpWithOptions(request: $_model.GetDataAgentMcpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAgentMcpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mcpServerId)) {
      query["McpServerId"] = request.mcpServerId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAgentMcp",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAgentMcpResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAgentMcpResponse({}));
  }

  /**
   * Queries the details of an MCP Server by its ID, including the workspace, network, connection method, and running status.
   * 
   * @param request - GetDataAgentMcpRequest
   * @returns GetDataAgentMcpResponse
   */
  async getDataAgentMcp(request: $_model.GetDataAgentMcpRequest): Promise<$_model.GetDataAgentMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAgentMcpWithOptions(request, runtime);
  }

  /**
   * Retrieves information about a RAM user that belongs to an Alibaba Cloud account.
   * 
   * @param request - GetDataAgentSubAccountInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAgentSubAccountInfoResponse
   */
  async getDataAgentSubAccountInfoWithOptions(request: $_model.GetDataAgentSubAccountInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAgentSubAccountInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.subAccountId)) {
      query["SubAccountId"] = request.subAccountId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAgentSubAccountInfo",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAgentSubAccountInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAgentSubAccountInfoResponse({}));
  }

  /**
   * Retrieves information about a RAM user that belongs to an Alibaba Cloud account.
   * 
   * @param request - GetDataAgentSubAccountInfoRequest
   * @returns GetDataAgentSubAccountInfoResponse
   */
  async getDataAgentSubAccountInfo(request: $_model.GetDataAgentSubAccountInfoRequest): Promise<$_model.GetDataAgentSubAccountInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAgentSubAccountInfoWithOptions(request, runtime);
  }

  /**
   * Queries the model usage summary of DataAgent analysis tasks within a specified time range, including the number of models used, total number of calls, total tokens consumed, and peak TPM.
   * 
   * @remarks
   * Queries the model usage summary data of DataAgent analysis tasks within a specified time range, including the number of models used, total number of model calls, total tokens consumed, and peak TPM. This data is used to analyze and monitor the model resource consumption of DataAgent analysis tasks.
   * 
   * @param tmpReq - GetDataAgentTaskModelUsageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAgentTaskModelUsageResponse
   */
  async getDataAgentTaskModelUsageWithOptions(tmpReq: $_model.GetDataAgentTaskModelUsageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAgentTaskModelUsageResponse> {
    tmpReq.validate();
    let request = new $_model.GetDataAgentTaskModelUsageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.payLevel)) {
      query["PayLevel"] = request.payLevel;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAgentTaskModelUsage",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAgentTaskModelUsageResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAgentTaskModelUsageResponse({}));
  }

  /**
   * Queries the model usage summary of DataAgent analysis tasks within a specified time range, including the number of models used, total number of calls, total tokens consumed, and peak TPM.
   * 
   * @remarks
   * Queries the model usage summary data of DataAgent analysis tasks within a specified time range, including the number of models used, total number of model calls, total tokens consumed, and peak TPM. This data is used to analyze and monitor the model resource consumption of DataAgent analysis tasks.
   * 
   * @param request - GetDataAgentTaskModelUsageRequest
   * @returns GetDataAgentTaskModelUsageResponse
   */
  async getDataAgentTaskModelUsage(request: $_model.GetDataAgentTaskModelUsageRequest): Promise<$_model.GetDataAgentTaskModelUsageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAgentTaskModelUsageWithOptions(request, runtime);
  }

  /**
   * Queries the time-series metrics of tokens per minute (TPM) for DataAgent analytical task model usage within a specified time range, and returns the token consumption at each time point at a minute-level granularity.
   * 
   * @remarks
   * Queries the time-series metrics of tokens per minute (TPM) for DataAgent analytical task model usage within a specified time range, and returns the number of tokens consumed in each statistical interval at a minute-level granularity to analyze the trend of model usage over time.
   * 
   * @param tmpReq - GetDataAgentTaskModelUsageMetricsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAgentTaskModelUsageMetricsResponse
   */
  async getDataAgentTaskModelUsageMetricsWithOptions(tmpReq: $_model.GetDataAgentTaskModelUsageMetricsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAgentTaskModelUsageMetricsResponse> {
    tmpReq.validate();
    let request = new $_model.GetDataAgentTaskModelUsageMetricsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.instanceIds)) {
      request.instanceIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.instanceIds, "InstanceIds", "json");
    }

    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceIdsShrink)) {
      query["InstanceIds"] = request.instanceIdsShrink;
    }

    if (!$dara.isNull(request.payLevel)) {
      query["PayLevel"] = request.payLevel;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAgentTaskModelUsageMetrics",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAgentTaskModelUsageMetricsResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAgentTaskModelUsageMetricsResponse({}));
  }

  /**
   * Queries the time-series metrics of tokens per minute (TPM) for DataAgent analytical task model usage within a specified time range, and returns the token consumption at each time point at a minute-level granularity.
   * 
   * @remarks
   * Queries the time-series metrics of tokens per minute (TPM) for DataAgent analytical task model usage within a specified time range, and returns the number of tokens consumed in each statistical interval at a minute-level granularity to analyze the trend of model usage over time.
   * 
   * @param request - GetDataAgentTaskModelUsageMetricsRequest
   * @returns GetDataAgentTaskModelUsageMetricsResponse
   */
  async getDataAgentTaskModelUsageMetrics(request: $_model.GetDataAgentTaskModelUsageMetricsRequest): Promise<$_model.GetDataAgentTaskModelUsageMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAgentTaskModelUsageMetricsWithOptions(request, runtime);
  }

  /**
   * Calls the GetDataAgentThemeUploadSignature operation to obtain OSS direct upload credentials for uploading a DataAgent theme file. After obtaining the credentials, use the PostObject method to upload the theme file directly to OSS. After the upload is complete, call the CreateDataAgentTheme operation with the returned ThemeId to complete theme creation.
   * For more information, see https://www.alibabacloud.com/help/en/oss/user-guide/client-direct-transmission/.
   * 
   * @param request - GetDataAgentThemeUploadSignatureRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAgentThemeUploadSignatureResponse
   */
  async getDataAgentThemeUploadSignatureWithOptions(request: $_model.GetDataAgentThemeUploadSignatureRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAgentThemeUploadSignatureResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.themeId)) {
      query["ThemeId"] = request.themeId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAgentThemeUploadSignature",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAgentThemeUploadSignatureResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAgentThemeUploadSignatureResponse({}));
  }

  /**
   * Calls the GetDataAgentThemeUploadSignature operation to obtain OSS direct upload credentials for uploading a DataAgent theme file. After obtaining the credentials, use the PostObject method to upload the theme file directly to OSS. After the upload is complete, call the CreateDataAgentTheme operation with the returned ThemeId to complete theme creation.
   * For more information, see https://www.alibabacloud.com/help/en/oss/user-guide/client-direct-transmission/.
   * 
   * @param request - GetDataAgentThemeUploadSignatureRequest
   * @returns GetDataAgentThemeUploadSignatureResponse
   */
  async getDataAgentThemeUploadSignature(request: $_model.GetDataAgentThemeUploadSignatureRequest): Promise<$_model.GetDataAgentThemeUploadSignatureResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAgentThemeUploadSignatureWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a collaborative workspace.
   * 
   * @param request - GetDataAgentWorkspaceInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataAgentWorkspaceInfoResponse
   */
  async getDataAgentWorkspaceInfoWithOptions(request: $_model.GetDataAgentWorkspaceInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataAgentWorkspaceInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataAgentWorkspaceInfo",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataAgentWorkspaceInfoResponse>(await this.callApi(params, req, runtime), new $_model.GetDataAgentWorkspaceInfoResponse({}));
  }

  /**
   * Retrieves the details of a collaborative workspace.
   * 
   * @param request - GetDataAgentWorkspaceInfoRequest
   * @returns GetDataAgentWorkspaceInfoResponse
   */
  async getDataAgentWorkspaceInfo(request: $_model.GetDataAgentWorkspaceInfoRequest): Promise<$_model.GetDataAgentWorkspaceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getDataAgentWorkspaceInfoWithOptions(request, runtime);
  }

  /**
   * Queries the connectivity and tool list results of an MCP server based on the session ID returned when the detection was started.
   * 
   * @param request - GetListMcpServerToolsResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetListMcpServerToolsResultResponse
   */
  async getListMcpServerToolsResultWithOptions(request: $_model.GetListMcpServerToolsResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetListMcpServerToolsResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.mcpServerUuid)) {
      query["McpServerUuid"] = request.mcpServerUuid;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetListMcpServerToolsResult",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetListMcpServerToolsResultResponse>(await this.callApi(params, req, runtime), new $_model.GetListMcpServerToolsResultResponse({}));
  }

  /**
   * Queries the connectivity and tool list results of an MCP server based on the session ID returned when the detection was started.
   * 
   * @param request - GetListMcpServerToolsResultRequest
   * @returns GetListMcpServerToolsResultResponse
   */
  async getListMcpServerToolsResult(request: $_model.GetListMcpServerToolsResultRequest): Promise<$_model.GetListMcpServerToolsResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getListMcpServerToolsResultWithOptions(request, runtime);
  }

  /**
   * Retrieves the OAuth authorization URL required for the current user to bind a Lark account. After the user completes the authorization, the system automatically binds their Lark account.
   * 
   * @param request - GetMyAgenticNotificationChannelAuthorizeUrlRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMyAgenticNotificationChannelAuthorizeUrlResponse
   */
  async getMyAgenticNotificationChannelAuthorizeUrlWithOptions(request: $_model.GetMyAgenticNotificationChannelAuthorizeUrlRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetMyAgenticNotificationChannelAuthorizeUrlResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channel)) {
      query["Channel"] = request.channel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMyAgenticNotificationChannelAuthorizeUrl",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMyAgenticNotificationChannelAuthorizeUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetMyAgenticNotificationChannelAuthorizeUrlResponse({}));
  }

  /**
   * Retrieves the OAuth authorization URL required for the current user to bind a Lark account. After the user completes the authorization, the system automatically binds their Lark account.
   * 
   * @param request - GetMyAgenticNotificationChannelAuthorizeUrlRequest
   * @returns GetMyAgenticNotificationChannelAuthorizeUrlResponse
   */
  async getMyAgenticNotificationChannelAuthorizeUrl(request: $_model.GetMyAgenticNotificationChannelAuthorizeUrlRequest): Promise<$_model.GetMyAgenticNotificationChannelAuthorizeUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getMyAgenticNotificationChannelAuthorizeUrlWithOptions(request, runtime);
  }

  /**
   * Submits a task to schedule and run a Notebook file.
   * 
   * @param request - GetNotebookAndSubmitTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNotebookAndSubmitTaskResponse
   */
  async getNotebookAndSubmitTaskWithOptions(request: $_model.GetNotebookAndSubmitTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNotebookAndSubmitTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.params)) {
      body["Params"] = request.params;
    }

    if (!$dara.isNull(request.path)) {
      body["Path"] = request.path;
    }

    if (!$dara.isNull(request.retry)) {
      body["Retry"] = request.retry;
    }

    if (!$dara.isNull(request.sessionId)) {
      body["SessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNotebookAndSubmitTask",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNotebookAndSubmitTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetNotebookAndSubmitTaskResponse({}));
  }

  /**
   * Submits a task to schedule and run a Notebook file.
   * 
   * @param request - GetNotebookAndSubmitTaskRequest
   * @returns GetNotebookAndSubmitTaskResponse
   */
  async getNotebookAndSubmitTask(request: $_model.GetNotebookAndSubmitTaskRequest): Promise<$_model.GetNotebookAndSubmitTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNotebookAndSubmitTaskWithOptions(request, runtime);
  }

  /**
   * Retrieves the execution status of a Notebook task.
   * 
   * @param request - GetNotebookTaskStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNotebookTaskStatusResponse
   */
  async getNotebookTaskStatusWithOptions(request: $_model.GetNotebookTaskStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetNotebookTaskStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNotebookTaskStatus",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNotebookTaskStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetNotebookTaskStatusResponse({}));
  }

  /**
   * Retrieves the execution status of a Notebook task.
   * 
   * @param request - GetNotebookTaskStatusRequest
   * @returns GetNotebookTaskStatusResponse
   */
  async getNotebookTaskStatus(request: $_model.GetNotebookTaskStatusRequest): Promise<$_model.GetNotebookTaskStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getNotebookTaskStatusWithOptions(request, runtime);
  }

  /**
   * Retrieves the Ossie model of onemeta 3.0.
   * 
   * @param request - GetOneMetaOssieModelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOneMetaOssieModelResponse
   */
  async getOneMetaOssieModelWithOptions(request: $_model.GetOneMetaOssieModelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetOneMetaOssieModelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.docFormat)) {
      body["DocFormat"] = request.docFormat;
    }

    if (!$dara.isNull(request.knowledgeUuid)) {
      body["KnowledgeUuid"] = request.knowledgeUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOneMetaOssieModel",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOneMetaOssieModelResponse>(await this.callApi(params, req, runtime), new $_model.GetOneMetaOssieModelResponse({}));
  }

  /**
   * Retrieves the Ossie model of onemeta 3.0.
   * 
   * @param request - GetOneMetaOssieModelRequest
   * @returns GetOneMetaOssieModelResponse
   */
  async getOneMetaOssieModel(request: $_model.GetOneMetaOssieModelRequest): Promise<$_model.GetOneMetaOssieModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getOneMetaOssieModelWithOptions(request, runtime);
  }

  /**
   * Queries the operation logs of the SQL window.
   * 
   * @remarks
   * When you call this operation, the service endpoint must match the region where the instance resides. Otherwise, the complete SQL window operation logs cannot be retrieved.
   * 
   * @param request - GetSqlConsoleOperationLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSqlConsoleOperationLogResponse
   */
  async getSqlConsoleOperationLogWithOptions(request: $_model.GetSqlConsoleOperationLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSqlConsoleOperationLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.schema)) {
      query["Schema"] = request.schema;
    }

    if (!$dara.isNull(request.sqlType)) {
      query["SqlType"] = request.sqlType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSqlConsoleOperationLog",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSqlConsoleOperationLogResponse>(await this.callApi(params, req, runtime), new $_model.GetSqlConsoleOperationLogResponse({}));
  }

  /**
   * Queries the operation logs of the SQL window.
   * 
   * @remarks
   * When you call this operation, the service endpoint must match the region where the instance resides. Otherwise, the complete SQL window operation logs cannot be retrieved.
   * 
   * @param request - GetSqlConsoleOperationLogRequest
   * @returns GetSqlConsoleOperationLogResponse
   */
  async getSqlConsoleOperationLog(request: $_model.GetSqlConsoleOperationLogRequest): Promise<$_model.GetSqlConsoleOperationLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSqlConsoleOperationLogWithOptions(request, runtime);
  }

  /**
   * Reads the content of a code file in the workspace and returns the file content along with mtime (in the header).
   * 
   * @remarks
   * Obtains the resource configuration limit information and the instance purchase status of the workspace.
   * 
   * @param request - GetWorkspaceCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceCodeResponse
   */
  async getWorkspaceCodeWithOptions(request: $_model.GetWorkspaceCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.iac)) {
      query["Iac"] = request.iac;
    }

    if (!$dara.isNull(request.path)) {
      query["Path"] = request.path;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspaceCode",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceCodeResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceCodeResponse({}));
  }

  /**
   * Reads the content of a code file in the workspace and returns the file content along with mtime (in the header).
   * 
   * @remarks
   * Obtains the resource configuration limit information and the instance purchase status of the workspace.
   * 
   * @param request - GetWorkspaceCodeRequest
   * @returns GetWorkspaceCodeResponse
   */
  async getWorkspaceCode(request: $_model.GetWorkspaceCodeRequest): Promise<$_model.GetWorkspaceCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWorkspaceCodeWithOptions(request, runtime);
  }

  /**
   * Retrieves the deployment configuration of a workspace.
   * 
   * @remarks
   * This operation retrieves the deployment configuration of a workspace. The configuration includes details such as repository and branch information, and directories to exclude.
   * 
   * @param request - GetWorkspaceCodePublishSettingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceCodePublishSettingResponse
   */
  async getWorkspaceCodePublishSettingWithOptions(request: $_model.GetWorkspaceCodePublishSettingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceCodePublishSettingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspaceCodePublishSetting",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceCodePublishSettingResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceCodePublishSettingResponse({}));
  }

  /**
   * Retrieves the deployment configuration of a workspace.
   * 
   * @remarks
   * This operation retrieves the deployment configuration of a workspace. The configuration includes details such as repository and branch information, and directories to exclude.
   * 
   * @param request - GetWorkspaceCodePublishSettingRequest
   * @returns GetWorkspaceCodePublishSettingResponse
   */
  async getWorkspaceCodePublishSetting(request: $_model.GetWorkspaceCodePublishSettingRequest): Promise<$_model.GetWorkspaceCodePublishSettingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWorkspaceCodePublishSettingWithOptions(request, runtime);
  }

  /**
   * Returns the quota for a workspace.
   * 
   * @remarks
   * Retrieves the resource quotas and instance status for a workspace.
   * 
   * @param request - GetWorkspaceQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceQuotaResponse
   */
  async getWorkspaceQuotaWithOptions(request: $_model.GetWorkspaceQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceQuotaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspaceQuota",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceQuotaResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceQuotaResponse({}));
  }

  /**
   * Returns the quota for a workspace.
   * 
   * @remarks
   * Retrieves the resource quotas and instance status for a workspace.
   * 
   * @param request - GetWorkspaceQuotaRequest
   * @returns GetWorkspaceQuotaResponse
   */
  async getWorkspaceQuota(request: $_model.GetWorkspaceQuotaRequest): Promise<$_model.GetWorkspaceQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getWorkspaceQuotaWithOptions(request, runtime);
  }

  /**
   * Creates an SQL template.
   * 
   * @param request - ImportOneMetaOssieModelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportOneMetaOssieModelResponse
   */
  async importOneMetaOssieModelWithOptions(request: $_model.ImportOneMetaOssieModelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportOneMetaOssieModelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.docFormat)) {
      query["DocFormat"] = request.docFormat;
    }

    if (!$dara.isNull(request.document)) {
      query["Document"] = request.document;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportOneMetaOssieModel",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportOneMetaOssieModelResponse>(await this.callApi(params, req, runtime), new $_model.ImportOneMetaOssieModelResponse({}));
  }

  /**
   * Creates an SQL template.
   * 
   * @param request - ImportOneMetaOssieModelRequest
   * @returns ImportOneMetaOssieModelResponse
   */
  async importOneMetaOssieModel(request: $_model.ImportOneMetaOssieModelRequest): Promise<$_model.ImportOneMetaOssieModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importOneMetaOssieModelWithOptions(request, runtime);
  }

  /**
   * Installs all currently available system MCP services for a specified Data Agent workspace.
   * 
   * @param request - InitWorkspaceSystemMcpServerRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitWorkspaceSystemMcpServerResponse
   */
  async initWorkspaceSystemMcpServerWithOptions(request: $_model.InitWorkspaceSystemMcpServerRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InitWorkspaceSystemMcpServerResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitWorkspaceSystemMcpServer",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitWorkspaceSystemMcpServerResponse>(await this.callApi(params, req, runtime), new $_model.InitWorkspaceSystemMcpServerResponse({}));
  }

  /**
   * Installs all currently available system MCP services for a specified Data Agent workspace.
   * 
   * @param request - InitWorkspaceSystemMcpServerRequest
   * @returns InitWorkspaceSystemMcpServerResponse
   */
  async initWorkspaceSystemMcpServer(request: $_model.InitWorkspaceSystemMcpServerRequest): Promise<$_model.InitWorkspaceSystemMcpServerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.initWorkspaceSystemMcpServerWithOptions(request, runtime);
  }

  /**
   * Imports an MCP into DataAgent.
   * 
   * @remarks
   * Imports an MCP into DataAgent.
   * 
   * @param request - InstallDataAgentMcpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallDataAgentMcpResponse
   */
  async installDataAgentMcpWithOptions(request: $_model.InstallDataAgentMcpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InstallDataAgentMcpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.endpoint)) {
      query["Endpoint"] = request.endpoint;
    }

    if (!$dara.isNull(request.fromJson)) {
      query["FromJson"] = request.fromJson;
    }

    if (!$dara.isNull(request.headers)) {
      query["Headers"] = request.headers;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.needUidInHeader)) {
      query["NeedUidInHeader"] = request.needUidInHeader;
    }

    if (!$dara.isNull(request.netType)) {
      query["NetType"] = request.netType;
    }

    if (!$dara.isNull(request.transportType)) {
      query["TransportType"] = request.transportType;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["VpcId"] = request.vpcId;
    }

    if (!$dara.isNull(request.vswId)) {
      query["VswId"] = request.vswId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallDataAgentMcp",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallDataAgentMcpResponse>(await this.callApi(params, req, runtime), new $_model.InstallDataAgentMcpResponse({}));
  }

  /**
   * Imports an MCP into DataAgent.
   * 
   * @remarks
   * Imports an MCP into DataAgent.
   * 
   * @param request - InstallDataAgentMcpRequest
   * @returns InstallDataAgentMcpResponse
   */
  async installDataAgentMcp(request: $_model.InstallDataAgentMcpRequest): Promise<$_model.InstallDataAgentMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.installDataAgentMcpWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on the catalogs in Agentic DMS. You can filter the results by catalog type and name prefix.
   * 
   * @param request - ListAgenticCatalogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticCatalogResponse
   */
  async listAgenticCatalogWithOptions(request: $_model.ListAgenticCatalogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticCatalogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogType)) {
      query["CatalogType"] = request.catalogType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticCatalog",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticCatalogResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticCatalogResponse({}));
  }

  /**
   * Performs a paging query on the catalogs in Agentic DMS. You can filter the results by catalog type and name prefix.
   * 
   * @param request - ListAgenticCatalogRequest
   * @returns ListAgenticCatalogResponse
   */
  async listAgenticCatalog(request: $_model.ListAgenticCatalogRequest): Promise<$_model.ListAgenticCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticCatalogWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the data sources of the current account by using paging.
   * 
   * @remarks
   * You can filter data sources by type, status, endpoint, port, source, and connection target name. You can also perform a fuzzy search by name or endpoint. If multiple filter conditions are specified, the intersection of the conditions is used.
   * 
   * @param request - ListAgenticDataSourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticDataSourcesResponse
   */
  async listAgenticDataSourcesWithOptions(request: $_model.ListAgenticDataSourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticDataSourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dbType)) {
      query["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.host)) {
      query["Host"] = request.host;
    }

    if (!$dara.isNull(request.instanceSource)) {
      query["InstanceSource"] = request.instanceSource;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.schema)) {
      query["Schema"] = request.schema;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticDataSources",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticDataSourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticDataSourcesResponse({}));
  }

  /**
   * Performs a paged query on the data sources of the current account by using paging.
   * 
   * @remarks
   * You can filter data sources by type, status, endpoint, port, source, and connection target name. You can also perform a fuzzy search by name or endpoint. If multiple filter conditions are specified, the intersection of the conditions is used.
   * 
   * @param request - ListAgenticDataSourcesRequest
   * @returns ListAgenticDataSourcesResponse
   */
  async listAgenticDataSources(request: $_model.ListAgenticDataSourcesRequest): Promise<$_model.ListAgenticDataSourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticDataSourcesWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to list databases in a specified catalog. You can filter the results by name prefix and specify the sorting method.
   * 
   * @param request - ListAgenticDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticDatabaseResponse
   */
  async listAgenticDatabaseWithOptions(request: $_model.ListAgenticDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticDatabaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.sortFieldName)) {
      query["SortFieldName"] = request.sortFieldName;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["SortOrder"] = request.sortOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticDatabase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticDatabaseResponse({}));
  }

  /**
   * Performs a paging query to list databases in a specified catalog. You can filter the results by name prefix and specify the sorting method.
   * 
   * @param request - ListAgenticDatabaseRequest
   * @returns ListAgenticDatabaseResponse
   */
  async listAgenticDatabase(request: $_model.ListAgenticDatabaseRequest): Promise<$_model.ListAgenticDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticDatabaseWithOptions(request, runtime);
  }

  /**
   * Queries the SQL execution history within the current tenant and returns the results in descending order of execution start time. Only AGENT_QUERY and WORKFLOW_QUERY are included.
   * 
   * @param request - ListAgenticGlobalSqlExecutionHistoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticGlobalSqlExecutionHistoriesResponse
   */
  async listAgenticGlobalSqlExecutionHistoriesWithOptions(request: $_model.ListAgenticGlobalSqlExecutionHistoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticGlobalSqlExecutionHistoriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.actorId)) {
      query["ActorId"] = request.actorId;
    }

    if (!$dara.isNull(request.actorName)) {
      query["ActorName"] = request.actorName;
    }

    if (!$dara.isNull(request.actorType)) {
      query["ActorType"] = request.actorType;
    }

    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.protectedObjectInvolved)) {
      query["ProtectedObjectInvolved"] = request.protectedObjectInvolved;
    }

    if (!$dara.isNull(request.scenario)) {
      query["Scenario"] = request.scenario;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    if (!$dara.isNull(request.sqlKeyword)) {
      query["SqlKeyword"] = request.sqlKeyword;
    }

    if (!$dara.isNull(request.sqlType)) {
      query["SqlType"] = request.sqlType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticGlobalSqlExecutionHistories",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticGlobalSqlExecutionHistoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticGlobalSqlExecutionHistoriesResponse({}));
  }

  /**
   * Queries the SQL execution history within the current tenant and returns the results in descending order of execution start time. Only AGENT_QUERY and WORKFLOW_QUERY are included.
   * 
   * @param request - ListAgenticGlobalSqlExecutionHistoriesRequest
   * @returns ListAgenticGlobalSqlExecutionHistoriesResponse
   */
  async listAgenticGlobalSqlExecutionHistories(request: $_model.ListAgenticGlobalSqlExecutionHistoriesRequest): Promise<$_model.ListAgenticGlobalSqlExecutionHistoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticGlobalSqlExecutionHistoriesWithOptions(request, runtime);
  }

  /**
   * Queries the user security policy of the current Alibaba Cloud account by using paging and returns the enabled system default security policy.
   * 
   * @remarks
   * This operation returns the enabled system default policies and the user policies of the current Alibaba Cloud account.
   * - System default policies are placed at the beginning of the list. Only policies in the ON (enabled) state are returned, and they are not filtered by PolicyStatus or IncludeArchived.
   * - Page and Size are used to paginate user policies. Each call also returns up to Size enabled system default policies. Therefore, the number of entries in Data may be greater than Size, and the same system default policies may be repeatedly returned during pagination.
   * - TotalCount is the sum of the number of all enabled system default policies and the number of user policies that meet the filter conditions.
   * - You can use Readonly to distinguish between the two types of policies: true indicates a system default policy, and false indicates a user policy.
   * 
   * @param request - ListAgenticSecurityPoliciesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticSecurityPoliciesResponse
   */
  async listAgenticSecurityPoliciesWithOptions(request: $_model.ListAgenticSecurityPoliciesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticSecurityPoliciesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.includeArchived)) {
      query["IncludeArchived"] = request.includeArchived;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.policyStatus)) {
      query["PolicyStatus"] = request.policyStatus;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticSecurityPolicies",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticSecurityPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticSecurityPoliciesResponse({}));
  }

  /**
   * Queries the user security policy of the current Alibaba Cloud account by using paging and returns the enabled system default security policy.
   * 
   * @remarks
   * This operation returns the enabled system default policies and the user policies of the current Alibaba Cloud account.
   * - System default policies are placed at the beginning of the list. Only policies in the ON (enabled) state are returned, and they are not filtered by PolicyStatus or IncludeArchived.
   * - Page and Size are used to paginate user policies. Each call also returns up to Size enabled system default policies. Therefore, the number of entries in Data may be greater than Size, and the same system default policies may be repeatedly returned during pagination.
   * - TotalCount is the sum of the number of all enabled system default policies and the number of user policies that meet the filter conditions.
   * - You can use Readonly to distinguish between the two types of policies: true indicates a system default policy, and false indicates a user policy.
   * 
   * @param request - ListAgenticSecurityPoliciesRequest
   * @returns ListAgenticSecurityPoliciesResponse
   */
  async listAgenticSecurityPolicies(request: $_model.ListAgenticSecurityPoliciesRequest): Promise<$_model.ListAgenticSecurityPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticSecurityPoliciesWithOptions(request, runtime);
  }

  /**
   * Queries the SQL execution history visible to the current caller, sorted in descending order by execution start time. Only includes AGENT_QUERY and WORKFLOW_QUERY.
   * 
   * @param request - ListAgenticSqlExecutionHistoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticSqlExecutionHistoriesResponse
   */
  async listAgenticSqlExecutionHistoriesWithOptions(request: $_model.ListAgenticSqlExecutionHistoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticSqlExecutionHistoriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.actorId)) {
      query["ActorId"] = request.actorId;
    }

    if (!$dara.isNull(request.actorName)) {
      query["ActorName"] = request.actorName;
    }

    if (!$dara.isNull(request.actorType)) {
      query["ActorType"] = request.actorType;
    }

    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.protectedObjectInvolved)) {
      query["ProtectedObjectInvolved"] = request.protectedObjectInvolved;
    }

    if (!$dara.isNull(request.scenario)) {
      query["Scenario"] = request.scenario;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    if (!$dara.isNull(request.sqlKeyword)) {
      query["SqlKeyword"] = request.sqlKeyword;
    }

    if (!$dara.isNull(request.sqlType)) {
      query["SqlType"] = request.sqlType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticSqlExecutionHistories",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticSqlExecutionHistoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticSqlExecutionHistoriesResponse({}));
  }

  /**
   * Queries the SQL execution history visible to the current caller, sorted in descending order by execution start time. Only includes AGENT_QUERY and WORKFLOW_QUERY.
   * 
   * @param request - ListAgenticSqlExecutionHistoriesRequest
   * @returns ListAgenticSqlExecutionHistoriesResponse
   */
  async listAgenticSqlExecutionHistories(request: $_model.ListAgenticSqlExecutionHistoriesRequest): Promise<$_model.ListAgenticSqlExecutionHistoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticSqlExecutionHistoriesWithOptions(request, runtime);
  }

  /**
   * Queries the basic information and engine metadata of tables in a specified database by using paging. You can filter the results by keyword and table type, and specify the sorting method.
   * 
   * @param request - ListAgenticTableBaseInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAgenticTableBaseInfoResponse
   */
  async listAgenticTableBaseInfoWithOptions(request: $_model.ListAgenticTableBaseInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAgenticTableBaseInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.sortFieldName)) {
      query["SortFieldName"] = request.sortFieldName;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["SortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.tableType)) {
      query["TableType"] = request.tableType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAgenticTableBaseInfo",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAgenticTableBaseInfoResponse>(await this.callApi(params, req, runtime), new $_model.ListAgenticTableBaseInfoResponse({}));
  }

  /**
   * Queries the basic information and engine metadata of tables in a specified database by using paging. You can filter the results by keyword and table type, and specify the sorting method.
   * 
   * @param request - ListAgenticTableBaseInfoRequest
   * @returns ListAgenticTableBaseInfoResponse
   */
  async listAgenticTableBaseInfo(request: $_model.ListAgenticTableBaseInfoRequest): Promise<$_model.ListAgenticTableBaseInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAgenticTableBaseInfoWithOptions(request, runtime);
  }

  /**
   * Lists the available Airflow versions.
   * 
   * @remarks
   * Lists the available Airflow versions.
   * 
   * @param request - ListAirflowVersionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAirflowVersionsResponse
   */
  async listAirflowVersionsWithOptions(request: $_model.ListAirflowVersionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAirflowVersionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAirflowVersions",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAirflowVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAirflowVersionsResponse({}));
  }

  /**
   * Lists the available Airflow versions.
   * 
   * @remarks
   * Lists the available Airflow versions.
   * 
   * @param request - ListAirflowVersionsRequest
   * @returns ListAirflowVersionsResponse
   */
  async listAirflowVersions(request: $_model.ListAirflowVersionsRequest): Promise<$_model.ListAirflowVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAirflowVersionsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of Airflow instances in a workspace.
   * 
   * @param request - ListAirflowsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAirflowsResponse
   */
  async listAirflowsWithOptions(request: $_model.ListAirflowsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAirflowsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.skip)) {
      query["Skip"] = request.skip;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAirflows",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAirflowsResponse>(await this.callApi(params, req, runtime), new $_model.ListAirflowsResponse({}));
  }

  /**
   * Retrieves a list of Airflow instances in a workspace.
   * 
   * @param request - ListAirflowsRequest
   * @returns ListAirflowsResponse
   */
  async listAirflows(request: $_model.ListAirflowsRequest): Promise<$_model.ListAirflowsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAirflowsWithOptions(request, runtime);
  }

  /**
   * ListCustomAgent retrieves all custom agents in personal and workspace spaces
   * 
   * @param request - ListCustomAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomAgentResponse
   */
  async listCustomAgentWithOptions(request: $_model.ListCustomAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryAllReleased)) {
      query["QueryAllReleased"] = request.queryAllReleased;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomAgentResponse({}));
  }

  /**
   * ListCustomAgent retrieves all custom agents in personal and workspace spaces
   * 
   * @param request - ListCustomAgentRequest
   * @returns ListCustomAgentResponse
   */
  async listCustomAgent(request: $_model.ListCustomAgentRequest): Promise<$_model.ListCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCustomAgentWithOptions(request, runtime);
  }

  /**
   * ListCustomAgentMonitorSessions - Retrieves the list of monitoring sessions for custom agents.
   * 
   * @param request - ListCustomAgentMonitorSessionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomAgentMonitorSessionsResponse
   */
  async listCustomAgentMonitorSessionsWithOptions(request: $_model.ListCustomAgentMonitorSessionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomAgentMonitorSessionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryType)) {
      query["QueryType"] = request.queryType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomAgentMonitorSessions",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomAgentMonitorSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomAgentMonitorSessionsResponse({}));
  }

  /**
   * ListCustomAgentMonitorSessions - Retrieves the list of monitoring sessions for custom agents.
   * 
   * @param request - ListCustomAgentMonitorSessionsRequest
   * @returns ListCustomAgentMonitorSessionsResponse
   */
  async listCustomAgentMonitorSessions(request: $_model.ListCustomAgentMonitorSessionsRequest): Promise<$_model.ListCustomAgentMonitorSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCustomAgentMonitorSessionsWithOptions(request, runtime);
  }

  /**
   * Lists the accuracy test configuration items that meet the specified conditions.
   * 
   * @remarks
   * Lists the accuracy test configuration items that meet the specified conditions.
   * 
   * @param request - ListDataAgentAccuracyTestInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentAccuracyTestInstancesResponse
   */
  async listDataAgentAccuracyTestInstancesWithOptions(request: $_model.ListDataAgentAccuracyTestInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentAccuracyTestInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestInsId)) {
      query["AccuracyTestInsId"] = request.accuracyTestInsId;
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

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentAccuracyTestInstances",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentAccuracyTestInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentAccuracyTestInstancesResponse({}));
  }

  /**
   * Lists the accuracy test configuration items that meet the specified conditions.
   * 
   * @remarks
   * Lists the accuracy test configuration items that meet the specified conditions.
   * 
   * @param request - ListDataAgentAccuracyTestInstancesRequest
   * @returns ListDataAgentAccuracyTestInstancesResponse
   */
  async listDataAgentAccuracyTestInstances(request: $_model.ListDataAgentAccuracyTestInstancesRequest): Promise<$_model.ListDataAgentAccuracyTestInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentAccuracyTestInstancesWithOptions(request, runtime);
  }

  /**
   * Retrieves the execution results of a self-test task.
   * 
   * @remarks
   * Retrieves the execution results of a self-test task.
   * 
   * @param request - ListDataAgentAccuracyTestResultsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentAccuracyTestResultsResponse
   */
  async listDataAgentAccuracyTestResultsWithOptions(request: $_model.ListDataAgentAccuracyTestResultsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentAccuracyTestResultsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestInsId)) {
      query["AccuracyTestInsId"] = request.accuracyTestInsId;
    }

    if (!$dara.isNull(request.accuracyTestResultId)) {
      query["AccuracyTestResultId"] = request.accuracyTestResultId;
    }

    if (!$dara.isNull(request.accuracyTestSubtaskId)) {
      query["AccuracyTestSubtaskId"] = request.accuracyTestSubtaskId;
    }

    if (!$dara.isNull(request.accuracyTestTaskId)) {
      query["AccuracyTestTaskId"] = request.accuracyTestTaskId;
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

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentAccuracyTestResults",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentAccuracyTestResultsResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentAccuracyTestResultsResponse({}));
  }

  /**
   * Retrieves the execution results of a self-test task.
   * 
   * @remarks
   * Retrieves the execution results of a self-test task.
   * 
   * @param request - ListDataAgentAccuracyTestResultsRequest
   * @returns ListDataAgentAccuracyTestResultsResponse
   */
  async listDataAgentAccuracyTestResults(request: $_model.ListDataAgentAccuracyTestResultsRequest): Promise<$_model.ListDataAgentAccuracyTestResultsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentAccuracyTestResultsWithOptions(request, runtime);
  }

  /**
   * Queries the running status of accuracy test nodes by using paging.
   * 
   * @remarks
   * Queries the running status of self-test nodes by using paging. If AccuracyTestInsId or AccuracyTestTaskId is empty, all test nodes are queried.
   * 
   * @param request - ListDataAgentAccuracyTestTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentAccuracyTestTasksResponse
   */
  async listDataAgentAccuracyTestTasksWithOptions(request: $_model.ListDataAgentAccuracyTestTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentAccuracyTestTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestInsId)) {
      query["AccuracyTestInsId"] = request.accuracyTestInsId;
    }

    if (!$dara.isNull(request.accuracyTestTaskId)) {
      query["AccuracyTestTaskId"] = request.accuracyTestTaskId;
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

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentAccuracyTestTasks",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentAccuracyTestTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentAccuracyTestTasksResponse({}));
  }

  /**
   * Queries the running status of accuracy test nodes by using paging.
   * 
   * @remarks
   * Queries the running status of self-test nodes by using paging. If AccuracyTestInsId or AccuracyTestTaskId is empty, all test nodes are queried.
   * 
   * @param request - ListDataAgentAccuracyTestTasksRequest
   * @returns ListDataAgentAccuracyTestTasksResponse
   */
  async listDataAgentAccuracyTestTasks(request: $_model.ListDataAgentAccuracyTestTasksRequest): Promise<$_model.ListDataAgentAccuracyTestTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentAccuracyTestTasksWithOptions(request, runtime);
  }

  /**
   * Queries MCP Servers in a specified workspace by paging. You can filter results by name, ready status, and service type.
   * 
   * @param request - ListDataAgentMcpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentMcpResponse
   */
  async listDataAgentMcpWithOptions(request: $_model.ListDataAgentMcpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentMcpResponse> {
    request.validate();
    let query = { };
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

    if (!$dara.isNull(request.readyOnly)) {
      query["ReadyOnly"] = request.readyOnly;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentMcp",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentMcpResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentMcpResponse({}));
  }

  /**
   * Queries MCP Servers in a specified workspace by paging. You can filter results by name, ready status, and service type.
   * 
   * @param request - ListDataAgentMcpRequest
   * @returns ListDataAgentMcpResponse
   */
  async listDataAgentMcp(request: $_model.ListDataAgentMcpRequest): Promise<$_model.ListDataAgentMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentMcpWithOptions(request, runtime);
  }

  /**
   * Retrieves the DataAgent memory list (up to 50 memories per RAM user).
   * 
   * @param request - ListDataAgentMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentMemoryResponse
   */
  async listDataAgentMemoryWithOptions(request: $_model.ListDataAgentMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contentPattern)) {
      query["ContentPattern"] = request.contentPattern;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.fromId)) {
      query["FromId"] = request.fromId;
    }

    if (!$dara.isNull(request.memFrom)) {
      query["MemFrom"] = request.memFrom;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.pageNum)) {
      query["PageNum"] = request.pageNum;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryAll)) {
      query["QueryAll"] = request.queryAll;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentMemory",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentMemoryResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentMemoryResponse({}));
  }

  /**
   * Retrieves the DataAgent memory list (up to 50 memories per RAM user).
   * 
   * @param request - ListDataAgentMemoryRequest
   * @returns ListDataAgentMemoryResponse
   */
  async listDataAgentMemory(request: $_model.ListDataAgentMemoryRequest): Promise<$_model.ListDataAgentMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentMemoryWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of historical Data Agent session descriptions.
   * 
   * @param tmpReq - ListDataAgentSessionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentSessionResponse
   */
  async listDataAgentSessionWithOptions(tmpReq: $_model.ListDataAgentSessionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentSessionResponse> {
    tmpReq.validate();
    let request = new $_model.ListDataAgentSessionShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.excludeSessionEntries)) {
      request.excludeSessionEntriesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.excludeSessionEntries, "ExcludeSessionEntries", "json");
    }

    let query = { };
    if (!$dara.isNull(request.createEndTime)) {
      query["CreateEndTime"] = request.createEndTime;
    }

    if (!$dara.isNull(request.createStartTime)) {
      query["CreateStartTime"] = request.createStartTime;
    }

    if (!$dara.isNull(request.creatorId)) {
      query["CreatorId"] = request.creatorId;
    }

    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.excludeSessionEntriesShrink)) {
      query["ExcludeSessionEntries"] = request.excludeSessionEntriesShrink;
    }

    if (!$dara.isNull(request.isSaved)) {
      query["IsSaved"] = request.isSaved;
    }

    if (!$dara.isNull(request.mode)) {
      query["Mode"] = request.mode;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryType)) {
      query["QueryType"] = request.queryType;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentSession",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentSessionResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentSessionResponse({}));
  }

  /**
   * Retrieves a list of historical Data Agent session descriptions.
   * 
   * @param request - ListDataAgentSessionRequest
   * @returns ListDataAgentSessionResponse
   */
  async listDataAgentSession(request: $_model.ListDataAgentSessionRequest): Promise<$_model.ListDataAgentSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentSessionWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of DataAgent skills.
   * 
   * @param request - ListDataAgentSkillMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentSkillMetaResponse
   */
  async listDataAgentSkillMetaWithOptions(request: $_model.ListDataAgentSkillMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentSkillMetaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.skillFrom)) {
      query["SkillFrom"] = request.skillFrom;
    }

    if (!$dara.isNull(request.skillId)) {
      query["SkillId"] = request.skillId;
    }

    if (!$dara.isNull(request.skillName)) {
      query["SkillName"] = request.skillName;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentSkillMeta",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentSkillMetaResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentSkillMetaResponse({}));
  }

  /**
   * Retrieves the list of DataAgent skills.
   * 
   * @param request - ListDataAgentSkillMetaRequest
   * @returns ListDataAgentSkillMetaResponse
   */
  async listDataAgentSkillMeta(request: $_model.ListDataAgentSkillMetaRequest): Promise<$_model.ListDataAgentSkillMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentSkillMetaWithOptions(request, runtime);
  }

  /**
   * Invokes the ListDataAgentTheme operation to perform a paging query for DataAgent themes. You can filter the themes by theme stage, source, and common scenarios.
   * 
   * @param request - ListDataAgentThemeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentThemeResponse
   */
  async listDataAgentThemeWithOptions(request: $_model.ListDataAgentThemeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentThemeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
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

    if (!$dara.isNull(request.themeFrom)) {
      query["ThemeFrom"] = request.themeFrom;
    }

    if (!$dara.isNull(request.themeType)) {
      query["ThemeType"] = request.themeType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentTheme",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentThemeResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentThemeResponse({}));
  }

  /**
   * Invokes the ListDataAgentTheme operation to perform a paging query for DataAgent themes. You can filter the themes by theme stage, source, and common scenarios.
   * 
   * @param request - ListDataAgentThemeRequest
   * @returns ListDataAgentThemeResponse
   */
  async listDataAgentTheme(request: $_model.ListDataAgentThemeRequest): Promise<$_model.ListDataAgentThemeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentThemeWithOptions(request, runtime);
  }

  /**
   * Queries a paginated list of collaborative workspaces under the Alibaba Cloud account.
   * 
   * @param request - ListDataAgentWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentWorkspaceResponse
   */
  async listDataAgentWorkspaceWithOptions(request: $_model.ListDataAgentWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentWorkspaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.creator)) {
      query["Creator"] = request.creator;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.workspaceName)) {
      query["WorkspaceName"] = request.workspaceName;
    }

    if (!$dara.isNull(request.workspaceType)) {
      query["WorkspaceType"] = request.workspaceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentWorkspace",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentWorkspaceResponse({}));
  }

  /**
   * Queries a paginated list of collaborative workspaces under the Alibaba Cloud account.
   * 
   * @param request - ListDataAgentWorkspaceRequest
   * @returns ListDataAgentWorkspaceResponse
   */
  async listDataAgentWorkspace(request: $_model.ListDataAgentWorkspaceRequest): Promise<$_model.ListDataAgentWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentWorkspaceWithOptions(request, runtime);
  }

  /**
   * Lists all members in a workspace.
   * 
   * @param request - ListDataAgentWorkspaceMemberRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataAgentWorkspaceMemberResponse
   */
  async listDataAgentWorkspaceMemberWithOptions(request: $_model.ListDataAgentWorkspaceMemberRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataAgentWorkspaceMemberResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.order)) {
      query["Order"] = request.order;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchMemberId)) {
      query["SearchMemberId"] = request.searchMemberId;
    }

    if (!$dara.isNull(request.searchRoleName)) {
      query["SearchRoleName"] = request.searchRoleName;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataAgentWorkspaceMember",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataAgentWorkspaceMemberResponse>(await this.callApi(params, req, runtime), new $_model.ListDataAgentWorkspaceMemberResponse({}));
  }

  /**
   * Lists all members in a workspace.
   * 
   * @param request - ListDataAgentWorkspaceMemberRequest
   * @returns ListDataAgentWorkspaceMemberResponse
   */
  async listDataAgentWorkspaceMember(request: $_model.ListDataAgentWorkspaceMemberRequest): Promise<$_model.ListDataAgentWorkspaceMemberResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataAgentWorkspaceMemberWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of files uploaded by users in the data center. Only file types are supported. Database types are not supported.
   * 
   * @param request - ListDataCenterDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataCenterDatabaseResponse
   */
  async listDataCenterDatabaseWithOptions(request: $_model.ListDataCenterDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataCenterDatabaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callFrom)) {
      query["CallFrom"] = request.callFrom;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.importType)) {
      query["ImportType"] = request.importType;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataCenterDatabase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataCenterDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.ListDataCenterDatabaseResponse({}));
  }

  /**
   * Retrieves the list of files uploaded by users in the data center. Only file types are supported. Database types are not supported.
   * 
   * @param request - ListDataCenterDatabaseRequest
   * @returns ListDataCenterDatabaseResponse
   */
  async listDataCenterDatabase(request: $_model.ListDataCenterDatabaseRequest): Promise<$_model.ListDataCenterDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataCenterDatabaseWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of user-uploaded tables from the data center, for file types only.
   * 
   * @param request - ListDataCenterTableRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataCenterTableResponse
   */
  async listDataCenterTableWithOptions(request: $_model.ListDataCenterTableRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataCenterTableResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callFrom)) {
      query["CallFrom"] = request.callFrom;
    }

    if (!$dara.isNull(request.databaseName)) {
      query["DatabaseName"] = request.databaseName;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.importType)) {
      query["ImportType"] = request.importType;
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

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.tableName)) {
      query["TableName"] = request.tableName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataCenterTable",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataCenterTableResponse>(await this.callApi(params, req, runtime), new $_model.ListDataCenterTableResponse({}));
  }

  /**
   * Retrieves a list of user-uploaded tables from the data center, for file types only.
   * 
   * @param request - ListDataCenterTableRequest
   * @returns ListDataCenterTableResponse
   */
  async listDataCenterTable(request: $_model.ListDataCenterTableRequest): Promise<$_model.ListDataCenterTableResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDataCenterTableWithOptions(request, runtime);
  }

  /**
   * Queries a list of chunks.
   * 
   * @param request - ListDocumentChunksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDocumentChunksResponse
   */
  async listDocumentChunksWithOptions(request: $_model.ListDocumentChunksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDocumentChunksResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chunkTitlePattern)) {
      body["ChunkTitlePattern"] = request.chunkTitlePattern;
    }

    if (!$dara.isNull(request.documentName)) {
      body["DocumentName"] = request.documentName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sortFieldName)) {
      body["SortFieldName"] = request.sortFieldName;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["SortOrder"] = request.sortOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDocumentChunks",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDocumentChunksResponse>(await this.callApi(params, req, runtime), new $_model.ListDocumentChunksResponse({}));
  }

  /**
   * Queries a list of chunks.
   * 
   * @param request - ListDocumentChunksRequest
   * @returns ListDocumentChunksResponse
   */
  async listDocumentChunks(request: $_model.ListDocumentChunksRequest): Promise<$_model.ListDocumentChunksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDocumentChunksWithOptions(request, runtime);
  }

  /**
   * Lists the documents in a knowledge base.
   * 
   * @param request - ListDocumentsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDocumentsResponse
   */
  async listDocumentsWithOptions(request: $_model.ListDocumentsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDocumentsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filters)) {
      body["Filters"] = request.filters;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namePattern)) {
      body["NamePattern"] = request.namePattern;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sortFieldName)) {
      body["SortFieldName"] = request.sortFieldName;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["SortOrder"] = request.sortOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDocuments",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDocumentsResponse>(await this.callApi(params, req, runtime), new $_model.ListDocumentsResponse({}));
  }

  /**
   * Lists the documents in a knowledge base.
   * 
   * @param request - ListDocumentsRequest
   * @returns ListDocumentsResponse
   */
  async listDocuments(request: $_model.ListDocumentsRequest): Promise<$_model.ListDocumentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDocumentsWithOptions(request, runtime);
  }

  /**
   * ListFileUpload
   * 
   * @param request - ListFileUploadRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFileUploadResponse
   */
  async listFileUploadWithOptions(request: $_model.ListFileUploadRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFileUploadResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callFrom)) {
      query["CallFrom"] = request.callFrom;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.downloadLinkExpire)) {
      query["DownloadLinkExpire"] = request.downloadLinkExpire;
    }

    if (!$dara.isNull(request.fileCategory)) {
      query["FileCategory"] = request.fileCategory;
    }

    if (!$dara.isNull(request.fileFrom)) {
      query["FileFrom"] = request.fileFrom;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.sortColumn)) {
      query["SortColumn"] = request.sortColumn;
    }

    if (!$dara.isNull(request.sortDirection)) {
      query["SortDirection"] = request.sortDirection;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFileUpload",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFileUploadResponse>(await this.callApi(params, req, runtime), new $_model.ListFileUploadResponse({}));
  }

  /**
   * ListFileUpload
   * 
   * @param request - ListFileUploadRequest
   * @returns ListFileUploadResponse
   */
  async listFileUpload(request: $_model.ListFileUploadRequest): Promise<$_model.ListFileUploadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFileUploadWithOptions(request, runtime);
  }

  /**
   * Returns a paginated list of knowledge bases.
   * 
   * @param request - ListKnowledgeBasesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListKnowledgeBasesResponse
   */
  async listKnowledgeBasesWithOptions(request: $_model.ListKnowledgeBasesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListKnowledgeBasesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filters)) {
      body["Filters"] = request.filters;
    }

    if (!$dara.isNull(request.maxResults)) {
      body["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namePattern)) {
      body["NamePattern"] = request.namePattern;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.sortFieldName)) {
      body["SortFieldName"] = request.sortFieldName;
    }

    if (!$dara.isNull(request.sortOrder)) {
      body["SortOrder"] = request.sortOrder;
    }

    if (!$dara.isNull(request.tag)) {
      body["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListKnowledgeBases",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListKnowledgeBasesResponse>(await this.callApi(params, req, runtime), new $_model.ListKnowledgeBasesResponse({}));
  }

  /**
   * Returns a paginated list of knowledge bases.
   * 
   * @param request - ListKnowledgeBasesRequest
   * @returns ListKnowledgeBasesResponse
   */
  async listKnowledgeBases(request: $_model.ListKnowledgeBasesRequest): Promise<$_model.ListKnowledgeBasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listKnowledgeBasesWithOptions(request, runtime);
  }

  /**
   * Queries the personal notification channel configurations of the current user in the current tenant, including channel status and bound identity information.
   * 
   * @param request - ListMyAgenticNotificationChannelConfigsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMyAgenticNotificationChannelConfigsResponse
   */
  async listMyAgenticNotificationChannelConfigsWithOptions(request: $_model.ListMyAgenticNotificationChannelConfigsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListMyAgenticNotificationChannelConfigsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.channel)) {
      query["Channel"] = request.channel;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMyAgenticNotificationChannelConfigs",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMyAgenticNotificationChannelConfigsResponse>(await this.callApi(params, req, runtime), new $_model.ListMyAgenticNotificationChannelConfigsResponse({}));
  }

  /**
   * Queries the personal notification channel configurations of the current user in the current tenant, including channel status and bound identity information.
   * 
   * @param request - ListMyAgenticNotificationChannelConfigsRequest
   * @returns ListMyAgenticNotificationChannelConfigsResponse
   */
  async listMyAgenticNotificationChannelConfigs(request: $_model.ListMyAgenticNotificationChannelConfigsRequest): Promise<$_model.ListMyAgenticNotificationChannelConfigsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listMyAgenticNotificationChannelConfigsWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of OSSIE models.
   * 
   * @param request - ListOneMetaOssieModelsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOneMetaOssieModelsResponse
   */
  async listOneMetaOssieModelsWithOptions(request: $_model.ListOneMetaOssieModelsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOneMetaOssieModelsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.enableVectorSearch)) {
      query["EnableVectorSearch"] = request.enableVectorSearch;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOneMetaOssieModels",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOneMetaOssieModelsResponse>(await this.callApi(params, req, runtime), new $_model.ListOneMetaOssieModelsResponse({}));
  }

  /**
   * Retrieves a list of OSSIE models.
   * 
   * @param request - ListOneMetaOssieModelsRequest
   * @returns ListOneMetaOssieModelsResponse
   */
  async listOneMetaOssieModels(request: $_model.ListOneMetaOssieModelsRequest): Promise<$_model.ListOneMetaOssieModelsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOneMetaOssieModelsWithOptions(request, runtime);
  }

  /**
   * Retrieves SQL templates.
   * 
   * @param request - ListOneMetaSqlTemplatesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOneMetaSqlTemplatesResponse
   */
  async listOneMetaSqlTemplatesWithOptions(request: $_model.ListOneMetaSqlTemplatesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListOneMetaSqlTemplatesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.enableVectorSearch)) {
      query["EnableVectorSearch"] = request.enableVectorSearch;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.query)) {
      query["Query"] = request.query;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.uuids)) {
      query["Uuids"] = request.uuids;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOneMetaSqlTemplates",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOneMetaSqlTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListOneMetaSqlTemplatesResponse({}));
  }

  /**
   * Retrieves SQL templates.
   * 
   * @param request - ListOneMetaSqlTemplatesRequest
   * @returns ListOneMetaSqlTemplatesResponse
   */
  async listOneMetaSqlTemplates(request: $_model.ListOneMetaSqlTemplatesRequest): Promise<$_model.ListOneMetaSqlTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listOneMetaSqlTemplatesWithOptions(request, runtime);
  }

  /**
   * Lists code files and directories at a specified path in a workspace.
   * 
   * @remarks
   * This operation lists the code files and directories at a specified path in a workspace.
   * 
   * @param request - ListWorkspaceCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspaceCodeResponse
   */
  async listWorkspaceCodeWithOptions(request: $_model.ListWorkspaceCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspaceCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.path)) {
      query["Path"] = request.path;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaceCode",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspaceCodeResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspaceCodeResponse({}));
  }

  /**
   * Lists code files and directories at a specified path in a workspace.
   * 
   * @remarks
   * This operation lists the code files and directories at a specified path in a workspace.
   * 
   * @param request - ListWorkspaceCodeRequest
   * @returns ListWorkspaceCodeResponse
   */
  async listWorkspaceCode(request: $_model.ListWorkspaceCodeRequest): Promise<$_model.ListWorkspaceCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listWorkspaceCodeWithOptions(request, runtime);
  }

  /**
   * Modifies a custom agent in a personal space or workspace.
   * 
   * @param tmpReq - ModifyCustomAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyCustomAgentResponse
   */
  async modifyCustomAgentWithOptions(tmpReq: $_model.ModifyCustomAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyCustomAgentResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyCustomAgentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.callbackConfig)) {
      request.callbackConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.callbackConfig, "CallbackConfig", "json");
    }

    if (!$dara.isNull(tmpReq.executionConfig)) {
      request.executionConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.executionConfig, "ExecutionConfig", "json");
    }

    if (!$dara.isNull(tmpReq.knowledgeConfigList)) {
      request.knowledgeConfigListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeConfigList, "KnowledgeConfigList", "json");
    }

    if (!$dara.isNull(tmpReq.knowledgeSemanticConfigList)) {
      request.knowledgeSemanticConfigListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeSemanticConfigList, "KnowledgeSemanticConfigList", "json");
    }

    if (!$dara.isNull(tmpReq.ontologyConfigList)) {
      request.ontologyConfigListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ontologyConfigList, "OntologyConfigList", "json");
    }

    if (!$dara.isNull(tmpReq.recommendQuestionList)) {
      request.recommendQuestionListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.recommendQuestionList, "RecommendQuestionList", "json");
    }

    if (!$dara.isNull(tmpReq.scheduleTaskConfig)) {
      request.scheduleTaskConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.scheduleTaskConfig, "ScheduleTaskConfig", "json");
    }

    if (!$dara.isNull(tmpReq.userSpecifiedSkillList)) {
      request.userSpecifiedSkillListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.userSpecifiedSkillList, "UserSpecifiedSkillList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.callbackConfigShrink)) {
      query["CallbackConfig"] = request.callbackConfigShrink;
    }

    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.dataJson)) {
      query["DataJson"] = request.dataJson;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.executionConfigShrink)) {
      query["ExecutionConfig"] = request.executionConfigShrink;
    }

    if (!$dara.isNull(request.instruction)) {
      query["Instruction"] = request.instruction;
    }

    if (!$dara.isNull(request.knowledge)) {
      query["Knowledge"] = request.knowledge;
    }

    if (!$dara.isNull(request.knowledgeConfigListShrink)) {
      query["KnowledgeConfigList"] = request.knowledgeConfigListShrink;
    }

    if (!$dara.isNull(request.knowledgeSemanticConfigListShrink)) {
      query["KnowledgeSemanticConfigList"] = request.knowledgeSemanticConfigListShrink;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ontologyConfigListShrink)) {
      query["OntologyConfigList"] = request.ontologyConfigListShrink;
    }

    if (!$dara.isNull(request.recommendQuestionListShrink)) {
      query["RecommendQuestionList"] = request.recommendQuestionListShrink;
    }

    if (!$dara.isNull(request.relatedSessionId)) {
      query["RelatedSessionId"] = request.relatedSessionId;
    }

    if (!$dara.isNull(request.scheduleTaskConfigShrink)) {
      query["ScheduleTaskConfig"] = request.scheduleTaskConfigShrink;
    }

    if (!$dara.isNull(request.textReportConfig)) {
      query["TextReportConfig"] = request.textReportConfig;
    }

    if (!$dara.isNull(request.userSpecifiedSkillListShrink)) {
      query["UserSpecifiedSkillList"] = request.userSpecifiedSkillListShrink;
    }

    if (!$dara.isNull(request.webReportConfig)) {
      query["WebReportConfig"] = request.webReportConfig;
    }

    if (!$dara.isNull(request.webReportTheme)) {
      query["WebReportTheme"] = request.webReportTheme;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyCustomAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.ModifyCustomAgentResponse({}));
  }

  /**
   * Modifies a custom agent in a personal space or workspace.
   * 
   * @param request - ModifyCustomAgentRequest
   * @returns ModifyCustomAgentResponse
   */
  async modifyCustomAgent(request: $_model.ModifyCustomAgentRequest): Promise<$_model.ModifyCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyCustomAgentWithOptions(request, runtime);
  }

  /**
   * Modifies the configuration of an MCP server.
   * 
   * @remarks
   * Modifies the configuration of an MCP server.
   * 
   * @param request - ModifyDataAgentMcpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDataAgentMcpResponse
   */
  async modifyDataAgentMcpWithOptions(request: $_model.ModifyDataAgentMcpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDataAgentMcpResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.enable)) {
      query["Enable"] = request.enable;
    }

    if (!$dara.isNull(request.endpoint)) {
      query["Endpoint"] = request.endpoint;
    }

    if (!$dara.isNull(request.headers)) {
      query["Headers"] = request.headers;
    }

    if (!$dara.isNull(request.mcpServerId)) {
      query["McpServerId"] = request.mcpServerId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.needUidInHeader)) {
      query["NeedUidInHeader"] = request.needUidInHeader;
    }

    if (!$dara.isNull(request.transportType)) {
      query["TransportType"] = request.transportType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDataAgentMcp",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDataAgentMcpResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDataAgentMcpResponse({}));
  }

  /**
   * Modifies the configuration of an MCP server.
   * 
   * @remarks
   * Modifies the configuration of an MCP server.
   * 
   * @param request - ModifyDataAgentMcpRequest
   * @returns ModifyDataAgentMcpResponse
   */
  async modifyDataAgentMcp(request: $_model.ModifyDataAgentMcpRequest): Promise<$_model.ModifyDataAgentMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDataAgentMcpWithOptions(request, runtime);
  }

  /**
   * Modifies the display name and description of a DataAgent theme. A null parameter value indicates that the corresponding field is not modified, and an empty string clears the field.
   * 
   * @param request - ModifyDataAgentThemeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDataAgentThemeResponse
   */
  async modifyDataAgentThemeWithOptions(request: $_model.ModifyDataAgentThemeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDataAgentThemeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.themeId)) {
      query["ThemeId"] = request.themeId;
    }

    if (!$dara.isNull(request.themeName)) {
      query["ThemeName"] = request.themeName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDataAgentTheme",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDataAgentThemeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDataAgentThemeResponse({}));
  }

  /**
   * Modifies the display name and description of a DataAgent theme. A null parameter value indicates that the corresponding field is not modified, and an empty string clears the field.
   * 
   * @param request - ModifyDataAgentThemeRequest
   * @returns ModifyDataAgentThemeResponse
   */
  async modifyDataAgentTheme(request: $_model.ModifyDataAgentThemeRequest): Promise<$_model.ModifyDataAgentThemeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDataAgentThemeWithOptions(request, runtime);
  }

  /**
   * Operate custom agents in personal spaces and workspaces.
   * 
   * @param request - OperateCustomAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OperateCustomAgentResponse
   */
  async operateCustomAgentWithOptions(request: $_model.OperateCustomAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OperateCustomAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.customAgentId)) {
      query["CustomAgentId"] = request.customAgentId;
    }

    if (!$dara.isNull(request.operateType)) {
      query["OperateType"] = request.operateType;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OperateCustomAgent",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OperateCustomAgentResponse>(await this.callApi(params, req, runtime), new $_model.OperateCustomAgentResponse({}));
  }

  /**
   * Operate custom agents in personal spaces and workspaces.
   * 
   * @param request - OperateCustomAgentRequest
   * @returns OperateCustomAgentResponse
   */
  async operateCustomAgent(request: $_model.OperateCustomAgentRequest): Promise<$_model.OperateCustomAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.operateCustomAgentWithOptions(request, runtime);
  }

  /**
   * Redeploy an Airflow instance
   * 
   * @remarks
   * Redeploys an Airflow instance.
   * 
   * @param request - RedeployAirflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RedeployAirflowResponse
   */
  async redeployAirflowWithOptions(request: $_model.RedeployAirflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RedeployAirflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.airflowId)) {
      query["AirflowId"] = request.airflowId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RedeployAirflow",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RedeployAirflowResponse>(await this.callApi(params, req, runtime), new $_model.RedeployAirflowResponse({}));
  }

  /**
   * Redeploy an Airflow instance
   * 
   * @remarks
   * Redeploys an Airflow instance.
   * 
   * @param request - RedeployAirflowRequest
   * @returns RedeployAirflowResponse
   */
  async redeployAirflow(request: $_model.RedeployAirflowRequest): Promise<$_model.RedeployAirflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.redeployAirflowWithOptions(request, runtime);
  }

  /**
   * Removes a user from a workspace.
   * 
   * @param request - RemoveUserToDataAgentWorkspaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveUserToDataAgentWorkspaceResponse
   */
  async removeUserToDataAgentWorkspaceWithOptions(request: $_model.RemoveUserToDataAgentWorkspaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveUserToDataAgentWorkspaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.memberId)) {
      query["MemberId"] = request.memberId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveUserToDataAgentWorkspace",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveUserToDataAgentWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.RemoveUserToDataAgentWorkspaceResponse({}));
  }

  /**
   * Removes a user from a workspace.
   * 
   * @param request - RemoveUserToDataAgentWorkspaceRequest
   * @returns RemoveUserToDataAgentWorkspaceResponse
   */
  async removeUserToDataAgentWorkspace(request: $_model.RemoveUserToDataAgentWorkspaceRequest): Promise<$_model.RemoveUserToDataAgentWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeUserToDataAgentWorkspaceWithOptions(request, runtime);
  }

  /**
   * Resets the Access Token of a specified data gateway. The associated Agent and name are retained, and only the plaintext Access Token is regenerated. The old Access Token becomes invalid immediately. The new plaintext Access Token is returned only once in this response. Store it securely right away. Only the creator of the Access Token can reset it, and only Access Tokens issued by the console (source=console) can be reset.
   * 
   * @param request - ResetAgenticApiKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetAgenticApiKeyResponse
   */
  async resetAgenticApiKeyWithOptions(request: $_model.ResetAgenticApiKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ResetAgenticApiKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expireAfterSeconds)) {
      query["ExpireAfterSeconds"] = request.expireAfterSeconds;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetAgenticApiKey",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetAgenticApiKeyResponse>(await this.callApi(params, req, runtime), new $_model.ResetAgenticApiKeyResponse({}));
  }

  /**
   * Resets the Access Token of a specified data gateway. The associated Agent and name are retained, and only the plaintext Access Token is regenerated. The old Access Token becomes invalid immediately. The new plaintext Access Token is returned only once in this response. Store it securely right away. Only the creator of the Access Token can reset it, and only Access Tokens issued by the console (source=console) can be reset.
   * 
   * @param request - ResetAgenticApiKeyRequest
   * @returns ResetAgenticApiKeyResponse
   */
  async resetAgenticApiKey(request: $_model.ResetAgenticApiKeyRequest): Promise<$_model.ResetAgenticApiKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.resetAgenticApiKeyWithOptions(request, runtime);
  }

  /**
   * Query a knowledge base
   * 
   * @param request - RetrieveKnowledgeBaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetrieveKnowledgeBaseResponse
   */
  async retrieveKnowledgeBaseWithOptions(request: $_model.RetrieveKnowledgeBaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RetrieveKnowledgeBaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      body["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.hybridSearch)) {
      body["HybridSearch"] = request.hybridSearch;
    }

    if (!$dara.isNull(request.hybridSearchArgs)) {
      body["HybridSearchArgs"] = request.hybridSearchArgs;
    }

    if (!$dara.isNull(request.includeMetadataFields)) {
      body["IncludeMetadataFields"] = request.includeMetadataFields;
    }

    if (!$dara.isNull(request.includeVector)) {
      body["IncludeVector"] = request.includeVector;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.metrics)) {
      body["Metrics"] = request.metrics;
    }

    if (!$dara.isNull(request.offset)) {
      body["Offset"] = request.offset;
    }

    if (!$dara.isNull(request.orderBy)) {
      body["OrderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.query)) {
      body["Query"] = request.query;
    }

    if (!$dara.isNull(request.recallWindow)) {
      body["RecallWindow"] = request.recallWindow;
    }

    if (!$dara.isNull(request.rerankFactor)) {
      body["RerankFactor"] = request.rerankFactor;
    }

    if (!$dara.isNull(request.topK)) {
      body["TopK"] = request.topK;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetrieveKnowledgeBase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetrieveKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.RetrieveKnowledgeBaseResponse({}));
  }

  /**
   * Query a knowledge base
   * 
   * @param request - RetrieveKnowledgeBaseRequest
   * @returns RetrieveKnowledgeBaseResponse
   */
  async retrieveKnowledgeBase(request: $_model.RetrieveKnowledgeBaseRequest): Promise<$_model.RetrieveKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.retrieveKnowledgeBaseWithOptions(request, runtime);
  }

  /**
   * Saves workspace code. If the file does not exist, a new file is automatically created.
   * 
   * @remarks
   * Publishes workspace code.
   * 
   * @param request - SaveWorkspaceCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SaveWorkspaceCodeResponse
   */
  async saveWorkspaceCodeWithOptions(request: $_model.SaveWorkspaceCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SaveWorkspaceCodeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["Content"] = request.content;
    }

    if (!$dara.isNull(request.force)) {
      body["Force"] = request.force;
    }

    if (!$dara.isNull(request.iac)) {
      body["Iac"] = request.iac;
    }

    if (!$dara.isNull(request.mtime)) {
      body["Mtime"] = request.mtime;
    }

    if (!$dara.isNull(request.path)) {
      body["Path"] = request.path;
    }

    if (!$dara.isNull(request.repo)) {
      body["Repo"] = request.repo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SaveWorkspaceCode",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SaveWorkspaceCodeResponse>(await this.callApi(params, req, runtime), new $_model.SaveWorkspaceCodeResponse({}));
  }

  /**
   * Saves workspace code. If the file does not exist, a new file is automatically created.
   * 
   * @remarks
   * Publishes workspace code.
   * 
   * @param request - SaveWorkspaceCodeRequest
   * @returns SaveWorkspaceCodeResponse
   */
  async saveWorkspaceCode(request: $_model.SaveWorkspaceCodeRequest): Promise<$_model.SaveWorkspaceCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.saveWorkspaceCodeWithOptions(request, runtime);
  }

  /**
   * Searches for catalogs in Agentic DMS by keyword, catalog type, database type, or a list of catalog UUIDs, and returns paginated results.
   * 
   * @param request - SearchAgenticCatalogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchAgenticCatalogResponse
   */
  async searchAgenticCatalogWithOptions(request: $_model.SearchAgenticCatalogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchAgenticCatalogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogType)) {
      query["CatalogType"] = request.catalogType;
    }

    if (!$dara.isNull(request.catalogUuids)) {
      query["CatalogUuids"] = request.catalogUuids;
    }

    if (!$dara.isNull(request.dbType)) {
      query["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchAgenticCatalog",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchAgenticCatalogResponse>(await this.callApi(params, req, runtime), new $_model.SearchAgenticCatalogResponse({}));
  }

  /**
   * Searches for catalogs in Agentic DMS by keyword, catalog type, database type, or a list of catalog UUIDs, and returns paginated results.
   * 
   * @param request - SearchAgenticCatalogRequest
   * @returns SearchAgenticCatalogResponse
   */
  async searchAgenticCatalog(request: $_model.SearchAgenticCatalogRequest): Promise<$_model.SearchAgenticCatalogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchAgenticCatalogWithOptions(request, runtime);
  }

  /**
   * Searches for databases across catalogs by keyword. You can filter the results by the associated catalog, database type, and environment type. The results are paginated.
   * 
   * @param request - SearchAgenticDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchAgenticDatabaseResponse
   */
  async searchAgenticDatabaseWithOptions(request: $_model.SearchAgenticDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchAgenticDatabaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.dbType)) {
      query["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.envType)) {
      query["EnvType"] = request.envType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchAgenticDatabase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchAgenticDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.SearchAgenticDatabaseResponse({}));
  }

  /**
   * Searches for databases across catalogs by keyword. You can filter the results by the associated catalog, database type, and environment type. The results are paginated.
   * 
   * @param request - SearchAgenticDatabaseRequest
   * @returns SearchAgenticDatabaseResponse
   */
  async searchAgenticDatabase(request: $_model.SearchAgenticDatabaseRequest): Promise<$_model.SearchAgenticDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchAgenticDatabaseWithOptions(request, runtime);
  }

  /**
   * Sends a user message to a specified session or cancels the session.
   * 
   * @remarks
   * ## Request description
   * - The default value of message_type is primary. Set this parameter to additional or cancel when you need to append information or cancel the session.
   * - The reply_to field specifies the agent message to which this message responds. The default value is 0.
   * - The question field is required when message_type is set to additional.
   * - You can use quoted_message to quote previous messages from the user.
   * 
   * @param tmpReq - SendChatMessageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendChatMessageResponse
   */
  async sendChatMessageWithOptions(tmpReq: $_model.SendChatMessageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendChatMessageResponse> {
    tmpReq.validate();
    let request = new $_model.SendChatMessageShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataSource)) {
      request.dataSourceShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSource, "DataSource", "json");
    }

    if (!$dara.isNull(tmpReq.dataSources)) {
      request.dataSourcesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataSources, "DataSources", "json");
    }

    if (!$dara.isNull(tmpReq.sessionConfig)) {
      request.sessionConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.sessionConfig, "SessionConfig", "json");
    }

    if (!$dara.isNull(tmpReq.taskConfig)) {
      request.taskConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.taskConfig, "TaskConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.agentId)) {
      query["AgentId"] = request.agentId;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.dataSourceShrink)) {
      query["DataSource"] = request.dataSourceShrink;
    }

    if (!$dara.isNull(request.dataSourcesShrink)) {
      query["DataSources"] = request.dataSourcesShrink;
    }

    if (!$dara.isNull(request.message)) {
      query["Message"] = request.message;
    }

    if (!$dara.isNull(request.messageType)) {
      query["MessageType"] = request.messageType;
    }

    if (!$dara.isNull(request.parentSessionId)) {
      query["ParentSessionId"] = request.parentSessionId;
    }

    if (!$dara.isNull(request.question)) {
      query["Question"] = request.question;
    }

    if (!$dara.isNull(request.quotedMessage)) {
      query["QuotedMessage"] = request.quotedMessage;
    }

    if (!$dara.isNull(request.replyTo)) {
      query["ReplyTo"] = request.replyTo;
    }

    if (!$dara.isNull(request.sessionConfigShrink)) {
      query["SessionConfig"] = request.sessionConfigShrink;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    if (!$dara.isNull(request.taskConfigShrink)) {
      query["TaskConfig"] = request.taskConfigShrink;
    }

    if (!$dara.isNull(request.userOssBucket)) {
      query["UserOssBucket"] = request.userOssBucket;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendChatMessage",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendChatMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendChatMessageResponse({}));
  }

  /**
   * Sends a user message to a specified session or cancels the session.
   * 
   * @remarks
   * ## Request description
   * - The default value of message_type is primary. Set this parameter to additional or cancel when you need to append information or cancel the session.
   * - The reply_to field specifies the agent message to which this message responds. The default value is 0.
   * - The question field is required when message_type is set to additional.
   * - You can use quoted_message to quote previous messages from the user.
   * 
   * @param request - SendChatMessageRequest
   * @returns SendChatMessageResponse
   */
  async sendChatMessage(request: $_model.SendChatMessageRequest): Promise<$_model.SendChatMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendChatMessageWithOptions(request, runtime);
  }

  /**
   * Sets the code deployment configuration for a workspace. This is an asynchronous operation that returns a key. Use this key to query the operation\\"s status by calling the WorkspaceActionStatus operation.
   * 
   * @remarks
   * Sets the default code deployment configuration for a workspace. This configuration includes the Git repository branch and the directories to exclude from deployment.
   * 
   * @param request - SetWorkspaceCodePublishSettingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetWorkspaceCodePublishSettingResponse
   */
  async setWorkspaceCodePublishSettingWithOptions(request: $_model.SetWorkspaceCodePublishSettingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetWorkspaceCodePublishSettingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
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
      action: "SetWorkspaceCodePublishSetting",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetWorkspaceCodePublishSettingResponse>(await this.callApi(params, req, runtime), new $_model.SetWorkspaceCodePublishSettingResponse({}));
  }

  /**
   * Sets the code deployment configuration for a workspace. This is an asynchronous operation that returns a key. Use this key to query the operation\\"s status by calling the WorkspaceActionStatus operation.
   * 
   * @remarks
   * Sets the default code deployment configuration for a workspace. This configuration includes the Git repository branch and the directories to exclude from deployment.
   * 
   * @param request - SetWorkspaceCodePublishSettingRequest
   * @returns SetWorkspaceCodePublishSettingResponse
   */
  async setWorkspaceCodePublishSetting(request: $_model.SetWorkspaceCodePublishSettingRequest): Promise<$_model.SetWorkspaceCodePublishSettingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setWorkspaceCodePublishSettingWithOptions(request, runtime);
  }

  /**
   * Sets the workspace quota.
   * 
   * @remarks
   * Sets the workspace quota.
   * 
   * @param request - SetWorkspaceQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetWorkspaceQuotaResponse
   */
  async setWorkspaceQuotaWithOptions(request: $_model.SetWorkspaceQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetWorkspaceQuotaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoPay)) {
      query["AutoPay"] = request.autoPay;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.cuQuota)) {
      query["CuQuota"] = request.cuQuota;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetWorkspaceQuota",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetWorkspaceQuotaResponse>(await this.callApi(params, req, runtime), new $_model.SetWorkspaceQuotaResponse({}));
  }

  /**
   * Sets the workspace quota.
   * 
   * @remarks
   * Sets the workspace quota.
   * 
   * @param request - SetWorkspaceQuotaRequest
   * @returns SetWorkspaceQuotaResponse
   */
  async setWorkspaceQuota(request: $_model.SetWorkspaceQuotaRequest): Promise<$_model.SetWorkspaceQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setWorkspaceQuotaWithOptions(request, runtime);
  }

  /**
   * Initiates an accuracy self-test task.
   * 
   * @remarks
   * Initiates an accuracy self-test task.
   * 
   * @param request - StartDataAgentAccuracyTestTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartDataAgentAccuracyTestTaskResponse
   */
  async startDataAgentAccuracyTestTaskWithOptions(request: $_model.StartDataAgentAccuracyTestTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartDataAgentAccuracyTestTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestInsId)) {
      query["AccuracyTestInsId"] = request.accuracyTestInsId;
    }

    if (!$dara.isNull(request.csvFile)) {
      query["CsvFile"] = request.csvFile;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartDataAgentAccuracyTestTask",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartDataAgentAccuracyTestTaskResponse>(await this.callApi(params, req, runtime), new $_model.StartDataAgentAccuracyTestTaskResponse({}));
  }

  /**
   * Initiates an accuracy self-test task.
   * 
   * @remarks
   * Initiates an accuracy self-test task.
   * 
   * @param request - StartDataAgentAccuracyTestTaskRequest
   * @returns StartDataAgentAccuracyTestTaskResponse
   */
  async startDataAgentAccuracyTestTask(request: $_model.StartDataAgentAccuracyTestTaskRequest): Promise<$_model.StartDataAgentAccuracyTestTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startDataAgentAccuracyTestTaskWithOptions(request, runtime);
  }

  /**
   * Asynchronously starts MCP Server connectivity and tool list detection. The first call prompts you to wait one minute for resource provisioning. Subsequent calls return a temporary Session ID for polling the result.
   * 
   * @param request - StartListMcpServerToolsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartListMcpServerToolsResponse
   */
  async startListMcpServerToolsWithOptions(request: $_model.StartListMcpServerToolsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StartListMcpServerToolsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.language)) {
      query["Language"] = request.language;
    }

    if (!$dara.isNull(request.mcpServerUuid)) {
      query["McpServerUuid"] = request.mcpServerUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StartListMcpServerTools",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartListMcpServerToolsResponse>(await this.callApi(params, req, runtime), new $_model.StartListMcpServerToolsResponse({}));
  }

  /**
   * Asynchronously starts MCP Server connectivity and tool list detection. The first call prompts you to wait one minute for resource provisioning. Subsequent calls return a temporary Session ID for polling the result.
   * 
   * @param request - StartListMcpServerToolsRequest
   * @returns StartListMcpServerToolsResponse
   */
  async startListMcpServerTools(request: $_model.StartListMcpServerToolsRequest): Promise<$_model.StartListMcpServerToolsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.startListMcpServerToolsWithOptions(request, runtime);
  }

  /**
   * Stops an accuracy self-test task.
   * 
   * @remarks
   * Stops an accuracy self-test task.
   * 
   * @param request - StopDataAgentAccuracyTestTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopDataAgentAccuracyTestTaskResponse
   */
  async stopDataAgentAccuracyTestTaskWithOptions(request: $_model.StopDataAgentAccuracyTestTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopDataAgentAccuracyTestTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestTaskId)) {
      query["AccuracyTestTaskId"] = request.accuracyTestTaskId;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopDataAgentAccuracyTestTask",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopDataAgentAccuracyTestTaskResponse>(await this.callApi(params, req, runtime), new $_model.StopDataAgentAccuracyTestTaskResponse({}));
  }

  /**
   * Stops an accuracy self-test task.
   * 
   * @remarks
   * Stops an accuracy self-test task.
   * 
   * @param request - StopDataAgentAccuracyTestTaskRequest
   * @returns StopDataAgentAccuracyTestTaskResponse
   */
  async stopDataAgentAccuracyTestTask(request: $_model.StopDataAgentAccuracyTestTaskRequest): Promise<$_model.StopDataAgentAccuracyTestTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopDataAgentAccuracyTestTaskWithOptions(request, runtime);
  }

  /**
   * Tests whether the network and authentication information of a data source are available.
   * 
   * @remarks
   * Validates only the connection information passed in the current request without creating or modifying a data source. When testing an existing data source, you can pass DataSourceUuid to reuse the saved password.
   * 
   * @param request - TestAgenticDataSourceConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TestAgenticDataSourceConnectionResponse
   */
  async testAgenticDataSourceConnectionWithOptions(request: $_model.TestAgenticDataSourceConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TestAgenticDataSourceConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adbSparkResourceGroup)) {
      query["AdbSparkResourceGroup"] = request.adbSparkResourceGroup;
    }

    if (!$dara.isNull(request.alias)) {
      query["Alias"] = request.alias;
    }

    if (!$dara.isNull(request.authAccount)) {
      query["AuthAccount"] = request.authAccount;
    }

    if (!$dara.isNull(request.authPassword)) {
      query["AuthPassword"] = request.authPassword;
    }

    if (!$dara.isNull(request.authType)) {
      query["AuthType"] = request.authType;
    }

    if (!$dara.isNull(request.catalogName)) {
      query["CatalogName"] = request.catalogName;
    }

    if (!$dara.isNull(request.dataSourceUuid)) {
      query["DataSourceUuid"] = request.dataSourceUuid;
    }

    if (!$dara.isNull(request.dbType)) {
      query["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.envType)) {
      query["EnvType"] = request.envType;
    }

    if (!$dara.isNull(request.host)) {
      query["Host"] = request.host;
    }

    if (!$dara.isNull(request.instanceResourceId)) {
      query["InstanceResourceId"] = request.instanceResourceId;
    }

    if (!$dara.isNull(request.instanceSource)) {
      query["InstanceSource"] = request.instanceSource;
    }

    if (!$dara.isNull(request.kmsSecret)) {
      query["KmsSecret"] = request.kmsSecret;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.roleArn)) {
      query["RoleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.schema)) {
      query["Schema"] = request.schema;
    }

    if (!$dara.isNull(request.snowflakeRole)) {
      query["SnowflakeRole"] = request.snowflakeRole;
    }

    if (!$dara.isNull(request.snowflakeWarehouse)) {
      query["SnowflakeWarehouse"] = request.snowflakeWarehouse;
    }

    if (!$dara.isNull(request.syncAlias)) {
      query["SyncAlias"] = request.syncAlias;
    }

    if (!$dara.isNull(request.useSsl)) {
      query["UseSsl"] = request.useSsl;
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
      action: "TestAgenticDataSourceConnection",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TestAgenticDataSourceConnectionResponse>(await this.callApi(params, req, runtime), new $_model.TestAgenticDataSourceConnectionResponse({}));
  }

  /**
   * Tests whether the network and authentication information of a data source are available.
   * 
   * @remarks
   * Validates only the connection information passed in the current request without creating or modifying a data source. When testing an existing data source, you can pass DataSourceUuid to reuse the saved password.
   * 
   * @param request - TestAgenticDataSourceConnectionRequest
   * @returns TestAgenticDataSourceConnectionResponse
   */
  async testAgenticDataSourceConnection(request: $_model.TestAgenticDataSourceConnectionRequest): Promise<$_model.TestAgenticDataSourceConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.testAgenticDataSourceConnectionWithOptions(request, runtime);
  }

  /**
   * Updates the connection, authentication, or display information of an existing data source.
   * 
   * @remarks
   * Only the parameters passed in the current request are modified. Unpassed parameters remain unchanged. The data source type cannot be modified.
   * 
   * @param request - UpdateAgenticDataSourceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAgenticDataSourceResponse
   */
  async updateAgenticDataSourceWithOptions(request: $_model.UpdateAgenticDataSourceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAgenticDataSourceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.adbSparkResourceGroup)) {
      query["AdbSparkResourceGroup"] = request.adbSparkResourceGroup;
    }

    if (!$dara.isNull(request.alias)) {
      query["Alias"] = request.alias;
    }

    if (!$dara.isNull(request.authAccount)) {
      query["AuthAccount"] = request.authAccount;
    }

    if (!$dara.isNull(request.authPassword)) {
      query["AuthPassword"] = request.authPassword;
    }

    if (!$dara.isNull(request.authType)) {
      query["AuthType"] = request.authType;
    }

    if (!$dara.isNull(request.catalogName)) {
      query["CatalogName"] = request.catalogName;
    }

    if (!$dara.isNull(request.createMode)) {
      query["CreateMode"] = request.createMode;
    }

    if (!$dara.isNull(request.dataSourceUuid)) {
      query["DataSourceUuid"] = request.dataSourceUuid;
    }

    if (!$dara.isNull(request.dbType)) {
      query["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.envType)) {
      query["EnvType"] = request.envType;
    }

    if (!$dara.isNull(request.host)) {
      query["Host"] = request.host;
    }

    if (!$dara.isNull(request.instanceResourceId)) {
      query["InstanceResourceId"] = request.instanceResourceId;
    }

    if (!$dara.isNull(request.kmsSecret)) {
      query["KmsSecret"] = request.kmsSecret;
    }

    if (!$dara.isNull(request.policyId)) {
      query["PolicyId"] = request.policyId;
    }

    if (!$dara.isNull(request.port)) {
      query["Port"] = request.port;
    }

    if (!$dara.isNull(request.roleArn)) {
      query["RoleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.schema)) {
      query["Schema"] = request.schema;
    }

    if (!$dara.isNull(request.snowflakeRole)) {
      query["SnowflakeRole"] = request.snowflakeRole;
    }

    if (!$dara.isNull(request.snowflakeWarehouse)) {
      query["SnowflakeWarehouse"] = request.snowflakeWarehouse;
    }

    if (!$dara.isNull(request.syncAlias)) {
      query["SyncAlias"] = request.syncAlias;
    }

    if (!$dara.isNull(request.useSsl)) {
      query["UseSsl"] = request.useSsl;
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
      action: "UpdateAgenticDataSource",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAgenticDataSourceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAgenticDataSourceResponse({}));
  }

  /**
   * Updates the connection, authentication, or display information of an existing data source.
   * 
   * @remarks
   * Only the parameters passed in the current request are modified. Unpassed parameters remain unchanged. The data source type cannot be modified.
   * 
   * @param request - UpdateAgenticDataSourceRequest
   * @returns UpdateAgenticDataSourceResponse
   */
  async updateAgenticDataSource(request: $_model.UpdateAgenticDataSourceRequest): Promise<$_model.UpdateAgenticDataSourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAgenticDataSourceWithOptions(request, runtime);
  }

  /**
   * Updates the information of an Airflow instance.
   * 
   * @remarks
   * Creates an Airflow instance in a workspace.
   * 
   * @param tmpReq - UpdateAirflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAirflowResponse
   */
  async updateAirflowWithOptions(tmpReq: $_model.UpdateAirflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAirflowResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAirflowShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.dataMountInfoList)) {
      request.dataMountInfoListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.dataMountInfoList, "DataMountInfoList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.airflowId)) {
      query["AirflowId"] = request.airflowId;
    }

    if (!$dara.isNull(request.airflowName)) {
      query["AirflowName"] = request.airflowName;
    }

    if (!$dara.isNull(request.appSpec)) {
      query["AppSpec"] = request.appSpec;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dagsDir)) {
      query["DagsDir"] = request.dagsDir;
    }

    if (!$dara.isNull(request.dataMountInfoListShrink)) {
      query["DataMountInfoList"] = request.dataMountInfoListShrink;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.enableLineage)) {
      query["EnableLineage"] = request.enableLineage;
    }

    if (!$dara.isNull(request.enableServerless)) {
      query["EnableServerless"] = request.enableServerless;
    }

    if (!$dara.isNull(request.gracefulShutdownTimeout)) {
      query["GracefulShutdownTimeout"] = request.gracefulShutdownTimeout;
    }

    if (!$dara.isNull(request.lineageReplicas)) {
      query["LineageReplicas"] = request.lineageReplicas;
    }

    if (!$dara.isNull(request.lineageSpec)) {
      query["LineageSpec"] = request.lineageSpec;
    }

    if (!$dara.isNull(request.pluginsDir)) {
      query["PluginsDir"] = request.pluginsDir;
    }

    if (!$dara.isNull(request.requirementFile)) {
      query["RequirementFile"] = request.requirementFile;
    }

    if (!$dara.isNull(request.startupFile)) {
      query["StartupFile"] = request.startupFile;
    }

    if (!$dara.isNull(request.workerServerlessReplicas)) {
      query["WorkerServerlessReplicas"] = request.workerServerlessReplicas;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAirflow",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAirflowResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAirflowResponse({}));
  }

  /**
   * Updates the information of an Airflow instance.
   * 
   * @remarks
   * Creates an Airflow instance in a workspace.
   * 
   * @param request - UpdateAirflowRequest
   * @returns UpdateAirflowResponse
   */
  async updateAirflow(request: $_model.UpdateAirflowRequest): Promise<$_model.UpdateAirflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAirflowWithOptions(request, runtime);
  }

  /**
   * Updates the content of an accuracy test item.
   * 
   * @remarks
   * Updates an accuracy test item.
   * 
   * @param request - UpdateDataAgentAccuracyTestRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataAgentAccuracyTestResponse
   */
  async updateDataAgentAccuracyTestWithOptions(request: $_model.UpdateDataAgentAccuracyTestRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataAgentAccuracyTestResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accuracyTestInsId)) {
      query["AccuracyTestInsId"] = request.accuracyTestInsId;
    }

    if (!$dara.isNull(request.customerAgentId)) {
      query["CustomerAgentId"] = request.customerAgentId;
    }

    if (!$dara.isNull(request.dataset)) {
      query["Dataset"] = request.dataset;
    }

    if (!$dara.isNull(request.datasource)) {
      query["Datasource"] = request.datasource;
    }

    if (!$dara.isNull(request.desc)) {
      query["Desc"] = request.desc;
    }

    if (!$dara.isNull(request.dmsUnit)) {
      query["DmsUnit"] = request.dmsUnit;
    }

    if (!$dara.isNull(request.evaluationPrompt)) {
      query["EvaluationPrompt"] = request.evaluationPrompt;
    }

    if (!$dara.isNull(request.fileId)) {
      query["FileId"] = request.fileId;
    }

    if (!$dara.isNull(request.maxConcurrent)) {
      query["MaxConcurrent"] = request.maxConcurrent;
    }

    if (!$dara.isNull(request.mode)) {
      query["Mode"] = request.mode;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.needDelete)) {
      query["NeedDelete"] = request.needDelete;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataAgentAccuracyTest",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataAgentAccuracyTestResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataAgentAccuracyTestResponse({}));
  }

  /**
   * Updates the content of an accuracy test item.
   * 
   * @remarks
   * Updates an accuracy test item.
   * 
   * @param request - UpdateDataAgentAccuracyTestRequest
   * @returns UpdateDataAgentAccuracyTestResponse
   */
  async updateDataAgentAccuracyTest(request: $_model.UpdateDataAgentAccuracyTestRequest): Promise<$_model.UpdateDataAgentAccuracyTestResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataAgentAccuracyTestWithOptions(request, runtime);
  }

  /**
   * Updates the memory of a DataAgent.
   * 
   * @param request - UpdateDataAgentMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataAgentMemoryResponse
   */
  async updateDataAgentMemoryWithOptions(request: $_model.UpdateDataAgentMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataAgentMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.fromId)) {
      query["FromId"] = request.fromId;
    }

    if (!$dara.isNull(request.memFrom)) {
      query["MemFrom"] = request.memFrom;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataAgentMemory",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataAgentMemoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataAgentMemoryResponse({}));
  }

  /**
   * Updates the memory of a DataAgent.
   * 
   * @param request - UpdateDataAgentMemoryRequest
   * @returns UpdateDataAgentMemoryResponse
   */
  async updateDataAgentMemory(request: $_model.UpdateDataAgentMemoryRequest): Promise<$_model.UpdateDataAgentMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataAgentMemoryWithOptions(request, runtime);
  }

  /**
   * Updates the information of a workspace.
   * 
   * @param request - UpdateDataAgentSpaceInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataAgentSpaceInfoResponse
   */
  async updateDataAgentSpaceInfoWithOptions(request: $_model.UpdateDataAgentSpaceInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataAgentSpaceInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.isSessionShareEnabled)) {
      query["IsSessionShareEnabled"] = request.isSessionShareEnabled;
    }

    if (!$dara.isNull(request.workspaceDesc)) {
      query["WorkspaceDesc"] = request.workspaceDesc;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    if (!$dara.isNull(request.workspaceName)) {
      query["WorkspaceName"] = request.workspaceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataAgentSpaceInfo",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataAgentSpaceInfoResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataAgentSpaceInfoResponse({}));
  }

  /**
   * Updates the information of a workspace.
   * 
   * @param request - UpdateDataAgentSpaceInfoRequest
   * @returns UpdateDataAgentSpaceInfoResponse
   */
  async updateDataAgentSpaceInfo(request: $_model.UpdateDataAgentSpaceInfoRequest): Promise<$_model.UpdateDataAgentSpaceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataAgentSpaceInfoWithOptions(request, runtime);
  }

  /**
   * Changes the role of a workspace member.
   * 
   * @param request - UpdateDataAgentWorkspaceMemberRoleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataAgentWorkspaceMemberRoleResponse
   */
  async updateDataAgentWorkspaceMemberRoleWithOptions(request: $_model.UpdateDataAgentWorkspaceMemberRoleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataAgentWorkspaceMemberRoleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.DMSUnit)) {
      query["DMSUnit"] = request.DMSUnit;
    }

    if (!$dara.isNull(request.memberId)) {
      query["MemberId"] = request.memberId;
    }

    if (!$dara.isNull(request.roleName)) {
      query["RoleName"] = request.roleName;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataAgentWorkspaceMemberRole",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataAgentWorkspaceMemberRoleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataAgentWorkspaceMemberRoleResponse({}));
  }

  /**
   * Changes the role of a workspace member.
   * 
   * @param request - UpdateDataAgentWorkspaceMemberRoleRequest
   * @returns UpdateDataAgentWorkspaceMemberRoleResponse
   */
  async updateDataAgentWorkspaceMemberRole(request: $_model.UpdateDataAgentWorkspaceMemberRoleRequest): Promise<$_model.UpdateDataAgentWorkspaceMemberRoleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDataAgentWorkspaceMemberRoleWithOptions(request, runtime);
  }

  /**
   * Updates the description of a document.
   * 
   * @param request - UpdateDocumentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDocumentResponse
   */
  async updateDocumentWithOptions(request: $_model.UpdateDocumentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDocumentResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.documentName)) {
      body["DocumentName"] = request.documentName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.newDescription)) {
      body["NewDescription"] = request.newDescription;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDocument",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDocumentResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDocumentResponse({}));
  }

  /**
   * Updates the description of a document.
   * 
   * @param request - UpdateDocumentRequest
   * @returns UpdateDocumentResponse
   */
  async updateDocument(request: $_model.UpdateDocumentRequest): Promise<$_model.UpdateDocumentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateDocumentWithOptions(request, runtime);
  }

  /**
   * Updates a knowledge base.
   * 
   * @param request - UpdateKnowledgeBaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateKnowledgeBaseResponse
   */
  async updateKnowledgeBaseWithOptions(request: $_model.UpdateKnowledgeBaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateKnowledgeBaseResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.kbUuid)) {
      query["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateKnowledgeBase",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateKnowledgeBaseResponse>(await this.callApi(params, req, runtime), new $_model.UpdateKnowledgeBaseResponse({}));
  }

  /**
   * Updates a knowledge base.
   * 
   * @param request - UpdateKnowledgeBaseRequest
   * @returns UpdateKnowledgeBaseResponse
   */
  async updateKnowledgeBase(request: $_model.UpdateKnowledgeBaseRequest): Promise<$_model.UpdateKnowledgeBaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateKnowledgeBaseWithOptions(request, runtime);
  }

  /**
   * Updates the notification channel switch or Lark account binding information for the current user.
   * 
   * @param request - UpdateMyAgenticNotificationChannelConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMyAgenticNotificationChannelConfigResponse
   */
  async updateMyAgenticNotificationChannelConfigWithOptions(request: $_model.UpdateMyAgenticNotificationChannelConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMyAgenticNotificationChannelConfigResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      body["Channel"] = request.channel;
    }

    if (!$dara.isNull(request.config)) {
      body["Config"] = request.config;
    }

    if (!$dara.isNull(request.enabled)) {
      body["Enabled"] = request.enabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMyAgenticNotificationChannelConfig",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMyAgenticNotificationChannelConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMyAgenticNotificationChannelConfigResponse({}));
  }

  /**
   * Updates the notification channel switch or Lark account binding information for the current user.
   * 
   * @param request - UpdateMyAgenticNotificationChannelConfigRequest
   * @returns UpdateMyAgenticNotificationChannelConfigResponse
   */
  async updateMyAgenticNotificationChannelConfig(request: $_model.UpdateMyAgenticNotificationChannelConfigRequest): Promise<$_model.UpdateMyAgenticNotificationChannelConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMyAgenticNotificationChannelConfigWithOptions(request, runtime);
  }

  /**
   * Updates an SQL template.
   * 
   * @param request - UpdateOneMetaOssieModelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOneMetaOssieModelResponse
   */
  async updateOneMetaOssieModelWithOptions(request: $_model.UpdateOneMetaOssieModelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOneMetaOssieModelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.docFormat)) {
      query["DocFormat"] = request.docFormat;
    }

    if (!$dara.isNull(request.document)) {
      query["Document"] = request.document;
    }

    if (!$dara.isNull(request.knowledgeUuid)) {
      query["KnowledgeUuid"] = request.knowledgeUuid;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOneMetaOssieModel",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOneMetaOssieModelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOneMetaOssieModelResponse({}));
  }

  /**
   * Updates an SQL template.
   * 
   * @param request - UpdateOneMetaOssieModelRequest
   * @returns UpdateOneMetaOssieModelResponse
   */
  async updateOneMetaOssieModel(request: $_model.UpdateOneMetaOssieModelRequest): Promise<$_model.UpdateOneMetaOssieModelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateOneMetaOssieModelWithOptions(request, runtime);
  }

  /**
   * Updates an SQL template.
   * 
   * @param request - UpdateOneMetaSqlTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOneMetaSqlTemplateResponse
   */
  async updateOneMetaSqlTemplateWithOptions(request: $_model.UpdateOneMetaSqlTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOneMetaSqlTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.catalogUuid)) {
      query["CatalogUuid"] = request.catalogUuid;
    }

    if (!$dara.isNull(request.databaseUuid)) {
      query["DatabaseUuid"] = request.databaseUuid;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.expr)) {
      query["Expr"] = request.expr;
    }

    if (!$dara.isNull(request.knowledgeUuid)) {
      query["KnowledgeUuid"] = request.knowledgeUuid;
    }

    if (!$dara.isNull(request.sqlParams)) {
      query["SqlParams"] = request.sqlParams;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOneMetaSqlTemplate",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOneMetaSqlTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOneMetaSqlTemplateResponse({}));
  }

  /**
   * Updates an SQL template.
   * 
   * @param request - UpdateOneMetaSqlTemplateRequest
   * @returns UpdateOneMetaSqlTemplateResponse
   */
  async updateOneMetaSqlTemplate(request: $_model.UpdateOneMetaSqlTemplateRequest): Promise<$_model.UpdateOneMetaSqlTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateOneMetaSqlTemplateWithOptions(request, runtime);
  }

  /**
   * Uploads a document to a knowledge base.
   * 
   * @param tmpReq - UploadDocumentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadDocumentResponse
   */
  async uploadDocumentWithOptions(tmpReq: $_model.UploadDocumentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UploadDocumentResponse> {
    tmpReq.validate();
    let request = new $_model.UploadDocumentShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.separators)) {
      request.separatorsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.separators, "Separators", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chunkOverlap)) {
      body["ChunkOverlap"] = request.chunkOverlap;
    }

    if (!$dara.isNull(request.chunkSize)) {
      body["ChunkSize"] = request.chunkSize;
    }

    if (!$dara.isNull(request.description)) {
      body["Description"] = request.description;
    }

    if (!$dara.isNull(request.documentLoaderName)) {
      body["DocumentLoaderName"] = request.documentLoaderName;
    }

    if (!$dara.isNull(request.fileName)) {
      body["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    if (!$dara.isNull(request.location)) {
      body["Location"] = request.location;
    }

    if (!$dara.isNull(request.separatorsShrink)) {
      body["Separators"] = request.separatorsShrink;
    }

    if (!$dara.isNull(request.splitterModel)) {
      body["SplitterModel"] = request.splitterModel;
    }

    if (!$dara.isNull(request.textSplitterName)) {
      body["TextSplitterName"] = request.textSplitterName;
    }

    if (!$dara.isNull(request.vlEnhance)) {
      body["VlEnhance"] = request.vlEnhance;
    }

    if (!$dara.isNull(request.zhTitleEnhance)) {
      body["ZhTitleEnhance"] = request.zhTitleEnhance;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadDocument",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadDocumentResponse>(await this.callApi(params, req, runtime), new $_model.UploadDocumentResponse({}));
  }

  /**
   * Uploads a document to a knowledge base.
   * 
   * @param request - UploadDocumentRequest
   * @returns UploadDocumentResponse
   */
  async uploadDocument(request: $_model.UploadDocumentRequest): Promise<$_model.UploadDocumentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.uploadDocumentWithOptions(request, runtime);
  }

  /**
   * Upserts document chunks into a knowledge base.
   * 
   * @param request - UpsertDocumentChunksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertDocumentChunksResponse
   */
  async upsertDocumentChunksWithOptions(request: $_model.UpsertDocumentChunksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertDocumentChunksResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.chunks)) {
      body["Chunks"] = request.chunks;
    }

    if (!$dara.isNull(request.documentName)) {
      body["DocumentName"] = request.documentName;
    }

    if (!$dara.isNull(request.kbUuid)) {
      body["KbUuid"] = request.kbUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertDocumentChunks",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertDocumentChunksResponse>(await this.callApi(params, req, runtime), new $_model.UpsertDocumentChunksResponse({}));
  }

  /**
   * Upserts document chunks into a knowledge base.
   * 
   * @param request - UpsertDocumentChunksRequest
   * @returns UpsertDocumentChunksResponse
   */
  async upsertDocumentChunks(request: $_model.UpsertDocumentChunksRequest): Promise<$_model.UpsertDocumentChunksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upsertDocumentChunksWithOptions(request, runtime);
  }

  /**
   * Queries the log of an asynchronous task in a workspace.
   * 
   * @remarks
   * Pass the `key` to view the execution log of the corresponding asynchronous task. Use this API for troubleshooting.
   * 
   * @param request - WorkspaceActionLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns WorkspaceActionLogResponse
   */
  async workspaceActionLogWithOptions(request: $_model.WorkspaceActionLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.WorkspaceActionLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.key)) {
      query["Key"] = request.key;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "WorkspaceActionLog",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.WorkspaceActionLogResponse>(await this.callApi(params, req, runtime), new $_model.WorkspaceActionLogResponse({}));
  }

  /**
   * Queries the log of an asynchronous task in a workspace.
   * 
   * @remarks
   * Pass the `key` to view the execution log of the corresponding asynchronous task. Use this API for troubleshooting.
   * 
   * @param request - WorkspaceActionLogRequest
   * @returns WorkspaceActionLogResponse
   */
  async workspaceActionLog(request: $_model.WorkspaceActionLogRequest): Promise<$_model.WorkspaceActionLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.workspaceActionLogWithOptions(request, runtime);
  }

  /**
   * Queries the status of an asynchronous task in a workspace. Operations such as a deployment return a key. Call this operation with the key to retrieve the task\\"s status.
   * 
   * @remarks
   * Provide the key returned by an asynchronous action, such as a deployment, to retrieve the task\\"s status.
   * 
   * @param request - WorkspaceActionStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns WorkspaceActionStatusResponse
   */
  async workspaceActionStatusWithOptions(request: $_model.WorkspaceActionStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.WorkspaceActionStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.key)) {
      query["Key"] = request.key;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "WorkspaceActionStatus",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.WorkspaceActionStatusResponse>(await this.callApi(params, req, runtime), new $_model.WorkspaceActionStatusResponse({}));
  }

  /**
   * Queries the status of an asynchronous task in a workspace. Operations such as a deployment return a key. Call this operation with the key to retrieve the task\\"s status.
   * 
   * @remarks
   * Provide the key returned by an asynchronous action, such as a deployment, to retrieve the task\\"s status.
   * 
   * @param request - WorkspaceActionStatusRequest
   * @returns WorkspaceActionStatusResponse
   */
  async workspaceActionStatus(request: $_model.WorkspaceActionStatusRequest): Promise<$_model.WorkspaceActionStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.workspaceActionStatusWithOptions(request, runtime);
  }

  /**
   * This asynchronous API returns a key. Use this key to query the WorkspaceActionStatus API for the code deployment status.
   * 
   * @remarks
   * Deploys the code in a workspace.
   * 
   * @param request - WorkspaceCodePublishRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns WorkspaceCodePublishResponse
   */
  async workspaceCodePublishWithOptions(request: $_model.WorkspaceCodePublishRequest, runtime: $dara.RuntimeOptions): Promise<$_model.WorkspaceCodePublishResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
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
      action: "WorkspaceCodePublish",
      version: "2025-04-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.WorkspaceCodePublishResponse>(await this.callApi(params, req, runtime), new $_model.WorkspaceCodePublishResponse({}));
  }

  /**
   * This asynchronous API returns a key. Use this key to query the WorkspaceActionStatus API for the code deployment status.
   * 
   * @remarks
   * Deploys the code in a workspace.
   * 
   * @param request - WorkspaceCodePublishRequest
   * @returns WorkspaceCodePublishResponse
   */
  async workspaceCodePublish(request: $_model.WorkspaceCodePublishRequest): Promise<$_model.WorkspaceCodePublishResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.workspaceCodePublishWithOptions(request, runtime);
  }

}
