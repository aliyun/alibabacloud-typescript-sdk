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
    this._productId = "dms-dg";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("dms-dg", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Connects databases from other cloud providers or on-premises environments to Alibaba Cloud.
   * 
   * @param request - AddDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDatabaseResponse
   */
  async addDatabaseWithOptions(request: $_model.AddDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dbDescription)) {
      body["DbDescription"] = request.dbDescription;
    }

    if (!$dara.isNull(request.dbName)) {
      body["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.dbPassword)) {
      body["DbPassword"] = request.dbPassword;
    }

    if (!$dara.isNull(request.dbType)) {
      body["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.dbUserName)) {
      body["DbUserName"] = request.dbUserName;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDatabase",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.AddDatabaseResponse({}));
  }

  /**
   * Connects databases from other cloud providers or on-premises environments to Alibaba Cloud.
   * 
   * @param request - AddDatabaseRequest
   * @returns AddDatabaseResponse
   */
  async addDatabase(request: $_model.AddDatabaseRequest): Promise<$_model.AddDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDatabaseWithOptions(request, runtime);
  }

  /**
   * Adds multiple databases to a database gateway.
   * 
   * @param request - AddDatabaseListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDatabaseListResponse
   */
  async addDatabaseListWithOptions(request: $_model.AddDatabaseListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddDatabaseListResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.databaseString)) {
      body["DatabaseString"] = request.databaseString;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDatabaseList",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDatabaseListResponse>(await this.callApi(params, req, runtime), new $_model.AddDatabaseListResponse({}));
  }

  /**
   * Adds multiple databases to a database gateway.
   * 
   * @param request - AddDatabaseListRequest
   * @returns AddDatabaseListResponse
   */
  async addDatabaseList(request: $_model.AddDatabaseListRequest): Promise<$_model.AddDatabaseListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addDatabaseListWithOptions(request, runtime);
  }

  /**
   * Checks whether the current user has activated Database Gateway.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDGEnabledResponse
   */
  async checkDGEnabledWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.CheckDGEnabledResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "CheckDGEnabled",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDGEnabledResponse>(await this.callApi(params, req, runtime), new $_model.CheckDGEnabledResponse({}));
  }

  /**
   * Checks whether the current user has activated Database Gateway.
   * @returns CheckDGEnabledResponse
   */
  async checkDGEnabled(): Promise<$_model.CheckDGEnabledResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDGEnabledWithOptions(runtime);
  }

  /**
   * Tests database connectivity.
   * 
   * @param request - ConnectDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConnectDatabaseResponse
   */
  async connectDatabaseWithOptions(request: $_model.ConnectDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConnectDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbName)) {
      body["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.dbPassword)) {
      body["DbPassword"] = request.dbPassword;
    }

    if (!$dara.isNull(request.dbType)) {
      body["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.dbUserName)) {
      body["DbUserName"] = request.dbUserName;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConnectDatabase",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConnectDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.ConnectDatabaseResponse({}));
  }

  /**
   * Tests database connectivity.
   * 
   * @param request - ConnectDatabaseRequest
   * @returns ConnectDatabaseResponse
   */
  async connectDatabase(request: $_model.ConnectDatabaseRequest): Promise<$_model.ConnectDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.connectDatabaseWithOptions(request, runtime);
  }

  /**
   * Creates a database gateway.
   * 
   * @param request - CreateGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayResponse
   */
  async createGatewayWithOptions(request: $_model.CreateGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayDesc)) {
      body["GatewayDesc"] = request.gatewayDesc;
    }

    if (!$dara.isNull(request.gatewayName)) {
      body["GatewayName"] = request.gatewayName;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGateway",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayResponse({}));
  }

  /**
   * Creates a database gateway.
   * 
   * @param request - CreateGatewayRequest
   * @returns CreateGatewayResponse
   */
  async createGateway(request: $_model.CreateGatewayRequest): Promise<$_model.CreateGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayWithOptions(request, runtime);
  }

  /**
   * Generates the verification code required for on-premises gateway installation. This verification code corresponds to the gateway created in the cloud.
   * 
   * @param request - CreateGatewayVerifyCodeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayVerifyCodeResponse
   */
  async createGatewayVerifyCodeWithOptions(request: $_model.CreateGatewayVerifyCodeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayVerifyCodeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayVerifyCode",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayVerifyCodeResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayVerifyCodeResponse({}));
  }

  /**
   * Generates the verification code required for on-premises gateway installation. This verification code corresponds to the gateway created in the cloud.
   * 
   * @param request - CreateGatewayVerifyCodeRequest
   * @returns CreateGatewayVerifyCodeResponse
   */
  async createGatewayVerifyCode(request: $_model.CreateGatewayVerifyCodeRequest): Promise<$_model.CreateGatewayVerifyCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayVerifyCodeWithOptions(request, runtime);
  }

  /**
   * Deletes a database added to a Database Gateway.
   * 
   * @param request - DeleteDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDatabaseResponse
   */
  async deleteDatabaseWithOptions(request: $_model.DeleteDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDatabase",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDatabaseResponse({}));
  }

  /**
   * Deletes a database added to a Database Gateway.
   * 
   * @param request - DeleteDatabaseRequest
   * @returns DeleteDatabaseResponse
   */
  async deleteDatabase(request: $_model.DeleteDatabaseRequest): Promise<$_model.DeleteDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDatabaseWithOptions(request, runtime);
  }

  /**
   * Deletes a specified gateway.
   * 
   * @param request - DeleteGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayResponse
   */
  async deleteGatewayWithOptions(request: $_model.DeleteGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGateway",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayResponse({}));
  }

  /**
   * Deletes a specified gateway.
   * 
   * @param request - DeleteGatewayRequest
   * @returns DeleteGatewayResponse
   */
  async deleteGateway(request: $_model.DeleteGatewayRequest): Promise<$_model.DeleteGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayWithOptions(request, runtime);
  }

  /**
   * Deletes a specified database gateway node.
   * 
   * @param request - DeleteGatewayInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayInstanceResponse
   */
  async deleteGatewayInstanceWithOptions(request: $_model.DeleteGatewayInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayInstanceId)) {
      body["GatewayInstanceId"] = request.gatewayInstanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayInstance",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayInstanceResponse({}));
  }

  /**
   * Deletes a specified database gateway node.
   * 
   * @param request - DeleteGatewayInstanceRequest
   * @returns DeleteGatewayInstanceResponse
   */
  async deleteGatewayInstance(request: $_model.DeleteGatewayInstanceRequest): Promise<$_model.DeleteGatewayInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayInstanceWithOptions(request, runtime);
  }

  /**
   * Retrieves the regions where Database Gateway can be created.
   * 
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2023-09-14",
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
   * Retrieves the regions where Database Gateway can be created.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * Retrieves the download URL of the gateway program. Any Alibaba Cloud user can download the program without authentication.
   * 
   * @param request - DownloadGatewayProgramRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DownloadGatewayProgramResponse
   */
  async downloadGatewayProgramWithOptions(request: $_model.DownloadGatewayProgramRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DownloadGatewayProgramResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dgVersion)) {
      body["DgVersion"] = request.dgVersion;
    }

    if (!$dara.isNull(request.userOS)) {
      body["UserOS"] = request.userOS;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DownloadGatewayProgram",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DownloadGatewayProgramResponse>(await this.callApi(params, req, runtime), new $_model.DownloadGatewayProgramResponse({}));
  }

  /**
   * Retrieves the download URL of the gateway program. Any Alibaba Cloud user can download the program without authentication.
   * 
   * @param request - DownloadGatewayProgramRequest
   * @returns DownloadGatewayProgramResponse
   */
  async downloadGatewayProgram(request: $_model.DownloadGatewayProgramRequest): Promise<$_model.DownloadGatewayProgramResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.downloadGatewayProgramWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a gateway, including the creator of the gateway and the number of running gateway nodes.
   * 
   * @param request - FindUserGatewayByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FindUserGatewayByIdResponse
   */
  async findUserGatewayByIdWithOptions(request: $_model.FindUserGatewayByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.FindUserGatewayByIdResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FindUserGatewayById",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.FindUserGatewayByIdResponse>(await this.callApi(params, req, runtime), new $_model.FindUserGatewayByIdResponse({}));
  }

  /**
   * Retrieves the details of a gateway, including the creator of the gateway and the number of running gateway nodes.
   * 
   * @param request - FindUserGatewayByIdRequest
   * @returns FindUserGatewayByIdResponse
   */
  async findUserGatewayById(request: $_model.FindUserGatewayByIdRequest): Promise<$_model.FindUserGatewayByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.findUserGatewayByIdWithOptions(request, runtime);
  }

  /**
   * Queries the list of databases added to a specified gateway.
   * 
   * @param request - GetUserDatabasesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserDatabasesResponse
   */
  async getUserDatabasesWithOptions(request: $_model.GetUserDatabasesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserDatabasesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbType)) {
      body["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchKey)) {
      body["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserDatabases",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserDatabasesResponse>(await this.callApi(params, req, runtime), new $_model.GetUserDatabasesResponse({}));
  }

  /**
   * Queries the list of databases added to a specified gateway.
   * 
   * @param request - GetUserDatabasesRequest
   * @returns GetUserDatabasesResponse
   */
  async getUserDatabases(request: $_model.GetUserDatabasesRequest): Promise<$_model.GetUserDatabasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserDatabasesWithOptions(request, runtime);
  }

  /**
   * Retrieves the details of a gateway node.
   * 
   * @param request - GetUserGatewayInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserGatewayInstancesResponse
   */
  async getUserGatewayInstancesWithOptions(request: $_model.GetUserGatewayInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserGatewayInstancesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserGatewayInstances",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserGatewayInstancesResponse>(await this.callApi(params, req, runtime), new $_model.GetUserGatewayInstancesResponse({}));
  }

  /**
   * Retrieves the details of a gateway node.
   * 
   * @param request - GetUserGatewayInstancesRequest
   * @returns GetUserGatewayInstancesResponse
   */
  async getUserGatewayInstances(request: $_model.GetUserGatewayInstancesRequest): Promise<$_model.GetUserGatewayInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserGatewayInstancesWithOptions(request, runtime);
  }

  /**
   * Retrieves the list of DG gateways created by the user.
   * 
   * @param request - GetUserGatewaysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUserGatewaysResponse
   */
  async getUserGatewaysWithOptions(request: $_model.GetUserGatewaysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetUserGatewaysResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchKey)) {
      body["SearchKey"] = request.searchKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUserGateways",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUserGatewaysResponse>(await this.callApi(params, req, runtime), new $_model.GetUserGatewaysResponse({}));
  }

  /**
   * Retrieves the list of DG gateways created by the user.
   * 
   * @param request - GetUserGatewaysRequest
   * @returns GetUserGatewaysResponse
   */
  async getUserGateways(request: $_model.GetUserGatewaysRequest): Promise<$_model.GetUserGatewaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getUserGatewaysWithOptions(request, runtime);
  }

  /**
   * Retrieves a list of database access points.
   * 
   * @param request - ListDatabaseAccessPointRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatabaseAccessPointResponse
   */
  async listDatabaseAccessPointWithOptions(request: $_model.ListDatabaseAccessPointRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatabaseAccessPointResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbInstanceId)) {
      body["DbInstanceId"] = request.dbInstanceId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.pageNumber)) {
      body["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.searchKey)) {
      body["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatabaseAccessPoint",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatabaseAccessPointResponse>(await this.callApi(params, req, runtime), new $_model.ListDatabaseAccessPointResponse({}));
  }

  /**
   * Retrieves a list of database access points.
   * 
   * @param request - ListDatabaseAccessPointRequest
   * @returns ListDatabaseAccessPointResponse
   */
  async listDatabaseAccessPoint(request: $_model.ListDatabaseAccessPointRequest): Promise<$_model.ListDatabaseAccessPointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDatabaseAccessPointWithOptions(request, runtime);
  }

  /**
   * Modifies the description and other information of a database.
   * 
   * @param request - ModifyDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDatabaseResponse
   */
  async modifyDatabaseWithOptions(request: $_model.ModifyDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dbDescription)) {
      body["DbDescription"] = request.dbDescription;
    }

    if (!$dara.isNull(request.dbName)) {
      body["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.dbPassword)) {
      body["DbPassword"] = request.dbPassword;
    }

    if (!$dara.isNull(request.dbType)) {
      body["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.dbUserName)) {
      body["DbUserName"] = request.dbUserName;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDatabase",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDatabaseResponse({}));
  }

  /**
   * Modifies the description and other information of a database.
   * 
   * @param request - ModifyDatabaseRequest
   * @returns ModifyDatabaseResponse
   */
  async modifyDatabase(request: $_model.ModifyDatabaseRequest): Promise<$_model.ModifyDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDatabaseWithOptions(request, runtime);
  }

  /**
   * Call this API to modify the basic information of a gateway, including the gateway name and gateway description.
   * 
   * @param request - ModifyGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyGatewayResponse
   */
  async modifyGatewayWithOptions(request: $_model.ModifyGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayDesc)) {
      body["GatewayDesc"] = request.gatewayDesc;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayName)) {
      body["GatewayName"] = request.gatewayName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyGateway",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyGatewayResponse>(await this.callApi(params, req, runtime), new $_model.ModifyGatewayResponse({}));
  }

  /**
   * Call this API to modify the basic information of a gateway, including the gateway name and gateway description.
   * 
   * @param request - ModifyGatewayRequest
   * @returns ModifyGatewayResponse
   */
  async modifyGateway(request: $_model.ModifyGatewayRequest): Promise<$_model.ModifyGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyGatewayWithOptions(request, runtime);
  }

  /**
   * Call this API operation to reconnect a database gateway to a database.
   * 
   * @param request - RetryDatabaseRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RetryDatabaseResponse
   */
  async retryDatabaseWithOptions(request: $_model.RetryDatabaseRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RetryDatabaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dbDescription)) {
      body["DbDescription"] = request.dbDescription;
    }

    if (!$dara.isNull(request.dbName)) {
      body["DbName"] = request.dbName;
    }

    if (!$dara.isNull(request.dbPassword)) {
      body["DbPassword"] = request.dbPassword;
    }

    if (!$dara.isNull(request.dbType)) {
      body["DbType"] = request.dbType;
    }

    if (!$dara.isNull(request.dbUserName)) {
      body["DbUserName"] = request.dbUserName;
    }

    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.host)) {
      body["Host"] = request.host;
    }

    if (!$dara.isNull(request.port)) {
      body["Port"] = request.port;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RetryDatabase",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RetryDatabaseResponse>(await this.callApi(params, req, runtime), new $_model.RetryDatabaseResponse({}));
  }

  /**
   * Call this API operation to reconnect a database gateway to a database.
   * 
   * @param request - RetryDatabaseRequest
   * @returns RetryDatabaseResponse
   */
  async retryDatabase(request: $_model.RetryDatabaseRequest): Promise<$_model.RetryDatabaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.retryDatabaseWithOptions(request, runtime);
  }

  /**
   * Stops a gateway.
   * 
   * @param request - StopGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopGatewayResponse
   */
  async stopGatewayWithOptions(request: $_model.StopGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.StopGatewayResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.gatewayId)) {
      body["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayInstanceId)) {
      body["GatewayInstanceId"] = request.gatewayInstanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "StopGateway",
      version: "2023-09-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopGatewayResponse>(await this.callApi(params, req, runtime), new $_model.StopGatewayResponse({}));
  }

  /**
   * Stops a gateway.
   * 
   * @param request - StopGatewayRequest
   * @returns StopGatewayResponse
   */
  async stopGateway(request: $_model.StopGatewayRequest): Promise<$_model.StopGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.stopGatewayWithOptions(request, runtime);
  }

}
