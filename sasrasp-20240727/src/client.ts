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
    this._productId = "SasRasp";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("sasrasp", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Queries the attack prevention counters.
   * 
   * @param request - DescribeAttackProtectionCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAttackProtectionCountResponse
   */
  async describeAttackProtectionCountWithOptions(request: $_model.DescribeAttackProtectionCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAttackProtectionCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.endTimestamp)) {
      query["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.startTimestamp)) {
      query["StartTimestamp"] = request.startTimestamp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAttackProtectionCount",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAttackProtectionCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAttackProtectionCountResponse({}));
  }

  /**
   * Queries the attack prevention counters.
   * 
   * @param request - DescribeAttackProtectionCountRequest
   * @returns DescribeAttackProtectionCountResponse
   */
  async describeAttackProtectionCount(request: $_model.DescribeAttackProtectionCountRequest): Promise<$_model.DescribeAttackProtectionCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAttackProtectionCountWithOptions(request, runtime);
  }

  /**
   * Queries the details of attack information on the attack alert page.
   * 
   * @param request - DescribeAttacksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAttacksResponse
   */
  async describeAttacksWithOptions(request: $_model.DescribeAttacksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAttacksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentType)) {
      query["AgentType"] = request.agentType;
    }

    if (!$dara.isNull(request.applicationId)) {
      query["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.attackHostId)) {
      query["AttackHostId"] = request.attackHostId;
    }

    if (!$dara.isNull(request.attackType)) {
      query["AttackType"] = request.attackType;
    }

    if (!$dara.isNull(request.attackUrl)) {
      query["AttackUrl"] = request.attackUrl;
    }

    if (!$dara.isNull(request.endTimestamp)) {
      query["EndTimestamp"] = request.endTimestamp;
    }

    if (!$dara.isNull(request.handleStatus)) {
      query["HandleStatus"] = request.handleStatus;
    }

    if (!$dara.isNull(request.handlerType)) {
      query["HandlerType"] = request.handlerType;
    }

    if (!$dara.isNull(request.hostname)) {
      query["Hostname"] = request.hostname;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pid)) {
      query["Pid"] = request.pid;
    }

    if (!$dara.isNull(request.raspType)) {
      query["RaspType"] = request.raspType;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.remote)) {
      query["Remote"] = request.remote;
    }

    if (!$dara.isNull(request.severity)) {
      query["Severity"] = request.severity;
    }

    if (!$dara.isNull(request.startTimestamp)) {
      query["StartTimestamp"] = request.startTimestamp;
    }

    if (!$dara.isNull(request.unionId)) {
      query["UnionId"] = request.unionId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAttacks",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAttacksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAttacksResponse({}));
  }

  /**
   * Queries the details of attack information on the attack alert page.
   * 
   * @param request - DescribeAttacksRequest
   * @returns DescribeAttacksResponse
   */
  async describeAttacks(request: $_model.DescribeAttacksRequest): Promise<$_model.DescribeAttacksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAttacksWithOptions(request, runtime);
  }

  /**
   * Queries the Runtime Application Self-Protection (RASP) accessed state of pods in a Serverless App Engine (SAE) application based on a list of pod IDs.
   * 
   * @param request - DescribeSaeMsgByPodListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSaeMsgByPodListResponse
   */
  async describeSaeMsgByPodListWithOptions(request: $_model.DescribeSaeMsgByPodListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSaeMsgByPodListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.podIdList)) {
      query["PodIdList"] = request.podIdList;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSaeMsgByPodList",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSaeMsgByPodListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSaeMsgByPodListResponse({}));
  }

  /**
   * Queries the Runtime Application Self-Protection (RASP) accessed state of pods in a Serverless App Engine (SAE) application based on a list of pod IDs.
   * 
   * @param request - DescribeSaeMsgByPodListRequest
   * @returns DescribeSaeMsgByPodListResponse
   */
  async describeSaeMsgByPodList(request: $_model.DescribeSaeMsgByPodListRequest): Promise<$_model.DescribeSaeMsgByPodListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSaeMsgByPodListWithOptions(request, runtime);
  }

  /**
   * Queries the application group information of SAS RASP.
   * 
   * @param request - DescribeSasApplicationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSasApplicationsResponse
   */
  async describeSasApplicationsWithOptions(request: $_model.DescribeSasApplicationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSasApplicationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationName)) {
      query["ApplicationName"] = request.applicationName;
    }

    if (!$dara.isNull(request.excludeHasIpTask)) {
      query["ExcludeHasIpTask"] = request.excludeHasIpTask;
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

    if (!$dara.isNull(request.protectionMode)) {
      query["ProtectionMode"] = request.protectionMode;
    }

    if (!$dara.isNull(request.protectionSwitch)) {
      query["ProtectionSwitch"] = request.protectionSwitch;
    }

    if (!$dara.isNull(request.raspType)) {
      query["RaspType"] = request.raspType;
    }

    if (!$dara.isNull(request.sortField)) {
      query["SortField"] = request.sortField;
    }

    if (!$dara.isNull(request.sortOrder)) {
      query["SortOrder"] = request.sortOrder;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSasApplications",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSasApplicationsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSasApplicationsResponse({}));
  }

  /**
   * Queries the application group information of SAS RASP.
   * 
   * @param request - DescribeSasApplicationsRequest
   * @returns DescribeSasApplicationsResponse
   */
  async describeSasApplications(request: $_model.DescribeSasApplicationsRequest): Promise<$_model.DescribeSasApplicationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSasApplicationsWithOptions(request, runtime);
  }

  /**
   * Performs a paged query on the RASP probe onboarding records of a specified application by using paging.
   * 
   * @param request - DescribeSasAttachRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSasAttachRecordsResponse
   */
  async describeSasAttachRecordsWithOptions(request: $_model.DescribeSasAttachRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSasAttachRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.applicationId)) {
      query["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.attachRegionId)) {
      query["AttachRegionId"] = request.attachRegionId;
    }

    if (!$dara.isNull(request.attachState)) {
      query["AttachState"] = request.attachState;
    }

    if (!$dara.isNull(request.attachSwitch)) {
      query["AttachSwitch"] = request.attachSwitch;
    }

    if (!$dara.isNull(request.ecsUuID)) {
      query["EcsUuID"] = request.ecsUuID;
    }

    if (!$dara.isNull(request.hostIdList)) {
      query["HostIdList"] = request.hostIdList;
    }

    if (!$dara.isNull(request.installState)) {
      query["InstallState"] = request.installState;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.internetIp)) {
      query["InternetIp"] = request.internetIp;
    }

    if (!$dara.isNull(request.intranetIp)) {
      query["IntranetIp"] = request.intranetIp;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.saeAppId)) {
      query["SaeAppId"] = request.saeAppId;
    }

    if (!$dara.isNull(request.vendorName)) {
      query["VendorName"] = request.vendorName;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSasAttachRecords",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSasAttachRecordsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSasAttachRecordsResponse({}));
  }

  /**
   * Performs a paged query on the RASP probe onboarding records of a specified application by using paging.
   * 
   * @param request - DescribeSasAttachRecordsRequest
   * @returns DescribeSasAttachRecordsResponse
   */
  async describeSasAttachRecords(request: $_model.DescribeSasAttachRecordsRequest): Promise<$_model.DescribeSasAttachRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSasAttachRecordsWithOptions(request, runtime);
  }

  /**
   * Queries the Runtime Application Self-Protection (RASP) onboarding details of a specified ECS asset by using paging.
   * 
   * @param request - DescribeSasEcsAttachMsgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSasEcsAttachMsgResponse
   */
  async describeSasEcsAttachMsgWithOptions(request: $_model.DescribeSasEcsAttachMsgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSasEcsAttachMsgResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ecsUuID)) {
      query["EcsUuID"] = request.ecsUuID;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      body["Lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSasEcsAttachMsg",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSasEcsAttachMsgResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSasEcsAttachMsgResponse({}));
  }

  /**
   * Queries the Runtime Application Self-Protection (RASP) onboarding details of a specified ECS asset by using paging.
   * 
   * @param request - DescribeSasEcsAttachMsgRequest
   * @returns DescribeSasEcsAttachMsgResponse
   */
  async describeSasEcsAttachMsg(request: $_model.DescribeSasEcsAttachMsgRequest): Promise<$_model.DescribeSasEcsAttachMsgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSasEcsAttachMsgWithOptions(request, runtime);
  }

  /**
   * Performs a paging query to retrieve application protection instances and their associated applications, hosts, and RASP agents.
   * 
   * @param request - DescribeSasInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSasInstancesResponse
   */
  async describeSasInstancesWithOptions(request: $_model.DescribeSasInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSasInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessMethod)) {
      query["AccessMethod"] = request.accessMethod;
    }

    if (!$dara.isNull(request.agentVersion)) {
      query["AgentVersion"] = request.agentVersion;
    }

    if (!$dara.isNull(request.applicationId)) {
      query["ApplicationId"] = request.applicationId;
    }

    if (!$dara.isNull(request.circuitSwitch)) {
      query["CircuitSwitch"] = request.circuitSwitch;
    }

    if (!$dara.isNull(request.hostIdList)) {
      query["HostIdList"] = request.hostIdList;
    }

    if (!$dara.isNull(request.hostName)) {
      query["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.hostname)) {
      query["Hostname"] = request.hostname;
    }

    if (!$dara.isNull(request.ip)) {
      query["Ip"] = request.ip;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.raspType)) {
      query["RaspType"] = request.raspType;
    }

    if (!$dara.isNull(request.saleValidity)) {
      query["SaleValidity"] = request.saleValidity;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSasInstances",
      version: "2024-07-27",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSasInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSasInstancesResponse({}));
  }

  /**
   * Performs a paging query to retrieve application protection instances and their associated applications, hosts, and RASP agents.
   * 
   * @param request - DescribeSasInstancesRequest
   * @returns DescribeSasInstancesResponse
   */
  async describeSasInstances(request: $_model.DescribeSasInstancesRequest): Promise<$_model.DescribeSasInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSasInstancesWithOptions(request, runtime);
  }

}
