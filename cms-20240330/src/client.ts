// This file is auto-generated, don't edit it
import { Readable } from 'stream';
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
    this._productId = "Cms";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-beijing': "metrics.cn-beijing.aliyuncs.com",
      'cn-zhengzhou-jva': "metrics.cn-zhengzhou-jva.aliyuncs.com",
      'cn-heyuan': "metrics.cn-heyuan.aliyuncs.com",
      'cn-zhangjiakou': "metrics.cn-zhangjiakou.aliyuncs.com",
      'ap-northeast-2': "metrics.ap-northeast-2.aliyuncs.com",
      'ap-northeast-1': "metrics.ap-northeast-1.aliyuncs.com",
      'ap-southeast-1': "metrics.ap-southeast-1.aliyuncs.com",
      'ap-southeast-2': "metrics.ap-southeast-2.aliyuncs.com",
      'ap-southeast-3': "metrics.ap-southeast-3.aliyuncs.com",
      'ap-southeast-5': "metrics.ap-southeast-5.aliyuncs.com",
      'ap-southeast-6': "metrics.ap-southeast-6.aliyuncs.com",
      'ap-southeast-7': "metrics.ap-southeast-7.aliyuncs.com",
      'ap-southeast-8': "metrics.ap-southeast-8.aliyuncs.com",
      'cn-zhongwei': "metrics.cn-zhongwei.aliyuncs.com",
      'cn-wulanchabu': "metrics.cn-wulanchabu.aliyuncs.com",
      'cn-qingdao': "metrics.cn-qingdao.aliyuncs.com",
      'cn-wuhan-lr': "metrics.cn-wuhan-lr.aliyuncs.com",
      'cn-shanghai': "metrics.cn-shanghai.aliyuncs.com",
      'cn-hongkong': "metrics.cn-hongkong.aliyuncs.com",
      'cn-shenzhen': "metrics.cn-shenzhen.aliyuncs.com",
      'cn-nanjing': "metrics.cn-nanjing.aliyuncs.com",
      'cn-fuzhou': "metrics.cn-fuzhou.aliyuncs.com",
      'cn-chengdu': "metrics.cn-chengdu.aliyuncs.com",
      'cn-guangzhou': "metrics.cn-guangzhou.aliyuncs.com",
      'cn-huhehaote': "metrics.cn-huhehaote.aliyuncs.com",
      'cn-hangzhou': "metrics.cn-hangzhou.aliyuncs.com",
      'us-southeast-1': "metrics.us-southeast-1.aliyuncs.com",
      'eu-west-1': "metrics.eu-west-1.aliyuncs.com",
      'eu-west-2': "metrics.eu-west-2.aliyuncs.com",
      'eu-west-3': "metrics.eu-west-3.aliyuncs.com",
      'eu-central-1': "metrics.eu-central-1.aliyuncs.com",
      'us-east-1': "metrics.us-east-1.aliyuncs.com",
      'sa-east-1': "metrics.sa-east-1.aliyuncs.com",
      'us-west-1': "metrics.us-west-1.aliyuncs.com",
      'na-south-1': "metrics.na-south-1.aliyuncs.com",
      'me-east-1': "metrics.me-east-1.aliyuncs.com",
      'ap-south-1': "metrics.ap-south-1.aliyuncs.com",
      'me-central-1': "metrics.me-central-1.aliyuncs.com",
      'cn-hangzhou-finance': "metrics.cn-hangzhou-finance.aliyuncs.com",
      'cn-shenzhen-finance-1': "metrics.cn-shenzhen-finance-1.aliyuncs.com",
      'cn-beijing-finance-1': "metrics.cn-beijing-finance-1.aliyuncs.com",
      'cn-shanghai-finance-1': "metrics.cn-shanghai-finance-1.aliyuncs.com",
      'cn-wulanchabu-gic-1': "metrics.cn-wulanchabu-gic-1.aliyuncs.com",
      'cn-heyuan-acdr-1': "metrics.cn-heyuan-acdr-1.aliyuncs.com",
      'cn-north-2-gov-1': "metrics.cn-north-2-gov-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("cms", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Activates the contact channel.
   * 
   * @param request - ActiveContactChannelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ActiveContactChannelResponse
   */
  async activeContactChannelWithOptions(request: $_model.ActiveContactChannelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ActiveContactChannelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.code)) {
      query["code"] = request.code;
    }

    if (!$dara.isNull(request.site)) {
      query["site"] = request.site;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ActiveContactChannel",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contacts/action/activate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ActiveContactChannelResponse>(await this.callApi(params, req, runtime), new $_model.ActiveContactChannelResponse({}));
  }

  /**
   * Activates the contact channel.
   * 
   * @param request - ActiveContactChannelRequest
   * @returns ActiveContactChannelResponse
   */
  async activeContactChannel(request: $_model.ActiveContactChannelRequest): Promise<$_model.ActiveContactChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.activeContactChannelWithOptions(request, headers, runtime);
  }

  /**
   * Writes context.
   * 
   * @param request - AddContextsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddContextsResponse
   */
  async addContextsWithOptions(workspace: string, contextStoreName: string, request: $_model.AddContextsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddContextsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextType)) {
      body["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.items)) {
      body["items"] = request.items;
    }

    if (!$dara.isNull(request.memoryType)) {
      body["memoryType"] = request.memoryType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddContexts",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddContextsResponse>(await this.callApi(params, req, runtime), new $_model.AddContextsResponse({}));
  }

  /**
   * Writes context.
   * 
   * @param request - AddContextsRequest
   * @returns AddContextsResponse
   */
  async addContexts(workspace: string, contextStoreName: string, request: $_model.AddContextsRequest): Promise<$_model.AddContextsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addContextsWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Adds new facts, messages, or metadata to the memory store of a user. The Add Memory endpoint accepts raw text or conversation turns and initiates an asynchronous commit for them so that the memory is ready for subsequent operations such as search, retrieve, and graph queries.
   * 
   * @param request - AddMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddMemoriesResponse
   */
  async addMemoriesWithOptions(workspace: string, memoryStoreName: string, request: $_model.AddMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddMemoriesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.asyncMode)) {
      body["asyncMode"] = request.asyncMode;
    }

    if (!$dara.isNull(request.customInstructions)) {
      body["customInstructions"] = request.customInstructions;
    }

    if (!$dara.isNull(request.infer)) {
      body["infer"] = request.infer;
    }

    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.metadata)) {
      body["metadata"] = request.metadata;
    }

    if (!$dara.isNull(request.runId)) {
      body["runId"] = request.runId;
    }

    if (!$dara.isNull(request.timestamp)) {
      body["timestamp"] = request.timestamp;
    }

    if (!$dara.isNull(request.userId)) {
      body["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddMemories",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.AddMemoriesResponse({}));
  }

  /**
   * Adds new facts, messages, or metadata to the memory store of a user. The Add Memory endpoint accepts raw text or conversation turns and initiates an asynchronous commit for them so that the memory is ready for subsequent operations such as search, retrieve, and graph queries.
   * 
   * @param request - AddMemoriesRequest
   * @returns AddMemoriesResponse
   */
  async addMemories(workspace: string, memoryStoreName: string, request: $_model.AddMemoriesRequest): Promise<$_model.AddMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addMemoriesWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Applies a Runbook alert rule template to a specified workspace and creates or updates alert rules based on the matching results.
   * 
   * @param request - ApplyAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyAlertRuleTemplateResponse
   */
  async applyAlertRuleTemplateWithOptions(request: $_model.ApplyAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyAlertRuleTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.async)) {
      query["async"] = request.async;
    }

    if (!$dara.isNull(request.bizType)) {
      query["bizType"] = request.bizType;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["sourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      body["body"] = request.body;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplate/applyAlertRuleTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ApplyAlertRuleTemplateResponse({}));
  }

  /**
   * Applies a Runbook alert rule template to a specified workspace and creates or updates alert rules based on the matching results.
   * 
   * @param request - ApplyAlertRuleTemplateRequest
   * @returns ApplyAlertRuleTemplateResponse
   */
  async applyAlertRuleTemplate(request: $_model.ApplyAlertRuleTemplateRequest): Promise<$_model.ApplyAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.applyAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Modifies the resource group of a resource.
   * 
   * @param request - ChangeResourceGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroupWithOptions(request: $_model.ChangeResourceGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeResourceGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      body["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeResourceGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/resourcegroup`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeResourceGroupResponse({}));
  }

  /**
   * Modifies the resource group of a resource.
   * 
   * @param request - ChangeResourceGroupRequest
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroup(request: $_model.ChangeResourceGroupRequest): Promise<$_model.ChangeResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.changeResourceGroupWithOptions(request, headers, runtime);
  }

  /**
   * Counts the number of alert history records grouped by specified field values.
   * 
   * @param tmpReq - CountAlertHistoriesByFieldsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CountAlertHistoriesByFieldsResponse
   */
  async countAlertHistoriesByFieldsWithOptions(tmpReq: $_model.CountAlertHistoriesByFieldsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CountAlertHistoriesByFieldsResponse> {
    tmpReq.validate();
    let request = new $_model.CountAlertHistoriesByFieldsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.fieldList)) {
      request.fieldListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.fieldList, "fieldList", "json");
    }

    if (!$dara.isNull(tmpReq.labelFilter)) {
      request.labelFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelFilter, "labelFilter", "json");
    }

    if (!$dara.isNull(tmpReq.notificationFilter)) {
      request.notificationFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.notificationFilter, "notificationFilter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleId)) {
      query["alertRuleId"] = request.alertRuleId;
    }

    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.displayNameKeyWord)) {
      query["displayNameKeyWord"] = request.displayNameKeyWord;
    }

    if (!$dara.isNull(request.fieldListShrink)) {
      query["fieldList"] = request.fieldListShrink;
    }

    if (!$dara.isNull(request.instanceKey)) {
      query["instanceKey"] = request.instanceKey;
    }

    if (!$dara.isNull(request.labelFilterShrink)) {
      query["labelFilter"] = request.labelFilterShrink;
    }

    if (!$dara.isNull(request.latestLevel)) {
      query["latestLevel"] = request.latestLevel;
    }

    if (!$dara.isNull(request.maxLevel)) {
      query["maxLevel"] = request.maxLevel;
    }

    if (!$dara.isNull(request.notificationFilterShrink)) {
      query["notificationFilter"] = request.notificationFilterShrink;
    }

    if (!$dara.isNull(request.observeResourceGlobalScope)) {
      query["observeResourceGlobalScope"] = request.observeResourceGlobalScope;
    }

    if (!$dara.isNull(request.observeResourceInstanceId)) {
      query["observeResourceInstanceId"] = request.observeResourceInstanceId;
    }

    if (!$dara.isNull(request.observeResourceType)) {
      query["observeResourceType"] = request.observeResourceType;
    }

    if (!$dara.isNull(request.startTimeFrom)) {
      query["startTimeFrom"] = request.startTimeFrom;
    }

    if (!$dara.isNull(request.startTimeTo)) {
      query["startTimeTo"] = request.startTimeTo;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CountAlertHistoriesByFields",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertHistories/countByFields`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CountAlertHistoriesByFieldsResponse>(await this.callApi(params, req, runtime), new $_model.CountAlertHistoriesByFieldsResponse({}));
  }

  /**
   * Counts the number of alert history records grouped by specified field values.
   * 
   * @param request - CountAlertHistoriesByFieldsRequest
   * @returns CountAlertHistoriesByFieldsResponse
   */
  async countAlertHistoriesByFields(request: $_model.CountAlertHistoriesByFieldsRequest): Promise<$_model.CountAlertHistoriesByFieldsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.countAlertHistoriesByFieldsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the count distribution of historical alert events based on a specified time range and conditions.
   * 
   * @param tmpReq - CountAlertHistoriesByTimeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CountAlertHistoriesByTimeResponse
   */
  async countAlertHistoriesByTimeWithOptions(tmpReq: $_model.CountAlertHistoriesByTimeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CountAlertHistoriesByTimeResponse> {
    tmpReq.validate();
    let request = new $_model.CountAlertHistoriesByTimeShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labelFilter)) {
      request.labelFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelFilter, "labelFilter", "json");
    }

    if (!$dara.isNull(tmpReq.notificationFilter)) {
      request.notificationFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.notificationFilter, "notificationFilter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleId)) {
      query["alertRuleId"] = request.alertRuleId;
    }

    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.displayNameKeyWord)) {
      query["displayNameKeyWord"] = request.displayNameKeyWord;
    }

    if (!$dara.isNull(request.instanceKey)) {
      query["instanceKey"] = request.instanceKey;
    }

    if (!$dara.isNull(request.interval)) {
      query["interval"] = request.interval;
    }

    if (!$dara.isNull(request.labelFilterShrink)) {
      query["labelFilter"] = request.labelFilterShrink;
    }

    if (!$dara.isNull(request.latestLevel)) {
      query["latestLevel"] = request.latestLevel;
    }

    if (!$dara.isNull(request.maxLevel)) {
      query["maxLevel"] = request.maxLevel;
    }

    if (!$dara.isNull(request.notificationFilterShrink)) {
      query["notificationFilter"] = request.notificationFilterShrink;
    }

    if (!$dara.isNull(request.observeResourceGlobalScope)) {
      query["observeResourceGlobalScope"] = request.observeResourceGlobalScope;
    }

    if (!$dara.isNull(request.observeResourceInstanceId)) {
      query["observeResourceInstanceId"] = request.observeResourceInstanceId;
    }

    if (!$dara.isNull(request.observeResourceType)) {
      query["observeResourceType"] = request.observeResourceType;
    }

    if (!$dara.isNull(request.startTimeFrom)) {
      query["startTimeFrom"] = request.startTimeFrom;
    }

    if (!$dara.isNull(request.startTimeTo)) {
      query["startTimeTo"] = request.startTimeTo;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.subGroupByField)) {
      query["subGroupByField"] = request.subGroupByField;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CountAlertHistoriesByTime",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertHistories/countByTime`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CountAlertHistoriesByTimeResponse>(await this.callApi(params, req, runtime), new $_model.CountAlertHistoriesByTimeResponse({}));
  }

  /**
   * Queries the count distribution of historical alert events based on a specified time range and conditions.
   * 
   * @param request - CountAlertHistoriesByTimeRequest
   * @returns CountAlertHistoriesByTimeResponse
   */
  async countAlertHistoriesByTime(request: $_model.CountAlertHistoriesByTimeRequest): Promise<$_model.CountAlertHistoriesByTimeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.countAlertHistoriesByTimeWithOptions(request, headers, runtime);
  }

  /**
   * Groups and aggregates alert rules based on specified conditions.
   * 
   * @param tmpReq - CountAlertRulesByFieldsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CountAlertRulesByFieldsResponse
   */
  async countAlertRulesByFieldsWithOptions(tmpReq: $_model.CountAlertRulesByFieldsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CountAlertRulesByFieldsResponse> {
    tmpReq.validate();
    let request = new $_model.CountAlertRulesByFieldsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.fieldList)) {
      request.fieldListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.fieldList, "fieldList", "json");
    }

    if (!$dara.isNull(tmpReq.labelFilter)) {
      request.labelFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelFilter, "labelFilter", "json");
    }

    if (!$dara.isNull(tmpReq.notificationFilter)) {
      request.notificationFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.notificationFilter, "notificationFilter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.datasourceType)) {
      query["datasourceType"] = request.datasourceType;
    }

    if (!$dara.isNull(request.displayNameKeyWord)) {
      query["displayNameKeyWord"] = request.displayNameKeyWord;
    }

    if (!$dara.isNull(request.enabled)) {
      query["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.fieldListShrink)) {
      query["fieldList"] = request.fieldListShrink;
    }

    if (!$dara.isNull(request.labelFilterShrink)) {
      query["labelFilter"] = request.labelFilterShrink;
    }

    if (!$dara.isNull(request.notificationFilterShrink)) {
      query["notificationFilter"] = request.notificationFilterShrink;
    }

    if (!$dara.isNull(request.observeResourceGlobalScope)) {
      query["observeResourceGlobalScope"] = request.observeResourceGlobalScope;
    }

    if (!$dara.isNull(request.observeResourceInstanceId)) {
      query["observeResourceInstanceId"] = request.observeResourceInstanceId;
    }

    if (!$dara.isNull(request.observeResourceType)) {
      query["observeResourceType"] = request.observeResourceType;
    }

    if (!$dara.isNull(request.severityLevels)) {
      query["severityLevels"] = request.severityLevels;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CountAlertRulesByFields",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/countByFields`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CountAlertRulesByFieldsResponse>(await this.callApi(params, req, runtime), new $_model.CountAlertRulesByFieldsResponse({}));
  }

  /**
   * Groups and aggregates alert rules based on specified conditions.
   * 
   * @param request - CountAlertRulesByFieldsRequest
   * @returns CountAlertRulesByFieldsResponse
   */
  async countAlertRulesByFields(request: $_model.CountAlertRulesByFieldsRequest): Promise<$_model.CountAlertRulesByFieldsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.countAlertRulesByFieldsWithOptions(request, headers, runtime);
  }

  /**
   * Counts the number of integration access events for a specified integration access policy in a workspace over the last 24 hours.
   * 
   * @param request - CountIntegrationEventRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CountIntegrationEventResponse
   */
  async countIntegrationEventWithOptions(alertEventIntegrationPolicyId: string, request: $_model.CountIntegrationEventRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CountIntegrationEventResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CountIntegrationEvent",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}/count`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CountIntegrationEventResponse>(await this.callApi(params, req, runtime), new $_model.CountIntegrationEventResponse({}));
  }

  /**
   * Counts the number of integration access events for a specified integration access policy in a workspace over the last 24 hours.
   * 
   * @param request - CountIntegrationEventRequest
   * @returns CountIntegrationEventResponse
   */
  async countIntegrationEvent(alertEventIntegrationPolicyId: string, request: $_model.CountIntegrationEventRequest): Promise<$_model.CountIntegrationEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.countIntegrationEventWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Installs an integration component to perform an integration.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - CreateAddonReleaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAddonReleaseResponse
   */
  async createAddonReleaseWithOptions(policyId: string, request: $_model.CreateAddonReleaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAddonReleaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonName)) {
      body["addonName"] = request.addonName;
    }

    if (!$dara.isNull(request.aliyunLang)) {
      body["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.apiVersion)) {
      body["apiVersion"] = request.apiVersion;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.entityRules)) {
      body["entityRules"] = request.entityRules;
    }

    if (!$dara.isNull(request.envType)) {
      body["envType"] = request.envType;
    }

    if (!$dara.isNull(request.parentAddonReleaseId)) {
      body["parentAddonReleaseId"] = request.parentAddonReleaseId;
    }

    if (!$dara.isNull(request.releaseName)) {
      body["releaseName"] = request.releaseName;
    }

    if (!$dara.isNull(request.values)) {
      body["values"] = request.values;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAddonRelease",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/addon-releases`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAddonReleaseResponse>(await this.callApi(params, req, runtime), new $_model.CreateAddonReleaseResponse({}));
  }

  /**
   * Installs an integration component to perform an integration.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - CreateAddonReleaseRequest
   * @returns CreateAddonReleaseResponse
   */
  async createAddonRelease(policyId: string, request: $_model.CreateAddonReleaseRequest): Promise<$_model.CreateAddonReleaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAddonReleaseWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Creates an aggregation task group.
   * 
   * @param request - CreateAggTaskGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAggTaskGroupResponse
   */
  async createAggTaskGroupWithOptions(instanceId: string, request: $_model.CreateAggTaskGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAggTaskGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.overrideIfExists)) {
      query["overrideIfExists"] = request.overrideIfExists;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aggTaskGroupConfig)) {
      body["aggTaskGroupConfig"] = request.aggTaskGroupConfig;
    }

    if (!$dara.isNull(request.aggTaskGroupConfigType)) {
      body["aggTaskGroupConfigType"] = request.aggTaskGroupConfigType;
    }

    if (!$dara.isNull(request.aggTaskGroupName)) {
      body["aggTaskGroupName"] = request.aggTaskGroupName;
    }

    if (!$dara.isNull(request.cronExpr)) {
      body["cronExpr"] = request.cronExpr;
    }

    if (!$dara.isNull(request.delay)) {
      body["delay"] = request.delay;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.fromTime)) {
      body["fromTime"] = request.fromTime;
    }

    if (!$dara.isNull(request.maxRetries)) {
      body["maxRetries"] = request.maxRetries;
    }

    if (!$dara.isNull(request.maxRunTimeInSeconds)) {
      body["maxRunTimeInSeconds"] = request.maxRunTimeInSeconds;
    }

    if (!$dara.isNull(request.precheckString)) {
      body["precheckString"] = request.precheckString;
    }

    if (!$dara.isNull(request.scheduleMode)) {
      body["scheduleMode"] = request.scheduleMode;
    }

    if (!$dara.isNull(request.scheduleTimeExpr)) {
      body["scheduleTimeExpr"] = request.scheduleTimeExpr;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.targetPrometheusId)) {
      body["targetPrometheusId"] = request.targetPrometheusId;
    }

    if (!$dara.isNull(request.toTime)) {
      body["toTime"] = request.toTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAggTaskGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(instanceId)}/agg-task-groups`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAggTaskGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateAggTaskGroupResponse({}));
  }

  /**
   * Creates an aggregation task group.
   * 
   * @param request - CreateAggTaskGroupRequest
   * @returns CreateAggTaskGroupResponse
   */
  async createAggTaskGroup(instanceId: string, request: $_model.CreateAggTaskGroupRequest): Promise<$_model.CreateAggTaskGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAggTaskGroupWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Creates an alert action integration.
   * 
   * @param request - CreateAlertActionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertActionResponse
   */
  async createAlertActionWithOptions(request: $_model.CreateAlertActionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertActionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertActionId)) {
      body["alertActionId"] = request.alertActionId;
    }

    if (!$dara.isNull(request.alertActionName)) {
      body["alertActionName"] = request.alertActionName;
    }

    if (!$dara.isNull(request.ebParam)) {
      body["ebParam"] = request.ebParam;
    }

    if (!$dara.isNull(request.essParam)) {
      body["essParam"] = request.essParam;
    }

    if (!$dara.isNull(request.fc3Param)) {
      body["fc3Param"] = request.fc3Param;
    }

    if (!$dara.isNull(request.fcParam)) {
      body["fcParam"] = request.fcParam;
    }

    if (!$dara.isNull(request.mnsParam)) {
      body["mnsParam"] = request.mnsParam;
    }

    if (!$dara.isNull(request.pagerDutyParam)) {
      body["pagerDutyParam"] = request.pagerDutyParam;
    }

    if (!$dara.isNull(request.slsParam)) {
      body["slsParam"] = request.slsParam;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.webhookParam)) {
      body["webhookParam"] = request.webhookParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertAction",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertAction`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertActionResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertActionResponse({}));
  }

  /**
   * Creates an alert action integration.
   * 
   * @param request - CreateAlertActionRequest
   * @returns CreateAlertActionResponse
   */
  async createAlertAction(request: $_model.CreateAlertActionRequest): Promise<$_model.CreateAlertActionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertActionWithOptions(request, headers, runtime);
  }

  /**
   * Creates an integration.
   * 
   * @remarks
   * This operation creates an event integration.
   * 
   * @param request - CreateAlertEventIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertEventIntegrationPolicyResponse
   */
  async createAlertEventIntegrationPolicyWithOptions(request: $_model.CreateAlertEventIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertEventIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertEventIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertEventIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertEventIntegrationPolicyResponse({}));
  }

  /**
   * Creates an integration.
   * 
   * @remarks
   * This operation creates an event integration.
   * 
   * @param request - CreateAlertEventIntegrationPolicyRequest
   * @returns CreateAlertEventIntegrationPolicyResponse
   */
  async createAlertEventIntegrationPolicy(request: $_model.CreateAlertEventIntegrationPolicyRequest): Promise<$_model.CreateAlertEventIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertEventIntegrationPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a notification template.
   * 
   * @param request - CreateAlertNotifyTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertNotifyTemplateResponse
   */
  async createAlertNotifyTemplateWithOptions(request: $_model.CreateAlertNotifyTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertNotifyTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertNotifyTemplateId)) {
      body["alertNotifyTemplateId"] = request.alertNotifyTemplateId;
    }

    if (!$dara.isNull(request.alertNotifyTemplateName)) {
      body["alertNotifyTemplateName"] = request.alertNotifyTemplateName;
    }

    if (!$dara.isNull(request.programLang)) {
      body["programLang"] = request.programLang;
    }

    if (!$dara.isNull(request.templates)) {
      body["templates"] = request.templates;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertNotifyTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertNotifyTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertNotifyTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertNotifyTemplateResponse({}));
  }

  /**
   * Creates a notification template.
   * 
   * @param request - CreateAlertNotifyTemplateRequest
   * @returns CreateAlertNotifyTemplateResponse
   */
  async createAlertNotifyTemplate(request: $_model.CreateAlertNotifyTemplateRequest): Promise<$_model.CreateAlertNotifyTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertNotifyTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Creates an alert chatbot.
   * 
   * @param request - CreateAlertRobotRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertRobotResponse
   */
  async createAlertRobotWithOptions(request: $_model.CreateAlertRobotRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertRobotResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.lang)) {
      body["lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.robotId)) {
      body["robotId"] = request.robotId;
    }

    if (!$dara.isNull(request.robotSignKey)) {
      body["robotSignKey"] = request.robotSignKey;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.url)) {
      body["url"] = request.url;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertRobot",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/robot`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertRobotResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertRobotResponse({}));
  }

  /**
   * Creates an alert chatbot.
   * 
   * @param request - CreateAlertRobotRequest
   * @returns CreateAlertRobotResponse
   */
  async createAlertRobot(request: $_model.CreateAlertRobotRequest): Promise<$_model.CreateAlertRobotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertRobotWithOptions(request, headers, runtime);
  }

  /**
   * Creates an alert rule for CloudMonitor 2.0.
   * 
   * @param request - CreateAlertRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertRuleResponse
   */
  async createAlertRuleWithOptions(request: $_model.CreateAlertRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.observeResourceInstanceId)) {
      query["observeResourceInstanceId"] = request.observeResourceInstanceId;
    }

    if (!$dara.isNull(request.observeResourceType)) {
      query["observeResourceType"] = request.observeResourceType;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.annotations)) {
      body["annotations"] = request.annotations;
    }

    if (!$dara.isNull(request.bizSource)) {
      body["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.condition)) {
      body["condition"] = request.condition;
    }

    if (!$dara.isNull(request.datasource)) {
      body["datasource"] = request.datasource;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.labels)) {
      body["labels"] = request.labels;
    }

    if (!$dara.isNull(request.level)) {
      body["level"] = request.level;
    }

    if (!$dara.isNull(request.message)) {
      body["message"] = request.message;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.send)) {
      body["send"] = request.send;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertRule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertRuleResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertRuleResponse({}));
  }

  /**
   * Creates an alert rule for CloudMonitor 2.0.
   * 
   * @param request - CreateAlertRuleRequest
   * @returns CreateAlertRuleResponse
   */
  async createAlertRule(request: $_model.CreateAlertRuleRequest): Promise<$_model.CreateAlertRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertRuleWithOptions(request, headers, runtime);
  }

  /**
   * Creates a custom alert rule template and returns the template information upon success.
   * 
   * @param request - CreateAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertRuleTemplateResponse
   */
  async createAlertRuleTemplateWithOptions(request: $_model.CreateAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertRuleTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      query["body"] = request.body;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.templateBody),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplate/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertRuleTemplateResponse({}));
  }

  /**
   * Creates a custom alert rule template and returns the template information upon success.
   * 
   * @param request - CreateAlertRuleTemplateRequest
   * @returns CreateAlertRuleTemplateResponse
   */
  async createAlertRuleTemplate(request: $_model.CreateAlertRuleTemplateRequest): Promise<$_model.CreateAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Creates a webhook.
   * 
   * @remarks
   * Creates a webhook notification recipient.
   * 
   * @param request - CreateAlertWebhookRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAlertWebhookResponse
   */
  async createAlertWebhookWithOptions(request: $_model.CreateAlertWebhookRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAlertWebhookResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.headers)) {
      body["headers"] = request.headers;
    }

    if (!$dara.isNull(request.lang)) {
      body["lang"] = request.lang;
    }

    if (!$dara.isNull(request.method)) {
      body["method"] = request.method;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.url)) {
      body["url"] = request.url;
    }

    if (!$dara.isNull(request.webhookId)) {
      body["webhookId"] = request.webhookId;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAlertWebhook",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/webhook`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAlertWebhookResponse>(await this.callApi(params, req, runtime), new $_model.CreateAlertWebhookResponse({}));
  }

  /**
   * Creates a webhook.
   * 
   * @remarks
   * Creates a webhook notification recipient.
   * 
   * @param request - CreateAlertWebhookRequest
   * @returns CreateAlertWebhookResponse
   */
  async createAlertWebhook(request: $_model.CreateAlertWebhookRequest): Promise<$_model.CreateAlertWebhookResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAlertWebhookWithOptions(request, headers, runtime);
  }

  /**
   * Creates a business link.
   * 
   * @param request - CreateBizTraceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateBizTraceResponse
   */
  async createBizTraceWithOptions(request: $_model.CreateBizTraceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateBizTraceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.advancedConfig)) {
      body["advancedConfig"] = request.advancedConfig;
    }

    if (!$dara.isNull(request.bizTraceCode)) {
      body["bizTraceCode"] = request.bizTraceCode;
    }

    if (!$dara.isNull(request.bizTraceName)) {
      body["bizTraceName"] = request.bizTraceName;
    }

    if (!$dara.isNull(request.ruleConfig)) {
      body["ruleConfig"] = request.ruleConfig;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateBizTrace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/bizTrace`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateBizTraceResponse>(await this.callApi(params, req, runtime), new $_model.CreateBizTraceResponse({}));
  }

  /**
   * Creates a business link.
   * 
   * @param request - CreateBizTraceRequest
   * @returns CreateBizTraceResponse
   */
  async createBizTrace(request: $_model.CreateBizTraceRequest): Promise<$_model.CreateBizTraceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createBizTraceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a conversation.
   * 
   * @remarks
   * Initiates a conversation.
   * 
   * @param request - CreateChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateChatResponse
   */
  async *createChatWithSSE(request: $_model.CreateChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.CreateChatResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.threadId)) {
      body["threadId"] = request.threadId;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateChat",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/chat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = JSON.parse(resp.event.data);
        yield $dara.cast<$_model.CreateChatResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.CreateChatResponse({}));
      }

    }
  }

  /**
   * Creates a conversation.
   * 
   * @remarks
   * Initiates a conversation.
   * 
   * @param request - CreateChatRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateChatResponse
   */
  async createChatWithOptions(request: $_model.CreateChatRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateChatResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.action)) {
      body["action"] = request.action;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.messages)) {
      body["messages"] = request.messages;
    }

    if (!$dara.isNull(request.threadId)) {
      body["threadId"] = request.threadId;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateChat",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/chat`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateChatResponse>(await this.callApi(params, req, runtime), new $_model.CreateChatResponse({}));
  }

  /**
   * Creates a conversation.
   * 
   * @remarks
   * Initiates a conversation.
   * 
   * @param request - CreateChatRequest
   * @returns CreateChatResponse
   */
  async createChat(request: $_model.CreateChatRequest): Promise<$_model.CreateChatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createChatWithOptions(request, headers, runtime);
  }

  /**
   * Creates a cloud resource center.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCloudResourceResponse
   */
  async createCloudResourceWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCloudResourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCloudResource",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cloudresource`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCloudResourceResponse>(await this.callApi(params, req, runtime), new $_model.CreateCloudResourceResponse({}));
  }

  /**
   * Creates a cloud resource center.
   * @returns CreateCloudResourceResponse
   */
  async createCloudResource(): Promise<$_model.CreateCloudResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createCloudResourceWithOptions(headers, runtime);
  }

  /**
   * Creates a contact.
   * 
   * @param request - CreateContactRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContactResponse
   */
  async createContactWithOptions(request: $_model.CreateContactRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContactResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactId)) {
      body["contactId"] = request.contactId;
    }

    if (!$dara.isNull(request.email)) {
      body["email"] = request.email;
    }

    if (!$dara.isNull(request.imUserIds)) {
      body["imUserIds"] = request.imUserIds;
    }

    if (!$dara.isNull(request.lang)) {
      body["lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.phone)) {
      body["phone"] = request.phone;
    }

    if (!$dara.isNull(request.phoneCode)) {
      body["phoneCode"] = request.phoneCode;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContact",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contact`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContactResponse>(await this.callApi(params, req, runtime), new $_model.CreateContactResponse({}));
  }

  /**
   * Creates a contact.
   * 
   * @param request - CreateContactRequest
   * @returns CreateContactResponse
   */
  async createContact(request: $_model.CreateContactRequest): Promise<$_model.CreateContactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createContactWithOptions(request, headers, runtime);
  }

  /**
   * Creates a contact group.
   * 
   * @param request - CreateContactGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContactGroupResponse
   */
  async createContactGroupWithOptions(request: $_model.CreateContactGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContactGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactGroupId)) {
      body["contactGroupId"] = request.contactGroupId;
    }

    if (!$dara.isNull(request.contacts)) {
      body["contacts"] = request.contacts;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContactGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contactGroup`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContactGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateContactGroupResponse({}));
  }

  /**
   * Creates a contact group.
   * 
   * @param request - CreateContactGroupRequest
   * @returns CreateContactGroupResponse
   */
  async createContactGroup(request: $_model.CreateContactGroupRequest): Promise<$_model.CreateContactGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createContactGroupWithOptions(request, headers, runtime);
  }

  /**
   * Creates a context library.
   * 
   * @param request - CreateContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContextStoreResponse
   */
  async createContextStoreWithOptions(workspace: string, request: $_model.CreateContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContextStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.contextStoreName)) {
      body["contextStoreName"] = request.contextStoreName;
    }

    if (!$dara.isNull(request.contextType)) {
      body["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.dataset)) {
      body["dataset"] = request.dataset;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContextStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateContextStoreResponse({}));
  }

  /**
   * Creates a context library.
   * 
   * @param request - CreateContextStoreRequest
   * @returns CreateContextStoreResponse
   */
  async createContextStore(workspace: string, request: $_model.CreateContextStoreRequest): Promise<$_model.CreateContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createContextStoreWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates an API key.
   * 
   * @param request - CreateContextStoreAPIKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateContextStoreAPIKeyResponse
   */
  async createContextStoreAPIKeyWithOptions(workspace: string, contextStoreName: string, request: $_model.CreateContextStoreAPIKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateContextStoreAPIKeyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateContextStoreAPIKey",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateContextStoreAPIKeyResponse>(await this.callApi(params, req, runtime), new $_model.CreateContextStoreAPIKeyResponse({}));
  }

  /**
   * Creates an API key.
   * 
   * @param request - CreateContextStoreAPIKeyRequest
   * @returns CreateContextStoreAPIKeyResponse
   */
  async createContextStoreAPIKey(workspace: string, contextStoreName: string, request: $_model.CreateContextStoreAPIKeyRequest): Promise<$_model.CreateContextStoreAPIKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createContextStoreAPIKeyWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Creates a data pipeline.
   * 
   * @remarks
   * Creates a data pipeline in a specified workspace.
   * 
   * @param request - CreateDataPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDataPipelineResponse
   */
  async createDataPipelineWithOptions(workspace: string, request: $_model.CreateDataPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDataPipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.kind)) {
      body["kind"] = request.kind;
    }

    if (!$dara.isNull(request.outputs)) {
      body["outputs"] = request.outputs;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.processors)) {
      body["processors"] = request.processors;
    }

    if (!$dara.isNull(request.sinks)) {
      body["sinks"] = request.sinks;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataPipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/datapipeline`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDataPipelineResponse>(await this.callApi(params, req, runtime), new $_model.CreateDataPipelineResponse({}));
  }

  /**
   * Creates a data pipeline.
   * 
   * @remarks
   * Creates a data pipeline in a specified workspace.
   * 
   * @param request - CreateDataPipelineRequest
   * @returns CreateDataPipelineResponse
   */
  async createDataPipeline(workspace: string, request: $_model.CreateDataPipelineRequest): Promise<$_model.CreateDataPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDataPipelineWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates a dataset.
   * 
   * @param request - CreateDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDatasetResponse
   */
  async createDatasetWithOptions(workspace: string, request: $_model.CreateDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDatasetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasetName)) {
      body["datasetName"] = request.datasetName;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.schema)) {
      body["schema"] = request.schema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDataset",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/dataset`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDatasetResponse>(await this.callApi(params, req, runtime), new $_model.CreateDatasetResponse({}));
  }

  /**
   * Creates a dataset.
   * 
   * @param request - CreateDatasetRequest
   * @returns CreateDatasetResponse
   */
  async createDataset(workspace: string, request: $_model.CreateDatasetRequest): Promise<$_model.CreateDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDatasetWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates a data delivery node that delivers metric data from a specified data source to a destination storage or MSMQ. Supports three delivery types: Prometheus Remote Write, Kafka, and MaxCompute. You can filter metrics by labels to specify the delivery scope and attach custom labels to the delivered metrics.
   * 
   * @remarks
   * 请通过目标地域的服务访问端点或 SDK 地域配置指定请求地域。服务端从请求上下文读取地域，不通过本接口请求体中的 RegionId 指定。投递功能的地域支持范围由服务端地域配置控制。
   * 
   * @param request - CreateDeliveryTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDeliveryTaskResponse
   */
  async createDeliveryTaskWithOptions(request: $_model.CreateDeliveryTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDeliveryTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceId)) {
      body["dataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.externalLabels)) {
      body["externalLabels"] = request.externalLabels;
    }

    if (!$dara.isNull(request.labelFilters)) {
      body["labelFilters"] = request.labelFilters;
    }

    if (!$dara.isNull(request.labelFiltersType)) {
      body["labelFiltersType"] = request.labelFiltersType;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sinkList)) {
      body["sinkList"] = request.sinkList;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.taskDescription)) {
      body["taskDescription"] = request.taskDescription;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDeliveryTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/delivery-tasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDeliveryTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateDeliveryTaskResponse({}));
  }

  /**
   * Creates a data delivery node that delivers metric data from a specified data source to a destination storage or MSMQ. Supports three delivery types: Prometheus Remote Write, Kafka, and MaxCompute. You can filter metrics by labels to specify the delivery scope and attach custom labels to the delivered metrics.
   * 
   * @remarks
   * 请通过目标地域的服务访问端点或 SDK 地域配置指定请求地域。服务端从请求上下文读取地域，不通过本接口请求体中的 RegionId 指定。投递功能的地域支持范围由服务端地域配置控制。
   * 
   * @param request - CreateDeliveryTaskRequest
   * @returns CreateDeliveryTaskResponse
   */
  async createDeliveryTask(request: $_model.CreateDeliveryTaskRequest): Promise<$_model.CreateDeliveryTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDeliveryTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates a digital employee.
   * 
   * @remarks
   * Creates a digital employee.
   * 
   * @param request - CreateDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDigitalEmployeeResponse
   */
  async createDigitalEmployeeWithOptions(request: $_model.CreateDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDigitalEmployeeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.defaultRule)) {
      body["defaultRule"] = request.defaultRule;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.knowledges)) {
      body["knowledges"] = request.knowledges;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.roleArn)) {
      body["roleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.sandboxNetworkPolicy)) {
      body["sandboxNetworkPolicy"] = request.sandboxNetworkPolicy;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.toolPolicy)) {
      body["toolPolicy"] = request.toolPolicy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDigitalEmployee",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digital-employee`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.CreateDigitalEmployeeResponse({}));
  }

  /**
   * Creates a digital employee.
   * 
   * @remarks
   * Creates a digital employee.
   * 
   * @param request - CreateDigitalEmployeeRequest
   * @returns CreateDigitalEmployeeResponse
   */
  async createDigitalEmployee(request: $_model.CreateDigitalEmployeeRequest): Promise<$_model.CreateDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDigitalEmployeeWithOptions(request, headers, runtime);
  }

  /**
   * Creates a skill.
   * 
   * @remarks
   * Creates a skill.
   * 
   * @param request - CreateDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDigitalEmployeeSkillResponse
   */
  async createDigitalEmployeeSkillWithOptions(name: string, request: $_model.CreateDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDigitalEmployeeSkillResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.files)) {
      body["files"] = request.files;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    if (!$dara.isNull(request.skillName)) {
      body["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDigitalEmployeeSkill",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.CreateDigitalEmployeeSkillResponse({}));
  }

  /**
   * Creates a skill.
   * 
   * @remarks
   * Creates a skill.
   * 
   * @param request - CreateDigitalEmployeeSkillRequest
   * @returns CreateDigitalEmployeeSkillResponse
   */
  async createDigitalEmployeeSkill(name: string, request: $_model.CreateDigitalEmployeeSkillRequest): Promise<$_model.CreateDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDigitalEmployeeSkillWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates storage for EntityStore.
   * 
   * @param request - CreateEntityStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEntityStoreResponse
   */
  async createEntityStoreWithOptions(workspaceName: string, request: $_model.CreateEntityStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEntityStoreResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEntityStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspaceName)}/entitystore`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEntityStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateEntityStoreResponse({}));
  }

  /**
   * Creates storage for EntityStore.
   * 
   * @param request - CreateEntityStoreRequest
   * @returns CreateEntityStoreResponse
   */
  async createEntityStore(workspaceName: string, request: $_model.CreateEntityStoreRequest): Promise<$_model.CreateEntityStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEntityStoreWithOptions(workspaceName, request, headers, runtime);
  }

  /**
   * Creates an event escalation policy in a specified workspace and returns the unique identifier of the newly created policy.
   * 
   * @param request - CreateEscalationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEscalationPolicyResponse
   */
  async createEscalationPolicyWithOptions(request: $_model.CreateEscalationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEscalationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEscalationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEscalationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateEscalationPolicyResponse({}));
  }

  /**
   * Creates an event escalation policy in a specified workspace and returns the unique identifier of the newly created policy.
   * 
   * @param request - CreateEscalationPolicyRequest
   * @returns CreateEscalationPolicyResponse
   */
  async createEscalationPolicy(request: $_model.CreateEscalationPolicyRequest): Promise<$_model.CreateEscalationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEscalationPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates an evaluation task in a specified workspace and returns the task ID.
   * 
   * @param request - CreateEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateEvaluationTaskResponse
   */
  async createEvaluationTaskWithOptions(workspace: string, request: $_model.CreateEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateEvaluationTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.dataFilter)) {
      body["dataFilter"] = request.dataFilter;
    }

    if (!$dara.isNull(request.dataType)) {
      body["dataType"] = request.dataType;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.evaluators)) {
      body["evaluators"] = request.evaluators;
    }

    if (!$dara.isNull(request.runStrategies)) {
      body["runStrategies"] = request.runStrategies;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.taskMode)) {
      body["taskMode"] = request.taskMode;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateEvaluationTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(workspace)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateEvaluationTaskResponse({}));
  }

  /**
   * Creates an evaluation task in a specified workspace and returns the task ID.
   * 
   * @param request - CreateEvaluationTaskRequest
   * @returns CreateEvaluationTaskResponse
   */
  async createEvaluationTask(workspace: string, request: $_model.CreateEvaluationTaskRequest): Promise<$_model.CreateEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createEvaluationTaskWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates an access center policy.
   * 
   * @remarks
   * Creates an event integration.
   * 
   * @param request - CreateIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateIntegrationPolicyResponse
   */
  async createIntegrationPolicyWithOptions(request: $_model.CreateIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateIntegrationPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.apiVersion)) {
      body["apiVersion"] = request.apiVersion;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.entityGroup)) {
      body["entityGroup"] = request.entityGroup;
    }

    if (!$dara.isNull(request.policyName)) {
      body["policyName"] = request.policyName;
    }

    if (!$dara.isNull(request.policyType)) {
      body["policyType"] = request.policyType;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateIntegrationPolicyResponse({}));
  }

  /**
   * Creates an access center policy.
   * 
   * @remarks
   * Creates an event integration.
   * 
   * @param request - CreateIntegrationPolicyRequest
   * @returns CreateIntegrationPolicyResponse
   */
  async createIntegrationPolicy(request: $_model.CreateIntegrationPolicyRequest): Promise<$_model.CreateIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createIntegrationPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a collection credential in the specified workspace.
   * 
   * @remarks
   * A workspace can retain up to 10 valid collection credentials at the same time. When you use this feature for the first time, if no credentials have been registered in the workspace, create system_initial first. If the initial credential has been deleted, you can still create credentials with other names.
   * Only the request ID is returned after the credential is created. Call GetLicenseKey to obtain the credential value. If the request times out, call ListLicenseKeys to verify the creation result and avoid duplicate creation.
   * 
   * @param request - CreateLicenseKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateLicenseKeyResponse
   */
  async createLicenseKeyWithOptions(workspace: string, request: $_model.CreateLicenseKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateLicenseKeyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.keyName)) {
      body["keyName"] = request.keyName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateLicenseKey",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/licensekeys`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateLicenseKeyResponse>(await this.callApi(params, req, runtime), new $_model.CreateLicenseKeyResponse({}));
  }

  /**
   * Creates a collection credential in the specified workspace.
   * 
   * @remarks
   * A workspace can retain up to 10 valid collection credentials at the same time. When you use this feature for the first time, if no credentials have been registered in the workspace, create system_initial first. If the initial credential has been deleted, you can still create credentials with other names.
   * Only the request ID is returned after the credential is created. Call GetLicenseKey to obtain the credential value. If the request times out, call ListLicenseKeys to verify the creation result and avoid duplicate creation.
   * 
   * @param request - CreateLicenseKeyRequest
   * @returns CreateLicenseKeyResponse
   */
  async createLicenseKey(workspace: string, request: $_model.CreateLicenseKeyRequest): Promise<$_model.CreateLicenseKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createLicenseKeyWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates a silence policy.
   * 
   * @remarks
   * Creates a silence policy in a specified workspace. A silence policy filters events by using filterSetting. When the policy is enabled and the current time hits the configured effective period rules, the hit events do not trigger subscribe notifications, direct notifications, or global subscribe notifications, but the events are still stored normally.
   * When you create a silence policy, maintainWindowName and filterSetting are required, and filterSetting must contain at least one condition. You can choose not to configure any effective period. In this case, the policy does not hit any events. If you configure effective, you must also configure at least one of startTime, endTime, or effectTimeRange. Otherwise, the validation failed. If the policy name already exists in the same workspace, InvalidParameterValue is returned. After the policy is created, the silence policy ID is returned.
   * 
   * @param request - CreateMaintainWindowRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMaintainWindowResponse
   */
  async createMaintainWindowWithOptions(request: $_model.CreateMaintainWindowRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMaintainWindowResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMaintainWindow",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMaintainWindowResponse>(await this.callApi(params, req, runtime), new $_model.CreateMaintainWindowResponse({}));
  }

  /**
   * Creates a silence policy.
   * 
   * @remarks
   * Creates a silence policy in a specified workspace. A silence policy filters events by using filterSetting. When the policy is enabled and the current time hits the configured effective period rules, the hit events do not trigger subscribe notifications, direct notifications, or global subscribe notifications, but the events are still stored normally.
   * When you create a silence policy, maintainWindowName and filterSetting are required, and filterSetting must contain at least one condition. You can choose not to configure any effective period. In this case, the policy does not hit any events. If you configure effective, you must also configure at least one of startTime, endTime, or effectTimeRange. Otherwise, the validation failed. If the policy name already exists in the same workspace, InvalidParameterValue is returned. After the policy is created, the silence policy ID is returned.
   * 
   * @param request - CreateMaintainWindowRequest
   * @returns CreateMaintainWindowResponse
   */
  async createMaintainWindow(request: $_model.CreateMaintainWindowRequest): Promise<$_model.CreateMaintainWindowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMaintainWindowWithOptions(request, headers, runtime);
  }

  /**
   * Creates a managed OpenTelemetry Collector in a specified workspace, and configures the runtime version, native YAML, customer VPC private endpoint, and optional self-monitoring delivery.
   * 
   * @remarks
   * Creates a managed OpenTelemetry Collector in a specified workspace, and configures the runtime version, native YAML, customer VPC private endpoint, and optional self-monitoring delivery.
   * 
   * @param request - CreateManagedCollectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateManagedCollectorResponse
   */
  async createManagedCollectorWithOptions(workspace: string, request: $_model.CreateManagedCollectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateManagedCollectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.spec)) {
      body["spec"] = request.spec;
    }

    if (!$dara.isNull(request.telemetry)) {
      body["telemetry"] = request.telemetry;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateManagedCollector",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/managedcollector`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateManagedCollectorResponse>(await this.callApi(params, req, runtime), new $_model.CreateManagedCollectorResponse({}));
  }

  /**
   * Creates a managed OpenTelemetry Collector in a specified workspace, and configures the runtime version, native YAML, customer VPC private endpoint, and optional self-monitoring delivery.
   * 
   * @remarks
   * Creates a managed OpenTelemetry Collector in a specified workspace, and configures the runtime version, native YAML, customer VPC private endpoint, and optional self-monitoring delivery.
   * 
   * @param request - CreateManagedCollectorRequest
   * @returns CreateManagedCollectorResponse
   */
  async createManagedCollector(workspace: string, request: $_model.CreateManagedCollectorRequest): Promise<$_model.CreateManagedCollectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createManagedCollectorWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates a memory store.
   * 
   * @param request - CreateMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMemoryStoreResponse
   */
  async createMemoryStoreWithOptions(workspace: string, request: $_model.CreateMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMemoryStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customExtractionStrategies)) {
      body["customExtractionStrategies"] = request.customExtractionStrategies;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.extractionStrategies)) {
      body["extractionStrategies"] = request.extractionStrategies;
    }

    if (!$dara.isNull(request.memoryStoreName)) {
      body["memoryStoreName"] = request.memoryStoreName;
    }

    if (!$dara.isNull(request.shortTermTtl)) {
      body["shortTermTtl"] = request.shortTermTtl;
    }

    if (!$dara.isNull(request.sourceType)) {
      body["sourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.traceSourceConfig)) {
      body["traceSourceConfig"] = request.traceSourceConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMemoryStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.CreateMemoryStoreResponse({}));
  }

  /**
   * Creates a memory store.
   * 
   * @param request - CreateMemoryStoreRequest
   * @returns CreateMemoryStoreResponse
   */
  async createMemoryStore(workspace: string, request: $_model.CreateMemoryStoreRequest): Promise<$_model.CreateMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMemoryStoreWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates a long-term mission for a specified digital employee and configures execution blueprints triggered by schedules or events, runtime parameters, and notification targets.
   * 
   * @param request - CreateMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMissionResponse
   */
  async createMissionWithOptions(request: $_model.CreateMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMissionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.blueprint)) {
      body["blueprint"] = request.blueprint;
    }

    if (!$dara.isNull(request.configuration)) {
      body["configuration"] = request.configuration;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.notification)) {
      body["notification"] = request.notification;
    }

    if (!$dara.isNull(request.notificationPolicy)) {
      body["notificationPolicy"] = request.notificationPolicy;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMission",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/mission`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMissionResponse>(await this.callApi(params, req, runtime), new $_model.CreateMissionResponse({}));
  }

  /**
   * Creates a long-term mission for a specified digital employee and configures execution blueprints triggered by schedules or events, runtime parameters, and notification targets.
   * 
   * @param request - CreateMissionRequest
   * @returns CreateMissionResponse
   */
  async createMission(request: $_model.CreateMissionRequest): Promise<$_model.CreateMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createMissionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a notification policy.
   * 
   * @remarks
   * Creates a notification policy in a specified workspace. In the NotifyPolicyConfig request body, notifyStrategy is required, while subscription and responsePlan are optional. Upon successful creation, the generated policy UUID and complete policy details are returned. If a duplicate Policy Name exists in the same workspace, ConflictName is returned.
   * 
   * @param request - CreateNotifyPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNotifyPolicyResponse
   */
  async createNotifyPolicyWithOptions(request: $_model.CreateNotifyPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNotifyPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNotifyPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policy/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateNotifyPolicyResponse({}));
  }

  /**
   * Creates a notification policy.
   * 
   * @remarks
   * Creates a notification policy in a specified workspace. In the NotifyPolicyConfig request body, notifyStrategy is required, while subscription and responsePlan are optional. Upon successful creation, the generated policy UUID and complete policy details are returned. If a duplicate Policy Name exists in the same workspace, ConflictName is returned.
   * 
   * @param request - CreateNotifyPolicyRequest
   * @returns CreateNotifyPolicyResponse
   */
  async createNotifyPolicy(request: $_model.CreateNotifyPolicyRequest): Promise<$_model.CreateNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createNotifyPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a notification policy.
   * 
   * @param request - CreateNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNotifyStrategyResponse
   */
  async createNotifyStrategyWithOptions(request: $_model.CreateNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.CreateNotifyStrategyResponse({}));
  }

  /**
   * Creates a notification policy.
   * 
   * @param request - CreateNotifyStrategyRequest
   * @returns CreateNotifyStrategyResponse
   */
  async createNotifyStrategy(request: $_model.CreateNotifyStrategyRequest): Promise<$_model.CreateNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createNotifyStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Creates an on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - CreateOncallScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateOncallScheduleResponse
   */
  async createOncallScheduleWithOptions(request: $_model.CreateOncallScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateOncallScheduleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.oncallScheduleId)) {
      body["oncallScheduleId"] = request.oncallScheduleId;
    }

    if (!$dara.isNull(request.oncallScheduleName)) {
      body["oncallScheduleName"] = request.oncallScheduleName;
    }

    if (!$dara.isNull(request.rotations)) {
      body["rotations"] = request.rotations;
    }

    if (!$dara.isNull(request.shiftRobotId)) {
      body["shiftRobotId"] = request.shiftRobotId;
    }

    if (!$dara.isNull(request.substitudes)) {
      body["substitudes"] = request.substitudes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateOncallSchedule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallschedule`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateOncallScheduleResponse>(await this.callApi(params, req, runtime), new $_model.CreateOncallScheduleResponse({}));
  }

  /**
   * Creates an on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - CreateOncallScheduleRequest
   * @returns CreateOncallScheduleResponse
   */
  async createOncallSchedule(request: $_model.CreateOncallScheduleRequest): Promise<$_model.CreateOncallScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createOncallScheduleWithOptions(request, headers, runtime);
  }

  /**
   * Creates a pipeline.
   * 
   * @param request - CreatePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePipelineResponse
   */
  async createPipelineWithOptions(workspace: string, request: $_model.CreatePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.executePolicy)) {
      body["executePolicy"] = request.executePolicy;
    }

    if (!$dara.isNull(request.pipeline)) {
      body["pipeline"] = request.pipeline;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.sink)) {
      body["sink"] = request.sink;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/pipeline`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.CreatePipelineResponse({}));
  }

  /**
   * Creates a pipeline.
   * 
   * @param request - CreatePipelineRequest
   * @returns CreatePipelineResponse
   */
  async createPipeline(workspace: string, request: $_model.CreatePipelineRequest): Promise<$_model.CreatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPipelineWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates a Prometheus monitoring instance.
   * 
   * @param request - CreatePrometheusInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrometheusInstanceResponse
   */
  async createPrometheusInstanceWithOptions(request: $_model.CreatePrometheusInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrometheusInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.archiveDuration)) {
      body["archiveDuration"] = request.archiveDuration;
    }

    if (!$dara.isNull(request.authFreeReadPolicy)) {
      body["authFreeReadPolicy"] = request.authFreeReadPolicy;
    }

    if (!$dara.isNull(request.authFreeWritePolicy)) {
      body["authFreeWritePolicy"] = request.authFreeWritePolicy;
    }

    if (!$dara.isNull(request.dryrun)) {
      body["dryrun"] = request.dryrun;
    }

    if (!$dara.isNull(request.enableAuthFreeRead)) {
      body["enableAuthFreeRead"] = request.enableAuthFreeRead;
    }

    if (!$dara.isNull(request.enableAuthFreeWrite)) {
      body["enableAuthFreeWrite"] = request.enableAuthFreeWrite;
    }

    if (!$dara.isNull(request.enableAuthToken)) {
      body["enableAuthToken"] = request.enableAuthToken;
    }

    if (!$dara.isNull(request.paymentType)) {
      body["paymentType"] = request.paymentType;
    }

    if (!$dara.isNull(request.prometheusInstanceName)) {
      body["prometheusInstanceName"] = request.prometheusInstanceName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.storageDuration)) {
      body["storageDuration"] = request.storageDuration;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrometheusInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrometheusInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrometheusInstanceResponse({}));
  }

  /**
   * Creates a Prometheus monitoring instance.
   * 
   * @param request - CreatePrometheusInstanceRequest
   * @returns CreatePrometheusInstanceResponse
   */
  async createPrometheusInstance(request: $_model.CreatePrometheusInstanceRequest): Promise<$_model.CreatePrometheusInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPrometheusInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Prometheus view.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - CreatePrometheusViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrometheusViewResponse
   */
  async createPrometheusViewWithOptions(request: $_model.CreatePrometheusViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrometheusViewResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authFreeReadPolicy)) {
      body["authFreeReadPolicy"] = request.authFreeReadPolicy;
    }

    if (!$dara.isNull(request.enableAuthFreeRead)) {
      body["enableAuthFreeRead"] = request.enableAuthFreeRead;
    }

    if (!$dara.isNull(request.enableAuthToken)) {
      body["enableAuthToken"] = request.enableAuthToken;
    }

    if (!$dara.isNull(request.prometheusInstances)) {
      body["prometheusInstances"] = request.prometheusInstances;
    }

    if (!$dara.isNull(request.prometheusViewName)) {
      body["prometheusViewName"] = request.prometheusViewName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrometheusView",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-views`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrometheusViewResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrometheusViewResponse({}));
  }

  /**
   * Creates a Prometheus view.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - CreatePrometheusViewRequest
   * @returns CreatePrometheusViewResponse
   */
  async createPrometheusView(request: $_model.CreatePrometheusViewRequest): Promise<$_model.CreatePrometheusViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPrometheusViewWithOptions(request, headers, runtime);
  }

  /**
   * Creates a virtual instance for Prometheus monitoring.
   * 
   * @remarks
   * Creates a virtual instance for Prometheus monitoring.
   * 
   * @param request - CreatePrometheusVirtualInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreatePrometheusVirtualInstanceResponse
   */
  async createPrometheusVirtualInstanceWithOptions(request: $_model.CreatePrometheusVirtualInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreatePrometheusVirtualInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.namespace)) {
      body["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.tenantId)) {
      body["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreatePrometheusVirtualInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/virtual-instances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreatePrometheusVirtualInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreatePrometheusVirtualInstanceResponse({}));
  }

  /**
   * Creates a virtual instance for Prometheus monitoring.
   * 
   * @remarks
   * Creates a virtual instance for Prometheus monitoring.
   * 
   * @param request - CreatePrometheusVirtualInstanceRequest
   * @returns CreatePrometheusVirtualInstanceResponse
   */
  async createPrometheusVirtualInstance(request: $_model.CreatePrometheusVirtualInstanceRequest): Promise<$_model.CreatePrometheusVirtualInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createPrometheusVirtualInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Creates a root cause analysis (RCA) task for an initiated digital employee session. To initiate the task based on an event, pass incidentUuid. To initiate the task based on an alert, pass both alertRuleId and transId.
   * 
   * @param request - CreateRcaTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateRcaTaskResponse
   */
  async createRcaTaskWithOptions(request: $_model.CreateRcaTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateRcaTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleId)) {
      query["alertRuleId"] = request.alertRuleId;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      query["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.incidentUuid)) {
      query["incidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.rcaRegionId)) {
      query["rcaRegionId"] = request.rcaRegionId;
    }

    if (!$dara.isNull(request.threadId)) {
      query["threadId"] = request.threadId;
    }

    if (!$dara.isNull(request.transId)) {
      query["transId"] = request.transId;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateRcaTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/rca/task/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateRcaTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateRcaTaskResponse({}));
  }

  /**
   * Creates a root cause analysis (RCA) task for an initiated digital employee session. To initiate the task based on an event, pass incidentUuid. To initiate the task based on an alert, pass both alertRuleId and transId.
   * 
   * @param request - CreateRcaTaskRequest
   * @returns CreateRcaTaskResponse
   */
  async createRcaTask(request: $_model.CreateRcaTaskRequest): Promise<$_model.CreateRcaTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createRcaTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates an application observability service.
   * 
   * @param request - CreateServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceResponse
   */
  async createServiceWithOptions(workspace: string, request: $_model.CreateServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.pid)) {
      body["pid"] = request.pid;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.serviceName)) {
      body["serviceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceStatus)) {
      body["serviceStatus"] = request.serviceStatus;
    }

    if (!$dara.isNull(request.serviceType)) {
      body["serviceType"] = request.serviceType;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateService",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceResponse({}));
  }

  /**
   * Creates an application observability service.
   * 
   * @param request - CreateServiceRequest
   * @returns CreateServiceResponse
   */
  async createService(workspace: string, request: $_model.CreateServiceRequest): Promise<$_model.CreateServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Creates application observability and prepares prerequisite resources for integration.
   * 
   * @param request - CreateServiceObservabilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceObservabilityResponse
   */
  async createServiceObservabilityWithOptions(workspace: string, type: string, request: $_model.CreateServiceObservabilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceObservabilityResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceObservability",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service-observability/${$dara.URL.percentEncode(type)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceObservabilityResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceObservabilityResponse({}));
  }

  /**
   * Creates application observability and prepares prerequisite resources for integration.
   * 
   * @param request - CreateServiceObservabilityRequest
   * @returns CreateServiceObservabilityResponse
   */
  async createServiceObservability(workspace: string, type: string, request: $_model.CreateServiceObservabilityRequest): Promise<$_model.CreateServiceObservabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceObservabilityWithOptions(workspace, type, request, headers, runtime);
  }

  /**
   * Creates a service association entry to configure associations for the application monitoring service, such as log associations.
   * 
   * @param request - CreateServiceRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceRecordResponse
   */
  async createServiceRecordWithOptions(workspace: string, serviceId: string, request: $_model.CreateServiceRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.recordContent)) {
      body["recordContent"] = request.recordContent;
    }

    if (!$dara.isNull(request.recordType)) {
      body["recordType"] = request.recordType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceRecord",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}/record`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceRecordResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceRecordResponse({}));
  }

  /**
   * Creates a service association entry to configure associations for the application monitoring service, such as log associations.
   * 
   * @param request - CreateServiceRecordRequest
   * @returns CreateServiceRecordResponse
   */
  async createServiceRecord(workspace: string, serviceId: string, request: $_model.CreateServiceRecordRequest): Promise<$_model.CreateServiceRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceRecordWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Creates a ServiceTask (heap dump or LiveDebug diagnostic task) for a specified application.
   * 
   * @remarks
   * Creates a service task for an application in a specified workspace.
   * Common use cases:
   * - heapdump: Triggers a JVM heap dump.
   * - LiveDebug Probe: Dynamically instruments target methods (logs, snapshots, metrics, spans, etc.).
   * - LiveDebug Command: Performs one-time proactive inspections (OGNL, decompilation, thread/memory information, etc.).
   * - LiveDebug Code Replace: Hot-swaps code.
   * After the task is created, a taskId is returned. You can use GetServiceTask, ListServiceTask, or DeleteServiceTask to manage the task. After a LiveDebug task is created, the configuration is synchronized to ConfigServer.
   * 
   * @param request - CreateServiceTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateServiceTaskResponse
   */
  async createServiceTaskWithOptions(workspace: string, serviceId: string, request: $_model.CreateServiceTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateServiceTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ip)) {
      body["ip"] = request.ip;
    }

    if (!$dara.isNull(request.taskConfig)) {
      body["taskConfig"] = request.taskConfig;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateServiceTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/serviceTask/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(serviceId)}/task`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateServiceTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateServiceTaskResponse({}));
  }

  /**
   * Creates a ServiceTask (heap dump or LiveDebug diagnostic task) for a specified application.
   * 
   * @remarks
   * Creates a service task for an application in a specified workspace.
   * Common use cases:
   * - heapdump: Triggers a JVM heap dump.
   * - LiveDebug Probe: Dynamically instruments target methods (logs, snapshots, metrics, spans, etc.).
   * - LiveDebug Command: Performs one-time proactive inspections (OGNL, decompilation, thread/memory information, etc.).
   * - LiveDebug Code Replace: Hot-swaps code.
   * After the task is created, a taskId is returned. You can use GetServiceTask, ListServiceTask, or DeleteServiceTask to manage the task. After a LiveDebug task is created, the configuration is synchronized to ConfigServer.
   * 
   * @param request - CreateServiceTaskRequest
   * @returns CreateServiceTaskResponse
   */
  async createServiceTask(workspace: string, serviceId: string, request: $_model.CreateServiceTaskRequest): Promise<$_model.CreateServiceTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createServiceTaskWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Creates a site monitoring task and configures the monitored object, task type, and detection interval.
   * 
   * @param request - CreateSiteMonitorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSiteMonitorResponse
   */
  async createSiteMonitorWithOptions(request: $_model.CreateSiteMonitorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSiteMonitorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.address)) {
      body["address"] = request.address;
    }

    if (!$dara.isNull(request.agentGroup)) {
      body["agentGroup"] = request.agentGroup;
    }

    if (!$dara.isNull(request.customSchedule)) {
      body["customSchedule"] = request.customSchedule;
    }

    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.intervalUnit)) {
      body["intervalUnit"] = request.intervalUnit;
    }

    if (!$dara.isNull(request.ispCities)) {
      body["ispCities"] = request.ispCities;
    }

    if (!$dara.isNull(request.option)) {
      body["option"] = request.option;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.taskLabels)) {
      body["taskLabels"] = request.taskLabels;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskType)) {
      body["taskType"] = request.taskType;
    }

    if (!$dara.isNull(request.vpcConfig)) {
      body["vpcConfig"] = request.vpcConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSiteMonitor",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/sitemonitor`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.CreateSiteMonitorResponse({}));
  }

  /**
   * Creates a site monitoring task and configures the monitored object, task type, and detection interval.
   * 
   * @param request - CreateSiteMonitorRequest
   * @returns CreateSiteMonitorResponse
   */
  async createSiteMonitor(request: $_model.CreateSiteMonitorRequest): Promise<$_model.CreateSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSiteMonitorWithOptions(request, headers, runtime);
  }

  /**
   * Creates a subscription.
   * 
   * @param request - CreateSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSubscriptionResponse
   */
  async createSubscriptionWithOptions(request: $_model.CreateSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSubscription",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.CreateSubscriptionResponse({}));
  }

  /**
   * Creates a subscription.
   * 
   * @param request - CreateSubscriptionRequest
   * @returns CreateSubscriptionResponse
   */
  async createSubscription(request: $_model.CreateSubscriptionRequest): Promise<$_model.CreateSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSubscriptionWithOptions(request, headers, runtime);
  }

  /**
   * Creates a subscription and notification policy in a specified workspace and returns the created policy.
   * 
   * @param request - CreateSubscriptionAndNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSubscriptionAndNotifyStrategyResponse
   */
  async createSubscriptionAndNotifyStrategyWithOptions(request: $_model.CreateSubscriptionAndNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSubscriptionAndNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSubscriptionAndNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSubscriptionAndNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.CreateSubscriptionAndNotifyStrategyResponse({}));
  }

  /**
   * Creates a subscription and notification policy in a specified workspace and returns the created policy.
   * 
   * @param request - CreateSubscriptionAndNotifyStrategyRequest
   * @returns CreateSubscriptionAndNotifyStrategyResponse
   */
  async createSubscriptionAndNotifyStrategy(request: $_model.CreateSubscriptionAndNotifyStrategyRequest): Promise<$_model.CreateSubscriptionAndNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createSubscriptionAndNotifyStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Creates a session.
   * 
   * @remarks
   * Creates a session.
   * 
   * @param request - CreateThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateThreadResponse
   */
  async createThreadWithOptions(name: string, request: $_model.CreateThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateThreadResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateThread",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateThreadResponse>(await this.callApi(params, req, runtime), new $_model.CreateThreadResponse({}));
  }

  /**
   * Creates a session.
   * 
   * @remarks
   * Creates a session.
   * 
   * @param request - CreateThreadRequest
   * @returns CreateThreadResponse
   */
  async createThread(name: string, request: $_model.CreateThreadRequest): Promise<$_model.CreateThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createThreadWithOptions(name, request, headers, runtime);
  }

  /**
   * Creates a ticket for password-free access. You can use the ticket to construct a password-free URL to share console pages with other users or embed them into third-party systems.
   * 
   * @param request - CreateTicketRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTicketResponse
   */
  async createTicketWithOptions(request: $_model.CreateTicketRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTicketResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accessTokenExpirationTime)) {
      query["accessTokenExpirationTime"] = request.accessTokenExpirationTime;
    }

    if (!$dara.isNull(request.expirationTime)) {
      query["expirationTime"] = request.expirationTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTicket",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/tickets`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTicketResponse>(await this.callApi(params, req, runtime), new $_model.CreateTicketResponse({}));
  }

  /**
   * Creates a ticket for password-free access. You can use the ticket to construct a password-free URL to share console pages with other users or embed them into third-party systems.
   * 
   * @param request - CreateTicketRequest
   * @returns CreateTicketResponse
   */
  async createTicket(request: $_model.CreateTicketRequest): Promise<$_model.CreateTicketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTicketWithOptions(request, headers, runtime);
  }

  /**
   * Creates an event processing flow.
   * 
   * @param request - CreateTransformerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTransformerResponse
   */
  async createTransformerWithOptions(request: $_model.CreateTransformerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTransformerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTransformer",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/transformers`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTransformerResponse>(await this.callApi(params, req, runtime), new $_model.CreateTransformerResponse({}));
  }

  /**
   * Creates an event processing flow.
   * 
   * @param request - CreateTransformerRequest
   * @returns CreateTransformerResponse
   */
  async createTransformer(request: $_model.CreateTransformerRequest): Promise<$_model.CreateTransformerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTransformerWithOptions(request, headers, runtime);
  }

  /**
   * Creates a Umodel configuration.
   * 
   * @remarks
   * Creates a Umodel configuration in a specified workspace.
   * 
   * @param request - CreateUmodelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUmodelResponse
   */
  async createUmodelWithOptions(workspace: string, request: $_model.CreateUmodelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUmodelResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUmodel",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUmodelResponse>(await this.callApi(params, req, runtime), new $_model.CreateUmodelResponse({}));
  }

  /**
   * Creates a Umodel configuration.
   * 
   * @remarks
   * Creates a Umodel configuration in a specified workspace.
   * 
   * @param request - CreateUmodelRequest
   * @returns CreateUmodelResponse
   */
  async createUmodel(workspace: string, request: $_model.CreateUmodelRequest): Promise<$_model.CreateUmodelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createUmodelWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Deletes addon release information.
   * 
   * @remarks
   * First, call ListIntegrationPolicies to query existing integration policies and obtain the `policyId`. Then, call ListAddonReleases to query the component integration records under the policy and obtain the `addonReleaseName`. Finally, call this operation to delete the corresponding record. If no integration policy exists, call CreateIntegrationPolicy to create one first.
   * 
   * @param request - DeleteAddonReleaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAddonReleaseResponse
   */
  async deleteAddonReleaseWithOptions(policyId: string, request: $_model.DeleteAddonReleaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAddonReleaseResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonName)) {
      query["addonName"] = request.addonName;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.force)) {
      query["force"] = request.force;
    }

    if (!$dara.isNull(request.releaseName)) {
      query["releaseName"] = request.releaseName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAddonRelease",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/addon-releases`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAddonReleaseResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAddonReleaseResponse({}));
  }

  /**
   * Deletes addon release information.
   * 
   * @remarks
   * First, call ListIntegrationPolicies to query existing integration policies and obtain the `policyId`. Then, call ListAddonReleases to query the component integration records under the policy and obtain the `addonReleaseName`. Finally, call this operation to delete the corresponding record. If no integration policy exists, call CreateIntegrationPolicy to create one first.
   * 
   * @param request - DeleteAddonReleaseRequest
   * @returns DeleteAddonReleaseResponse
   */
  async deleteAddonRelease(policyId: string, request: $_model.DeleteAddonReleaseRequest): Promise<$_model.DeleteAddonReleaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAddonReleaseWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Deletes an aggregation task group.
   * 
   * @param request - DeleteAggTaskGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAggTaskGroupResponse
   */
  async deleteAggTaskGroupWithOptions(instanceId: string, groupId: string, request: $_model.DeleteAggTaskGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAggTaskGroupResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAggTaskGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(instanceId)}/agg-task-groups/${$dara.URL.percentEncode(groupId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAggTaskGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAggTaskGroupResponse({}));
  }

  /**
   * Deletes an aggregation task group.
   * 
   * @param request - DeleteAggTaskGroupRequest
   * @returns DeleteAggTaskGroupResponse
   */
  async deleteAggTaskGroup(instanceId: string, groupId: string, request: $_model.DeleteAggTaskGroupRequest): Promise<$_model.DeleteAggTaskGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAggTaskGroupWithOptions(instanceId, groupId, request, headers, runtime);
  }

  /**
   * Deletes alert action integrations.
   * 
   * @param tmpReq - DeleteAlertActionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertActionsResponse
   */
  async deleteAlertActionsWithOptions(tmpReq: $_model.DeleteAlertActionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertActionsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAlertActionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertActionIds)) {
      request.alertActionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertActionIds, "alertActionIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertActionIdsShrink)) {
      query["alertActionIds"] = request.alertActionIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertActions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertActions`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertActionsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertActionsResponse({}));
  }

  /**
   * Deletes alert action integrations.
   * 
   * @param request - DeleteAlertActionsRequest
   * @returns DeleteAlertActionsResponse
   */
  async deleteAlertActions(request: $_model.DeleteAlertActionsRequest): Promise<$_model.DeleteAlertActionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertActionsWithOptions(request, headers, runtime);
  }

  /**
   * Deletes an integration.
   * 
   * @remarks
   * Deletes an integration based on the specified integration ID.
   * 
   * @param request - DeleteAlertEventIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertEventIntegrationPolicyResponse
   */
  async deleteAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId: string, request: $_model.DeleteAlertEventIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertEventIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertEventIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertEventIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertEventIntegrationPolicyResponse({}));
  }

  /**
   * Deletes an integration.
   * 
   * @remarks
   * Deletes an integration based on the specified integration ID.
   * 
   * @param request - DeleteAlertEventIntegrationPolicyRequest
   * @returns DeleteAlertEventIntegrationPolicyResponse
   */
  async deleteAlertEventIntegrationPolicy(alertEventIntegrationPolicyId: string, request: $_model.DeleteAlertEventIntegrationPolicyRequest): Promise<$_model.DeleteAlertEventIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Deletes notification templates.
   * 
   * @param tmpReq - DeleteAlertNotifyTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertNotifyTemplatesResponse
   */
  async deleteAlertNotifyTemplatesWithOptions(tmpReq: $_model.DeleteAlertNotifyTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertNotifyTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAlertNotifyTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertNotifyTemplateIds)) {
      request.alertNotifyTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertNotifyTemplateIds, "alertNotifyTemplateIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertNotifyTemplateIdsShrink)) {
      query["alertNotifyTemplateIds"] = request.alertNotifyTemplateIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertNotifyTemplates",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertNotifyTemplates`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertNotifyTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertNotifyTemplatesResponse({}));
  }

  /**
   * Deletes notification templates.
   * 
   * @param request - DeleteAlertNotifyTemplatesRequest
   * @returns DeleteAlertNotifyTemplatesResponse
   */
  async deleteAlertNotifyTemplates(request: $_model.DeleteAlertNotifyTemplatesRequest): Promise<$_model.DeleteAlertNotifyTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertNotifyTemplatesWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a chatbot.
   * 
   * @param tmpReq - DeleteAlertRobotsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertRobotsResponse
   */
  async deleteAlertRobotsWithOptions(tmpReq: $_model.DeleteAlertRobotsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertRobotsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAlertRobotsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.robotIds)) {
      request.robotIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.robotIds, "robotIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.robotIdsShrink)) {
      query["robotIds"] = request.robotIdsShrink;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertRobots",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/robots`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertRobotsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertRobotsResponse({}));
  }

  /**
   * Deletes a chatbot.
   * 
   * @param request - DeleteAlertRobotsRequest
   * @returns DeleteAlertRobotsResponse
   */
  async deleteAlertRobots(request: $_model.DeleteAlertRobotsRequest): Promise<$_model.DeleteAlertRobotsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertRobotsWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a specified custom alert rule template by its primary key ID.
   * 
   * @param request - DeleteAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertRuleTemplateResponse
   */
  async deleteAlertRuleTemplateWithOptions(request: $_model.DeleteAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertRuleTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.forceDelete)) {
      query["forceDelete"] = request.forceDelete;
    }

    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplate/delete`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertRuleTemplateResponse({}));
  }

  /**
   * Deletes a specified custom alert rule template by its primary key ID.
   * 
   * @param request - DeleteAlertRuleTemplateRequest
   * @returns DeleteAlertRuleTemplateResponse
   */
  async deleteAlertRuleTemplate(request: $_model.DeleteAlertRuleTemplateRequest): Promise<$_model.DeleteAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Deletes CloudMonitor 2.0 alert rules.
   * 
   * @param tmpReq - DeleteAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertRulesResponse
   */
  async deleteAlertRulesWithOptions(tmpReq: $_model.DeleteAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertRuleIds)) {
      request.alertRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertRuleIds, "alertRuleIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleIdsShrink)) {
      query["alertRuleIds"] = request.alertRuleIdsShrink;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/action/delete`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertRulesResponse({}));
  }

  /**
   * Deletes CloudMonitor 2.0 alert rules.
   * 
   * @param request - DeleteAlertRulesRequest
   * @returns DeleteAlertRulesResponse
   */
  async deleteAlertRules(request: $_model.DeleteAlertRulesRequest): Promise<$_model.DeleteAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a webhook.
   * 
   * @param tmpReq - DeleteAlertWebhooksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertWebhooksResponse
   */
  async deleteAlertWebhooksWithOptions(tmpReq: $_model.DeleteAlertWebhooksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertWebhooksResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteAlertWebhooksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.webhookIds)) {
      request.webhookIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.webhookIds, "webhookIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.webhookIdsShrink)) {
      query["webhookIds"] = request.webhookIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertWebhooks",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/webhooks`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertWebhooksResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertWebhooksResponse({}));
  }

  /**
   * Deletes a webhook.
   * 
   * @param request - DeleteAlertWebhooksRequest
   * @returns DeleteAlertWebhooksResponse
   */
  async deleteAlertWebhooks(request: $_model.DeleteAlertWebhooksRequest): Promise<$_model.DeleteAlertWebhooksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteAlertWebhooksWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a business link.
   * 
   * @param request - DeleteBizTraceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteBizTraceResponse
   */
  async deleteBizTraceWithOptions(bizTraceId: string, request: $_model.DeleteBizTraceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteBizTraceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteBizTrace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/bizTrace/${$dara.URL.percentEncode(bizTraceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteBizTraceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteBizTraceResponse({}));
  }

  /**
   * Deletes a business link.
   * 
   * @param request - DeleteBizTraceRequest
   * @returns DeleteBizTraceResponse
   */
  async deleteBizTrace(bizTraceId: string, request: $_model.DeleteBizTraceRequest): Promise<$_model.DeleteBizTraceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteBizTraceWithOptions(bizTraceId, request, headers, runtime);
  }

  /**
   * Deletes a cloud resource center.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCloudResourceResponse
   */
  async deleteCloudResourceWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCloudResourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCloudResource",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cloudresource`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCloudResourceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCloudResourceResponse({}));
  }

  /**
   * Deletes a cloud resource center.
   * @returns DeleteCloudResourceResponse
   */
  async deleteCloudResource(): Promise<$_model.DeleteCloudResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteCloudResourceWithOptions(headers, runtime);
  }

  /**
   * Deletes a contact group.
   * 
   * @param tmpReq - DeleteContactGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContactGroupsResponse
   */
  async deleteContactGroupsWithOptions(tmpReq: $_model.DeleteContactGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContactGroupsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteContactGroupsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contactGroupIds)) {
      request.contactGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contactGroupIds, "contactGroupIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactGroupIdsShrink)) {
      query["contactGroupIds"] = request.contactGroupIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContactGroups",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contactGroups`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContactGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContactGroupsResponse({}));
  }

  /**
   * Deletes a contact group.
   * 
   * @param request - DeleteContactGroupsRequest
   * @returns DeleteContactGroupsResponse
   */
  async deleteContactGroups(request: $_model.DeleteContactGroupsRequest): Promise<$_model.DeleteContactGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContactGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Deletes one or more contacts.
   * 
   * @param tmpReq - DeleteContactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContactsResponse
   */
  async deleteContactsWithOptions(tmpReq: $_model.DeleteContactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContactsResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteContactsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contactIds)) {
      request.contactIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contactIds, "contactIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactIdsShrink)) {
      query["contactIds"] = request.contactIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContacts",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contacts`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContactsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContactsResponse({}));
  }

  /**
   * Deletes one or more contacts.
   * 
   * @param request - DeleteContactsRequest
   * @returns DeleteContactsResponse
   */
  async deleteContacts(request: $_model.DeleteContactsRequest): Promise<$_model.DeleteContactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContactsWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a context.
   * 
   * @param request - DeleteContextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextResponse
   */
  async deleteContextWithOptions(workspace: string, contextStoreName: string, contextId: string, request: $_model.DeleteContextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContext",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context/${$dara.URL.percentEncode(contextId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextResponse({}));
  }

  /**
   * Deletes a context.
   * 
   * @param request - DeleteContextRequest
   * @returns DeleteContextResponse
   */
  async deleteContext(workspace: string, contextStoreName: string, contextId: string, request: $_model.DeleteContextRequest): Promise<$_model.DeleteContextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContextWithOptions(workspace, contextStoreName, contextId, request, headers, runtime);
  }

  /**
   * Deletes a context store.
   * 
   * @param request - DeleteContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextStoreResponse
   */
  async deleteContextStoreWithOptions(workspace: string, contextStoreName: string, request: $_model.DeleteContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContextStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextStoreResponse({}));
  }

  /**
   * Deletes a context store.
   * 
   * @param request - DeleteContextStoreRequest
   * @returns DeleteContextStoreResponse
   */
  async deleteContextStore(workspace: string, contextStoreName: string, request: $_model.DeleteContextStoreRequest): Promise<$_model.DeleteContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContextStoreWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Deletes an API key.
   * 
   * @param request - DeleteContextStoreAPIKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextStoreAPIKeyResponse
   */
  async deleteContextStoreAPIKeyWithOptions(workspace: string, contextStoreName: string, name: string, request: $_model.DeleteContextStoreAPIKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextStoreAPIKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContextStoreAPIKey",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextStoreAPIKeyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextStoreAPIKeyResponse({}));
  }

  /**
   * Deletes an API key.
   * 
   * @param request - DeleteContextStoreAPIKeyRequest
   * @returns DeleteContextStoreAPIKeyResponse
   */
  async deleteContextStoreAPIKey(workspace: string, contextStoreName: string, name: string, request: $_model.DeleteContextStoreAPIKeyRequest): Promise<$_model.DeleteContextStoreAPIKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContextStoreAPIKeyWithOptions(workspace, contextStoreName, name, request, headers, runtime);
  }

  /**
   * Deletes multiple contexts.
   * 
   * @param request - DeleteContextsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContextsResponse
   */
  async deleteContextsWithOptions(workspace: string, contextStoreName: string, request: $_model.DeleteContextsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContextsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextIds)) {
      query["contextIds"] = request.contextIds;
    }

    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContexts",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContextsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContextsResponse({}));
  }

  /**
   * Deletes multiple contexts.
   * 
   * @param request - DeleteContextsRequest
   * @returns DeleteContextsResponse
   */
  async deleteContexts(workspace: string, contextStoreName: string, request: $_model.DeleteContextsRequest): Promise<$_model.DeleteContextsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteContextsWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Deletes a data pipeline.
   * 
   * @remarks
   * Deletes a data pipeline in a specified workspace.
   * 
   * @param request - DeleteDataPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDataPipelineResponse
   */
  async deleteDataPipelineWithOptions(workspace: string, pipelineName: string, request: $_model.DeleteDataPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDataPipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataPipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/datapipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDataPipelineResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDataPipelineResponse({}));
  }

  /**
   * Deletes a data pipeline.
   * 
   * @remarks
   * Deletes a data pipeline in a specified workspace.
   * 
   * @param request - DeleteDataPipelineRequest
   * @returns DeleteDataPipelineResponse
   */
  async deleteDataPipeline(workspace: string, pipelineName: string, request: $_model.DeleteDataPipelineRequest): Promise<$_model.DeleteDataPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDataPipelineWithOptions(workspace, pipelineName, request, headers, runtime);
  }

  /**
   * Deletes a dataset.
   * 
   * @param request - DeleteDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDatasetResponse
   */
  async deleteDatasetWithOptions(workspace: string, datasetName: string, request: $_model.DeleteDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDatasetResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDataset",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/dataset/${$dara.URL.percentEncode(datasetName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDatasetResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDatasetResponse({}));
  }

  /**
   * Deletes a dataset.
   * 
   * @param request - DeleteDatasetRequest
   * @returns DeleteDatasetResponse
   */
  async deleteDataset(workspace: string, datasetName: string, request: $_model.DeleteDatasetRequest): Promise<$_model.DeleteDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDatasetWithOptions(workspace, datasetName, request, headers, runtime);
  }

  /**
   * Deletes a data delivery task.
   * 
   * @param request - DeleteDeliveryTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDeliveryTaskResponse
   */
  async deleteDeliveryTaskWithOptions(taskId: string, request: $_model.DeleteDeliveryTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDeliveryTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDeliveryTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/delivery-task/${$dara.URL.percentEncode(taskId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDeliveryTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDeliveryTaskResponse({}));
  }

  /**
   * Deletes a data delivery task.
   * 
   * @param request - DeleteDeliveryTaskRequest
   * @returns DeleteDeliveryTaskResponse
   */
  async deleteDeliveryTask(taskId: string, request: $_model.DeleteDeliveryTaskRequest): Promise<$_model.DeleteDeliveryTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDeliveryTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Deletes a digital employee.
   * 
   * @remarks
   * Deletes a digital employee.
   * 
   * @param request - DeleteDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDigitalEmployeeResponse
   */
  async deleteDigitalEmployeeWithOptions(name: string, request: $_model.DeleteDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDigitalEmployeeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDigitalEmployee",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digital-employee/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDigitalEmployeeResponse({}));
  }

  /**
   * Deletes a digital employee.
   * 
   * @remarks
   * Deletes a digital employee.
   * 
   * @param request - DeleteDigitalEmployeeRequest
   * @returns DeleteDigitalEmployeeResponse
   */
  async deleteDigitalEmployee(name: string, request: $_model.DeleteDigitalEmployeeRequest): Promise<$_model.DeleteDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDigitalEmployeeWithOptions(name, request, headers, runtime);
  }

  /**
   * Deletes a skill.
   * 
   * @remarks
   * Deletes a skill.
   * 
   * @param request - DeleteDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDigitalEmployeeSkillResponse
   */
  async deleteDigitalEmployeeSkillWithOptions(name: string, skillName: string, request: $_model.DeleteDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDigitalEmployeeSkillResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDigitalEmployeeSkill",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDigitalEmployeeSkillResponse({}));
  }

  /**
   * Deletes a skill.
   * 
   * @remarks
   * Deletes a skill.
   * 
   * @param request - DeleteDigitalEmployeeSkillRequest
   * @returns DeleteDigitalEmployeeSkillResponse
   */
  async deleteDigitalEmployeeSkill(name: string, skillName: string, request: $_model.DeleteDigitalEmployeeSkillRequest): Promise<$_model.DeleteDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDigitalEmployeeSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Deletes an architecture document from the entity profile.
   * 
   * @remarks
   * Deletes an architecture document by cognitive dimension and document name, and refreshes the profile summary for the dimension.
   * 
   * @param request - DeleteEntityPortraitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEntityPortraitResponse
   */
  async deleteEntityPortraitWithOptions(workspace: string, entityType: string, entityId: string, dimension: string, docSlug: string, request: $_model.DeleteEntityPortraitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEntityPortraitResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEntityPortrait",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait/${$dara.URL.percentEncode(dimension)}/${$dara.URL.percentEncode(docSlug)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEntityPortraitResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEntityPortraitResponse({}));
  }

  /**
   * Deletes an architecture document from the entity profile.
   * 
   * @remarks
   * Deletes an architecture document by cognitive dimension and document name, and refreshes the profile summary for the dimension.
   * 
   * @param request - DeleteEntityPortraitRequest
   * @returns DeleteEntityPortraitResponse
   */
  async deleteEntityPortrait(workspace: string, entityType: string, entityId: string, dimension: string, docSlug: string, request: $_model.DeleteEntityPortraitRequest): Promise<$_model.DeleteEntityPortraitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEntityPortraitWithOptions(workspace, entityType, entityId, dimension, docSlug, request, headers, runtime);
  }

  /**
   * Deletes an EntityStore.
   * 
   * @param request - DeleteEntityStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEntityStoreResponse
   */
  async deleteEntityStoreWithOptions(workspaceName: string, request: $_model.DeleteEntityStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEntityStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEntityStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspaceName)}/entitystore`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEntityStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEntityStoreResponse({}));
  }

  /**
   * Deletes an EntityStore.
   * 
   * @param request - DeleteEntityStoreRequest
   * @returns DeleteEntityStoreResponse
   */
  async deleteEntityStore(workspaceName: string, request: $_model.DeleteEntityStoreRequest): Promise<$_model.DeleteEntityStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEntityStoreWithOptions(workspaceName, request, headers, runtime);
  }

  /**
   * Deletes an event escalation policy in a specified workspace.
   * 
   * @param request - DeleteEscalationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEscalationPolicyResponse
   */
  async deleteEscalationPolicyWithOptions(uuid: string, request: $_model.DeleteEscalationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEscalationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEscalationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies/${$dara.URL.percentEncode(uuid)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEscalationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEscalationPolicyResponse({}));
  }

  /**
   * Deletes an event escalation policy in a specified workspace.
   * 
   * @param request - DeleteEscalationPolicyRequest
   * @returns DeleteEscalationPolicyResponse
   */
  async deleteEscalationPolicy(uuid: string, request: $_model.DeleteEscalationPolicyRequest): Promise<$_model.DeleteEscalationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEscalationPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Deletes an evaluation task in a specified workspace.
   * 
   * @param request - DeleteEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEvaluationTaskResponse
   */
  async deleteEvaluationTaskWithOptions(workspace: string, taskId: string, request: $_model.DeleteEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEvaluationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEvaluationTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(taskId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEvaluationTaskResponse({}));
  }

  /**
   * Deletes an evaluation task in a specified workspace.
   * 
   * @param request - DeleteEvaluationTaskRequest
   * @returns DeleteEvaluationTaskResponse
   */
  async deleteEvaluationTask(workspace: string, taskId: string, request: $_model.DeleteEvaluationTaskRequest): Promise<$_model.DeleteEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteEvaluationTaskWithOptions(workspace, taskId, request, headers, runtime);
  }

  /**
   * Deletes an Integration Center policy.
   * 
   * @param request - DeleteIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteIntegrationPolicyResponse
   */
  async deleteIntegrationPolicyWithOptions(policyId: string, request: $_model.DeleteIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.force)) {
      query["force"] = request.force;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteIntegrationPolicyResponse({}));
  }

  /**
   * Deletes an Integration Center policy.
   * 
   * @param request - DeleteIntegrationPolicyRequest
   * @returns DeleteIntegrationPolicyResponse
   */
  async deleteIntegrationPolicy(policyId: string, request: $_model.DeleteIntegrationPolicyRequest): Promise<$_model.DeleteIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteIntegrationPolicyWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Deletes a collection credential in a specified workspace. After the deletion, the credential name cannot be reused during the lifecycle of the workspace.
   * 
   * @remarks
   * *Before deleting the credential, switch all collection agents that use this credential to another valid credential and confirm that data reporting is normal.** After the deletion takes effect, collection agents that use the original credential will fail authentication.
   * A workspace must retain at least one valid credential. If the default credential is deleted, the system sets the earliest created credential among the remaining valid credentials as the default credential. You can call `ListLicenseKeys` to check the `isDefault` field.
   * 
   * @param request - DeleteLicenseKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLicenseKeyResponse
   */
  async deleteLicenseKeyWithOptions(workspace: string, keyName: string, request: $_model.DeleteLicenseKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLicenseKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLicenseKey",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/licensekeys/${$dara.URL.percentEncode(keyName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLicenseKeyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLicenseKeyResponse({}));
  }

  /**
   * Deletes a collection credential in a specified workspace. After the deletion, the credential name cannot be reused during the lifecycle of the workspace.
   * 
   * @remarks
   * *Before deleting the credential, switch all collection agents that use this credential to another valid credential and confirm that data reporting is normal.** After the deletion takes effect, collection agents that use the original credential will fail authentication.
   * A workspace must retain at least one valid credential. If the default credential is deleted, the system sets the earliest created credential among the remaining valid credentials as the default credential. You can call `ListLicenseKeys` to check the `isDefault` field.
   * 
   * @param request - DeleteLicenseKeyRequest
   * @returns DeleteLicenseKeyResponse
   */
  async deleteLicenseKey(workspace: string, keyName: string, request: $_model.DeleteLicenseKeyRequest): Promise<$_model.DeleteLicenseKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteLicenseKeyWithOptions(workspace, keyName, request, headers, runtime);
  }

  /**
   * Deletes a silence policy.
   * 
   * @remarks
   * Deletes a specified silence policy. After the deletion succeeds, the service refreshes the runtime cache through asynchronous messages. Therefore, events may still be processed according to the pre-deletion policy for a short period. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - DeleteMaintainWindowRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMaintainWindowResponse
   */
  async deleteMaintainWindowWithOptions(maintainWindowId: string, request: $_model.DeleteMaintainWindowRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMaintainWindowResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMaintainWindow",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows/${$dara.URL.percentEncode(maintainWindowId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMaintainWindowResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMaintainWindowResponse({}));
  }

  /**
   * Deletes a silence policy.
   * 
   * @remarks
   * Deletes a specified silence policy. After the deletion succeeds, the service refreshes the runtime cache through asynchronous messages. Therefore, events may still be processed according to the pre-deletion policy for a short period. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - DeleteMaintainWindowRequest
   * @returns DeleteMaintainWindowResponse
   */
  async deleteMaintainWindow(maintainWindowId: string, request: $_model.DeleteMaintainWindowRequest): Promise<$_model.DeleteMaintainWindowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMaintainWindowWithOptions(maintainWindowId, request, headers, runtime);
  }

  /**
   * Accepts the deletion request for a specified managed Collector and asynchronously cleans up the workloads and private network ingress of the instance.
   * 
   * @remarks
   * Accepts the deletion request for a specified managed Collector and asynchronously cleans up the workloads and private network ingress of the instance.
   * 
   * @param request - DeleteManagedCollectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteManagedCollectorResponse
   */
  async deleteManagedCollectorWithOptions(workspace: string, collectorId: string, request: $_model.DeleteManagedCollectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteManagedCollectorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteManagedCollector",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/managedcollector/${$dara.URL.percentEncode(collectorId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteManagedCollectorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteManagedCollectorResponse({}));
  }

  /**
   * Accepts the deletion request for a specified managed Collector and asynchronously cleans up the workloads and private network ingress of the instance.
   * 
   * @remarks
   * Accepts the deletion request for a specified managed Collector and asynchronously cleans up the workloads and private network ingress of the instance.
   * 
   * @param request - DeleteManagedCollectorRequest
   * @returns DeleteManagedCollectorResponse
   */
  async deleteManagedCollector(workspace: string, collectorId: string, request: $_model.DeleteManagedCollectorRequest): Promise<$_model.DeleteManagedCollectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteManagedCollectorWithOptions(workspace, collectorId, request, headers, runtime);
  }

  /**
   * Deletes memories by filter attributes. At least one filter attribute must be specified. If no filter attributes are specified, a validation error is returned.
   * 
   * @param request - DeleteMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoriesResponse
   */
  async deleteMemoriesWithOptions(workspace: string, memoryStoreName: string, request: $_model.DeleteMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      query["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.appId)) {
      query["appId"] = request.appId;
    }

    if (!$dara.isNull(request.runId)) {
      query["runId"] = request.runId;
    }

    if (!$dara.isNull(request.userId)) {
      query["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemories",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoriesResponse({}));
  }

  /**
   * Deletes memories by filter attributes. At least one filter attribute must be specified. If no filter attributes are specified, a validation error is returned.
   * 
   * @param request - DeleteMemoriesRequest
   * @returns DeleteMemoriesResponse
   */
  async deleteMemories(workspace: string, memoryStoreName: string, request: $_model.DeleteMemoriesRequest): Promise<$_model.DeleteMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemoriesWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Deletes a single memory.
   * 
   * @param request - DeleteMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoryResponse
   */
  async deleteMemoryWithOptions(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.DeleteMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemory",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory/${$dara.URL.percentEncode(memoryId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoryResponse({}));
  }

  /**
   * Deletes a single memory.
   * 
   * @param request - DeleteMemoryRequest
   * @returns DeleteMemoryResponse
   */
  async deleteMemory(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.DeleteMemoryRequest): Promise<$_model.DeleteMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemoryWithOptions(workspace, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Deletes a memory store.
   * 
   * @param request - DeleteMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoryStoreResponse
   */
  async deleteMemoryStoreWithOptions(workspace: string, memoryStoreName: string, request: $_model.DeleteMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoryStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemoryStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoryStoreResponse({}));
  }

  /**
   * Deletes a memory store.
   * 
   * @param request - DeleteMemoryStoreRequest
   * @returns DeleteMemoryStoreResponse
   */
  async deleteMemoryStore(workspace: string, memoryStoreName: string, request: $_model.DeleteMemoryStoreRequest): Promise<$_model.DeleteMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMemoryStoreWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Deletes a mission with the specified name.
   * 
   * @param request - DeleteMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMissionResponse
   */
  async deleteMissionWithOptions(name: string, request: $_model.DeleteMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMissionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMission",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMissionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMissionResponse({}));
  }

  /**
   * Deletes a mission with the specified name.
   * 
   * @param request - DeleteMissionRequest
   * @returns DeleteMissionResponse
   */
  async deleteMission(name: string, request: $_model.DeleteMissionRequest): Promise<$_model.DeleteMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteMissionWithOptions(name, request, headers, runtime);
  }

  /**
   * Deletes a notification policy in a specified workspace. After the policy is deleted, it no longer sends notifications for subscribed events.
   * 
   * @remarks
   * Deletes a notification policy by specifying the workspace and UUID. Returns a success flag to indicate the deletion result and the UUID of the deleted policy.
   * 
   * @param request - DeleteNotifyPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNotifyPolicyResponse
   */
  async deleteNotifyPolicyWithOptions(request: $_model.DeleteNotifyPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNotifyPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNotifyPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policy`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNotifyPolicyResponse({}));
  }

  /**
   * Deletes a notification policy in a specified workspace. After the policy is deleted, it no longer sends notifications for subscribed events.
   * 
   * @remarks
   * Deletes a notification policy by specifying the workspace and UUID. Returns a success flag to indicate the deletion result and the UUID of the deleted policy.
   * 
   * @param request - DeleteNotifyPolicyRequest
   * @returns DeleteNotifyPolicyResponse
   */
  async deleteNotifyPolicy(request: $_model.DeleteNotifyPolicyRequest): Promise<$_model.DeleteNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteNotifyPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a notification policy.
   * 
   * @param request - DeleteNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNotifyStrategyResponse
   */
  async deleteNotifyStrategyWithOptions(notifyStrategyId: string, request: $_model.DeleteNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies/${$dara.URL.percentEncode(notifyStrategyId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNotifyStrategyResponse({}));
  }

  /**
   * Deletes a notification policy.
   * 
   * @param request - DeleteNotifyStrategyRequest
   * @returns DeleteNotifyStrategyResponse
   */
  async deleteNotifyStrategy(notifyStrategyId: string, request: $_model.DeleteNotifyStrategyRequest): Promise<$_model.DeleteNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteNotifyStrategyWithOptions(notifyStrategyId, request, headers, runtime);
  }

  /**
   * Deletes an on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param tmpReq - DeleteOncallSchedulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteOncallSchedulesResponse
   */
  async deleteOncallSchedulesWithOptions(tmpReq: $_model.DeleteOncallSchedulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteOncallSchedulesResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteOncallSchedulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.oncallScheduleIds)) {
      request.oncallScheduleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.oncallScheduleIds, "oncallScheduleIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.oncallScheduleIdsShrink)) {
      query["oncallScheduleIds"] = request.oncallScheduleIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteOncallSchedules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallSchedule`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteOncallSchedulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteOncallSchedulesResponse({}));
  }

  /**
   * Deletes an on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - DeleteOncallSchedulesRequest
   * @returns DeleteOncallSchedulesResponse
   */
  async deleteOncallSchedules(request: $_model.DeleteOncallSchedulesRequest): Promise<$_model.DeleteOncallSchedulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteOncallSchedulesWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a pipeline.
   * 
   * @param request - DeletePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePipelineResponse
   */
  async deletePipelineWithOptions(workspace: string, pipelineName: string, request: $_model.DeletePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePipelineResponse>(await this.callApi(params, req, runtime), new $_model.DeletePipelineResponse({}));
  }

  /**
   * Deletes a pipeline.
   * 
   * @param request - DeletePipelineRequest
   * @returns DeletePipelineResponse
   */
  async deletePipeline(workspace: string, pipelineName: string, request: $_model.DeletePipelineRequest): Promise<$_model.DeletePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePipelineWithOptions(workspace, pipelineName, request, headers, runtime);
  }

  /**
   * Deletes a Prometheus instance.
   * 
   * @remarks
   * Deletes a Prometheus instance.
   * 
   * @param request - DeletePrometheusInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrometheusInstanceResponse
   */
  async deletePrometheusInstanceWithOptions(prometheusInstanceId: string, request: $_model.DeletePrometheusInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrometheusInstanceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrometheusInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(prometheusInstanceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrometheusInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrometheusInstanceResponse({}));
  }

  /**
   * Deletes a Prometheus instance.
   * 
   * @remarks
   * Deletes a Prometheus instance.
   * 
   * @param request - DeletePrometheusInstanceRequest
   * @returns DeletePrometheusInstanceResponse
   */
  async deletePrometheusInstance(prometheusInstanceId: string, request: $_model.DeletePrometheusInstanceRequest): Promise<$_model.DeletePrometheusInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePrometheusInstanceWithOptions(prometheusInstanceId, request, headers, runtime);
  }

  /**
   * Deletes a Prometheus view instance.
   * 
   * @remarks
   * Deletes a Prometheus view instance.
   * 
   * @param request - DeletePrometheusViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrometheusViewResponse
   */
  async deletePrometheusViewWithOptions(prometheusViewId: string, request: $_model.DeletePrometheusViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrometheusViewResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrometheusView",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-views/${$dara.URL.percentEncode(prometheusViewId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrometheusViewResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrometheusViewResponse({}));
  }

  /**
   * Deletes a Prometheus view instance.
   * 
   * @remarks
   * Deletes a Prometheus view instance.
   * 
   * @param request - DeletePrometheusViewRequest
   * @returns DeletePrometheusViewResponse
   */
  async deletePrometheusView(prometheusViewId: string, request: $_model.DeletePrometheusViewRequest): Promise<$_model.DeletePrometheusViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePrometheusViewWithOptions(prometheusViewId, request, headers, runtime);
  }

  /**
   * Deletes a Prometheus virtual instance by virtual instance ID.
   * 
   * @param request - DeletePrometheusVirtualInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePrometheusVirtualInstanceResponse
   */
  async deletePrometheusVirtualInstanceWithOptions(prometheusInstanceId: string, request: $_model.DeletePrometheusVirtualInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePrometheusVirtualInstanceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePrometheusVirtualInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/virtual-instances/${$dara.URL.percentEncode(prometheusInstanceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePrometheusVirtualInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeletePrometheusVirtualInstanceResponse({}));
  }

  /**
   * Deletes a Prometheus virtual instance by virtual instance ID.
   * 
   * @param request - DeletePrometheusVirtualInstanceRequest
   * @returns DeletePrometheusVirtualInstanceResponse
   */
  async deletePrometheusVirtualInstance(prometheusInstanceId: string, request: $_model.DeletePrometheusVirtualInstanceRequest): Promise<$_model.DeletePrometheusVirtualInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deletePrometheusVirtualInstanceWithOptions(prometheusInstanceId, request, headers, runtime);
  }

  /**
   * Deletes RUM symbol files.
   * 
   * @param request - DeleteRumSymbolFilesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteRumSymbolFilesResponse
   */
  async deleteRumSymbolFilesWithOptions(request: $_model.DeleteRumSymbolFilesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteRumSymbolFilesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filePaths)) {
      body["filePaths"] = request.filePaths;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteRumSymbolFiles",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/rum/symbolFiles/delete`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteRumSymbolFilesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteRumSymbolFilesResponse({}));
  }

  /**
   * Deletes RUM symbol files.
   * 
   * @param request - DeleteRumSymbolFilesRequest
   * @returns DeleteRumSymbolFilesResponse
   */
  async deleteRumSymbolFiles(request: $_model.DeleteRumSymbolFilesRequest): Promise<$_model.DeleteRumSymbolFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteRumSymbolFilesWithOptions(request, headers, runtime);
  }

  /**
   * Deletes the application observability service.
   * 
   * @param request - DeleteServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceResponse
   */
  async deleteServiceWithOptions(workspace: string, serviceId: string, request: $_model.DeleteServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteService",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceResponse({}));
  }

  /**
   * Deletes the application observability service.
   * 
   * @param request - DeleteServiceRequest
   * @returns DeleteServiceResponse
   */
  async deleteService(workspace: string, serviceId: string, request: $_model.DeleteServiceRequest): Promise<$_model.DeleteServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Deletes an application observability instance.
   * 
   * @param request - DeleteServiceObservabilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceObservabilityResponse
   */
  async deleteServiceObservabilityWithOptions(workspace: string, type: string, request: $_model.DeleteServiceObservabilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceObservabilityResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceObservability",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service-observability/${$dara.URL.percentEncode(type)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceObservabilityResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceObservabilityResponse({}));
  }

  /**
   * Deletes an application observability instance.
   * 
   * @param request - DeleteServiceObservabilityRequest
   * @returns DeleteServiceObservabilityResponse
   */
  async deleteServiceObservability(workspace: string, type: string, request: $_model.DeleteServiceObservabilityRequest): Promise<$_model.DeleteServiceObservabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceObservabilityWithOptions(workspace, type, request, headers, runtime);
  }

  /**
   * Deletes a service association entry.
   * 
   * @remarks
   * Deletes an existing service association entry.
   * 
   * @param request - DeleteServiceRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceRecordResponse
   */
  async deleteServiceRecordWithOptions(workspace: string, serviceId: string, request: $_model.DeleteServiceRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceRecordResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.recordType)) {
      query["recordType"] = request.recordType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceRecord",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}/record`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceRecordResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceRecordResponse({}));
  }

  /**
   * Deletes a service association entry.
   * 
   * @remarks
   * Deletes an existing service association entry.
   * 
   * @param request - DeleteServiceRecordRequest
   * @returns DeleteServiceRecordResponse
   */
  async deleteServiceRecord(workspace: string, serviceId: string, request: $_model.DeleteServiceRecordRequest): Promise<$_model.DeleteServiceRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceRecordWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Deletes a ServiceTask under a specified application.
   * 
   * @remarks
   * Deletes a specified service task by task ID.
   * heapdump: also deletes the corresponding heap dump record.
   * LiveDebug: synchronously updates the live_debug aggregation configuration on ConfigServer after the task record is deleted.
   * 
   * @param request - DeleteServiceTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteServiceTaskResponse
   */
  async deleteServiceTaskWithOptions(workspace: string, serviceId: string, taskId: string, request: $_model.DeleteServiceTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteServiceTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteServiceTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/serviceTask/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(serviceId)}/task/${$dara.URL.percentEncode(taskId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteServiceTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteServiceTaskResponse({}));
  }

  /**
   * Deletes a ServiceTask under a specified application.
   * 
   * @remarks
   * Deletes a specified service task by task ID.
   * heapdump: also deletes the corresponding heap dump record.
   * LiveDebug: synchronously updates the live_debug aggregation configuration on ConfigServer after the task record is deleted.
   * 
   * @param request - DeleteServiceTaskRequest
   * @returns DeleteServiceTaskResponse
   */
  async deleteServiceTask(workspace: string, serviceId: string, taskId: string, request: $_model.DeleteServiceTaskRequest): Promise<$_model.DeleteServiceTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteServiceTaskWithOptions(workspace, serviceId, taskId, request, headers, runtime);
  }

  /**
   * Deletes a specified site monitoring task by task ID.
   * 
   * @param request - DeleteSiteMonitorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSiteMonitorResponse
   */
  async deleteSiteMonitorWithOptions(taskId: string, request: $_model.DeleteSiteMonitorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSiteMonitorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSiteMonitor",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/sitemonitor/${$dara.URL.percentEncode(taskId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSiteMonitorResponse({}));
  }

  /**
   * Deletes a specified site monitoring task by task ID.
   * 
   * @param request - DeleteSiteMonitorRequest
   * @returns DeleteSiteMonitorResponse
   */
  async deleteSiteMonitor(taskId: string, request: $_model.DeleteSiteMonitorRequest): Promise<$_model.DeleteSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSiteMonitorWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Deletes a subscription.
   * 
   * @param request - DeleteSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSubscriptionResponse
   */
  async deleteSubscriptionWithOptions(subscriptionId: string, request: $_model.DeleteSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSubscription",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions/${$dara.URL.percentEncode(subscriptionId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSubscriptionResponse({}));
  }

  /**
   * Deletes a subscription.
   * 
   * @param request - DeleteSubscriptionRequest
   * @returns DeleteSubscriptionResponse
   */
  async deleteSubscription(subscriptionId: string, request: $_model.DeleteSubscriptionRequest): Promise<$_model.DeleteSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSubscriptionWithOptions(subscriptionId, request, headers, runtime);
  }

  /**
   * Deletes the specified subscription and notification policy based on the workspace identifier and policy UUID.
   * 
   * @param request - DeleteSubscriptionAndNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSubscriptionAndNotifyStrategyResponse
   */
  async deleteSubscriptionAndNotifyStrategyWithOptions(request: $_model.DeleteSubscriptionAndNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSubscriptionAndNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSubscriptionAndNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/deleteV2`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSubscriptionAndNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSubscriptionAndNotifyStrategyResponse({}));
  }

  /**
   * Deletes the specified subscription and notification policy based on the workspace identifier and policy UUID.
   * 
   * @param request - DeleteSubscriptionAndNotifyStrategyRequest
   * @returns DeleteSubscriptionAndNotifyStrategyResponse
   */
  async deleteSubscriptionAndNotifyStrategy(request: $_model.DeleteSubscriptionAndNotifyStrategyRequest): Promise<$_model.DeleteSubscriptionAndNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteSubscriptionAndNotifyStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a session.
   * 
   * @remarks
   * Deletes a session.
   * 
   * @param request - DeleteThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteThreadResponse
   */
  async deleteThreadWithOptions(name: string, threadId: string, request: $_model.DeleteThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteThreadResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteThread",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteThreadResponse>(await this.callApi(params, req, runtime), new $_model.DeleteThreadResponse({}));
  }

  /**
   * Deletes a session.
   * 
   * @remarks
   * Deletes a session.
   * 
   * @param request - DeleteThreadRequest
   * @returns DeleteThreadResponse
   */
  async deleteThread(name: string, threadId: string, request: $_model.DeleteThreadRequest): Promise<$_model.DeleteThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Deletes an event processing flow.
   * 
   * @remarks
   * Deletes an event processing flow by ID.
   * 
   * @param request - DeleteTransformerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTransformerResponse
   */
  async deleteTransformerWithOptions(transformerId: string, request: $_model.DeleteTransformerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTransformerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTransformer",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/transformers/${$dara.URL.percentEncode(transformerId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTransformerResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTransformerResponse({}));
  }

  /**
   * Deletes an event processing flow.
   * 
   * @remarks
   * Deletes an event processing flow by ID.
   * 
   * @param request - DeleteTransformerRequest
   * @returns DeleteTransformerResponse
   */
  async deleteTransformer(transformerId: string, request: $_model.DeleteTransformerRequest): Promise<$_model.DeleteTransformerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTransformerWithOptions(transformerId, request, headers, runtime);
  }

  /**
   * Deletes a Umodel configuration.
   * 
   * @remarks
   * Deletes a Umodel from a specified workspace.
   * 
   * @param request - DeleteUmodelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUmodelResponse
   */
  async deleteUmodelWithOptions(workspace: string, request: $_model.DeleteUmodelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUmodelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUmodel",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUmodelResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUmodelResponse({}));
  }

  /**
   * Deletes a Umodel configuration.
   * 
   * @remarks
   * Deletes a Umodel from a specified workspace.
   * 
   * @param request - DeleteUmodelRequest
   * @returns DeleteUmodelResponse
   */
  async deleteUmodel(workspace: string, request: $_model.DeleteUmodelRequest): Promise<$_model.DeleteUmodelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteUmodelWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Deletes a public Umodel schema reference.
   * 
   * @param request - DeleteUmodelCommonSchemaRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUmodelCommonSchemaRefResponse
   */
  async deleteUmodelCommonSchemaRefWithOptions(workspace: string, request: $_model.DeleteUmodelCommonSchemaRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUmodelCommonSchemaRefResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.group)) {
      query["group"] = request.group;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUmodelCommonSchemaRef",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel/common-schema-ref`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUmodelCommonSchemaRefResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUmodelCommonSchemaRefResponse({}));
  }

  /**
   * Deletes a public Umodel schema reference.
   * 
   * @param request - DeleteUmodelCommonSchemaRefRequest
   * @returns DeleteUmodelCommonSchemaRefResponse
   */
  async deleteUmodelCommonSchemaRef(workspace: string, request: $_model.DeleteUmodelCommonSchemaRefRequest): Promise<$_model.DeleteUmodelCommonSchemaRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteUmodelCommonSchemaRefWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Deletes Umodel elements.
   * 
   * @remarks
   * Deletes Umodel data in a specified workspace.
   * 
   * @param request - DeleteUmodelDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUmodelDataResponse
   */
  async deleteUmodelDataWithOptions(workspace: string, request: $_model.DeleteUmodelDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUmodelDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.domain)) {
      query["domain"] = request.domain;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.kind)) {
      query["kind"] = request.kind;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUmodelData",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel/data`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUmodelDataResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUmodelDataResponse({}));
  }

  /**
   * Deletes Umodel elements.
   * 
   * @remarks
   * Deletes Umodel data in a specified workspace.
   * 
   * @param request - DeleteUmodelDataRequest
   * @returns DeleteUmodelDataResponse
   */
  async deleteUmodelData(workspace: string, request: $_model.DeleteUmodelDataRequest): Promise<$_model.DeleteUmodelDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteUmodelDataWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Deletes a workspace.
   * 
   * @param request - DeleteWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWorkspaceResponse
   */
  async deleteWorkspaceWithOptions(workspaceName: string, request: $_model.DeleteWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWorkspaceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWorkspace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspaceName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWorkspaceResponse({}));
  }

  /**
   * Deletes a workspace.
   * 
   * @param request - DeleteWorkspaceRequest
   * @returns DeleteWorkspaceResponse
   */
  async deleteWorkspace(workspaceName: string, request: $_model.DeleteWorkspaceRequest): Promise<$_model.DeleteWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteWorkspaceWithOptions(workspaceName, request, headers, runtime);
  }

  /**
   * Retrieves the regions that support internal network probing.
   * 
   * @param request - DescribeIntranetRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeIntranetRegionsResponse
   */
  async describeIntranetRegionsWithOptions(request: $_model.DescribeIntranetRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeIntranetRegionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeIntranetRegions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/synthetics/intranet/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeIntranetRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeIntranetRegionsResponse({}));
  }

  /**
   * Retrieves the regions that support internal network probing.
   * 
   * @param request - DescribeIntranetRegionsRequest
   * @returns DescribeIntranetRegionsResponse
   */
  async describeIntranetRegions(request: $_model.DescribeIntranetRegionsRequest): Promise<$_model.DescribeIntranetRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeIntranetRegionsWithOptions(request, headers, runtime);
  }

  /**
   * Previews the monitoring metrics data within a specified time range.
   * 
   * @param request - DescribeMetricDataForAlertPreviewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricDataForAlertPreviewResponse
   */
  async describeMetricDataForAlertPreviewWithOptions(request: $_model.DescribeMetricDataForAlertPreviewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricDataForAlertPreviewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.comparator)) {
      query["comparator"] = request.comparator;
    }

    if (!$dara.isNull(request.conditionConfig)) {
      query["conditionConfig"] = request.conditionConfig;
    }

    if (!$dara.isNull(request.datasource)) {
      query["datasource"] = request.datasource;
    }

    if (!$dara.isNull(request.datasourceConfig)) {
      query["datasourceConfig"] = request.datasourceConfig;
    }

    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.forecastHorizonSecs)) {
      query["forecastHorizonSecs"] = request.forecastHorizonSecs;
    }

    if (!$dara.isNull(request.limit)) {
      query["limit"] = request.limit;
    }

    if (!$dara.isNull(request.previewAction)) {
      query["previewAction"] = request.previewAction;
    }

    if (!$dara.isNull(request.query)) {
      query["query"] = request.query;
    }

    if (!$dara.isNull(request.queryConfig)) {
      query["queryConfig"] = request.queryConfig;
    }

    if (!$dara.isNull(request.queryIndex)) {
      query["queryIndex"] = request.queryIndex;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.threshold)) {
      query["threshold"] = request.threshold;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricDataForAlertPreview",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/metric/preview/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricDataForAlertPreviewResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricDataForAlertPreviewResponse({}));
  }

  /**
   * Previews the monitoring metrics data within a specified time range.
   * 
   * @param request - DescribeMetricDataForAlertPreviewRequest
   * @returns DescribeMetricDataForAlertPreviewResponse
   */
  async describeMetricDataForAlertPreview(request: $_model.DescribeMetricDataForAlertPreviewRequest): Promise<$_model.DescribeMetricDataForAlertPreviewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeMetricDataForAlertPreviewWithOptions(request, headers, runtime);
  }

  /**
   * Queries metadata.
   * 
   * @remarks
   * Queries the details of monitoring metrics metadata in CloudMonitor.
   * 
   * @param tmpReq - DescribeMetricMetaListRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricMetaListResponse
   */
  async describeMetricMetaListWithOptions(tmpReq: $_model.DescribeMetricMetaListRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricMetaListResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeMetricMetaListShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labels)) {
      request.labelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labels, "labels", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.category)) {
      query["category"] = request.category;
    }

    if (!$dara.isNull(request.keywords)) {
      query["keywords"] = request.keywords;
    }

    if (!$dara.isNull(request.labelsShrink)) {
      query["labels"] = request.labelsShrink;
    }

    if (!$dara.isNull(request.metaFormat)) {
      query["metaFormat"] = request.metaFormat;
    }

    if (!$dara.isNull(request.metricName)) {
      query["metricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricMetaList",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/describe-metric-meta-list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricMetaListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricMetaListResponse({}));
  }

  /**
   * Queries metadata.
   * 
   * @remarks
   * Queries the details of monitoring metrics metadata in CloudMonitor.
   * 
   * @param request - DescribeMetricMetaListRequest
   * @returns DescribeMetricMetaListResponse
   */
  async describeMetricMetaList(request: $_model.DescribeMetricMetaListRequest): Promise<$_model.DescribeMetricMetaListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeMetricMetaListWithOptions(request, headers, runtime);
  }

  /**
   * Queries the contacts and webhook notification targets of the current user. You can filter the results by channel type and name, or by address after specifying a channel type.
   * 
   * @param request - DescribeNotificationTargetsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNotificationTargetsResponse
   */
  async describeNotificationTargetsWithOptions(request: $_model.DescribeNotificationTargetsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNotificationTargetsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.address)) {
      query["address"] = request.address;
    }

    if (!$dara.isNull(request.channelType)) {
      query["channelType"] = request.channelType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNotificationTargets",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notificationTargets`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNotificationTargetsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNotificationTargetsResponse({}));
  }

  /**
   * Queries the contacts and webhook notification targets of the current user. You can filter the results by channel type and name, or by address after specifying a channel type.
   * 
   * @param request - DescribeNotificationTargetsRequest
   * @returns DescribeNotificationTargetsResponse
   */
  async describeNotificationTargets(request: $_model.DescribeNotificationTargetsRequest): Promise<$_model.DescribeNotificationTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeNotificationTargetsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the metrics, system events, and inspection metadata of Alibaba Cloud services, and returns paginated results. You can filter the results by product code, metric namespace, and metric category.
   * 
   * @param request - DescribeProductMetaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProductMetaResponse
   */
  async describeProductMetaWithOptions(request: $_model.DescribeProductMetaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProductMetaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.category)) {
      query["category"] = request.category;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.productCode)) {
      query["productCode"] = request.productCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProductMeta",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/describe-product-meta`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProductMetaResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProductMetaResponse({}));
  }

  /**
   * Queries the metrics, system events, and inspection metadata of Alibaba Cloud services, and returns paginated results. You can filter the results by product code, metric namespace, and metric category.
   * 
   * @param request - DescribeProductMetaRequest
   * @returns DescribeProductMetaResponse
   */
  async describeProductMeta(request: $_model.DescribeProductMetaRequest): Promise<$_model.DescribeProductMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeProductMetaWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of regions.
   * 
   * @param request - DescribeRegionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.language)) {
      query["language"] = request.language;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeRegionsResponse({}));
  }

  /**
   * Queries the list of regions.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeRegionsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of security groups available for internal network probing.
   * 
   * @param request - DescribeSecurityGroupForIntranetSyntheticRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSecurityGroupForIntranetSyntheticResponse
   */
  async describeSecurityGroupForIntranetSyntheticWithOptions(request: $_model.DescribeSecurityGroupForIntranetSyntheticRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSecurityGroupForIntranetSyntheticResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSecurityGroupForIntranetSynthetic",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/synthetics/intranet/securityGroup`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSecurityGroupForIntranetSyntheticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSecurityGroupForIntranetSyntheticResponse({}));
  }

  /**
   * Queries the list of security groups available for internal network probing.
   * 
   * @param request - DescribeSecurityGroupForIntranetSyntheticRequest
   * @returns DescribeSecurityGroupForIntranetSyntheticResponse
   */
  async describeSecurityGroupForIntranetSynthetic(request: $_model.DescribeSecurityGroupForIntranetSyntheticRequest): Promise<$_model.DescribeSecurityGroupForIntranetSyntheticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeSecurityGroupForIntranetSyntheticWithOptions(request, headers, runtime);
  }

  /**
   * Queries the virtual private clouds (VPCs) available for internal network probing in a specified region. The results can be filtered by VPC ID and include VPC IDs, names, and pagination information.
   * 
   * @param request - DescribeVpcForIntranetSyntheticRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVpcForIntranetSyntheticResponse
   */
  async describeVpcForIntranetSyntheticWithOptions(request: $_model.DescribeVpcForIntranetSyntheticRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVpcForIntranetSyntheticResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryAll)) {
      query["queryAll"] = request.queryAll;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["vpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVpcForIntranetSynthetic",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/synthetics/intranet/vpc`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVpcForIntranetSyntheticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVpcForIntranetSyntheticResponse({}));
  }

  /**
   * Queries the virtual private clouds (VPCs) available for internal network probing in a specified region. The results can be filtered by VPC ID and include VPC IDs, names, and pagination information.
   * 
   * @param request - DescribeVpcForIntranetSyntheticRequest
   * @returns DescribeVpcForIntranetSyntheticResponse
   */
  async describeVpcForIntranetSynthetic(request: $_model.DescribeVpcForIntranetSyntheticRequest): Promise<$_model.DescribeVpcForIntranetSyntheticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeVpcForIntranetSyntheticWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of vSwitches in a specified region and virtual private cloud (VPC), and returns whether each vSwitch is available for internal network probing.
   * 
   * @param request - DescribeVswitchForIntranetSyntheticRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeVswitchForIntranetSyntheticResponse
   */
  async describeVswitchForIntranetSyntheticWithOptions(request: $_model.DescribeVswitchForIntranetSyntheticRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeVswitchForIntranetSyntheticResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeVswitchForIntranetSynthetic",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/synthetics/intranet/vswitch`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeVswitchForIntranetSyntheticResponse>(await this.callApi(params, req, runtime), new $_model.DescribeVswitchForIntranetSyntheticResponse({}));
  }

  /**
   * Queries a list of vSwitches in a specified region and virtual private cloud (VPC), and returns whether each vSwitch is available for internal network probing.
   * 
   * @param request - DescribeVswitchForIntranetSyntheticRequest
   * @returns DescribeVswitchForIntranetSyntheticResponse
   */
  async describeVswitchForIntranetSynthetic(request: $_model.DescribeVswitchForIntranetSyntheticRequest): Promise<$_model.DescribeVswitchForIntranetSyntheticResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.describeVswitchForIntranetSyntheticWithOptions(request, headers, runtime);
  }

  /**
   * Pauses an integration.
   * 
   * @remarks
   * Pauses the integration feature based on the specified integration UUID.
   * 
   * @param request - DisableAlertEventIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableAlertEventIntegrationPolicyResponse
   */
  async disableAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId: string, request: $_model.DisableAlertEventIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableAlertEventIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableAlertEventIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableAlertEventIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DisableAlertEventIntegrationPolicyResponse({}));
  }

  /**
   * Pauses an integration.
   * 
   * @remarks
   * Pauses the integration feature based on the specified integration UUID.
   * 
   * @param request - DisableAlertEventIntegrationPolicyRequest
   * @returns DisableAlertEventIntegrationPolicyResponse
   */
  async disableAlertEventIntegrationPolicy(alertEventIntegrationPolicyId: string, request: $_model.DisableAlertEventIntegrationPolicyRequest): Promise<$_model.DisableAlertEventIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Disables CloudMonitor 2.0 alert rules.
   * 
   * @param tmpReq - DisableAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableAlertRulesResponse
   */
  async disableAlertRulesWithOptions(tmpReq: $_model.DisableAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.DisableAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertRuleIds)) {
      request.alertRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertRuleIds, "alertRuleIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleIdsShrink)) {
      query["alertRuleIds"] = request.alertRuleIdsShrink;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/action/disable`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.DisableAlertRulesResponse({}));
  }

  /**
   * Disables CloudMonitor 2.0 alert rules.
   * 
   * @param request - DisableAlertRulesRequest
   * @returns DisableAlertRulesResponse
   */
  async disableAlertRules(request: $_model.DisableAlertRulesRequest): Promise<$_model.DisableAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Disables the upgrade policy in a specified workspace and returns the ID of the policy upon success.
   * 
   * @param request - DisableEscalationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableEscalationPolicyResponse
   */
  async disableEscalationPolicyWithOptions(uuid: string, request: $_model.DisableEscalationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableEscalationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableEscalationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies/${$dara.URL.percentEncode(uuid)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableEscalationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DisableEscalationPolicyResponse({}));
  }

  /**
   * Disables the upgrade policy in a specified workspace and returns the ID of the policy upon success.
   * 
   * @param request - DisableEscalationPolicyRequest
   * @returns DisableEscalationPolicyResponse
   */
  async disableEscalationPolicy(uuid: string, request: $_model.DisableEscalationPolicyRequest): Promise<$_model.DisableEscalationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableEscalationPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Pauses a silence policy.
   * 
   * @remarks
   * Pauses a specified silence policy. After the pause succeeds, the service refreshes the runtime cache through asynchronous messages. After the refresh is complete, the policy no longer participates in event silencing evaluation, but events may still be processed based on the pre-pause state for a short period. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - DisableMaintainWindowRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableMaintainWindowResponse
   */
  async disableMaintainWindowWithOptions(maintainWindowId: string, request: $_model.DisableMaintainWindowRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableMaintainWindowResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableMaintainWindow",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows/${$dara.URL.percentEncode(maintainWindowId)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableMaintainWindowResponse>(await this.callApi(params, req, runtime), new $_model.DisableMaintainWindowResponse({}));
  }

  /**
   * Pauses a silence policy.
   * 
   * @remarks
   * Pauses a specified silence policy. After the pause succeeds, the service refreshes the runtime cache through asynchronous messages. After the refresh is complete, the policy no longer participates in event silencing evaluation, but events may still be processed based on the pre-pause state for a short period. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - DisableMaintainWindowRequest
   * @returns DisableMaintainWindowResponse
   */
  async disableMaintainWindow(maintainWindowId: string, request: $_model.DisableMaintainWindowRequest): Promise<$_model.DisableMaintainWindowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableMaintainWindowWithOptions(maintainWindowId, request, headers, runtime);
  }

  /**
   * Disables a specified notification policy. A disabled policy stops sending notifications but retains all configurations and can be re-enabled.
   * 
   * @remarks
   * Disables a notification policy by specifying the workspace and UUID path parameters. Returns the success status and the UUID of the policy.
   * 
   * @param request - DisableNotifyPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableNotifyPolicyResponse
   */
  async disableNotifyPolicyWithOptions(uuid: string, request: $_model.DisableNotifyPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableNotifyPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableNotifyPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policy/${$dara.URL.percentEncode(uuid)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DisableNotifyPolicyResponse({}));
  }

  /**
   * Disables a specified notification policy. A disabled policy stops sending notifications but retains all configurations and can be re-enabled.
   * 
   * @remarks
   * Disables a notification policy by specifying the workspace and UUID path parameters. Returns the success status and the UUID of the policy.
   * 
   * @param request - DisableNotifyPolicyRequest
   * @returns DisableNotifyPolicyResponse
   */
  async disableNotifyPolicy(uuid: string, request: $_model.DisableNotifyPolicyRequest): Promise<$_model.DisableNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableNotifyPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Pauses a notification policy.
   * 
   * @param request - DisableNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableNotifyStrategyResponse
   */
  async disableNotifyStrategyWithOptions(notifyStrategyId: string, request: $_model.DisableNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies/${$dara.URL.percentEncode(notifyStrategyId)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DisableNotifyStrategyResponse({}));
  }

  /**
   * Pauses a notification policy.
   * 
   * @param request - DisableNotifyStrategyRequest
   * @returns DisableNotifyStrategyResponse
   */
  async disableNotifyStrategy(notifyStrategyId: string, request: $_model.DisableNotifyStrategyRequest): Promise<$_model.DisableNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableNotifyStrategyWithOptions(notifyStrategyId, request, headers, runtime);
  }

  /**
   * Disables a single site monitoring task by task ID and pauses probing for the task.
   * 
   * @param request - DisableSiteMonitorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableSiteMonitorResponse
   */
  async disableSiteMonitorWithOptions(taskId: string, request: $_model.DisableSiteMonitorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableSiteMonitorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableSiteMonitor",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/disableSiteMonitor/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.DisableSiteMonitorResponse({}));
  }

  /**
   * Disables a single site monitoring task by task ID and pauses probing for the task.
   * 
   * @param request - DisableSiteMonitorRequest
   * @returns DisableSiteMonitorResponse
   */
  async disableSiteMonitor(taskId: string, request: $_model.DisableSiteMonitorRequest): Promise<$_model.DisableSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableSiteMonitorWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Disables a subscription.
   * 
   * @param request - DisableSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableSubscriptionResponse
   */
  async disableSubscriptionWithOptions(subscriptionId: string, request: $_model.DisableSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableSubscription",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions/${$dara.URL.percentEncode(subscriptionId)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.DisableSubscriptionResponse({}));
  }

  /**
   * Disables a subscription.
   * 
   * @param request - DisableSubscriptionRequest
   * @returns DisableSubscriptionResponse
   */
  async disableSubscription(subscriptionId: string, request: $_model.DisableSubscriptionRequest): Promise<$_model.DisableSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableSubscriptionWithOptions(subscriptionId, request, headers, runtime);
  }

  /**
   * Disables the subscription and notification policies in a specified workspace.
   * 
   * @param request - DisableSubscriptionAndNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableSubscriptionAndNotifyStrategyResponse
   */
  async disableSubscriptionAndNotifyStrategyWithOptions(uuid: string, request: $_model.DisableSubscriptionAndNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableSubscriptionAndNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableSubscriptionAndNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/${$dara.URL.percentEncode(uuid)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableSubscriptionAndNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DisableSubscriptionAndNotifyStrategyResponse({}));
  }

  /**
   * Disables the subscription and notification policies in a specified workspace.
   * 
   * @param request - DisableSubscriptionAndNotifyStrategyRequest
   * @returns DisableSubscriptionAndNotifyStrategyResponse
   */
  async disableSubscriptionAndNotifyStrategy(uuid: string, request: $_model.DisableSubscriptionAndNotifyStrategyRequest): Promise<$_model.DisableSubscriptionAndNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableSubscriptionAndNotifyStrategyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Disables an event processing flow.
   * 
   * @param request - DisableTransformerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableTransformerResponse
   */
  async disableTransformerWithOptions(transformerId: string, request: $_model.DisableTransformerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DisableTransformerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableTransformer",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/transformers/${$dara.URL.percentEncode(transformerId)}/disable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableTransformerResponse>(await this.callApi(params, req, runtime), new $_model.DisableTransformerResponse({}));
  }

  /**
   * Disables an event processing flow.
   * 
   * @param request - DisableTransformerRequest
   * @returns DisableTransformerResponse
   */
  async disableTransformer(transformerId: string, request: $_model.DisableTransformerRequest): Promise<$_model.DisableTransformerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.disableTransformerWithOptions(transformerId, request, headers, runtime);
  }

  /**
   * Starts an integration.
   * 
   * @remarks
   * Starts an integration based on the specified ID.
   * 
   * @param request - EnableAlertEventIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableAlertEventIntegrationPolicyResponse
   */
  async enableAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId: string, request: $_model.EnableAlertEventIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableAlertEventIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableAlertEventIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableAlertEventIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.EnableAlertEventIntegrationPolicyResponse({}));
  }

  /**
   * Starts an integration.
   * 
   * @remarks
   * Starts an integration based on the specified ID.
   * 
   * @param request - EnableAlertEventIntegrationPolicyRequest
   * @returns EnableAlertEventIntegrationPolicyResponse
   */
  async enableAlertEventIntegrationPolicy(alertEventIntegrationPolicyId: string, request: $_model.EnableAlertEventIntegrationPolicyRequest): Promise<$_model.EnableAlertEventIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Enables CloudMonitor 2.0 alert rules.
   * 
   * @param tmpReq - EnableAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableAlertRulesResponse
   */
  async enableAlertRulesWithOptions(tmpReq: $_model.EnableAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.EnableAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertRuleIds)) {
      request.alertRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertRuleIds, "alertRuleIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleIdsShrink)) {
      query["alertRuleIds"] = request.alertRuleIdsShrink;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/action/enable`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.EnableAlertRulesResponse({}));
  }

  /**
   * Enables CloudMonitor 2.0 alert rules.
   * 
   * @param request - EnableAlertRulesRequest
   * @returns EnableAlertRulesResponse
   */
  async enableAlertRules(request: $_model.EnableAlertRulesRequest): Promise<$_model.EnableAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Enables an upgrade policy in a workspace by policy ID.
   * 
   * @param request - EnableEscalationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableEscalationPolicyResponse
   */
  async enableEscalationPolicyWithOptions(uuid: string, request: $_model.EnableEscalationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableEscalationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableEscalationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies/${$dara.URL.percentEncode(uuid)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableEscalationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.EnableEscalationPolicyResponse({}));
  }

  /**
   * Enables an upgrade policy in a workspace by policy ID.
   * 
   * @param request - EnableEscalationPolicyRequest
   * @returns EnableEscalationPolicyResponse
   */
  async enableEscalationPolicy(uuid: string, request: $_model.EnableEscalationPolicyRequest): Promise<$_model.EnableEscalationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableEscalationPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Enables a silence policy.
   * 
   * @remarks
   * Enables a specified silence policy. After the policy is enabled, the service refreshes the runtime cache through asynchronous messages. After the refresh is complete, events that hit the filter conditions of the policy and fall within the effective period do not trigger notifications. However, events may still be processed based on the pre-enablement state for a short period. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - EnableMaintainWindowRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableMaintainWindowResponse
   */
  async enableMaintainWindowWithOptions(maintainWindowId: string, request: $_model.EnableMaintainWindowRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableMaintainWindowResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableMaintainWindow",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows/${$dara.URL.percentEncode(maintainWindowId)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableMaintainWindowResponse>(await this.callApi(params, req, runtime), new $_model.EnableMaintainWindowResponse({}));
  }

  /**
   * Enables a silence policy.
   * 
   * @remarks
   * Enables a specified silence policy. After the policy is enabled, the service refreshes the runtime cache through asynchronous messages. After the refresh is complete, events that hit the filter conditions of the policy and fall within the effective period do not trigger notifications. However, events may still be processed based on the pre-enablement state for a short period. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - EnableMaintainWindowRequest
   * @returns EnableMaintainWindowResponse
   */
  async enableMaintainWindow(maintainWindowId: string, request: $_model.EnableMaintainWindowRequest): Promise<$_model.EnableMaintainWindowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableMaintainWindowWithOptions(maintainWindowId, request, headers, runtime);
  }

  /**
   * Enables a disabled notification policy in a specified workspace. After the policy is enabled, it resumes sending notifications for subscribed events.
   * 
   * @remarks
   * Enables a notification policy by specifying the workspace and UUID as path parameters. Returns the success status and the UUID of the policy.
   * 
   * @param request - EnableNotifyPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableNotifyPolicyResponse
   */
  async enableNotifyPolicyWithOptions(uuid: string, request: $_model.EnableNotifyPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableNotifyPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableNotifyPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policy/${$dara.URL.percentEncode(uuid)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.EnableNotifyPolicyResponse({}));
  }

  /**
   * Enables a disabled notification policy in a specified workspace. After the policy is enabled, it resumes sending notifications for subscribed events.
   * 
   * @remarks
   * Enables a notification policy by specifying the workspace and UUID as path parameters. Returns the success status and the UUID of the policy.
   * 
   * @param request - EnableNotifyPolicyRequest
   * @returns EnableNotifyPolicyResponse
   */
  async enableNotifyPolicy(uuid: string, request: $_model.EnableNotifyPolicyRequest): Promise<$_model.EnableNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableNotifyPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Enables a notification policy.
   * 
   * @param request - EnableNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableNotifyStrategyResponse
   */
  async enableNotifyStrategyWithOptions(notifyStrategyId: string, request: $_model.EnableNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies/${$dara.URL.percentEncode(notifyStrategyId)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.EnableNotifyStrategyResponse({}));
  }

  /**
   * Enables a notification policy.
   * 
   * @param request - EnableNotifyStrategyRequest
   * @returns EnableNotifyStrategyResponse
   */
  async enableNotifyStrategy(notifyStrategyId: string, request: $_model.EnableNotifyStrategyRequest): Promise<$_model.EnableNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableNotifyStrategyWithOptions(notifyStrategyId, request, headers, runtime);
  }

  /**
   * Starts the site monitoring task specified by `taskId`.
   * 
   * @param request - EnableSiteMonitorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableSiteMonitorResponse
   */
  async enableSiteMonitorWithOptions(taskId: string, request: $_model.EnableSiteMonitorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableSiteMonitorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableSiteMonitor",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/enableSiteMonitor/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.EnableSiteMonitorResponse({}));
  }

  /**
   * Starts the site monitoring task specified by `taskId`.
   * 
   * @param request - EnableSiteMonitorRequest
   * @returns EnableSiteMonitorResponse
   */
  async enableSiteMonitor(taskId: string, request: $_model.EnableSiteMonitorRequest): Promise<$_model.EnableSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableSiteMonitorWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Starts a subscription.
   * 
   * @param request - EnableSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableSubscriptionResponse
   */
  async enableSubscriptionWithOptions(subscriptionId: string, request: $_model.EnableSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableSubscription",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions/${$dara.URL.percentEncode(subscriptionId)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.EnableSubscriptionResponse({}));
  }

  /**
   * Starts a subscription.
   * 
   * @param request - EnableSubscriptionRequest
   * @returns EnableSubscriptionResponse
   */
  async enableSubscription(subscriptionId: string, request: $_model.EnableSubscriptionRequest): Promise<$_model.EnableSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableSubscriptionWithOptions(subscriptionId, request, headers, runtime);
  }

  /**
   * Enables the subscription and notification policies in a specified workspace.
   * 
   * @param request - EnableSubscriptionAndNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableSubscriptionAndNotifyStrategyResponse
   */
  async enableSubscriptionAndNotifyStrategyWithOptions(uuid: string, request: $_model.EnableSubscriptionAndNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnableSubscriptionAndNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableSubscriptionAndNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/${$dara.URL.percentEncode(uuid)}/enable`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableSubscriptionAndNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.EnableSubscriptionAndNotifyStrategyResponse({}));
  }

  /**
   * Enables the subscription and notification policies in a specified workspace.
   * 
   * @param request - EnableSubscriptionAndNotifyStrategyRequest
   * @returns EnableSubscriptionAndNotifyStrategyResponse
   */
  async enableSubscriptionAndNotifyStrategy(uuid: string, request: $_model.EnableSubscriptionAndNotifyStrategyRequest): Promise<$_model.EnableSubscriptionAndNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enableSubscriptionAndNotifyStrategyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Reports one or more custom events to CloudMonitor through event integration.
   * 
   * @param request - EnqueueCustomEventRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnqueueCustomEventResponse
   */
  async enqueueCustomEventWithOptions(enqueueId: string, request: $_model.EnqueueCustomEventRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnqueueCustomEventResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.debug)) {
      query["debug"] = request.debug;
    }

    if (!$dara.isNull(request.sign)) {
      query["sign"] = request.sign;
    }

    if (!$dara.isNull(request.timestamp)) {
      query["timestamp"] = request.timestamp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "EnqueueCustomEvent",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/enqueue/${$dara.URL.percentEncode(enqueueId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnqueueCustomEventResponse>(await this.callApi(params, req, runtime), new $_model.EnqueueCustomEventResponse({}));
  }

  /**
   * Reports one or more custom events to CloudMonitor through event integration.
   * 
   * @param request - EnqueueCustomEventRequest
   * @returns EnqueueCustomEventResponse
   */
  async enqueueCustomEvent(enqueueId: string, request: $_model.EnqueueCustomEventRequest): Promise<$_model.EnqueueCustomEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.enqueueCustomEventWithOptions(enqueueId, request, headers, runtime);
  }

  /**
   * Retrieves or creates a shared Prometheus instance for a workspace.
   * 
   * @remarks
   * Retrieves or creates a shared Prometheus instance for a workspace. If the instance does not exist, it is created. If it already exists, the existing instance is returned. Currently, only shareScope=Workspace is supported. A workspace corresponds to only one shared instance in the requested region, and the instance name is generated by the server. The caller identity is the user. If the workspace does not exist, a 404 error is returned.
   * 
   * @param request - EnsureSharedPrometheusInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnsureSharedPrometheusInstanceResponse
   */
  async ensureSharedPrometheusInstanceWithOptions(request: $_model.EnsureSharedPrometheusInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.EnsureSharedPrometheusInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.shareScope)) {
      body["shareScope"] = request.shareScope;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnsureSharedPrometheusInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/shared-prometheus-instances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnsureSharedPrometheusInstanceResponse>(await this.callApi(params, req, runtime), new $_model.EnsureSharedPrometheusInstanceResponse({}));
  }

  /**
   * Retrieves or creates a shared Prometheus instance for a workspace.
   * 
   * @remarks
   * Retrieves or creates a shared Prometheus instance for a workspace. If the instance does not exist, it is created. If it already exists, the existing instance is returned. Currently, only shareScope=Workspace is supported. A workspace corresponds to only one shared instance in the requested region, and the instance name is generated by the server. The caller identity is the user. If the workspace does not exist, a 404 error is returned.
   * 
   * @param request - EnsureSharedPrometheusInstanceRequest
   * @returns EnsureSharedPrometheusInstanceResponse
   */
  async ensureSharedPrometheusInstance(request: $_model.EnsureSharedPrometheusInstanceRequest): Promise<$_model.EnsureSharedPrometheusInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.ensureSharedPrometheusInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Executes SQL, SPL, and other query operations.
   * 
   * @param request - ExecuteQueryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteQueryResponse
   */
  async executeQueryWithOptions(workspace: string, datasetName: string, request: $_model.ExecuteQueryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteQueryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteQuery",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/dataset/${$dara.URL.percentEncode(datasetName)}/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteQueryResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteQueryResponse({}));
  }

  /**
   * Executes SQL, SPL, and other query operations.
   * 
   * @param request - ExecuteQueryRequest
   * @returns ExecuteQueryResponse
   */
  async executeQuery(workspace: string, datasetName: string, request: $_model.ExecuteQueryRequest): Promise<$_model.ExecuteQueryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.executeQueryWithOptions(workspace, datasetName, request, headers, runtime);
  }

  /**
   * Performs a batch export of CloudMonitor 2.0 monitoring alert rules based on a specified list of alert rule IDs.
   * 
   * @param tmpReq - ExportAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExportAlertRulesResponse
   */
  async exportAlertRulesWithOptions(tmpReq: $_model.ExportAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExportAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.ExportAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertRuleIds)) {
      request.alertRuleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertRuleIds, "alertRuleIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleIdsShrink)) {
      query["alertRuleIds"] = request.alertRuleIdsShrink;
    }

    if (!$dara.isNull(request.format)) {
      query["format"] = request.format;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExportAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/action/export`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExportAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.ExportAlertRulesResponse({}));
  }

  /**
   * Performs a batch export of CloudMonitor 2.0 monitoring alert rules based on a specified list of alert rule IDs.
   * 
   * @param request - ExportAlertRulesRequest
   * @returns ExportAlertRulesResponse
   */
  async exportAlertRules(request: $_model.ExportAlertRulesRequest): Promise<$_model.ExportAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.exportAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the details of an add-on.
   * 
   * @remarks
   * Retrieves the details of an add-on.
   * 
   * @param request - GetAddonRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAddonResponse
   */
  async getAddonWithOptions(addonName: string, request: $_model.GetAddonRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAddonResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAddon",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/addons/${$dara.URL.percentEncode(addonName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAddonResponse>(await this.callApi(params, req, runtime), new $_model.GetAddonResponse({}));
  }

  /**
   * Retrieves the details of an add-on.
   * 
   * @remarks
   * Retrieves the details of an add-on.
   * 
   * @param request - GetAddonRequest
   * @returns GetAddonResponse
   */
  async getAddon(addonName: string, request: $_model.GetAddonRequest): Promise<$_model.GetAddonResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAddonWithOptions(addonName, request, headers, runtime);
  }

  /**
   * Queries alert rule templates by add-on name and returns information such as the rule name, alert severity, PromQL expression for the conditional trigger, and duration.
   * 
   * @param request - GetAddonAlertTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAddonAlertTemplatesResponse
   */
  async getAddonAlertTemplatesWithOptions(addonName: string, request: $_model.GetAddonAlertTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAddonAlertTemplatesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonVersion)) {
      query["addonVersion"] = request.addonVersion;
    }

    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.environmentType)) {
      query["environmentType"] = request.environmentType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAddonAlertTemplates",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/addons/${$dara.URL.percentEncode(addonName)}/alert-templates`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAddonAlertTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.GetAddonAlertTemplatesResponse({}));
  }

  /**
   * Queries alert rule templates by add-on name and returns information such as the rule name, alert severity, PromQL expression for the conditional trigger, and duration.
   * 
   * @param request - GetAddonAlertTemplatesRequest
   * @returns GetAddonAlertTemplatesResponse
   */
  async getAddonAlertTemplates(addonName: string, request: $_model.GetAddonAlertTemplatesRequest): Promise<$_model.GetAddonAlertTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAddonAlertTemplatesWithOptions(addonName, request, headers, runtime);
  }

  /**
   * Retrieves the schema details of an add-on.
   * 
   * @remarks
   * This topic provides an example of modifying the alert template `123456` of version `1`. The alert level is changed to `Critical`, the statistical method to `Average`, the threshold comparison operator to `GreaterThanOrEqualToThreshold`, the threshold to `90`, and the number of retries to `3`. The response indicates that the alert template was successfully modified.
   * 
   * @param request - GetAddonCodeTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAddonCodeTemplateResponse
   */
  async getAddonCodeTemplateWithOptions(addonName: string, request: $_model.GetAddonCodeTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAddonCodeTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.environmentType)) {
      query["environmentType"] = request.environmentType;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAddonCodeTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/addons/${$dara.URL.percentEncode(addonName)}/alert-code-template`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAddonCodeTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetAddonCodeTemplateResponse({}));
  }

  /**
   * Retrieves the schema details of an add-on.
   * 
   * @remarks
   * This topic provides an example of modifying the alert template `123456` of version `1`. The alert level is changed to `Critical`, the statistical method to `Average`, the threshold comparison operator to `GreaterThanOrEqualToThreshold`, the threshold to `90`, and the number of retries to `3`. The response indicates that the alert template was successfully modified.
   * 
   * @param request - GetAddonCodeTemplateRequest
   * @returns GetAddonCodeTemplateResponse
   */
  async getAddonCodeTemplate(addonName: string, request: $_model.GetAddonCodeTemplateRequest): Promise<$_model.GetAddonCodeTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAddonCodeTemplateWithOptions(addonName, request, headers, runtime);
  }

  /**
   * Queries the details of add-on metrics.
   * 
   * @remarks
   * Retrieves the metric information of an add-on.
   * 
   * @param request - GetAddonMetricsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAddonMetricsResponse
   */
  async getAddonMetricsWithOptions(addonName: string, request: $_model.GetAddonMetricsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAddonMetricsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.environmentType)) {
      query["environmentType"] = request.environmentType;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAddonMetrics",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/addons/${$dara.URL.percentEncode(addonName)}/metrics`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAddonMetricsResponse>(await this.callApi(params, req, runtime), new $_model.GetAddonMetricsResponse({}));
  }

  /**
   * Queries the details of add-on metrics.
   * 
   * @remarks
   * Retrieves the metric information of an add-on.
   * 
   * @param request - GetAddonMetricsRequest
   * @returns GetAddonMetricsResponse
   */
  async getAddonMetrics(addonName: string, request: $_model.GetAddonMetricsRequest): Promise<$_model.GetAddonMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAddonMetricsWithOptions(addonName, request, headers, runtime);
  }

  /**
   * Queries the details of an add-on release to check the accessed state.
   * 
   * @param request - GetAddonReleaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAddonReleaseResponse
   */
  async getAddonReleaseWithOptions(releaseName: string, policyId: string, request: $_model.GetAddonReleaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAddonReleaseResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAddonRelease",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/addon-releases/${$dara.URL.percentEncode(releaseName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAddonReleaseResponse>(await this.callApi(params, req, runtime), new $_model.GetAddonReleaseResponse({}));
  }

  /**
   * Queries the details of an add-on release to check the accessed state.
   * 
   * @param request - GetAddonReleaseRequest
   * @returns GetAddonReleaseResponse
   */
  async getAddonRelease(releaseName: string, policyId: string, request: $_model.GetAddonReleaseRequest): Promise<$_model.GetAddonReleaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAddonReleaseWithOptions(releaseName, policyId, request, headers, runtime);
  }

  /**
   * Retrieves the schema details of an add-on.
   * 
   * @remarks
   * Retrieves the schema information of an add-on.
   * 
   * @param request - GetAddonSchemaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAddonSchemaResponse
   */
  async getAddonSchemaWithOptions(addonName: string, request: $_model.GetAddonSchemaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAddonSchemaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.apiVersion)) {
      query["apiVersion"] = request.apiVersion;
    }

    if (!$dara.isNull(request.environmentType)) {
      query["environmentType"] = request.environmentType;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAddonSchema",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/addons/${$dara.URL.percentEncode(addonName)}/schema`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAddonSchemaResponse>(await this.callApi(params, req, runtime), new $_model.GetAddonSchemaResponse({}));
  }

  /**
   * Retrieves the schema details of an add-on.
   * 
   * @remarks
   * Retrieves the schema information of an add-on.
   * 
   * @param request - GetAddonSchemaRequest
   * @returns GetAddonSchemaResponse
   */
  async getAddonSchema(addonName: string, request: $_model.GetAddonSchemaRequest): Promise<$_model.GetAddonSchemaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAddonSchemaWithOptions(addonName, request, headers, runtime);
  }

  /**
   * Queries the details of an aggregation task group.
   * 
   * @param request - GetAggTaskGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAggTaskGroupResponse
   */
  async getAggTaskGroupWithOptions(instanceId: string, groupId: string, request: $_model.GetAggTaskGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAggTaskGroupResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAggTaskGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(instanceId)}/agg-task-groups/${$dara.URL.percentEncode(groupId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAggTaskGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetAggTaskGroupResponse({}));
  }

  /**
   * Queries the details of an aggregation task group.
   * 
   * @param request - GetAggTaskGroupRequest
   * @returns GetAggTaskGroupResponse
   */
  async getAggTaskGroup(instanceId: string, groupId: string, request: $_model.GetAggTaskGroupRequest): Promise<$_model.GetAggTaskGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAggTaskGroupWithOptions(instanceId, groupId, request, headers, runtime);
  }

  /**
   * Retrieves alert action integrations.
   * 
   * @param request - GetAlertActionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertActionResponse
   */
  async getAlertActionWithOptions(alertActionId: string, request: $_model.GetAlertActionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertActionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertAction",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertAction/${$dara.URL.percentEncode(alertActionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertActionResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertActionResponse({}));
  }

  /**
   * Retrieves alert action integrations.
   * 
   * @param request - GetAlertActionRequest
   * @returns GetAlertActionResponse
   */
  async getAlertAction(alertActionId: string, request: $_model.GetAlertActionRequest): Promise<$_model.GetAlertActionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAlertActionWithOptions(alertActionId, request, headers, runtime);
  }

  /**
   * Retrieves an integration.
   * 
   * @remarks
   * Retrieves an integration based on the specified ID.
   * 
   * @param request - GetAlertEventIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertEventIntegrationPolicyResponse
   */
  async getAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId: string, request: $_model.GetAlertEventIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertEventIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertEventIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertEventIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertEventIntegrationPolicyResponse({}));
  }

  /**
   * Retrieves an integration.
   * 
   * @remarks
   * Retrieves an integration based on the specified ID.
   * 
   * @param request - GetAlertEventIntegrationPolicyRequest
   * @returns GetAlertEventIntegrationPolicyResponse
   */
  async getAlertEventIntegrationPolicy(alertEventIntegrationPolicyId: string, request: $_model.GetAlertEventIntegrationPolicyRequest): Promise<$_model.GetAlertEventIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Queries the details of an alert rule template by template ID or unique identifier.
   * 
   * @param request - GetAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertRuleTemplateResponse
   */
  async getAlertRuleTemplateWithOptions(request: $_model.GetAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertRuleTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.id)) {
      query["id"] = request.id;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplate/detail`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertRuleTemplateResponse({}));
  }

  /**
   * Queries the details of an alert rule template by template ID or unique identifier.
   * 
   * @param request - GetAlertRuleTemplateRequest
   * @returns GetAlertRuleTemplateResponse
   */
  async getAlertRuleTemplate(request: $_model.GetAlertRuleTemplateRequest): Promise<$_model.GetAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Queries the number of alert rule templates in a specified ARMS source region for the current account to evaluate the template scale before synchronization to CloudMonitor 2.0.
   * 
   * @param request - GetAlertRuleTemplateArmsCountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetAlertRuleTemplateArmsCountResponse
   */
  async getAlertRuleTemplateArmsCountWithOptions(request: $_model.GetAlertRuleTemplateArmsCountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetAlertRuleTemplateArmsCountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.syncRegionId)) {
      query["syncRegionId"] = request.syncRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetAlertRuleTemplateArmsCount",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/arms/count`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetAlertRuleTemplateArmsCountResponse>(await this.callApi(params, req, runtime), new $_model.GetAlertRuleTemplateArmsCountResponse({}));
  }

  /**
   * Queries the number of alert rule templates in a specified ARMS source region for the current account to evaluate the template scale before synchronization to CloudMonitor 2.0.
   * 
   * @param request - GetAlertRuleTemplateArmsCountRequest
   * @returns GetAlertRuleTemplateArmsCountResponse
   */
  async getAlertRuleTemplateArmsCount(request: $_model.GetAlertRuleTemplateArmsCountRequest): Promise<$_model.GetAlertRuleTemplateArmsCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getAlertRuleTemplateArmsCountWithOptions(request, headers, runtime);
  }

  /**
   * Downloads a specified file and returns its content based on the digital worker name and the relative path of the artifact file.
   * 
   * @param request - GetArtifactRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetArtifactResponse
   */
  async getArtifactWithOptions(name: string, request: $_model.GetArtifactRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetArtifactResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetArtifact",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/artifact`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "binary",
    });
    let res = new $_model.GetArtifactResponse({ });
    let tmp = await this.callApi(params, req, runtime);
    if (!$dara.isNull(tmp["body"])) {
      let respBody = tmp["body"] instanceof Readable ? tmp["body"] : Readable.from(tmp["body"]);
      res.body = respBody;
    }

    if (!$dara.isNull(tmp["headers"])) {
      let respHeaders = tmp["headers"];
      res.headers = OpenApiUtil.stringifyMapValue(respHeaders);
    }

    if (!$dara.isNull(tmp["statusCode"])) {
      let statusCode = parseInt(tmp["statusCode"]);
      res.statusCode = statusCode;
    }

    return res;
  }

  /**
   * Downloads a specified file and returns its content based on the digital worker name and the relative path of the artifact file.
   * 
   * @param request - GetArtifactRequest
   * @returns GetArtifactResponse
   */
  async getArtifact(name: string, request: $_model.GetArtifactRequest): Promise<$_model.GetArtifactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getArtifactWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries the business trace.
   * 
   * @param request - GetBizTraceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetBizTraceResponse
   */
  async getBizTraceWithOptions(bizTraceId: string, request: $_model.GetBizTraceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetBizTraceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetBizTrace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/bizTrace/${$dara.URL.percentEncode(bizTraceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetBizTraceResponse>(await this.callApi(params, req, runtime), new $_model.GetBizTraceResponse({}));
  }

  /**
   * Queries the business trace.
   * 
   * @param request - GetBizTraceRequest
   * @returns GetBizTraceResponse
   */
  async getBizTrace(bizTraceId: string, request: $_model.GetBizTraceRequest): Promise<$_model.GetBizTraceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getBizTraceWithOptions(bizTraceId, request, headers, runtime);
  }

  /**
   * Queries the cloud resource center.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCloudResourceResponse
   */
  async getCloudResourceWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCloudResourceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCloudResource",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cloudresource`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCloudResourceResponse>(await this.callApi(params, req, runtime), new $_model.GetCloudResourceResponse({}));
  }

  /**
   * Queries the cloud resource center.
   * @returns GetCloudResourceResponse
   */
  async getCloudResource(): Promise<$_model.GetCloudResourceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCloudResourceWithOptions(headers, runtime);
  }

  /**
   * Queries all entities of a specific cloud service within a specified time range.
   * 
   * @remarks
   * ## Request description
   * - This operation queries all entities of a specific cloud service within a specified time range.
   * - The from and to parameters specify the time range for the query, represented by timestamps in seconds.
   * - The spl parameter supports filtering or selecting required entities and their properties by using entityStore query statements.
   * - If you need only specific fields, you can use the project clause in spl to filter them.
   * - The response contains the specific property values of each entity and the corresponding list of property names for easy parsing and processing.
   * 
   * @param request - GetCloudResourceDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCloudResourceDataResponse
   */
  async getCloudResourceDataWithOptions(request: $_model.GetCloudResourceDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCloudResourceDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.query)) {
      query["query"] = request.query;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCloudResourceData",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cloudresource/data`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCloudResourceDataResponse>(await this.callApi(params, req, runtime), new $_model.GetCloudResourceDataResponse({}));
  }

  /**
   * Queries all entities of a specific cloud service within a specified time range.
   * 
   * @remarks
   * ## Request description
   * - This operation queries all entities of a specific cloud service within a specified time range.
   * - The from and to parameters specify the time range for the query, represented by timestamps in seconds.
   * - The spl parameter supports filtering or selecting required entities and their properties by using entityStore query statements.
   * - If you need only specific fields, you can use the project clause in spl to filter them.
   * - The response contains the specific property values of each entity and the corresponding list of property names for easy parsing and processing.
   * 
   * @param request - GetCloudResourceDataRequest
   * @returns GetCloudResourceDataResponse
   */
  async getCloudResourceData(request: $_model.GetCloudResourceDataRequest): Promise<$_model.GetCloudResourceDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCloudResourceDataWithOptions(request, headers, runtime);
  }

  /**
   * Checks the activation status of the Prometheus service or product.
   * 
   * @remarks
   * You cannot specify both the product and service parameters at the same time.
   * 
   * @param request - GetCmsServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetCmsServiceResponse
   */
  async getCmsServiceWithOptions(request: $_model.GetCmsServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetCmsServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.product)) {
      query["product"] = request.product;
    }

    if (!$dara.isNull(request.service)) {
      query["service"] = request.service;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetCmsService",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cmsservice`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetCmsServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetCmsServiceResponse({}));
  }

  /**
   * Checks the activation status of the Prometheus service or product.
   * 
   * @remarks
   * You cannot specify both the product and service parameters at the same time.
   * 
   * @param request - GetCmsServiceRequest
   * @returns GetCmsServiceResponse
   */
  async getCmsService(request: $_model.GetCmsServiceRequest): Promise<$_model.GetCmsServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getCmsServiceWithOptions(request, headers, runtime);
  }

  /**
   * Queries a single context.
   * 
   * @param request - GetContextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetContextResponse
   */
  async getContextWithOptions(workspace: string, contextStoreName: string, contextId: string, request: $_model.GetContextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetContextResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.formatted)) {
      query["formatted"] = request.formatted;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetContext",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context/${$dara.URL.percentEncode(contextId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetContextResponse>(await this.callApi(params, req, runtime), new $_model.GetContextResponse({}));
  }

  /**
   * Queries a single context.
   * 
   * @param request - GetContextRequest
   * @returns GetContextResponse
   */
  async getContext(workspace: string, contextStoreName: string, contextId: string, request: $_model.GetContextRequest): Promise<$_model.GetContextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getContextWithOptions(workspace, contextStoreName, contextId, request, headers, runtime);
  }

  /**
   * Queries the context store.
   * 
   * @param request - GetContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetContextStoreResponse
   */
  async getContextStoreWithOptions(workspace: string, contextStoreName: string, request: $_model.GetContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetContextStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetContextStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.GetContextStoreResponse({}));
  }

  /**
   * Queries the context store.
   * 
   * @param request - GetContextStoreRequest
   * @returns GetContextStoreResponse
   */
  async getContextStore(workspace: string, contextStoreName: string, request: $_model.GetContextStoreRequest): Promise<$_model.GetContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getContextStoreWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Queries a data pipeline.
   * 
   * @remarks
   * Queries the configuration and running status of a data pipeline in a specified workspace.
   * 
   * @param request - GetDataPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDataPipelineResponse
   */
  async getDataPipelineWithOptions(workspace: string, pipelineName: string, request: $_model.GetDataPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDataPipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataPipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/datapipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDataPipelineResponse>(await this.callApi(params, req, runtime), new $_model.GetDataPipelineResponse({}));
  }

  /**
   * Queries a data pipeline.
   * 
   * @remarks
   * Queries the configuration and running status of a data pipeline in a specified workspace.
   * 
   * @param request - GetDataPipelineRequest
   * @returns GetDataPipelineResponse
   */
  async getDataPipeline(workspace: string, pipelineName: string, request: $_model.GetDataPipelineRequest): Promise<$_model.GetDataPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDataPipelineWithOptions(workspace, pipelineName, request, headers, runtime);
  }

  /**
   * Queries a dataset.
   * 
   * @remarks
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。 在该工作空间中通过 ListDatasets 查询数据集，或通过 CreateDataset 创建数据集后，使用实际的 workspace 和 datasetName 查询。
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。 在该工作空间中通过 ListDatasets 查询数据集，或通过 CreateDataset 创建数据集后，使用实际的 workspace 和 datasetName 查询。
   * 
   * @param request - GetDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDatasetResponse
   */
  async getDatasetWithOptions(workspace: string, datasetName: string, request: $_model.GetDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDatasetResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDataset",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/dataset/${$dara.URL.percentEncode(datasetName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDatasetResponse>(await this.callApi(params, req, runtime), new $_model.GetDatasetResponse({}));
  }

  /**
   * Queries a dataset.
   * 
   * @remarks
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。 在该工作空间中通过 ListDatasets 查询数据集，或通过 CreateDataset 创建数据集后，使用实际的 workspace 和 datasetName 查询。
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。 在该工作空间中通过 ListDatasets 查询数据集，或通过 CreateDataset 创建数据集后，使用实际的 workspace 和 datasetName 查询。
   * 
   * @param request - GetDatasetRequest
   * @returns GetDatasetResponse
   */
  async getDataset(workspace: string, datasetName: string, request: $_model.GetDatasetRequest): Promise<$_model.GetDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDatasetWithOptions(workspace, datasetName, request, headers, runtime);
  }

  /**
   * Retrieves the details of a data delivery task.
   * 
   * @remarks
   * Deletes a specified site monitoring task.
   * 
   * @param request - GetDeliveryTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDeliveryTaskResponse
   */
  async getDeliveryTaskWithOptions(taskId: string, request: $_model.GetDeliveryTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDeliveryTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDeliveryTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/delivery-task/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDeliveryTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetDeliveryTaskResponse({}));
  }

  /**
   * Retrieves the details of a data delivery task.
   * 
   * @remarks
   * Deletes a specified site monitoring task.
   * 
   * @param request - GetDeliveryTaskRequest
   * @returns GetDeliveryTaskResponse
   */
  async getDeliveryTask(taskId: string, request: $_model.GetDeliveryTaskRequest): Promise<$_model.GetDeliveryTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDeliveryTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Retrieves a digital employee.
   * 
   * @remarks
   * Retrieves a digital employee.
   * 
   * @param request - GetDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDigitalEmployeeResponse
   */
  async getDigitalEmployeeWithOptions(name: string, request: $_model.GetDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDigitalEmployeeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDigitalEmployee",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digital-employee/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.GetDigitalEmployeeResponse({}));
  }

  /**
   * Retrieves a digital employee.
   * 
   * @remarks
   * Retrieves a digital employee.
   * 
   * @param request - GetDigitalEmployeeRequest
   * @returns GetDigitalEmployeeResponse
   */
  async getDigitalEmployee(name: string, request: $_model.GetDigitalEmployeeRequest): Promise<$_model.GetDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDigitalEmployeeWithOptions(name, request, headers, runtime);
  }

  /**
   * Retrieves the details of a skill.
   * 
   * @remarks
   * Retrieves a skill.
   * 
   * @param request - GetDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDigitalEmployeeSkillResponse
   */
  async getDigitalEmployeeSkillWithOptions(name: string, skillName: string, request: $_model.GetDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDigitalEmployeeSkillResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDigitalEmployeeSkill",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.GetDigitalEmployeeSkillResponse({}));
  }

  /**
   * Retrieves the details of a skill.
   * 
   * @remarks
   * Retrieves a skill.
   * 
   * @param request - GetDigitalEmployeeSkillRequest
   * @returns GetDigitalEmployeeSkillResponse
   */
  async getDigitalEmployeeSkill(name: string, skillName: string, request: $_model.GetDigitalEmployeeSkillRequest): Promise<$_model.GetDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDigitalEmployeeSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Retrieves the cognitive profile of an entity.
   * 
   * @remarks
   * Reads the cognitive profile of an entity. The results provide the architecture source text, extraction progress, and summary by dimension. Inspection source text is not included in the profile sections.
   * 
   * @param request - GetEntityPortraitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEntityPortraitResponse
   */
  async getEntityPortraitWithOptions(workspace: string, entityType: string, entityId: string, request: $_model.GetEntityPortraitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEntityPortraitResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dims)) {
      query["dims"] = request.dims;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEntityPortrait",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEntityPortraitResponse>(await this.callApi(params, req, runtime), new $_model.GetEntityPortraitResponse({}));
  }

  /**
   * Retrieves the cognitive profile of an entity.
   * 
   * @remarks
   * Reads the cognitive profile of an entity. The results provide the architecture source text, extraction progress, and summary by dimension. Inspection source text is not included in the profile sections.
   * 
   * @param request - GetEntityPortraitRequest
   * @returns GetEntityPortraitResponse
   */
  async getEntityPortrait(workspace: string, entityType: string, entityId: string, request: $_model.GetEntityPortraitRequest): Promise<$_model.GetEntityPortraitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEntityPortraitWithOptions(workspace, entityType, entityId, request, headers, runtime);
  }

  /**
   * Retrieves the fact graph for an entity portrait.
   * 
   * @remarks
   * Returns the fact nodes in an entity portrait and the relationships between these nodes. You can filter the results by dimension, fact type, and text.
   * 
   * @param request - GetEntityPortraitGraphRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEntityPortraitGraphResponse
   */
  async getEntityPortraitGraphWithOptions(workspace: string, entityType: string, entityId: string, request: $_model.GetEntityPortraitGraphRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEntityPortraitGraphResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dimension)) {
      query["dimension"] = request.dimension;
    }

    if (!$dara.isNull(request.factType)) {
      query["factType"] = request.factType;
    }

    if (!$dara.isNull(request.limit)) {
      query["limit"] = request.limit;
    }

    if (!$dara.isNull(request.q)) {
      query["q"] = request.q;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEntityPortraitGraph",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait/graph`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEntityPortraitGraphResponse>(await this.callApi(params, req, runtime), new $_model.GetEntityPortraitGraphResponse({}));
  }

  /**
   * Retrieves the fact graph for an entity portrait.
   * 
   * @remarks
   * Returns the fact nodes in an entity portrait and the relationships between these nodes. You can filter the results by dimension, fact type, and text.
   * 
   * @param request - GetEntityPortraitGraphRequest
   * @returns GetEntityPortraitGraphResponse
   */
  async getEntityPortraitGraph(workspace: string, entityType: string, entityId: string, request: $_model.GetEntityPortraitGraphRequest): Promise<$_model.GetEntityPortraitGraphResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEntityPortraitGraphWithOptions(workspace, entityType, entityId, request, headers, runtime);
  }

  /**
   * Retrieves the status of an entity portrait.
   * 
   * @remarks
   * Checks whether an entity portrait is initialized and tracks the refresh progress of facts, documents, and dimensions.
   * 
   * @param request - GetEntityPortraitStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEntityPortraitStatusResponse
   */
  async getEntityPortraitStatusWithOptions(workspace: string, entityType: string, entityId: string, request: $_model.GetEntityPortraitStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEntityPortraitStatusResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEntityPortraitStatus",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait/status`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEntityPortraitStatusResponse>(await this.callApi(params, req, runtime), new $_model.GetEntityPortraitStatusResponse({}));
  }

  /**
   * Retrieves the status of an entity portrait.
   * 
   * @remarks
   * Checks whether an entity portrait is initialized and tracks the refresh progress of facts, documents, and dimensions.
   * 
   * @param request - GetEntityPortraitStatusRequest
   * @returns GetEntityPortraitStatusResponse
   */
  async getEntityPortraitStatus(workspace: string, entityType: string, entityId: string, request: $_model.GetEntityPortraitStatusRequest): Promise<$_model.GetEntityPortraitStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEntityPortraitStatusWithOptions(workspace, entityType, entityId, request, headers, runtime);
  }

  /**
   * Retrieves the storage information of an EntityStore.
   * 
   * @param request - GetEntityStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEntityStoreResponse
   */
  async getEntityStoreWithOptions(workspaceName: string, request: $_model.GetEntityStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEntityStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEntityStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspaceName)}/entitystore`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEntityStoreResponse>(await this.callApi(params, req, runtime), new $_model.GetEntityStoreResponse({}));
  }

  /**
   * Retrieves the storage information of an EntityStore.
   * 
   * @param request - GetEntityStoreRequest
   * @returns GetEntityStoreResponse
   */
  async getEntityStore(workspaceName: string, request: $_model.GetEntityStoreRequest): Promise<$_model.GetEntityStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEntityStoreWithOptions(workspaceName, request, headers, runtime);
  }

  /**
   * Queries the entity and relationship data in a specified workspace, and returns the entity data within a specific time range.
   * 
   * @param request - GetEntityStoreDataRequest
   * @param headers - GetEntityStoreDataHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEntityStoreDataResponse
   */
  async getEntityStoreDataWithOptions(workspace: string, request: $_model.GetEntityStoreDataRequest, headers: $_model.GetEntityStoreDataHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.GetEntityStoreDataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.from)) {
      body["from"] = request.from;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.to)) {
      body["to"] = request.to;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.acceptEncoding)) {
      realHeaders["acceptEncoding"] = String(headers.acceptEncoding);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEntityStoreData",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/entitiesAndRelations`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEntityStoreDataResponse>(await this.callApi(params, req, runtime), new $_model.GetEntityStoreDataResponse({}));
  }

  /**
   * Queries the entity and relationship data in a specified workspace, and returns the entity data within a specific time range.
   * 
   * @param request - GetEntityStoreDataRequest
   * @returns GetEntityStoreDataResponse
   */
  async getEntityStoreData(workspace: string, request: $_model.GetEntityStoreDataRequest): Promise<$_model.GetEntityStoreDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.GetEntityStoreDataHeaders({ });
    return await this.getEntityStoreDataWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Retrieves an upgrade policy.
   * 
   * @param request - GetEscalationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEscalationPolicyResponse
   */
  async getEscalationPolicyWithOptions(uuid: string, request: $_model.GetEscalationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEscalationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEscalationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies/${$dara.URL.percentEncode(uuid)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEscalationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetEscalationPolicyResponse({}));
  }

  /**
   * Retrieves an upgrade policy.
   * 
   * @param request - GetEscalationPolicyRequest
   * @returns GetEscalationPolicyResponse
   */
  async getEscalationPolicy(uuid: string, request: $_model.GetEscalationPolicyRequest): Promise<$_model.GetEscalationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEscalationPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Queries the details of an evaluation task in a specified workspace, including the task status, evaluators, and run strategies.
   * 
   * @param request - GetEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetEvaluationTaskResponse
   */
  async getEvaluationTaskWithOptions(workspace: string, taskId: string, request: $_model.GetEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetEvaluationTaskResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetEvaluationTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetEvaluationTaskResponse({}));
  }

  /**
   * Queries the details of an evaluation task in a specified workspace, including the task status, evaluators, and run strategies.
   * 
   * @param request - GetEvaluationTaskRequest
   * @returns GetEvaluationTaskResponse
   */
  async getEvaluationTask(workspace: string, taskId: string, request: $_model.GetEvaluationTaskRequest): Promise<$_model.GetEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getEvaluationTaskWithOptions(workspace, taskId, request, headers, runtime);
  }

  /**
   * Retrieves the details of an incident.
   * 
   * @remarks
   * Retrieves the details of a specified incident.
   * 
   * @param request - GetIncidentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIncidentResponse
   */
  async getIncidentWithOptions(uuid: string, request: $_model.GetIncidentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIncidentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIncident",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/incident/${$dara.URL.percentEncode(uuid)}/get`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIncidentResponse>(await this.callApi(params, req, runtime), new $_model.GetIncidentResponse({}));
  }

  /**
   * Retrieves the details of an incident.
   * 
   * @remarks
   * Retrieves the details of a specified incident.
   * 
   * @param request - GetIncidentRequest
   * @returns GetIncidentResponse
   */
  async getIncident(uuid: string, request: $_model.GetIncidentRequest): Promise<$_model.GetIncidentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIncidentWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Queries access center policy information.
   * 
   * @param request - GetIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIntegrationPolicyResponse
   */
  async getIntegrationPolicyWithOptions(policyId: string, request: $_model.GetIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIntegrationPolicyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetIntegrationPolicyResponse({}));
  }

  /**
   * Queries access center policy information.
   * 
   * @param request - GetIntegrationPolicyRequest
   * @returns GetIntegrationPolicyResponse
   */
  async getIntegrationPolicy(policyId: string, request: $_model.GetIntegrationPolicyRequest): Promise<$_model.GetIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIntegrationPolicyWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Queries the integration center version associated with a container cluster.
   * 
   * @remarks
   * Retrieves the integration based on the specified ID.
   * 
   * @param request - GetIntegrationVersionForCSRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetIntegrationVersionForCSResponse
   */
  async getIntegrationVersionForCSWithOptions(request: $_model.GetIntegrationVersionForCSRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetIntegrationVersionForCSResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      query["clusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.clusterType)) {
      query["clusterType"] = request.clusterType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetIntegrationVersionForCS",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-version/cs`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetIntegrationVersionForCSResponse>(await this.callApi(params, req, runtime), new $_model.GetIntegrationVersionForCSResponse({}));
  }

  /**
   * Queries the integration center version associated with a container cluster.
   * 
   * @remarks
   * Retrieves the integration based on the specified ID.
   * 
   * @param request - GetIntegrationVersionForCSRequest
   * @returns GetIntegrationVersionForCSResponse
   */
  async getIntegrationVersionForCS(request: $_model.GetIntegrationVersionForCSRequest): Promise<$_model.GetIntegrationVersionForCSResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getIntegrationVersionForCSWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a collection credential in a specified workspace, including the plaintext credential.
   * 
   * @remarks
   * The credential name is case-sensitive. If the credential does not exist or has been deleted, the API returns `NotFound.LicenseKey`.
   * **The `licenseKey` in the response is the plaintext credential.** Keep it secure and avoid exposing it in logs, screenshots, and tickets. To view only the credential name and default status, call `ListLicenseKeys`.
   * 
   * @param request - GetLicenseKeyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetLicenseKeyResponse
   */
  async getLicenseKeyWithOptions(workspace: string, keyName: string, request: $_model.GetLicenseKeyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetLicenseKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetLicenseKey",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/licensekeys/${$dara.URL.percentEncode(keyName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetLicenseKeyResponse>(await this.callApi(params, req, runtime), new $_model.GetLicenseKeyResponse({}));
  }

  /**
   * Queries the details of a collection credential in a specified workspace, including the plaintext credential.
   * 
   * @remarks
   * The credential name is case-sensitive. If the credential does not exist or has been deleted, the API returns `NotFound.LicenseKey`.
   * **The `licenseKey` in the response is the plaintext credential.** Keep it secure and avoid exposing it in logs, screenshots, and tickets. To view only the credential name and default status, call `ListLicenseKeys`.
   * 
   * @param request - GetLicenseKeyRequest
   * @returns GetLicenseKeyResponse
   */
  async getLicenseKey(workspace: string, keyName: string, request: $_model.GetLicenseKeyRequest): Promise<$_model.GetLicenseKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getLicenseKeyWithOptions(workspace, keyName, request, headers, runtime);
  }

  /**
   * Retrieves a silence policy.
   * 
   * @remarks
   * Queries the detailed configuration of a specified silence policy, including the policy name, description, enabled status, filter conditions, effective period configuration, creation time, and update time. The current query result does not return workspaceFilterSetting. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - GetMaintainWindowRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMaintainWindowResponse
   */
  async getMaintainWindowWithOptions(maintainWindowId: string, request: $_model.GetMaintainWindowRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMaintainWindowResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMaintainWindow",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows/${$dara.URL.percentEncode(maintainWindowId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMaintainWindowResponse>(await this.callApi(params, req, runtime), new $_model.GetMaintainWindowResponse({}));
  }

  /**
   * Retrieves a silence policy.
   * 
   * @remarks
   * Queries the detailed configuration of a specified silence policy, including the policy name, description, enabled status, filter conditions, effective period configuration, creation time, and update time. The current query result does not return workspaceFilterSetting. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - GetMaintainWindowRequest
   * @returns GetMaintainWindowResponse
   */
  async getMaintainWindow(maintainWindowId: string, request: $_model.GetMaintainWindowRequest): Promise<$_model.GetMaintainWindowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMaintainWindowWithOptions(maintainWindowId, request, headers, runtime);
  }

  /**
   * Queries the status, current revision, effective version, private endpoint, and self-monitoring delivery results of a specified managed Collector, and optionally retrieves the effective native YAML configuration.
   * 
   * @remarks
   * Queries the status, current revision, effective version, private endpoint, and self-monitoring delivery results of a specified managed Collector, and optionally retrieves the effective native YAML configuration.
   * 
   * @param request - GetManagedCollectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetManagedCollectorResponse
   */
  async getManagedCollectorWithOptions(workspace: string, collectorId: string, request: $_model.GetManagedCollectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetManagedCollectorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.includeConfig)) {
      query["includeConfig"] = request.includeConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetManagedCollector",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/managedcollector/${$dara.URL.percentEncode(collectorId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetManagedCollectorResponse>(await this.callApi(params, req, runtime), new $_model.GetManagedCollectorResponse({}));
  }

  /**
   * Queries the status, current revision, effective version, private endpoint, and self-monitoring delivery results of a specified managed Collector, and optionally retrieves the effective native YAML configuration.
   * 
   * @remarks
   * Queries the status, current revision, effective version, private endpoint, and self-monitoring delivery results of a specified managed Collector, and optionally retrieves the effective native YAML configuration.
   * 
   * @param request - GetManagedCollectorRequest
   * @returns GetManagedCollectorResponse
   */
  async getManagedCollector(workspace: string, collectorId: string, request: $_model.GetManagedCollectorRequest): Promise<$_model.GetManagedCollectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getManagedCollectorWithOptions(workspace, collectorId, request, headers, runtime);
  }

  /**
   * Retrieves all memories.
   * 
   * @param request - GetMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoriesResponse
   */
  async getMemoriesWithOptions(workspace: string, memoryStoreName: string, request: $_model.GetMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoriesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.filters)) {
      body["filters"] = request.filters;
    }

    if (!$dara.isNull(request.page)) {
      body["page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.runId)) {
      body["runId"] = request.runId;
    }

    if (!$dara.isNull(request.userId)) {
      body["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemories",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoriesResponse({}));
  }

  /**
   * Retrieves all memories.
   * 
   * @param request - GetMemoriesRequest
   * @returns GetMemoriesResponse
   */
  async getMemories(workspace: string, memoryStoreName: string, request: $_model.GetMemoriesRequest): Promise<$_model.GetMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoriesWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Retrieves a single memory.
   * 
   * @param request - GetMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryResponse
   */
  async getMemoryWithOptions(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.GetMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemory",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory/${$dara.URL.percentEncode(memoryId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryResponse({}));
  }

  /**
   * Retrieves a single memory.
   * 
   * @param request - GetMemoryRequest
   * @returns GetMemoryResponse
   */
  async getMemory(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.GetMemoryRequest): Promise<$_model.GetMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryWithOptions(workspace, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Retrieves the memory history.
   * 
   * @param request - GetMemoryHistoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryHistoryResponse
   */
  async getMemoryHistoryWithOptions(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.GetMemoryHistoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryHistoryResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryHistory",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory/${$dara.URL.percentEncode(memoryId)}/history`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryHistoryResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryHistoryResponse({}));
  }

  /**
   * Retrieves the memory history.
   * 
   * @param request - GetMemoryHistoryRequest
   * @returns GetMemoryHistoryResponse
   */
  async getMemoryHistory(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.GetMemoryHistoryRequest): Promise<$_model.GetMemoryHistoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryHistoryWithOptions(workspace, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Queries memory stores.
   * 
   * @remarks
   * Typically used in conjunction with the QueryMetricMeta operation to query metrics and the QueryMetricList or QueryMetricLast operation to query monitoring data.
   * ## Request type 
   * POST|GET
   * 
   * @param request - GetMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMemoryStoreResponse
   */
  async getMemoryStoreWithOptions(workspace: string, memoryStoreName: string, request: $_model.GetMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMemoryStoreResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMemoryStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.GetMemoryStoreResponse({}));
  }

  /**
   * Queries memory stores.
   * 
   * @remarks
   * Typically used in conjunction with the QueryMetricMeta operation to query metrics and the QueryMetricList or QueryMetricLast operation to query monitoring data.
   * ## Request type 
   * POST|GET
   * 
   * @param request - GetMemoryStoreRequest
   * @returns GetMemoryStoreResponse
   */
  async getMemoryStore(workspace: string, memoryStoreName: string, request: $_model.GetMemoryStoreRequest): Promise<$_model.GetMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMemoryStoreWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Queries the details of a long-term mission by name, including the associated digital workers, scheduling blueprints, runtime configurations, and notification configurations.
   * 
   * @param request - GetMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMissionResponse
   */
  async getMissionWithOptions(name: string, request: $_model.GetMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMissionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMission",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMissionResponse>(await this.callApi(params, req, runtime), new $_model.GetMissionResponse({}));
  }

  /**
   * Queries the details of a long-term mission by name, including the associated digital workers, scheduling blueprints, runtime configurations, and notification configurations.
   * 
   * @param request - GetMissionRequest
   * @returns GetMissionResponse
   */
  async getMission(name: string, request: $_model.GetMissionRequest): Promise<$_model.GetMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMissionWithOptions(name, request, headers, runtime);
  }

  /**
   * Retrieves the details of a notification policy.
   * 
   * @remarks
   * Queries a specified notification policy by using the workspace ID and UUID. If the UUID does not exist, a ResourceNotFound error is returned.
   * 
   * @param request - GetNotifyPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNotifyPolicyResponse
   */
  async getNotifyPolicyWithOptions(request: $_model.GetNotifyPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetNotifyPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNotifyPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policy`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.GetNotifyPolicyResponse({}));
  }

  /**
   * Retrieves the details of a notification policy.
   * 
   * @remarks
   * Queries a specified notification policy by using the workspace ID and UUID. If the UUID does not exist, a ResourceNotFound error is returned.
   * 
   * @param request - GetNotifyPolicyRequest
   * @returns GetNotifyPolicyResponse
   */
  async getNotifyPolicy(request: $_model.GetNotifyPolicyRequest): Promise<$_model.GetNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getNotifyPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a notification policy.
   * 
   * @param request - GetNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetNotifyStrategyResponse
   */
  async getNotifyStrategyWithOptions(notifyStrategyId: string, request: $_model.GetNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies/${$dara.URL.percentEncode(notifyStrategyId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetNotifyStrategyResponse({}));
  }

  /**
   * Retrieves a notification policy.
   * 
   * @param request - GetNotifyStrategyRequest
   * @returns GetNotifyStrategyResponse
   */
  async getNotifyStrategy(notifyStrategyId: string, request: $_model.GetNotifyStrategyRequest): Promise<$_model.GetNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getNotifyStrategyWithOptions(notifyStrategyId, request, headers, runtime);
  }

  /**
   * Retrieves the on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - GetOncallScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetOncallScheduleResponse
   */
  async getOncallScheduleWithOptions(oncallScheduleId: string, request: $_model.GetOncallScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetOncallScheduleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetOncallSchedule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallSchedule/${$dara.URL.percentEncode(oncallScheduleId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetOncallScheduleResponse>(await this.callApi(params, req, runtime), new $_model.GetOncallScheduleResponse({}));
  }

  /**
   * Retrieves the on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - GetOncallScheduleRequest
   * @returns GetOncallScheduleResponse
   */
  async getOncallSchedule(oncallScheduleId: string, request: $_model.GetOncallScheduleRequest): Promise<$_model.GetOncallScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getOncallScheduleWithOptions(oncallScheduleId, request, headers, runtime);
  }

  /**
   * Queries pipelines.
   * 
   * @param request - GetPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPipelineResponse
   */
  async getPipelineWithOptions(workspace: string, pipelineName: string, request: $_model.GetPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPipelineResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPipelineResponse>(await this.callApi(params, req, runtime), new $_model.GetPipelineResponse({}));
  }

  /**
   * Queries pipelines.
   * 
   * @param request - GetPipelineRequest
   * @returns GetPipelineResponse
   */
  async getPipeline(workspace: string, pipelineName: string, request: $_model.GetPipelineRequest): Promise<$_model.GetPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPipelineWithOptions(workspace, pipelineName, request, headers, runtime);
  }

  /**
   * Queries the details of a specified Prometheus instance.
   * 
   * @remarks
   * Retrieves the details of a Prometheus instance.
   * 
   * @param request - GetPrometheusInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPrometheusInstanceResponse
   */
  async getPrometheusInstanceWithOptions(prometheusInstanceId: string, request: $_model.GetPrometheusInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPrometheusInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPrometheusInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(prometheusInstanceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPrometheusInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetPrometheusInstanceResponse({}));
  }

  /**
   * Queries the details of a specified Prometheus instance.
   * 
   * @remarks
   * Retrieves the details of a Prometheus instance.
   * 
   * @param request - GetPrometheusInstanceRequest
   * @returns GetPrometheusInstanceResponse
   */
  async getPrometheusInstance(prometheusInstanceId: string, request: $_model.GetPrometheusInstanceRequest): Promise<$_model.GetPrometheusInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPrometheusInstanceWithOptions(prometheusInstanceId, request, headers, runtime);
  }

  /**
   * Queries the Prometheus user configurations.
   * 
   * @param request - GetPrometheusUserSettingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPrometheusUserSettingResponse
   */
  async getPrometheusUserSettingWithOptions(request: $_model.GetPrometheusUserSettingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPrometheusUserSettingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPrometheusUserSetting",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-user-setting`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPrometheusUserSettingResponse>(await this.callApi(params, req, runtime), new $_model.GetPrometheusUserSettingResponse({}));
  }

  /**
   * Queries the Prometheus user configurations.
   * 
   * @param request - GetPrometheusUserSettingRequest
   * @returns GetPrometheusUserSettingResponse
   */
  async getPrometheusUserSetting(request: $_model.GetPrometheusUserSettingRequest): Promise<$_model.GetPrometheusUserSettingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPrometheusUserSettingWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a specified Prometheus view instance.
   * 
   * @remarks
   * Queries a specified Prometheus view instance.
   * 
   * @param request - GetPrometheusViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetPrometheusViewResponse
   */
  async getPrometheusViewWithOptions(prometheusViewId: string, request: $_model.GetPrometheusViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetPrometheusViewResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetPrometheusView",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-views/${$dara.URL.percentEncode(prometheusViewId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetPrometheusViewResponse>(await this.callApi(params, req, runtime), new $_model.GetPrometheusViewResponse({}));
  }

  /**
   * Queries the details of a specified Prometheus view instance.
   * 
   * @remarks
   * Queries a specified Prometheus view instance.
   * 
   * @param request - GetPrometheusViewRequest
   * @returns GetPrometheusViewResponse
   */
  async getPrometheusView(prometheusViewId: string, request: $_model.GetPrometheusViewRequest): Promise<$_model.GetPrometheusViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getPrometheusViewWithOptions(prometheusViewId, request, headers, runtime);
  }

  /**
   * Retrieves the signature parameters required for uploading RUM symbol files.
   * 
   * @param request - GetRumSymbolFileParamsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRumSymbolFileParamsResponse
   */
  async getRumSymbolFileParamsWithOptions(request: $_model.GetRumSymbolFileParamsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRumSymbolFileParamsResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.debugId)) {
      body["debugId"] = request.debugId;
    }

    if (!$dara.isNull(request.fileKind)) {
      body["fileKind"] = request.fileKind;
    }

    if (!$dara.isNull(request.fileName)) {
      body["fileName"] = request.fileName;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRumSymbolFileParams",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/rum/symbolFile/upload/policies`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRumSymbolFileParamsResponse>(await this.callApi(params, req, runtime), new $_model.GetRumSymbolFileParamsResponse({}));
  }

  /**
   * Retrieves the signature parameters required for uploading RUM symbol files.
   * 
   * @param request - GetRumSymbolFileParamsRequest
   * @returns GetRumSymbolFileParamsResponse
   */
  async getRumSymbolFileParams(request: $_model.GetRumSymbolFileParamsRequest): Promise<$_model.GetRumSymbolFileParamsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRumSymbolFileParamsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the symbol files uploaded by Real User Monitoring (RUM) users, and supports filtering by platform, file type, version, and keywords.
   * 
   * @param request - GetRumSymbolFilesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRumSymbolFilesResponse
   */
  async getRumSymbolFilesWithOptions(request: $_model.GetRumSymbolFilesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRumSymbolFilesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactType)) {
      body["artifactType"] = request.artifactType;
    }

    if (!$dara.isNull(request.keywords)) {
      body["keywords"] = request.keywords;
    }

    if (!$dara.isNull(request.nextToken)) {
      body["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageSize)) {
      body["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.platform)) {
      body["platform"] = request.platform;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    if (!$dara.isNull(request.version)) {
      body["version"] = request.version;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRumSymbolFiles",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/rum/symbolFiles/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRumSymbolFilesResponse>(await this.callApi(params, req, runtime), new $_model.GetRumSymbolFilesResponse({}));
  }

  /**
   * Queries the symbol files uploaded by Real User Monitoring (RUM) users, and supports filtering by platform, file type, version, and keywords.
   * 
   * @param request - GetRumSymbolFilesRequest
   * @returns GetRumSymbolFilesResponse
   */
  async getRumSymbolFiles(request: $_model.GetRumSymbolFilesRequest): Promise<$_model.GetRumSymbolFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRumSymbolFilesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the symbolicated stack trace for Real User Monitoring (RUM).
   * 
   * @param request - GetRumSymbolicStackRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRumSymbolicStackResponse
   */
  async getRumSymbolicStackWithOptions(request: $_model.GetRumSymbolicStackRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRumSymbolicStackResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileInfo)) {
      body["fileInfo"] = request.fileInfo;
    }

    if (!$dara.isNull(request.images)) {
      body["images"] = request.images;
    }

    if (!$dara.isNull(request.pid)) {
      body["pid"] = request.pid;
    }

    if (!$dara.isNull(request.serviceId)) {
      body["serviceId"] = request.serviceId;
    }

    if (!$dara.isNull(request.stack)) {
      body["stack"] = request.stack;
    }

    if (!$dara.isNull(request.stackType)) {
      body["stackType"] = request.stackType;
    }

    if (!$dara.isNull(request.threadId)) {
      body["threadId"] = request.threadId;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRumSymbolicStack",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/rum/symbolic`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRumSymbolicStackResponse>(await this.callApi(params, req, runtime), new $_model.GetRumSymbolicStackResponse({}));
  }

  /**
   * Retrieves the symbolicated stack trace for Real User Monitoring (RUM).
   * 
   * @param request - GetRumSymbolicStackRequest
   * @returns GetRumSymbolicStackResponse
   */
  async getRumSymbolicStack(request: $_model.GetRumSymbolicStackRequest): Promise<$_model.GetRumSymbolicStackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRumSymbolicStackWithOptions(request, headers, runtime);
  }

  /**
   * Queries the application observability service.
   * 
   * @param request - GetServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceResponse
   */
  async getServiceWithOptions(workspace: string, serviceId: string, request: $_model.GetServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetService",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceResponse({}));
  }

  /**
   * Queries the application observability service.
   * 
   * @param request - GetServiceRequest
   * @returns GetServiceResponse
   */
  async getService(workspace: string, serviceId: string, request: $_model.GetServiceRequest): Promise<$_model.GetServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Queries the application monitoring dictionary in a specified workspace and returns the text corresponding to exception, SQL, or API codes by application.
   * 
   * @param request - GetServiceDictionaryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceDictionaryResponse
   */
  async getServiceDictionaryWithOptions(workspace: string, type: string, request: $_model.GetServiceDictionaryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceDictionaryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.metaKeys)) {
      body["metaKeys"] = request.metaKeys;
    }

    if (!$dara.isNull(request.metaType)) {
      body["metaType"] = request.metaType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceDictionary",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service-dictionary/${$dara.URL.percentEncode(type)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceDictionaryResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceDictionaryResponse({}));
  }

  /**
   * Queries the application monitoring dictionary in a specified workspace and returns the text corresponding to exception, SQL, or API codes by application.
   * 
   * @param request - GetServiceDictionaryRequest
   * @returns GetServiceDictionaryResponse
   */
  async getServiceDictionary(workspace: string, type: string, request: $_model.GetServiceDictionaryRequest): Promise<$_model.GetServiceDictionaryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceDictionaryWithOptions(workspace, type, request, headers, runtime);
  }

  /**
   * Retrieves the application observability instance.
   * 
   * @param request - GetServiceObservabilityRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceObservabilityResponse
   */
  async getServiceObservabilityWithOptions(workspace: string, type: string, request: $_model.GetServiceObservabilityRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceObservabilityResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceObservability",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service-observability/${$dara.URL.percentEncode(type)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceObservabilityResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceObservabilityResponse({}));
  }

  /**
   * Retrieves the application observability instance.
   * 
   * @param request - GetServiceObservabilityRequest
   * @returns GetServiceObservabilityResponse
   */
  async getServiceObservability(workspace: string, type: string, request: $_model.GetServiceObservabilityRequest): Promise<$_model.GetServiceObservabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceObservabilityWithOptions(workspace, type, request, headers, runtime);
  }

  /**
   * Queries service association entries.
   * 
   * @remarks
   * Retrieves service association entries.
   * 
   * @param request - GetServiceRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceRecordResponse
   */
  async getServiceRecordWithOptions(workspace: string, serviceId: string, request: $_model.GetServiceRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceRecordResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.recordType)) {
      query["recordType"] = request.recordType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceRecord",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}/record`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceRecordResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceRecordResponse({}));
  }

  /**
   * Queries service association entries.
   * 
   * @remarks
   * Retrieves service association entries.
   * 
   * @param request - GetServiceRecordRequest
   * @returns GetServiceRecordResponse
   */
  async getServiceRecord(workspace: string, serviceId: string, request: $_model.GetServiceRecordRequest): Promise<$_model.GetServiceRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceRecordWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Queries the details of a single service task under a specified application.
   * 
   * @remarks
   * Queries the details of a single service task based on the task ID. The response content varies depending on the task type. For heapdump, the response returns heap dump task information. For LiveDebug, the response returns task records and fields such as taskConfig (extraInfo).
   * 
   * @param request - GetServiceTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetServiceTaskResponse
   */
  async getServiceTaskWithOptions(workspace: string, serviceId: string, taskId: string, request: $_model.GetServiceTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetServiceTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetServiceTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/serviceTask/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(serviceId)}/task/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetServiceTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetServiceTaskResponse({}));
  }

  /**
   * Queries the details of a single service task under a specified application.
   * 
   * @remarks
   * Queries the details of a single service task based on the task ID. The response content varies depending on the task type. For heapdump, the response returns heap dump task information. For LiveDebug, the response returns task records and fields such as taskConfig (extraInfo).
   * 
   * @param request - GetServiceTaskRequest
   * @returns GetServiceTaskResponse
   */
  async getServiceTask(workspace: string, serviceId: string, taskId: string, request: $_model.GetServiceTaskRequest): Promise<$_model.GetServiceTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getServiceTaskWithOptions(workspace, serviceId, taskId, request, headers, runtime);
  }

  /**
   * Queries the configuration and status of a single site monitoring task by task ID.
   * 
   * @param request - GetSiteMonitorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSiteMonitorResponse
   */
  async getSiteMonitorWithOptions(taskId: string, request: $_model.GetSiteMonitorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSiteMonitorResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSiteMonitor",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/sitemonitor/${$dara.URL.percentEncode(taskId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.GetSiteMonitorResponse({}));
  }

  /**
   * Queries the configuration and status of a single site monitoring task by task ID.
   * 
   * @param request - GetSiteMonitorRequest
   * @returns GetSiteMonitorResponse
   */
  async getSiteMonitor(taskId: string, request: $_model.GetSiteMonitorRequest): Promise<$_model.GetSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSiteMonitorWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Retrieves a subscription.
   * 
   * @param request - GetSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubscriptionResponse
   */
  async getSubscriptionWithOptions(subscriptionId: string, request: $_model.GetSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubscription",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions/${$dara.URL.percentEncode(subscriptionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.GetSubscriptionResponse({}));
  }

  /**
   * Retrieves a subscription.
   * 
   * @param request - GetSubscriptionRequest
   * @returns GetSubscriptionResponse
   */
  async getSubscription(subscriptionId: string, request: $_model.GetSubscriptionRequest): Promise<$_model.GetSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSubscriptionWithOptions(subscriptionId, request, headers, runtime);
  }

  /**
   * Queries the details of a specified subscription and notification policy based on the workspace and policy ID.
   * 
   * @param request - GetSubscriptionAndNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSubscriptionAndNotifyStrategyResponse
   */
  async getSubscriptionAndNotifyStrategyWithOptions(request: $_model.GetSubscriptionAndNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSubscriptionAndNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSubscriptionAndNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/get`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSubscriptionAndNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.GetSubscriptionAndNotifyStrategyResponse({}));
  }

  /**
   * Queries the details of a specified subscription and notification policy based on the workspace and policy ID.
   * 
   * @param request - GetSubscriptionAndNotifyStrategyRequest
   * @returns GetSubscriptionAndNotifyStrategyResponse
   */
  async getSubscriptionAndNotifyStrategy(request: $_model.GetSubscriptionAndNotifyStrategyRequest): Promise<$_model.GetSubscriptionAndNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSubscriptionAndNotifyStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a session.
   * 
   * @remarks
   * Retrieves a session.
   * 
   * @param request - GetThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetThreadResponse
   */
  async getThreadWithOptions(name: string, threadId: string, request: $_model.GetThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetThreadResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetThread",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetThreadResponse>(await this.callApi(params, req, runtime), new $_model.GetThreadResponse({}));
  }

  /**
   * Retrieves a session.
   * 
   * @remarks
   * Retrieves a session.
   * 
   * @param request - GetThreadRequest
   * @returns GetThreadResponse
   */
  async getThread(name: string, threadId: string, request: $_model.GetThreadRequest): Promise<$_model.GetThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Retrieves session data.
   * 
   * @remarks
   * Retrieves session data.
   * 
   * @param request - GetThreadDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetThreadDataResponse
   */
  async getThreadDataWithOptions(name: string, threadId: string, request: $_model.GetThreadDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetThreadDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetThreadData",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}/data`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetThreadDataResponse>(await this.callApi(params, req, runtime), new $_model.GetThreadDataResponse({}));
  }

  /**
   * Retrieves session data.
   * 
   * @remarks
   * Retrieves session data.
   * 
   * @param request - GetThreadDataRequest
   * @returns GetThreadDataResponse
   */
  async getThreadData(name: string, threadId: string, request: $_model.GetThreadDataRequest): Promise<$_model.GetThreadDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getThreadDataWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Retrieves Umodel configuration information.
   * 
   * @remarks
   * Retrieves Umodel configuration information.
   * 
   * @param request - GetUmodelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUmodelResponse
   */
  async getUmodelWithOptions(workspace: string, request: $_model.GetUmodelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUmodelResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUmodel",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUmodelResponse>(await this.callApi(params, req, runtime), new $_model.GetUmodelResponse({}));
  }

  /**
   * Retrieves Umodel configuration information.
   * 
   * @remarks
   * Retrieves Umodel configuration information.
   * 
   * @param request - GetUmodelRequest
   * @returns GetUmodelResponse
   */
  async getUmodel(workspace: string, request: $_model.GetUmodelRequest): Promise<$_model.GetUmodelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUmodelWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Retrieves the referenced public Umodel schema.
   * 
   * @param request - GetUmodelCommonSchemaRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUmodelCommonSchemaRefResponse
   */
  async getUmodelCommonSchemaRefWithOptions(workspace: string, request: $_model.GetUmodelCommonSchemaRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUmodelCommonSchemaRefResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUmodelCommonSchemaRef",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel/common-schema-ref`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUmodelCommonSchemaRefResponse>(await this.callApi(params, req, runtime), new $_model.GetUmodelCommonSchemaRefResponse({}));
  }

  /**
   * Retrieves the referenced public Umodel schema.
   * 
   * @param request - GetUmodelCommonSchemaRefRequest
   * @returns GetUmodelCommonSchemaRefResponse
   */
  async getUmodelCommonSchemaRef(workspace: string, request: $_model.GetUmodelCommonSchemaRefRequest): Promise<$_model.GetUmodelCommonSchemaRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUmodelCommonSchemaRefWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Retrieves graph data associated with a Umodel.
   * 
   * @remarks
   * This operation retrieves the graph data associated with a Umodel.
   * 
   * @param request - GetUmodelDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetUmodelDataResponse
   */
  async getUmodelDataWithOptions(workspace: string, request: $_model.GetUmodelDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetUmodelDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.method)) {
      query["method"] = request.method;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetUmodelData",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel/graph`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetUmodelDataResponse>(await this.callApi(params, req, runtime), new $_model.GetUmodelDataResponse({}));
  }

  /**
   * Retrieves graph data associated with a Umodel.
   * 
   * @remarks
   * This operation retrieves the graph data associated with a Umodel.
   * 
   * @param request - GetUmodelDataRequest
   * @returns GetUmodelDataResponse
   */
  async getUmodelData(workspace: string, request: $_model.GetUmodelDataRequest): Promise<$_model.GetUmodelDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getUmodelDataWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Retrieves a workspace.
   * 
   * @param request - GetWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceResponse
   */
  async getWorkspaceWithOptions(workspaceName: string, request: $_model.GetWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspaceName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceResponse({}));
  }

  /**
   * Retrieves a workspace.
   * 
   * @param request - GetWorkspaceRequest
   * @returns GetWorkspaceResponse
   */
  async getWorkspace(workspaceName: string, request: $_model.GetWorkspaceRequest): Promise<$_model.GetWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkspaceWithOptions(workspaceName, request, headers, runtime);
  }

  /**
   * Imports alert rules in JSON or PrometheusRule YAML format in batches into a CloudMonitor 2.0 workspace and returns the import statistics and processing results for each rule.
   * 
   * @param request - ImportAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportAlertRulesResponse
   */
  async importAlertRulesWithOptions(request: $_model.ImportAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ImportAlertRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.format)) {
      query["format"] = request.format;
    }

    if (!$dara.isNull(request.importMode)) {
      query["importMode"] = request.importMode;
    }

    if (!$dara.isNull(request.ruleConfig)) {
      query["ruleConfig"] = request.ruleConfig;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      body["body"] = request.body;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/action/import`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.ImportAlertRulesResponse({}));
  }

  /**
   * Imports alert rules in JSON or PrometheusRule YAML format in batches into a CloudMonitor 2.0 workspace and returns the import statistics and processing results for each rule.
   * 
   * @param request - ImportAlertRulesRequest
   * @returns ImportAlertRulesResponse
   */
  async importAlertRules(request: $_model.ImportAlertRulesRequest): Promise<$_model.ImportAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.importAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Initializes alert resources for a CloudMonitor workspace.
   * 
   * @param request - InitCmsAlertResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitCmsAlertResourcesResponse
   */
  async initCmsAlertResourcesWithOptions(request: $_model.InitCmsAlertResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InitCmsAlertResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitCmsAlertResources",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cms/alert/init`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitCmsAlertResourcesResponse>(await this.callApi(params, req, runtime), new $_model.InitCmsAlertResourcesResponse({}));
  }

  /**
   * Initializes alert resources for a CloudMonitor workspace.
   * 
   * @param request - InitCmsAlertResourcesRequest
   * @returns InitCmsAlertResourcesResponse
   */
  async initCmsAlertResources(request: $_model.InitCmsAlertResourcesRequest): Promise<$_model.InitCmsAlertResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.initCmsAlertResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Initializes the synthetic monitoring resources in a workspace.
   * 
   * @param request - InitializeSyntheticsResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InitializeSyntheticsResourcesResponse
   */
  async initializeSyntheticsResourcesWithOptions(request: $_model.InitializeSyntheticsResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.InitializeSyntheticsResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    if (!$dara.isNull(request.workspaceRegion)) {
      query["workspaceRegion"] = request.workspaceRegion;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InitializeSyntheticsResources",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/synthetics/initialization`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.InitializeSyntheticsResourcesResponse>(await this.callApi(params, req, runtime), new $_model.InitializeSyntheticsResourcesResponse({}));
  }

  /**
   * Initializes the synthetic monitoring resources in a workspace.
   * 
   * @param request - InitializeSyntheticsResourcesRequest
   * @returns InitializeSyntheticsResourcesResponse
   */
  async initializeSyntheticsResources(request: $_model.InitializeSyntheticsResourcesRequest): Promise<$_model.InitializeSyntheticsResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.initializeSyntheticsResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Lists the releases of an add-on.
   * 
   * @remarks
   * Queries the list of integration configurations.
   * 
   * @param request - ListAddonReleasesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAddonReleasesResponse
   */
  async listAddonReleasesWithOptions(policyId: string, request: $_model.ListAddonReleasesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAddonReleasesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonName)) {
      query["addonName"] = request.addonName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.parentAddonReleaseId)) {
      query["parentAddonReleaseId"] = request.parentAddonReleaseId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAddonReleases",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/addon-releases`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAddonReleasesResponse>(await this.callApi(params, req, runtime), new $_model.ListAddonReleasesResponse({}));
  }

  /**
   * Lists the releases of an add-on.
   * 
   * @remarks
   * Queries the list of integration configurations.
   * 
   * @param request - ListAddonReleasesRequest
   * @returns ListAddonReleasesResponse
   */
  async listAddonReleases(policyId: string, request: $_model.ListAddonReleasesRequest): Promise<$_model.ListAddonReleasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAddonReleasesWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Queries the grouped product list in the new Integration Center.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - ListAddonsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAddonsResponse
   */
  async listAddonsWithOptions(request: $_model.ListAddonsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAddonsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.apiVersion)) {
      query["apiVersion"] = request.apiVersion;
    }

    if (!$dara.isNull(request.category)) {
      query["category"] = request.category;
    }

    if (!$dara.isNull(request.regexp)) {
      query["regexp"] = request.regexp;
    }

    if (!$dara.isNull(request.search)) {
      query["search"] = request.search;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAddons",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/addons`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAddonsResponse>(await this.callApi(params, req, runtime), new $_model.ListAddonsResponse({}));
  }

  /**
   * Queries the grouped product list in the new Integration Center.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - ListAddonsRequest
   * @returns ListAddonsResponse
   */
  async listAddons(request: $_model.ListAddonsRequest): Promise<$_model.ListAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAddonsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of aggregation task groups.
   * 
   * @param tmpReq - ListAggTaskGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAggTaskGroupsResponse
   */
  async listAggTaskGroupsWithOptions(instanceId: string, tmpReq: $_model.ListAggTaskGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAggTaskGroupsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAggTaskGroupsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterAggTaskGroupIds)) {
      query["filterAggTaskGroupIds"] = request.filterAggTaskGroupIds;
    }

    if (!$dara.isNull(request.filterAggTaskGroupNames)) {
      query["filterAggTaskGroupNames"] = request.filterAggTaskGroupNames;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.query)) {
      query["query"] = request.query;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.targetPrometheusId)) {
      query["targetPrometheusId"] = request.targetPrometheusId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAggTaskGroups",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(instanceId)}/agg-task-groups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAggTaskGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListAggTaskGroupsResponse({}));
  }

  /**
   * Queries the list of aggregation task groups.
   * 
   * @param request - ListAggTaskGroupsRequest
   * @returns ListAggTaskGroupsResponse
   */
  async listAggTaskGroups(instanceId: string, request: $_model.ListAggTaskGroupsRequest): Promise<$_model.ListAggTaskGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAggTaskGroupsWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Performs a paging query for available AI agent registration records for selection when you subscribe to events.
   * 
   * @param request - ListAiAgentRegistrationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAiAgentRegistrationsResponse
   */
  async listAiAgentRegistrationsWithOptions(request: $_model.ListAiAgentRegistrationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAiAgentRegistrationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAiAgentRegistrations",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/agent/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAiAgentRegistrationsResponse>(await this.callApi(params, req, runtime), new $_model.ListAiAgentRegistrationsResponse({}));
  }

  /**
   * Performs a paging query for available AI agent registration records for selection when you subscribe to events.
   * 
   * @param request - ListAiAgentRegistrationsRequest
   * @returns ListAiAgentRegistrationsResponse
   */
  async listAiAgentRegistrations(request: $_model.ListAiAgentRegistrationsRequest): Promise<$_model.ListAiAgentRegistrationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAiAgentRegistrationsWithOptions(request, headers, runtime);
  }

  /**
   * Queries alert action integrations.
   * 
   * @param tmpReq - ListAlertActionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertActionsResponse
   */
  async listAlertActionsWithOptions(tmpReq: $_model.ListAlertActionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertActionsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertActionsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertActionIds)) {
      request.alertActionIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertActionIds, "alertActionIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertActionIdsShrink)) {
      query["alertActionIds"] = request.alertActionIdsShrink;
    }

    if (!$dara.isNull(request.alertActionName)) {
      query["alertActionName"] = request.alertActionName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertActions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertActions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertActionsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertActionsResponse({}));
  }

  /**
   * Queries alert action integrations.
   * 
   * @param request - ListAlertActionsRequest
   * @returns ListAlertActionsResponse
   */
  async listAlertActions(request: $_model.ListAlertActionsRequest): Promise<$_model.ListAlertActionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertActionsWithOptions(request, headers, runtime);
  }

  /**
   * Lists integrations.
   * 
   * @remarks
   * Queries a list of integrations.
   * 
   * @param request - ListAlertEventIntegrationPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertEventIntegrationPoliciesResponse
   */
  async listAlertEventIntegrationPoliciesWithOptions(request: $_model.ListAlertEventIntegrationPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertEventIntegrationPoliciesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertEventIntegrationPolicyId)) {
      query["alertEventIntegrationPolicyId"] = request.alertEventIntegrationPolicyId;
    }

    if (!$dara.isNull(request.alertEventIntegrationPolicyName)) {
      query["alertEventIntegrationPolicyName"] = request.alertEventIntegrationPolicyName;
    }

    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertEventIntegrationPolicies",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertEventIntegrationPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertEventIntegrationPoliciesResponse({}));
  }

  /**
   * Lists integrations.
   * 
   * @remarks
   * Queries a list of integrations.
   * 
   * @param request - ListAlertEventIntegrationPoliciesRequest
   * @returns ListAlertEventIntegrationPoliciesResponse
   */
  async listAlertEventIntegrationPolicies(request: $_model.ListAlertEventIntegrationPoliciesRequest): Promise<$_model.ListAlertEventIntegrationPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertEventIntegrationPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query by paging to retrieve the monitoring alert history records in CloudMonitor 2.0.
   * 
   * @remarks
   * Performs a paged query by paging to retrieve the monitoring alert history records in CloudMonitor 2.0. You can filter the records by multiple dimensions such as alert rule, alert status, alert level, alert object, workspace, time range, label, notification recipient, observed object type, and data source type. You can also use the structured filter parameter to implement more flexible combined queries.
   * 
   * @param tmpReq - ListAlertHistoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertHistoriesResponse
   */
  async listAlertHistoriesWithOptions(tmpReq: $_model.ListAlertHistoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertHistoriesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertHistoriesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labelFilter)) {
      request.labelFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelFilter, "labelFilter", "json");
    }

    if (!$dara.isNull(tmpReq.notificationFilter)) {
      request.notificationFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.notificationFilter, "notificationFilter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertHistoryId)) {
      query["alertHistoryId"] = request.alertHistoryId;
    }

    if (!$dara.isNull(request.alertRuleId)) {
      query["alertRuleId"] = request.alertRuleId;
    }

    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.cmsNamespace)) {
      query["cmsNamespace"] = request.cmsNamespace;
    }

    if (!$dara.isNull(request.cmsProductCategory)) {
      query["cmsProductCategory"] = request.cmsProductCategory;
    }

    if (!$dara.isNull(request.displayNameKeyWord)) {
      query["displayNameKeyWord"] = request.displayNameKeyWord;
    }

    if (!$dara.isNull(request.instanceKey)) {
      query["instanceKey"] = request.instanceKey;
    }

    if (!$dara.isNull(request.labelFilterShrink)) {
      query["labelFilter"] = request.labelFilterShrink;
    }

    if (!$dara.isNull(request.latestLevel)) {
      query["latestLevel"] = request.latestLevel;
    }

    if (!$dara.isNull(request.maxLevel)) {
      query["maxLevel"] = request.maxLevel;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.migrationStatus)) {
      query["migrationStatus"] = request.migrationStatus;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.notificationFilterShrink)) {
      query["notificationFilter"] = request.notificationFilterShrink;
    }

    if (!$dara.isNull(request.observeRelationType)) {
      query["observeRelationType"] = request.observeRelationType;
    }

    if (!$dara.isNull(request.observeResourceDomain)) {
      query["observeResourceDomain"] = request.observeResourceDomain;
    }

    if (!$dara.isNull(request.observeResourceGlobalScope)) {
      query["observeResourceGlobalScope"] = request.observeResourceGlobalScope;
    }

    if (!$dara.isNull(request.observeResourceInstanceId)) {
      query["observeResourceInstanceId"] = request.observeResourceInstanceId;
    }

    if (!$dara.isNull(request.observeResourceType)) {
      query["observeResourceType"] = request.observeResourceType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    if (!$dara.isNull(request.startTimeFrom)) {
      query["startTimeFrom"] = request.startTimeFrom;
    }

    if (!$dara.isNull(request.startTimeTo)) {
      query["startTimeTo"] = request.startTimeTo;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertHistories",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertHistories`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertHistoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertHistoriesResponse({}));
  }

  /**
   * Performs a paged query by paging to retrieve the monitoring alert history records in CloudMonitor 2.0.
   * 
   * @remarks
   * Performs a paged query by paging to retrieve the monitoring alert history records in CloudMonitor 2.0. You can filter the records by multiple dimensions such as alert rule, alert status, alert level, alert object, workspace, time range, label, notification recipient, observed object type, and data source type. You can also use the structured filter parameter to implement more flexible combined queries.
   * 
   * @param request - ListAlertHistoriesRequest
   * @returns ListAlertHistoriesResponse
   */
  async listAlertHistories(request: $_model.ListAlertHistoriesRequest): Promise<$_model.ListAlertHistoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertHistoriesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the alert metric groups in CloudMonitor 2.0.
   * 
   * @param request - ListAlertMetricGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertMetricGroupsResponse
   */
  async listAlertMetricGroupsWithOptions(request: $_model.ListAlertMetricGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertMetricGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertMetricGroupId)) {
      query["alertMetricGroupId"] = request.alertMetricGroupId;
    }

    if (!$dara.isNull(request.alertMetricGroupIdPrefix)) {
      query["alertMetricGroupIdPrefix"] = request.alertMetricGroupIdPrefix;
    }

    if (!$dara.isNull(request.datasourceType)) {
      query["datasourceType"] = request.datasourceType;
    }

    if (!$dara.isNull(request.includeDetails)) {
      query["includeDetails"] = request.includeDetails;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertMetricGroups",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertMetricGroups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertMetricGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertMetricGroupsResponse({}));
  }

  /**
   * Queries the alert metric groups in CloudMonitor 2.0.
   * 
   * @param request - ListAlertMetricGroupsRequest
   * @returns ListAlertMetricGroupsResponse
   */
  async listAlertMetricGroups(request: $_model.ListAlertMetricGroupsRequest): Promise<$_model.ListAlertMetricGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertMetricGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of alert metrics for CloudMonitor 2.0.
   * 
   * @param request - ListAlertMetricsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertMetricsResponse
   */
  async listAlertMetricsWithOptions(request: $_model.ListAlertMetricsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertMetricsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertMetricId)) {
      query["alertMetricId"] = request.alertMetricId;
    }

    if (!$dara.isNull(request.group)) {
      query["group"] = request.group;
    }

    if (!$dara.isNull(request.includeDetails)) {
      query["includeDetails"] = request.includeDetails;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertMetrics",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertMetrics`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertMetricsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertMetricsResponse({}));
  }

  /**
   * Queries the list of alert metrics for CloudMonitor 2.0.
   * 
   * @param request - ListAlertMetricsRequest
   * @returns ListAlertMetricsResponse
   */
  async listAlertMetrics(request: $_model.ListAlertMetricsRequest): Promise<$_model.ListAlertMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertMetricsWithOptions(request, headers, runtime);
  }

  /**
   * Queries notification templates.
   * 
   * @param tmpReq - ListAlertNotifyTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertNotifyTemplatesResponse
   */
  async listAlertNotifyTemplatesWithOptions(tmpReq: $_model.ListAlertNotifyTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertNotifyTemplatesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertNotifyTemplatesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.alertNotifyTemplateIds)) {
      request.alertNotifyTemplateIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.alertNotifyTemplateIds, "alertNotifyTemplateIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertNotifyTemplateIdsShrink)) {
      query["alertNotifyTemplateIds"] = request.alertNotifyTemplateIdsShrink;
    }

    if (!$dara.isNull(request.alertNotifyTemplateName)) {
      query["alertNotifyTemplateName"] = request.alertNotifyTemplateName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.programLang)) {
      query["programLang"] = request.programLang;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertNotifyTemplates",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertNotifyTemplate`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertNotifyTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertNotifyTemplatesResponse({}));
  }

  /**
   * Queries notification templates.
   * 
   * @param request - ListAlertNotifyTemplatesRequest
   * @returns ListAlertNotifyTemplatesResponse
   */
  async listAlertNotifyTemplates(request: $_model.ListAlertNotifyTemplatesRequest): Promise<$_model.ListAlertNotifyTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertNotifyTemplatesWithOptions(request, headers, runtime);
  }

  /**
   * Queries alert robots.
   * 
   * @remarks
   * This operation queries the list of alert robots under the current account. Alert robots act as webhook receivers for alert notifications and support types such as DingTalk, DingTalk Cool App, Lark, Slack, and WeChat. You can filter the results by robot ID, name, type, and workspace.
   * 
   * @param tmpReq - ListAlertRobotsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertRobotsResponse
   */
  async listAlertRobotsWithOptions(tmpReq: $_model.ListAlertRobotsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertRobotsResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertRobotsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.robotIds)) {
      request.robotIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.robotIds, "robotIds", "json");
    }

    if (!$dara.isNull(tmpReq.types)) {
      request.typesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.types, "types", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.robotIdsShrink)) {
      query["robotIds"] = request.robotIdsShrink;
    }

    if (!$dara.isNull(request.typesShrink)) {
      query["types"] = request.typesShrink;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertRobots",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/robots`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertRobotsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertRobotsResponse({}));
  }

  /**
   * Queries alert robots.
   * 
   * @remarks
   * This operation queries the list of alert robots under the current account. Alert robots act as webhook receivers for alert notifications and support types such as DingTalk, DingTalk Cool App, Lark, Slack, and WeChat. You can filter the results by robot ID, name, type, and workspace.
   * 
   * @param request - ListAlertRobotsRequest
   * @returns ListAlertRobotsResponse
   */
  async listAlertRobots(request: $_model.ListAlertRobotsRequest): Promise<$_model.ListAlertRobotsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertRobotsWithOptions(request, headers, runtime);
  }

  /**
   * Queries alert rule templates.
   * 
   * @param tmpReq - ListAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertRuleTemplateResponse
   */
  async listAlertRuleTemplateWithOptions(tmpReq: $_model.ListAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertRuleTemplateResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertRuleTemplateShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertType)) {
      query["alertType"] = request.alertType;
    }

    if (!$dara.isNull(request.datasource)) {
      query["datasource"] = request.datasource;
    }

    if (!$dara.isNull(request.filterBody)) {
      query["filterBody"] = request.filterBody;
    }

    if (!$dara.isNull(request.isSystem)) {
      query["isSystem"] = request.isSystem;
    }

    if (!$dara.isNull(request.label)) {
      query["label"] = request.label;
    }

    if (!$dara.isNull(request.labels)) {
      query["labels"] = request.labels;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.productCategory)) {
      query["productCategory"] = request.productCategory;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.scenes)) {
      query["scenes"] = request.scenes;
    }

    if (!$dara.isNull(request.schemaVersion)) {
      query["schemaVersion"] = request.schemaVersion;
    }

    if (!$dara.isNull(request.subType)) {
      query["subType"] = request.subType;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.templateName)) {
      query["templateName"] = request.templateName;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertruleTemplate/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertRuleTemplateResponse({}));
  }

  /**
   * Queries alert rule templates.
   * 
   * @param request - ListAlertRuleTemplateRequest
   * @returns ListAlertRuleTemplateResponse
   */
  async listAlertRuleTemplate(request: $_model.ListAlertRuleTemplateRequest): Promise<$_model.ListAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Queries alert rule templates.
   * 
   * @param request - ListAlertRuleTemplatesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertRuleTemplatesResponse
   */
  async listAlertRuleTemplatesWithOptions(request: $_model.ListAlertRuleTemplatesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertRuleTemplatesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleTemplateId)) {
      query["alertRuleTemplateId"] = request.alertRuleTemplateId;
    }

    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.includeDetails)) {
      query["includeDetails"] = request.includeDetails;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertRuleTemplates",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplates`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertRuleTemplatesResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertRuleTemplatesResponse({}));
  }

  /**
   * Queries alert rule templates.
   * 
   * @param request - ListAlertRuleTemplatesRequest
   * @returns ListAlertRuleTemplatesResponse
   */
  async listAlertRuleTemplates(request: $_model.ListAlertRuleTemplatesRequest): Promise<$_model.ListAlertRuleTemplatesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertRuleTemplatesWithOptions(request, headers, runtime);
  }

  /**
   * Queries alert rules in CloudMonitor 2.0.
   * 
   * @param tmpReq - ListAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertRulesResponse
   */
  async listAlertRulesWithOptions(tmpReq: $_model.ListAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labelFilter)) {
      request.labelFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelFilter, "labelFilter", "json");
    }

    if (!$dara.isNull(tmpReq.notificationFilter)) {
      request.notificationFilterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.notificationFilter, "notificationFilter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleId)) {
      query["alertRuleId"] = request.alertRuleId;
    }

    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.datasourceType)) {
      query["datasourceType"] = request.datasourceType;
    }

    if (!$dara.isNull(request.displayNameKeyWord)) {
      query["displayNameKeyWord"] = request.displayNameKeyWord;
    }

    if (!$dara.isNull(request.enabled)) {
      query["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.labelFilterShrink)) {
      query["labelFilter"] = request.labelFilterShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.notificationFilterShrink)) {
      query["notificationFilter"] = request.notificationFilterShrink;
    }

    if (!$dara.isNull(request.notifyStrategyId)) {
      query["notifyStrategyId"] = request.notifyStrategyId;
    }

    if (!$dara.isNull(request.observeResourceGlobalScope)) {
      query["observeResourceGlobalScope"] = request.observeResourceGlobalScope;
    }

    if (!$dara.isNull(request.observeResourceInstanceId)) {
      query["observeResourceInstanceId"] = request.observeResourceInstanceId;
    }

    if (!$dara.isNull(request.observeResourceType)) {
      query["observeResourceType"] = request.observeResourceType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    if (!$dara.isNull(request.severityLevels)) {
      query["severityLevels"] = request.severityLevels;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertRulesResponse({}));
  }

  /**
   * Queries alert rules in CloudMonitor 2.0.
   * 
   * @param request - ListAlertRulesRequest
   * @returns ListAlertRulesResponse
   */
  async listAlertRules(request: $_model.ListAlertRulesRequest): Promise<$_model.ListAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Queries webhooks.
   * 
   * @param tmpReq - ListAlertWebhooksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertWebhooksResponse
   */
  async listAlertWebhooksWithOptions(tmpReq: $_model.ListAlertWebhooksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertWebhooksResponse> {
    tmpReq.validate();
    let request = new $_model.ListAlertWebhooksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.webhookIds)) {
      request.webhookIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.webhookIds, "webhookIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.webhookIdsShrink)) {
      query["webhookIds"] = request.webhookIdsShrink;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertWebhooks",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/webhooks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertWebhooksResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertWebhooksResponse({}));
  }

  /**
   * Queries webhooks.
   * 
   * @param request - ListAlertWebhooksRequest
   * @returns ListAlertWebhooksResponse
   */
  async listAlertWebhooks(request: $_model.ListAlertWebhooksRequest): Promise<$_model.ListAlertWebhooksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAlertWebhooksWithOptions(request, headers, runtime);
  }

  /**
   * Lists the artifacts of a specified digital worker.
   * 
   * @param request - ListArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListArtifactsResponse
   */
  async listArtifactsWithOptions(name: string, request: $_model.ListArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.artifactPath)) {
      query["artifactPath"] = request.artifactPath;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListArtifacts",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListArtifactsResponse({}));
  }

  /**
   * Lists the artifacts of a specified digital worker.
   * 
   * @param request - ListArtifactsRequest
   * @returns ListArtifactsResponse
   */
  async listArtifacts(name: string, request: $_model.ListArtifactsRequest): Promise<$_model.ListArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listArtifactsWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries the regions supported by synthetic monitoring.
   * 
   * @param request - ListAvailableRegionsForSyntheticsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAvailableRegionsForSyntheticsResponse
   */
  async listAvailableRegionsForSyntheticsWithOptions(request: $_model.ListAvailableRegionsForSyntheticsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAvailableRegionsForSyntheticsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.relatedService)) {
      query["relatedService"] = request.relatedService;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAvailableRegionsForSynthetics",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/synthetics/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAvailableRegionsForSyntheticsResponse>(await this.callApi(params, req, runtime), new $_model.ListAvailableRegionsForSyntheticsResponse({}));
  }

  /**
   * Queries the regions supported by synthetic monitoring.
   * 
   * @param request - ListAvailableRegionsForSyntheticsRequest
   * @returns ListAvailableRegionsForSyntheticsResponse
   */
  async listAvailableRegionsForSynthetics(request: $_model.ListAvailableRegionsForSyntheticsRequest): Promise<$_model.ListAvailableRegionsForSyntheticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAvailableRegionsForSyntheticsWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of business links.
   * 
   * @param request - ListBizTracesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListBizTracesResponse
   */
  async listBizTracesWithOptions(request: $_model.ListBizTracesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListBizTracesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListBizTraces",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/bizTraces`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListBizTracesResponse>(await this.callApi(params, req, runtime), new $_model.ListBizTracesResponse({}));
  }

  /**
   * Queries a list of business links.
   * 
   * @param request - ListBizTracesRequest
   * @returns ListBizTracesResponse
   */
  async listBizTraces(request: $_model.ListBizTracesRequest): Promise<$_model.ListBizTracesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listBizTracesWithOptions(request, headers, runtime);
  }

  /**
   * Queries contact groups.
   * 
   * @remarks
   * This topic provides an example of creating an alert contact group named `ECS_Group`.
   * 
   * @param tmpReq - ListContactGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListContactGroupsResponse
   */
  async listContactGroupsWithOptions(tmpReq: $_model.ListContactGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListContactGroupsResponse> {
    tmpReq.validate();
    let request = new $_model.ListContactGroupsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contactGroupIds)) {
      request.contactGroupIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contactGroupIds, "contactGroupIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactGroupIdsShrink)) {
      query["contactGroupIds"] = request.contactGroupIdsShrink;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListContactGroups",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contactGroups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListContactGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListContactGroupsResponse({}));
  }

  /**
   * Queries contact groups.
   * 
   * @remarks
   * This topic provides an example of creating an alert contact group named `ECS_Group`.
   * 
   * @param request - ListContactGroupsRequest
   * @returns ListContactGroupsResponse
   */
  async listContactGroups(request: $_model.ListContactGroupsRequest): Promise<$_model.ListContactGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listContactGroupsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the alert contacts.
   * 
   * @remarks
   * This topic provides an example of creating the alert contact group `ECS_Group`.
   * 
   * @param tmpReq - ListContactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListContactsResponse
   */
  async listContactsWithOptions(tmpReq: $_model.ListContactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListContactsResponse> {
    tmpReq.validate();
    let request = new $_model.ListContactsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.contactIds)) {
      request.contactIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.contactIds, "contactIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactIdsShrink)) {
      query["contactIds"] = request.contactIdsShrink;
    }

    if (!$dara.isNull(request.email)) {
      query["email"] = request.email;
    }

    if (!$dara.isNull(request.groupId)) {
      query["groupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.phone)) {
      query["phone"] = request.phone;
    }

    if (!$dara.isNull(request.queryUngroupedContacts)) {
      query["queryUngroupedContacts"] = request.queryUngroupedContacts;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListContacts",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contact`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListContactsResponse>(await this.callApi(params, req, runtime), new $_model.ListContactsResponse({}));
  }

  /**
   * Queries the alert contacts.
   * 
   * @remarks
   * This topic provides an example of creating the alert contact group `ECS_Group`.
   * 
   * @param request - ListContactsRequest
   * @returns ListContactsResponse
   */
  async listContacts(request: $_model.ListContactsRequest): Promise<$_model.ListContactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listContactsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves a list of API keys.
   * 
   * @remarks
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。 再通过 ListContextStores 查询上下文库，或通过 CreateContextStore 创建上下文库，使用实际的 workspace 和 contextStoreName 查询其 API Key。
   * 
   * @param request - ListContextStoreAPIKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListContextStoreAPIKeysResponse
   */
  async listContextStoreAPIKeysWithOptions(workspace: string, contextStoreName: string, request: $_model.ListContextStoreAPIKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListContextStoreAPIKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListContextStoreAPIKeys",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/apikey`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListContextStoreAPIKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListContextStoreAPIKeysResponse({}));
  }

  /**
   * Retrieves a list of API keys.
   * 
   * @remarks
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。 再通过 ListContextStores 查询上下文库，或通过 CreateContextStore 创建上下文库，使用实际的 workspace 和 contextStoreName 查询其 API Key。
   * 
   * @param request - ListContextStoreAPIKeysRequest
   * @returns ListContextStoreAPIKeysResponse
   */
  async listContextStoreAPIKeys(workspace: string, contextStoreName: string, request: $_model.ListContextStoreAPIKeysRequest): Promise<$_model.ListContextStoreAPIKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listContextStoreAPIKeysWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Queries the list of context stores.
   * 
   * @remarks
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。
   * 
   * @param request - ListContextStoresRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListContextStoresResponse
   */
  async listContextStoresWithOptions(workspace: string, request: $_model.ListContextStoresRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListContextStoresResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contextStoreName)) {
      query["contextStoreName"] = request.contextStoreName;
    }

    if (!$dara.isNull(request.contextType)) {
      query["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListContextStores",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListContextStoresResponse>(await this.callApi(params, req, runtime), new $_model.ListContextStoresResponse({}));
  }

  /**
   * Queries the list of context stores.
   * 
   * @remarks
   * 调用前请先通过 ListWorkspaces 查询已有工作空间，或通过 PutWorkspace 创建工作空间。
   * 
   * @param request - ListContextStoresRequest
   * @returns ListContextStoresResponse
   */
  async listContextStores(workspace: string, request: $_model.ListContextStoresRequest): Promise<$_model.ListContextStoresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listContextStoresWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Lists the most recent raw events reported by users.
   * 
   * @param request - ListCustomRawEventTopNRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomRawEventTopNResponse
   */
  async listCustomRawEventTopNWithOptions(enqueueId: string, request: $_model.ListCustomRawEventTopNRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomRawEventTopNResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomRawEventTopN",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/enqueue/${$dara.URL.percentEncode(enqueueId)}/topn`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomRawEventTopNResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomRawEventTopNResponse({}));
  }

  /**
   * Lists the most recent raw events reported by users.
   * 
   * @param request - ListCustomRawEventTopNRequest
   * @returns ListCustomRawEventTopNResponse
   */
  async listCustomRawEventTopN(enqueueId: string, request: $_model.ListCustomRawEventTopNRequest): Promise<$_model.ListCustomRawEventTopNResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listCustomRawEventTopNWithOptions(enqueueId, request, headers, runtime);
  }

  /**
   * Queries the list of data pipelines.
   * 
   * @remarks
   * Queries data pipelines in a specified workspace by using paging.
   * 
   * @param request - ListDataPipelinesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDataPipelinesResponse
   */
  async listDataPipelinesWithOptions(workspace: string, request: $_model.ListDataPipelinesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDataPipelinesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDataPipelines",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/datapipeline`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDataPipelinesResponse>(await this.callApi(params, req, runtime), new $_model.ListDataPipelinesResponse({}));
  }

  /**
   * Queries the list of data pipelines.
   * 
   * @remarks
   * Queries data pipelines in a specified workspace by using paging.
   * 
   * @param request - ListDataPipelinesRequest
   * @returns ListDataPipelinesResponse
   */
  async listDataPipelines(workspace: string, request: $_model.ListDataPipelinesRequest): Promise<$_model.ListDataPipelinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDataPipelinesWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Lists datasets.
   * 
   * @param request - ListDatasetsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDatasetsResponse
   */
  async listDatasetsWithOptions(workspace: string, request: $_model.ListDatasetsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDatasetsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.datasetName)) {
      query["datasetName"] = request.datasetName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDatasets",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/dataset`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDatasetsResponse>(await this.callApi(params, req, runtime), new $_model.ListDatasetsResponse({}));
  }

  /**
   * Lists datasets.
   * 
   * @param request - ListDatasetsRequest
   * @returns ListDatasetsResponse
   */
  async listDatasets(workspace: string, request: $_model.ListDatasetsRequest): Promise<$_model.ListDatasetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDatasetsWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Retrieves a list of data delivery tasks.
   * 
   * @param tmpReq - ListDeliveryTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDeliveryTasksResponse
   */
  async listDeliveryTasksWithOptions(tmpReq: $_model.ListDeliveryTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDeliveryTasksResponse> {
    tmpReq.validate();
    let request = new $_model.ListDeliveryTasksShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyWords)) {
      query["keyWords"] = request.keyWords;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDeliveryTasks",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/delivery-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDeliveryTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListDeliveryTasksResponse({}));
  }

  /**
   * Retrieves a list of data delivery tasks.
   * 
   * @param request - ListDeliveryTasksRequest
   * @returns ListDeliveryTasksResponse
   */
  async listDeliveryTasks(request: $_model.ListDeliveryTasksRequest): Promise<$_model.ListDeliveryTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDeliveryTasksWithOptions(request, headers, runtime);
  }

  /**
   * Lists the skill versions.
   * 
   * @remarks
   * Lists historical skill versions.
   * 
   * @param request - ListDigitalEmployeeSkillVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDigitalEmployeeSkillVersionsResponse
   */
  async listDigitalEmployeeSkillVersionsWithOptions(name: string, skillName: string, request: $_model.ListDigitalEmployeeSkillVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDigitalEmployeeSkillVersionsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDigitalEmployeeSkillVersions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}/versions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDigitalEmployeeSkillVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListDigitalEmployeeSkillVersionsResponse({}));
  }

  /**
   * Lists the skill versions.
   * 
   * @remarks
   * Lists historical skill versions.
   * 
   * @param request - ListDigitalEmployeeSkillVersionsRequest
   * @returns ListDigitalEmployeeSkillVersionsResponse
   */
  async listDigitalEmployeeSkillVersions(name: string, skillName: string, request: $_model.ListDigitalEmployeeSkillVersionsRequest): Promise<$_model.ListDigitalEmployeeSkillVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDigitalEmployeeSkillVersionsWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Lists skills.
   * 
   * @remarks
   * Lists skills.
   * 
   * @param request - ListDigitalEmployeeSkillsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDigitalEmployeeSkillsResponse
   */
  async listDigitalEmployeeSkillsWithOptions(name: string, request: $_model.ListDigitalEmployeeSkillsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDigitalEmployeeSkillsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.skillName)) {
      query["skillName"] = request.skillName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDigitalEmployeeSkills",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skills`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDigitalEmployeeSkillsResponse>(await this.callApi(params, req, runtime), new $_model.ListDigitalEmployeeSkillsResponse({}));
  }

  /**
   * Lists skills.
   * 
   * @remarks
   * Lists skills.
   * 
   * @param request - ListDigitalEmployeeSkillsRequest
   * @returns ListDigitalEmployeeSkillsResponse
   */
  async listDigitalEmployeeSkills(name: string, request: $_model.ListDigitalEmployeeSkillsRequest): Promise<$_model.ListDigitalEmployeeSkillsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDigitalEmployeeSkillsWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists digital employees.
   * 
   * @remarks
   * Lists digital employees.
   * 
   * @param tmpReq - ListDigitalEmployeesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDigitalEmployeesResponse
   */
  async listDigitalEmployeesWithOptions(tmpReq: $_model.ListDigitalEmployeesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDigitalEmployeesResponse> {
    tmpReq.validate();
    let request = new $_model.ListDigitalEmployeesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.displayName)) {
      query["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.employeeType)) {
      query["employeeType"] = request.employeeType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDigitalEmployees",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digital-employee`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDigitalEmployeesResponse>(await this.callApi(params, req, runtime), new $_model.ListDigitalEmployeesResponse({}));
  }

  /**
   * Lists digital employees.
   * 
   * @remarks
   * Lists digital employees.
   * 
   * @param request - ListDigitalEmployeesRequest
   * @returns ListDigitalEmployeesResponse
   */
  async listDigitalEmployees(request: $_model.ListDigitalEmployeesRequest): Promise<$_model.ListDigitalEmployeesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDigitalEmployeesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query of endpoint connectors in a workspace with paging enabled, and supports filtering by connector type and name.
   * 
   * @param request - ListEndpointConnectorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEndpointConnectorsResponse
   */
  async listEndpointConnectorsWithOptions(request: $_model.ListEndpointConnectorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEndpointConnectorsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEndpointConnectors",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/v1/endpoint-connectors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEndpointConnectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListEndpointConnectorsResponse({}));
  }

  /**
   * Performs a paged query of endpoint connectors in a workspace with paging enabled, and supports filtering by connector type and name.
   * 
   * @param request - ListEndpointConnectorsRequest
   * @returns ListEndpointConnectorsResponse
   */
  async listEndpointConnectors(request: $_model.ListEndpointConnectorsRequest): Promise<$_model.ListEndpointConnectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEndpointConnectorsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query for the alert escalation policies in a specified workspace. Supports filtering by policy name, policy ID, and enabling status.
   * 
   * @param request - ListEscalationPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEscalationPoliciesResponse
   */
  async listEscalationPoliciesWithOptions(request: $_model.ListEscalationPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEscalationPoliciesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEscalationPolicies",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEscalationPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListEscalationPoliciesResponse({}));
  }

  /**
   * Performs a paging query for the alert escalation policies in a specified workspace. Supports filtering by policy name, policy ID, and enabling status.
   * 
   * @param request - ListEscalationPoliciesRequest
   * @returns ListEscalationPoliciesResponse
   */
  async listEscalationPolicies(request: $_model.ListEscalationPoliciesRequest): Promise<$_model.ListEscalationPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEscalationPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paging query of evaluation tasks and returns the task list and paging information.
   * 
   * @param request - ListEvaluationTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEvaluationTasksResponse
   */
  async listEvaluationTasksWithOptions(request: $_model.ListEvaluationTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEvaluationTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.dataType)) {
      query["dataType"] = request.dataType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.tags)) {
      query["tags"] = request.tags;
    }

    if (!$dara.isNull(request.taskMode)) {
      query["taskMode"] = request.taskMode;
    }

    if (!$dara.isNull(request.taskName)) {
      query["taskName"] = request.taskName;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEvaluationTasks",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEvaluationTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListEvaluationTasksResponse({}));
  }

  /**
   * Performs a paging query of evaluation tasks and returns the task list and paging information.
   * 
   * @param request - ListEvaluationTasksRequest
   * @returns ListEvaluationTasksResponse
   */
  async listEvaluationTasks(request: $_model.ListEvaluationTasksRequest): Promise<$_model.ListEvaluationTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEvaluationTasksWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of event tag cache keys.
   * 
   * @param request - ListEventLabelCacheKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEventLabelCacheKeysResponse
   */
  async listEventLabelCacheKeysWithOptions(request: $_model.ListEventLabelCacheKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEventLabelCacheKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.key)) {
      query["key"] = request.key;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEventLabelCacheKeys",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/label/keys`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEventLabelCacheKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListEventLabelCacheKeysResponse({}));
  }

  /**
   * Queries the list of event tag cache keys.
   * 
   * @param request - ListEventLabelCacheKeysRequest
   * @returns ListEventLabelCacheKeysResponse
   */
  async listEventLabelCacheKeys(request: $_model.ListEventLabelCacheKeysRequest): Promise<$_model.ListEventLabelCacheKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEventLabelCacheKeysWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of cached event tag values.
   * 
   * @param request - ListEventLabelCacheValuesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEventLabelCacheValuesResponse
   */
  async listEventLabelCacheValuesWithOptions(request: $_model.ListEventLabelCacheValuesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEventLabelCacheValuesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.key)) {
      query["key"] = request.key;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.value)) {
      query["value"] = request.value;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEventLabelCacheValues",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/label/values`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEventLabelCacheValuesResponse>(await this.callApi(params, req, runtime), new $_model.ListEventLabelCacheValuesResponse({}));
  }

  /**
   * Queries a list of cached event tag values.
   * 
   * @param request - ListEventLabelCacheValuesRequest
   * @returns ListEventLabelCacheValuesResponse
   */
  async listEventLabelCacheValues(request: $_model.ListEventLabelCacheValuesRequest): Promise<$_model.ListEventLabelCacheValuesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEventLabelCacheValuesWithOptions(request, headers, runtime);
  }

  /**
   * Queries event metadata cache keys and groups them by label (`label`), annotation (`annotation`), and resource tag (`resourceTag`). The number of keys returned for each group is limited by maxResults.
   * 
   * @remarks
   * Returns lists of keys for all field types (label, annotation, and resource.tag) at once, grouped by type. This operation is suitable for loading all autocomplete options on the frontend.
   * 
   * @param request - ListEventMetaCacheAllKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEventMetaCacheAllKeysResponse
   */
  async listEventMetaCacheAllKeysWithOptions(request: $_model.ListEventMetaCacheAllKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEventMetaCacheAllKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEventMetaCacheAllKeys",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/eventMetaCacheAllKeys`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEventMetaCacheAllKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListEventMetaCacheAllKeysResponse({}));
  }

  /**
   * Queries event metadata cache keys and groups them by label (`label`), annotation (`annotation`), and resource tag (`resourceTag`). The number of keys returned for each group is limited by maxResults.
   * 
   * @remarks
   * Returns lists of keys for all field types (label, annotation, and resource.tag) at once, grouped by type. This operation is suitable for loading all autocomplete options on the frontend.
   * 
   * @param request - ListEventMetaCacheAllKeysRequest
   * @returns ListEventMetaCacheAllKeysResponse
   */
  async listEventMetaCacheAllKeys(request: $_model.ListEventMetaCacheAllKeysRequest): Promise<$_model.ListEventMetaCacheAllKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEventMetaCacheAllKeysWithOptions(request, headers, runtime);
  }

  /**
   * Queries the key names in the event metadata cache by field type. Supports filtering by workspace, fuzzy matching by keyword, and pagination.
   * 
   * @remarks
   * Queries the list of keys for user event metadata by field type (label, annotation, or resource.tag), with support for pagination and fuzzy search.
   * 
   * @param request - ListEventMetaCacheKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEventMetaCacheKeysResponse
   */
  async listEventMetaCacheKeysWithOptions(request: $_model.ListEventMetaCacheKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEventMetaCacheKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fieldType)) {
      query["fieldType"] = request.fieldType;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEventMetaCacheKeys",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/eventMetaCacheKey`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEventMetaCacheKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListEventMetaCacheKeysResponse({}));
  }

  /**
   * Queries the key names in the event metadata cache by field type. Supports filtering by workspace, fuzzy matching by keyword, and pagination.
   * 
   * @remarks
   * Queries the list of keys for user event metadata by field type (label, annotation, or resource.tag), with support for pagination and fuzzy search.
   * 
   * @param request - ListEventMetaCacheKeysRequest
   * @returns ListEventMetaCacheKeysResponse
   */
  async listEventMetaCacheKeys(request: $_model.ListEventMetaCacheKeysRequest): Promise<$_model.ListEventMetaCacheKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEventMetaCacheKeysWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of values in the event metadata cache by field type and key name, supporting pagination and fuzzy search.
   * 
   * @remarks
   * Queries a list of values for a specified key in user event metadata by field type and key. Pagination and fuzzy search are supported.
   * 
   * @param request - ListEventMetaCacheValuesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListEventMetaCacheValuesResponse
   */
  async listEventMetaCacheValuesWithOptions(request: $_model.ListEventMetaCacheValuesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListEventMetaCacheValuesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fieldType)) {
      query["fieldType"] = request.fieldType;
    }

    if (!$dara.isNull(request.key)) {
      query["key"] = request.key;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListEventMetaCacheValues",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/eventMetaCacheValue`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListEventMetaCacheValuesResponse>(await this.callApi(params, req, runtime), new $_model.ListEventMetaCacheValuesResponse({}));
  }

  /**
   * Queries a list of values in the event metadata cache by field type and key name, supporting pagination and fuzzy search.
   * 
   * @remarks
   * Queries a list of values for a specified key in user event metadata by field type and key. Pagination and fuzzy search are supported.
   * 
   * @param request - ListEventMetaCacheValuesRequest
   * @returns ListEventMetaCacheValuesResponse
   */
  async listEventMetaCacheValues(request: $_model.ListEventMetaCacheValuesRequest): Promise<$_model.ListEventMetaCacheValuesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listEventMetaCacheValuesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of incident events.
   * 
   * @remarks
   * Queries the list of events associated with a specified incident.
   * 
   * @param request - ListIncidentEventsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentEventsResponse
   */
  async listIncidentEventsWithOptions(request: $_model.ListIncidentEventsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentEventsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.arrayIndex)) {
      query["arrayIndex"] = request.arrayIndex;
    }

    if (!$dara.isNull(request.dimension)) {
      query["dimension"] = request.dimension;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["groupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.incidentUuid)) {
      query["incidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.labels)) {
      query["labels"] = request.labels;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceDomain)) {
      query["resourceDomain"] = request.resourceDomain;
    }

    if (!$dara.isNull(request.resourceEntityId)) {
      query["resourceEntityId"] = request.resourceEntityId;
    }

    if (!$dara.isNull(request.resourceEntityType)) {
      query["resourceEntityType"] = request.resourceEntityType;
    }

    if (!$dara.isNull(request.resourceProps)) {
      query["resourceProps"] = request.resourceProps;
    }

    if (!$dara.isNull(request.resourceTags)) {
      query["resourceTags"] = request.resourceTags;
    }

    if (!$dara.isNull(request.severity)) {
      query["severity"] = request.severity;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.textIndex)) {
      query["textIndex"] = request.textIndex;
    }

    if (!$dara.isNull(request.title)) {
      query["title"] = request.title;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentEvents",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/incident/event`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentEventsResponse({}));
  }

  /**
   * Queries the list of incident events.
   * 
   * @remarks
   * Queries the list of events associated with a specified incident.
   * 
   * @param request - ListIncidentEventsRequest
   * @returns ListIncidentEventsResponse
   */
  async listIncidentEvents(request: $_model.ListIncidentEventsRequest): Promise<$_model.ListIncidentEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIncidentEventsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the timeline of a specified incident.
   * 
   * @remarks
   * Queries the timeline of a specified incident. If no time range is specified, the last 30 days are queried by default.
   * 
   * @param request - ListIncidentTimelinesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentTimelinesResponse
   */
  async listIncidentTimelinesWithOptions(request: $_model.ListIncidentTimelinesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentTimelinesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.changeType)) {
      query["changeType"] = request.changeType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.incidentUuid)) {
      query["incidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.operator)) {
      query["operator"] = request.operator;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.title)) {
      query["title"] = request.title;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidentTimelines",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/incident/timeline`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentTimelinesResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentTimelinesResponse({}));
  }

  /**
   * Queries the timeline of a specified incident.
   * 
   * @remarks
   * Queries the timeline of a specified incident. If no time range is specified, the last 30 days are queried by default.
   * 
   * @param request - ListIncidentTimelinesRequest
   * @returns ListIncidentTimelinesResponse
   */
  async listIncidentTimelines(request: $_model.ListIncidentTimelinesRequest): Promise<$_model.ListIncidentTimelinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIncidentTimelinesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of incidents.
   * 
   * @remarks
   * Queries the list of incidents.
   * 
   * @param request - ListIncidentsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIncidentsResponse
   */
  async listIncidentsWithOptions(request: $_model.ListIncidentsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIncidentsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.arrayIndex)) {
      query["arrayIndex"] = request.arrayIndex;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.operator)) {
      query["operator"] = request.operator;
    }

    if (!$dara.isNull(request.owner)) {
      query["owner"] = request.owner;
    }

    if (!$dara.isNull(request.participant)) {
      query["participant"] = request.participant;
    }

    if (!$dara.isNull(request.planId)) {
      query["planId"] = request.planId;
    }

    if (!$dara.isNull(request.relatedIncidentUuid)) {
      query["relatedIncidentUuid"] = request.relatedIncidentUuid;
    }

    if (!$dara.isNull(request.resourceDomain)) {
      query["resourceDomain"] = request.resourceDomain;
    }

    if (!$dara.isNull(request.resourceEntityId)) {
      query["resourceEntityId"] = request.resourceEntityId;
    }

    if (!$dara.isNull(request.resourceEntityType)) {
      query["resourceEntityType"] = request.resourceEntityType;
    }

    if (!$dara.isNull(request.resourceProps)) {
      query["resourceProps"] = request.resourceProps;
    }

    if (!$dara.isNull(request.resourceTags)) {
      query["resourceTags"] = request.resourceTags;
    }

    if (!$dara.isNull(request.rootCauseCategory)) {
      query["rootCauseCategory"] = request.rootCauseCategory;
    }

    if (!$dara.isNull(request.severity)) {
      query["severity"] = request.severity;
    }

    if (!$dara.isNull(request.solution)) {
      query["solution"] = request.solution;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.state)) {
      query["state"] = request.state;
    }

    if (!$dara.isNull(request.tags)) {
      query["tags"] = request.tags;
    }

    if (!$dara.isNull(request.textIndex)) {
      query["textIndex"] = request.textIndex;
    }

    if (!$dara.isNull(request.title)) {
      query["title"] = request.title;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIncidents",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/incident`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIncidentsResponse>(await this.callApi(params, req, runtime), new $_model.ListIncidentsResponse({}));
  }

  /**
   * Queries the list of incidents.
   * 
   * @remarks
   * Queries the list of incidents.
   * 
   * @param request - ListIncidentsRequest
   * @returns ListIncidentsResponse
   */
  async listIncidents(request: $_model.ListIncidentsRequest): Promise<$_model.ListIncidentsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIncidentsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of integration center policies.
   * 
   * @remarks
   * Queries the list of integrations.
   * 
   * @param tmpReq - ListIntegrationPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPoliciesResponse
   */
  async listIntegrationPoliciesWithOptions(tmpReq: $_model.ListIntegrationPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPoliciesResponse> {
    tmpReq.validate();
    let request = new $_model.ListIntegrationPoliciesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonName)) {
      query["addonName"] = request.addonName;
    }

    if (!$dara.isNull(request.bindResourceId)) {
      query["bindResourceId"] = request.bindResourceId;
    }

    if (!$dara.isNull(request.entityGroupIds)) {
      query["entityGroupIds"] = request.entityGroupIds;
    }

    if (!$dara.isNull(request.filterRegionIds)) {
      query["filterRegionIds"] = request.filterRegionIds;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.policyId)) {
      query["policyId"] = request.policyId;
    }

    if (!$dara.isNull(request.policyName)) {
      query["policyName"] = request.policyName;
    }

    if (!$dara.isNull(request.policyType)) {
      query["policyType"] = request.policyType;
    }

    if (!$dara.isNull(request.prometheusInstanceId)) {
      query["prometheusInstanceId"] = request.prometheusInstanceId;
    }

    if (!$dara.isNull(request.query)) {
      query["query"] = request.query;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicies",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPoliciesResponse({}));
  }

  /**
   * Queries the list of integration center policies.
   * 
   * @remarks
   * Queries the list of integrations.
   * 
   * @param request - ListIntegrationPoliciesRequest
   * @returns ListIntegrationPoliciesResponse
   */
  async listIntegrationPolicies(request: $_model.ListIntegrationPoliciesRequest): Promise<$_model.ListIntegrationPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of add-ons installed for the current policy.
   * 
   * @remarks
   * Retrieves the list of add-ons installed for the current policy.
   * 
   * @param request - ListIntegrationPolicyAddonsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyAddonsResponse
   */
  async listIntegrationPolicyAddonsWithOptions(policyId: string, request: $_model.ListIntegrationPolicyAddonsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyAddonsResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyAddons",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/addons`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyAddonsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyAddonsResponse({}));
  }

  /**
   * Retrieves the list of add-ons installed for the current policy.
   * 
   * @remarks
   * Retrieves the list of add-ons installed for the current policy.
   * 
   * @param request - ListIntegrationPolicyAddonsRequest
   * @returns ListIntegrationPolicyAddonsResponse
   */
  async listIntegrationPolicyAddons(policyId: string, request: $_model.ListIntegrationPolicyAddonsRequest): Promise<$_model.ListIntegrationPolicyAddonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyAddonsWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Queries the collection tasks of a collector. If a collection task name is specified, queries the collection targets of the task.
   * 
   * @param tmpReq - ListIntegrationPolicyCollectorJobTargetsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyCollectorJobTargetsResponse
   */
  async listIntegrationPolicyCollectorJobTargetsWithOptions(tmpReq: $_model.ListIntegrationPolicyCollectorJobTargetsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyCollectorJobTargetsResponse> {
    tmpReq.validate();
    let request = new $_model.ListIntegrationPolicyCollectorJobTargetsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labels)) {
      request.labelsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labels, "labels", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bindResourceId)) {
      query["bindResourceId"] = request.bindResourceId;
    }

    if (!$dara.isNull(request.collectorName)) {
      query["collectorName"] = request.collectorName;
    }

    if (!$dara.isNull(request.collectorReleaseName)) {
      query["collectorReleaseName"] = request.collectorReleaseName;
    }

    if (!$dara.isNull(request.integrationPolicyId)) {
      query["integrationPolicyId"] = request.integrationPolicyId;
    }

    if (!$dara.isNull(request.jobName)) {
      query["jobName"] = request.jobName;
    }

    if (!$dara.isNull(request.jobNameFilter)) {
      query["jobNameFilter"] = request.jobNameFilter;
    }

    if (!$dara.isNull(request.labelsShrink)) {
      query["labels"] = request.labelsShrink;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.state)) {
      query["state"] = request.state;
    }

    if (!$dara.isNull(request.targetIp)) {
      query["targetIp"] = request.targetIp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyCollectorJobTargets",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/collector/job-targets`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyCollectorJobTargetsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyCollectorJobTargetsResponse({}));
  }

  /**
   * Queries the collection tasks of a collector. If a collection task name is specified, queries the collection targets of the task.
   * 
   * @param request - ListIntegrationPolicyCollectorJobTargetsRequest
   * @returns ListIntegrationPolicyCollectorJobTargetsResponse
   */
  async listIntegrationPolicyCollectorJobTargets(request: $_model.ListIntegrationPolicyCollectorJobTargetsRequest): Promise<$_model.ListIntegrationPolicyCollectorJobTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyCollectorJobTargetsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the collector information of an Access Center policy.
   * 
   * @param request - ListIntegrationPolicyCollectorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyCollectorsResponse
   */
  async listIntegrationPolicyCollectorsWithOptions(policyId: string, request: $_model.ListIntegrationPolicyCollectorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyCollectorsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonReleaseName)) {
      query["addonReleaseName"] = request.addonReleaseName;
    }

    if (!$dara.isNull(request.collectorType)) {
      query["collectorType"] = request.collectorType;
    }

    if (!$dara.isNull(request.language)) {
      query["language"] = request.language;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyCollectors",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/collectors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyCollectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyCollectorsResponse({}));
  }

  /**
   * Retrieves the collector information of an Access Center policy.
   * 
   * @param request - ListIntegrationPolicyCollectorsRequest
   * @returns ListIntegrationPolicyCollectorsResponse
   */
  async listIntegrationPolicyCollectors(policyId: string, request: $_model.ListIntegrationPolicyCollectorsRequest): Promise<$_model.ListIntegrationPolicyCollectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyCollectorsWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Retrieves the custom service discovery rules for an integration center policy.
   * 
   * @param request - ListIntegrationPolicyCustomScrapeJobRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyCustomScrapeJobRulesResponse
   */
  async listIntegrationPolicyCustomScrapeJobRulesWithOptions(policyId: string, request: $_model.ListIntegrationPolicyCustomScrapeJobRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyCustomScrapeJobRulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonReleaseName)) {
      query["addonReleaseName"] = request.addonReleaseName;
    }

    if (!$dara.isNull(request.collectorReleaseName)) {
      query["collectorReleaseName"] = request.collectorReleaseName;
    }

    if (!$dara.isNull(request.encryptYaml)) {
      query["encryptYaml"] = request.encryptYaml;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyCustomScrapeJobRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/custom-scrape-job-rules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyCustomScrapeJobRulesResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyCustomScrapeJobRulesResponse({}));
  }

  /**
   * Retrieves the custom service discovery rules for an integration center policy.
   * 
   * @param request - ListIntegrationPolicyCustomScrapeJobRulesRequest
   * @returns ListIntegrationPolicyCustomScrapeJobRulesResponse
   */
  async listIntegrationPolicyCustomScrapeJobRules(policyId: string, request: $_model.ListIntegrationPolicyCustomScrapeJobRulesRequest): Promise<$_model.ListIntegrationPolicyCustomScrapeJobRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyCustomScrapeJobRulesWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Queries the list of dashboards.
   * 
   * @remarks
   * This topic provides an example of querying the alert template list. The response shows that the list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - ListIntegrationPolicyDashboardsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyDashboardsResponse
   */
  async listIntegrationPolicyDashboardsWithOptions(policyId: string, request: $_model.ListIntegrationPolicyDashboardsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyDashboardsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonName)) {
      query["addonName"] = request.addonName;
    }

    if (!$dara.isNull(request.language)) {
      query["language"] = request.language;
    }

    if (!$dara.isNull(request.scene)) {
      query["scene"] = request.scene;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyDashboards",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/dashboards`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyDashboardsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyDashboardsResponse({}));
  }

  /**
   * Queries the list of dashboards.
   * 
   * @remarks
   * This topic provides an example of querying the alert template list. The response shows that the list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - ListIntegrationPolicyDashboardsRequest
   * @returns ListIntegrationPolicyDashboardsResponse
   */
  async listIntegrationPolicyDashboards(policyId: string, request: $_model.ListIntegrationPolicyDashboardsRequest): Promise<$_model.ListIntegrationPolicyDashboardsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyDashboardsWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Retrieves the PodMonitor resources of an Integration Center policy.
   * 
   * @remarks
   * This topic provides an example of querying alert templates. The response indicates that the alert template list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - ListIntegrationPolicyPodMonitorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyPodMonitorsResponse
   */
  async listIntegrationPolicyPodMonitorsWithOptions(policyId: string, request: $_model.ListIntegrationPolicyPodMonitorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyPodMonitorsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonReleaseName)) {
      query["addonReleaseName"] = request.addonReleaseName;
    }

    if (!$dara.isNull(request.collectorReleaseName)) {
      query["collectorReleaseName"] = request.collectorReleaseName;
    }

    if (!$dara.isNull(request.encryptYaml)) {
      query["encryptYaml"] = request.encryptYaml;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyPodMonitors",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/pod-monitors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyPodMonitorsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyPodMonitorsResponse({}));
  }

  /**
   * Retrieves the PodMonitor resources of an Integration Center policy.
   * 
   * @remarks
   * This topic provides an example of querying alert templates. The response indicates that the alert template list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - ListIntegrationPolicyPodMonitorsRequest
   * @returns ListIntegrationPolicyPodMonitorsResponse
   */
  async listIntegrationPolicyPodMonitors(policyId: string, request: $_model.ListIntegrationPolicyPodMonitorsRequest): Promise<$_model.ListIntegrationPolicyPodMonitorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyPodMonitorsWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Retrieves the resource information of the access center policy.
   * 
   * @param tmpReq - ListIntegrationPolicyResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyResourcesResponse
   */
  async listIntegrationPolicyResourcesWithOptions(policyId: string, tmpReq: $_model.ListIntegrationPolicyResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.ListIntegrationPolicyResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.labelSelectors)) {
      request.labelSelectorsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.labelSelectors, "labelSelectors", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.kind)) {
      query["kind"] = request.kind;
    }

    if (!$dara.isNull(request.labelSelectorsShrink)) {
      query["labelSelectors"] = request.labelSelectorsShrink;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyResources",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/resources`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyResourcesResponse({}));
  }

  /**
   * Retrieves the resource information of the access center policy.
   * 
   * @param request - ListIntegrationPolicyResourcesRequest
   * @returns ListIntegrationPolicyResourcesResponse
   */
  async listIntegrationPolicyResources(policyId: string, request: $_model.ListIntegrationPolicyResourcesRequest): Promise<$_model.ListIntegrationPolicyResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyResourcesWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Retrieves the ServiceMonitor information of an Integration Center policy.
   * 
   * @param request - ListIntegrationPolicyServiceMonitorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyServiceMonitorsResponse
   */
  async listIntegrationPolicyServiceMonitorsWithOptions(policyId: string, request: $_model.ListIntegrationPolicyServiceMonitorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyServiceMonitorsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonReleaseName)) {
      query["addonReleaseName"] = request.addonReleaseName;
    }

    if (!$dara.isNull(request.collectorReleaseName)) {
      query["collectorReleaseName"] = request.collectorReleaseName;
    }

    if (!$dara.isNull(request.encryptYaml)) {
      query["encryptYaml"] = request.encryptYaml;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyServiceMonitors",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/service-monitors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyServiceMonitorsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyServiceMonitorsResponse({}));
  }

  /**
   * Retrieves the ServiceMonitor information of an Integration Center policy.
   * 
   * @param request - ListIntegrationPolicyServiceMonitorsRequest
   * @returns ListIntegrationPolicyServiceMonitorsResponse
   */
  async listIntegrationPolicyServiceMonitors(policyId: string, request: $_model.ListIntegrationPolicyServiceMonitorsRequest): Promise<$_model.ListIntegrationPolicyServiceMonitorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyServiceMonitorsWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Retrieves the storage requirement information of the integration center policy.
   * 
   * @remarks
   * During the effective period of the policy, no notifications are sent for any alerts that occur in the application group. This topic provides an example of creating a pause alert notification policy named `PauseNotify` for the application group `7301****`. The application group will pause alerts from `1622949300000` to `1623208500000` (UTC+8 `2021-06-06 11:15:00` to `2021-06-09 11:15:00`).
   * 
   * @param request - ListIntegrationPolicyStorageRequirementsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListIntegrationPolicyStorageRequirementsResponse
   */
  async listIntegrationPolicyStorageRequirementsWithOptions(policyId: string, request: $_model.ListIntegrationPolicyStorageRequirementsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListIntegrationPolicyStorageRequirementsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonName)) {
      query["addonName"] = request.addonName;
    }

    if (!$dara.isNull(request.addonReleaseName)) {
      query["addonReleaseName"] = request.addonReleaseName;
    }

    if (!$dara.isNull(request.storageType)) {
      query["storageType"] = request.storageType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListIntegrationPolicyStorageRequirements",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/storage-requirements`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListIntegrationPolicyStorageRequirementsResponse>(await this.callApi(params, req, runtime), new $_model.ListIntegrationPolicyStorageRequirementsResponse({}));
  }

  /**
   * Retrieves the storage requirement information of the integration center policy.
   * 
   * @remarks
   * During the effective period of the policy, no notifications are sent for any alerts that occur in the application group. This topic provides an example of creating a pause alert notification policy named `PauseNotify` for the application group `7301****`. The application group will pause alerts from `1622949300000` to `1623208500000` (UTC+8 `2021-06-06 11:15:00` to `2021-06-09 11:15:00`).
   * 
   * @param request - ListIntegrationPolicyStorageRequirementsRequest
   * @returns ListIntegrationPolicyStorageRequirementsResponse
   */
  async listIntegrationPolicyStorageRequirements(policyId: string, request: $_model.ListIntegrationPolicyStorageRequirementsRequest): Promise<$_model.ListIntegrationPolicyStorageRequirementsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listIntegrationPolicyStorageRequirementsWithOptions(policyId, request, headers, runtime);
  }

  /**
   * Lists the collection credentials in a specified workspace without returning the plaintext of the credentials.
   * 
   * @remarks
   * Returns valid credentials in ascending order of creation time. A credential with `isDefault` set to `true` is the current default credential. Omit `nextToken` for the first query. If the response contains a non-empty `nextToken`, pass the value as is in the next request, and keep the workspace and region unchanged. An empty `nextToken` indicates that the last page has been returned.
   * 
   * @param request - ListLicenseKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListLicenseKeysResponse
   */
  async listLicenseKeysWithOptions(workspace: string, request: $_model.ListLicenseKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListLicenseKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListLicenseKeys",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/licensekeys`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListLicenseKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListLicenseKeysResponse({}));
  }

  /**
   * Lists the collection credentials in a specified workspace without returning the plaintext of the credentials.
   * 
   * @remarks
   * Returns valid credentials in ascending order of creation time. A credential with `isDefault` set to `true` is the current default credential. Omit `nextToken` for the first query. If the response contains a non-empty `nextToken`, pass the value as is in the next request, and keep the workspace and region unchanged. An empty `nextToken` indicates that the last page has been returned.
   * 
   * @param request - ListLicenseKeysRequest
   * @returns ListLicenseKeysResponse
   */
  async listLicenseKeys(workspace: string, request: $_model.ListLicenseKeysRequest): Promise<$_model.ListLicenseKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listLicenseKeysWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Queries a list of silence policies.
   * 
   * @remarks
   * Performs a paged query for the list of silence policies in a specified workspace. Supports fuzzy matching by policy name, exact matching by policy ID, and filtering by enabled status. Also supports sorting by creation time, update time, or enabled status. Returns an empty list normally if no matching item is found. List items do not include workspaceFilterSetting.
   * When the number of returned items reaches maxResults, the response may contain a non-empty nextToken. A non-empty nextToken only indicates that you can continue to query, but does not guarantee that the next page contains data. An empty nextToken indicates the end of paging.
   * 
   * @param request - ListMaintainWindowsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMaintainWindowsResponse
   */
  async listMaintainWindowsWithOptions(request: $_model.ListMaintainWindowsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMaintainWindowsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.maintainWindowId)) {
      query["maintainWindowId"] = request.maintainWindowId;
    }

    if (!$dara.isNull(request.maintainWindowName)) {
      query["maintainWindowName"] = request.maintainWindowName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMaintainWindows",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMaintainWindowsResponse>(await this.callApi(params, req, runtime), new $_model.ListMaintainWindowsResponse({}));
  }

  /**
   * Queries a list of silence policies.
   * 
   * @remarks
   * Performs a paged query for the list of silence policies in a specified workspace. Supports fuzzy matching by policy name, exact matching by policy ID, and filtering by enabled status. Also supports sorting by creation time, update time, or enabled status. Returns an empty list normally if no matching item is found. List items do not include workspaceFilterSetting.
   * When the number of returned items reaches maxResults, the response may contain a non-empty nextToken. A non-empty nextToken only indicates that you can continue to query, but does not guarantee that the next page contains data. An empty nextToken indicates the end of paging.
   * 
   * @param request - ListMaintainWindowsRequest
   * @returns ListMaintainWindowsResponse
   */
  async listMaintainWindows(request: $_model.ListMaintainWindowsRequest): Promise<$_model.ListMaintainWindowsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMaintainWindowsWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query to retrieve the available Collector versions, recommendation marks, initial YAML examples, and supported components in the current region. Paging is supported.
   * 
   * @remarks
   * Performs a paged query to retrieve the available Collector versions, recommendation marks, initial YAML examples, and supported components in the current region. Paging is supported.
   * 
   * @param request - ListManagedCollectorRuntimeVersionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListManagedCollectorRuntimeVersionsResponse
   */
  async listManagedCollectorRuntimeVersionsWithOptions(workspace: string, request: $_model.ListManagedCollectorRuntimeVersionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListManagedCollectorRuntimeVersionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListManagedCollectorRuntimeVersions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/managedcollector/runtime/versions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListManagedCollectorRuntimeVersionsResponse>(await this.callApi(params, req, runtime), new $_model.ListManagedCollectorRuntimeVersionsResponse({}));
  }

  /**
   * Performs a paged query to retrieve the available Collector versions, recommendation marks, initial YAML examples, and supported components in the current region. Paging is supported.
   * 
   * @remarks
   * Performs a paged query to retrieve the available Collector versions, recommendation marks, initial YAML examples, and supported components in the current region. Paging is supported.
   * 
   * @param request - ListManagedCollectorRuntimeVersionsRequest
   * @returns ListManagedCollectorRuntimeVersionsResponse
   */
  async listManagedCollectorRuntimeVersions(workspace: string, request: $_model.ListManagedCollectorRuntimeVersionsRequest): Promise<$_model.ListManagedCollectorRuntimeVersionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listManagedCollectorRuntimeVersionsWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Performs a paged query of managed Collector instances in a specified workspace. Supports paging and filtering by name, VPC, and status.
   * 
   * @remarks
   * Performs a paged query of managed Collector instances in a specified workspace. Supports paging and filtering by name, VPC, and status.
   * 
   * @param request - ListManagedCollectorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListManagedCollectorsResponse
   */
  async listManagedCollectorsWithOptions(workspace: string, request: $_model.ListManagedCollectorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListManagedCollectorsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.vpcId)) {
      query["vpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListManagedCollectors",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/managedcollector`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListManagedCollectorsResponse>(await this.callApi(params, req, runtime), new $_model.ListManagedCollectorsResponse({}));
  }

  /**
   * Performs a paged query of managed Collector instances in a specified workspace. Supports paging and filtering by name, VPC, and status.
   * 
   * @remarks
   * Performs a paged query of managed Collector instances in a specified workspace. Supports paging and filtering by name, VPC, and status.
   * 
   * @param request - ListManagedCollectorsRequest
   * @returns ListManagedCollectorsResponse
   */
  async listManagedCollectors(workspace: string, request: $_model.ListManagedCollectorsRequest): Promise<$_model.ListManagedCollectorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listManagedCollectorsWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Queries the list of memory stores.
   * 
   * @param request - ListMemoryStoresRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMemoryStoresResponse
   */
  async listMemoryStoresWithOptions(workspace: string, request: $_model.ListMemoryStoresRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMemoryStoresResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.memoryStoreName)) {
      query["memoryStoreName"] = request.memoryStoreName;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMemoryStores",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMemoryStoresResponse>(await this.callApi(params, req, runtime), new $_model.ListMemoryStoresResponse({}));
  }

  /**
   * Queries the list of memory stores.
   * 
   * @param request - ListMemoryStoresRequest
   * @returns ListMemoryStoresResponse
   */
  async listMemoryStores(workspace: string, request: $_model.ListMemoryStoresRequest): Promise<$_model.ListMemoryStoresResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMemoryStoresWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Performs a paged query for missions that you can invoke, supporting paging and exact filtering by digital employee name.
   * 
   * @param request - ListMissionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMissionsResponse
   */
  async listMissionsWithOptions(request: $_model.ListMissionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMissionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.digitalEmployeeName)) {
      query["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMissions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/missions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMissionsResponse>(await this.callApi(params, req, runtime), new $_model.ListMissionsResponse({}));
  }

  /**
   * Performs a paged query for missions that you can invoke, supporting paging and exact filtering by digital employee name.
   * 
   * @param request - ListMissionsRequest
   * @returns ListMissionsResponse
   */
  async listMissions(request: $_model.ListMissionsRequest): Promise<$_model.ListMissionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMissionsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the notification policies.
   * 
   * @remarks
   * Queries notification policies in a specified workspace with paging and supports fuzzy filtering by name. The response returns a list of NotifyPolicySummary lightweight views.
   * 
   * @param request - ListNotifyPoliciesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNotifyPoliciesResponse
   */
  async listNotifyPoliciesWithOptions(request: $_model.ListNotifyPoliciesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListNotifyPoliciesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.orderDesc)) {
      query["orderDesc"] = request.orderDesc;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNotifyPolicies",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNotifyPoliciesResponse>(await this.callApi(params, req, runtime), new $_model.ListNotifyPoliciesResponse({}));
  }

  /**
   * Lists the notification policies.
   * 
   * @remarks
   * Queries notification policies in a specified workspace with paging and supports fuzzy filtering by name. The response returns a list of NotifyPolicySummary lightweight views.
   * 
   * @param request - ListNotifyPoliciesRequest
   * @returns ListNotifyPoliciesResponse
   */
  async listNotifyPolicies(request: $_model.ListNotifyPoliciesRequest): Promise<$_model.ListNotifyPoliciesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listNotifyPoliciesWithOptions(request, headers, runtime);
  }

  /**
   * Queries notification policies.
   * 
   * @param request - ListNotifyStrategiesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListNotifyStrategiesResponse
   */
  async listNotifyStrategiesWithOptions(request: $_model.ListNotifyStrategiesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListNotifyStrategiesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.notifyStrategyId)) {
      query["notifyStrategyId"] = request.notifyStrategyId;
    }

    if (!$dara.isNull(request.notifyStrategyIds)) {
      query["notifyStrategyIds"] = request.notifyStrategyIds;
    }

    if (!$dara.isNull(request.notifyStrategyName)) {
      query["notifyStrategyName"] = request.notifyStrategyName;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListNotifyStrategies",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListNotifyStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.ListNotifyStrategiesResponse({}));
  }

  /**
   * Queries notification policies.
   * 
   * @param request - ListNotifyStrategiesRequest
   * @returns ListNotifyStrategiesResponse
   */
  async listNotifyStrategies(request: $_model.ListNotifyStrategiesRequest): Promise<$_model.ListNotifyStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listNotifyStrategiesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the on-call personnel at a specified time.
   * 
   * @remarks
   * This topic provides an example of creating an alert contact group named `ECS_Group`.
   * 
   * @param request - ListOncallContactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOncallContactsResponse
   */
  async listOncallContactsWithOptions(oncallScheduleId: string, request: $_model.ListOncallContactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOncallContactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.timestamp)) {
      query["timestamp"] = request.timestamp;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOncallContacts",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallSchedule/${$dara.URL.percentEncode(oncallScheduleId)}/contacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOncallContactsResponse>(await this.callApi(params, req, runtime), new $_model.ListOncallContactsResponse({}));
  }

  /**
   * Queries the on-call personnel at a specified time.
   * 
   * @remarks
   * This topic provides an example of creating an alert contact group named `ECS_Group`.
   * 
   * @param request - ListOncallContactsRequest
   * @returns ListOncallContactsResponse
   */
  async listOncallContacts(oncallScheduleId: string, request: $_model.ListOncallContactsRequest): Promise<$_model.ListOncallContactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOncallContactsWithOptions(oncallScheduleId, request, headers, runtime);
  }

  /**
   * Queries on-call schedules.
   * 
   * @param tmpReq - ListOncallSchedulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListOncallSchedulesResponse
   */
  async listOncallSchedulesWithOptions(tmpReq: $_model.ListOncallSchedulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListOncallSchedulesResponse> {
    tmpReq.validate();
    let request = new $_model.ListOncallSchedulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.oncallScheduleIds)) {
      request.oncallScheduleIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.oncallScheduleIds, "oncallScheduleIds", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.oncallScheduleIdsShrink)) {
      query["oncallScheduleIds"] = request.oncallScheduleIdsShrink;
    }

    if (!$dara.isNull(request.oncallScheduleName)) {
      query["oncallScheduleName"] = request.oncallScheduleName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListOncallSchedules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallSchedules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListOncallSchedulesResponse>(await this.callApi(params, req, runtime), new $_model.ListOncallSchedulesResponse({}));
  }

  /**
   * Queries on-call schedules.
   * 
   * @param request - ListOncallSchedulesRequest
   * @returns ListOncallSchedulesResponse
   */
  async listOncallSchedules(request: $_model.ListOncallSchedulesRequest): Promise<$_model.ListOncallSchedulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listOncallSchedulesWithOptions(request, headers, runtime);
  }

  /**
   * Lists pipelines.
   * 
   * @param request - ListPipelinesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPipelinesResponse
   */
  async listPipelinesWithOptions(workspace: string, request: $_model.ListPipelinesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPipelinesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.pipelineName)) {
      query["pipelineName"] = request.pipelineName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPipelines",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/pipeline`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPipelinesResponse>(await this.callApi(params, req, runtime), new $_model.ListPipelinesResponse({}));
  }

  /**
   * Lists pipelines.
   * 
   * @param request - ListPipelinesRequest
   * @returns ListPipelinesResponse
   */
  async listPipelines(workspace: string, request: $_model.ListPipelinesRequest): Promise<$_model.ListPipelinesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPipelinesWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Queries a list of Prometheus clusters.
   * 
   * @remarks
   * Retrieves a list of Prometheus view instances.
   * 
   * @param tmpReq - ListPrometheusClustersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrometheusClustersResponse
   */
  async listPrometheusClustersWithOptions(tmpReq: $_model.ListPrometheusClustersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrometheusClustersResponse> {
    tmpReq.validate();
    let request = new $_model.ListPrometheusClustersShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.prometheusClusterName)) {
      query["prometheusClusterName"] = request.prometheusClusterName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrometheusClusters",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-clusters`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrometheusClustersResponse>(await this.callApi(params, req, runtime), new $_model.ListPrometheusClustersResponse({}));
  }

  /**
   * Queries a list of Prometheus clusters.
   * 
   * @remarks
   * Retrieves a list of Prometheus view instances.
   * 
   * @param request - ListPrometheusClustersRequest
   * @returns ListPrometheusClustersResponse
   */
  async listPrometheusClusters(request: $_model.ListPrometheusClustersRequest): Promise<$_model.ListPrometheusClustersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrometheusClustersWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the list of dashboards for a Managed Service for Prometheus instance.
   * 
   * @remarks
   * Retrieves the list of dashboards for a Managed Service for Prometheus instance.
   * 
   * @param request - ListPrometheusDashboardsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrometheusDashboardsResponse
   */
  async listPrometheusDashboardsWithOptions(prometheusInstanceId: string, request: $_model.ListPrometheusDashboardsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrometheusDashboardsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrometheusDashboards",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(prometheusInstanceId)}/dashboards`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrometheusDashboardsResponse>(await this.callApi(params, req, runtime), new $_model.ListPrometheusDashboardsResponse({}));
  }

  /**
   * Retrieves the list of dashboards for a Managed Service for Prometheus instance.
   * 
   * @remarks
   * Retrieves the list of dashboards for a Managed Service for Prometheus instance.
   * 
   * @param request - ListPrometheusDashboardsRequest
   * @returns ListPrometheusDashboardsResponse
   */
  async listPrometheusDashboards(prometheusInstanceId: string, request: $_model.ListPrometheusDashboardsRequest): Promise<$_model.ListPrometheusDashboardsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrometheusDashboardsWithOptions(prometheusInstanceId, request, headers, runtime);
  }

  /**
   * Retrieves a list of Prometheus instances.
   * 
   * @remarks
   * Retrieves a list of Prometheus instances.
   * 
   * @param tmpReq - ListPrometheusInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrometheusInstancesResponse
   */
  async listPrometheusInstancesWithOptions(tmpReq: $_model.ListPrometheusInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrometheusInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.ListPrometheusInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterRegionIds)) {
      query["filterRegionIds"] = request.filterRegionIds;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.prometheusInstanceIds)) {
      query["prometheusInstanceIds"] = request.prometheusInstanceIds;
    }

    if (!$dara.isNull(request.prometheusInstanceName)) {
      query["prometheusInstanceName"] = request.prometheusInstanceName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrometheusInstances",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrometheusInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListPrometheusInstancesResponse({}));
  }

  /**
   * Retrieves a list of Prometheus instances.
   * 
   * @remarks
   * Retrieves a list of Prometheus instances.
   * 
   * @param request - ListPrometheusInstancesRequest
   * @returns ListPrometheusInstancesResponse
   */
  async listPrometheusInstances(request: $_model.ListPrometheusInstancesRequest): Promise<$_model.ListPrometheusInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrometheusInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the top N metrics of a Prometheus instance.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - ListPrometheusMetricsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrometheusMetricsResponse
   */
  async listPrometheusMetricsWithOptions(prometheusInstanceId: string, request: $_model.ListPrometheusMetricsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrometheusMetricsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aliyunLang)) {
      query["aliyunLang"] = request.aliyunLang;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrometheusMetrics",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(prometheusInstanceId)}/metrics`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrometheusMetricsResponse>(await this.callApi(params, req, runtime), new $_model.ListPrometheusMetricsResponse({}));
  }

  /**
   * Retrieves the top N metrics of a Prometheus instance.
   * 
   * @remarks
   * Creates a site monitoring task.
   * 
   * @param request - ListPrometheusMetricsRequest
   * @returns ListPrometheusMetricsResponse
   */
  async listPrometheusMetrics(prometheusInstanceId: string, request: $_model.ListPrometheusMetricsRequest): Promise<$_model.ListPrometheusMetricsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrometheusMetricsWithOptions(prometheusInstanceId, request, headers, runtime);
  }

  /**
   * Retrieves a list of Prometheus view instances.
   * 
   * @remarks
   * Retrieves a list of Prometheus view instances.
   * 
   * @param tmpReq - ListPrometheusViewsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrometheusViewsResponse
   */
  async listPrometheusViewsWithOptions(tmpReq: $_model.ListPrometheusViewsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrometheusViewsResponse> {
    tmpReq.validate();
    let request = new $_model.ListPrometheusViewsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterRegionIds)) {
      query["filterRegionIds"] = request.filterRegionIds;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.prometheusViewIds)) {
      query["prometheusViewIds"] = request.prometheusViewIds;
    }

    if (!$dara.isNull(request.prometheusViewName)) {
      query["prometheusViewName"] = request.prometheusViewName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrometheusViews",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-views`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrometheusViewsResponse>(await this.callApi(params, req, runtime), new $_model.ListPrometheusViewsResponse({}));
  }

  /**
   * Retrieves a list of Prometheus view instances.
   * 
   * @remarks
   * Retrieves a list of Prometheus view instances.
   * 
   * @param request - ListPrometheusViewsRequest
   * @returns ListPrometheusViewsResponse
   */
  async listPrometheusViews(request: $_model.ListPrometheusViewsRequest): Promise<$_model.ListPrometheusViewsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrometheusViewsWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves Prometheus virtual instances.
   * 
   * @param request - ListPrometheusVirtualInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPrometheusVirtualInstancesResponse
   */
  async listPrometheusVirtualInstancesWithOptions(request: $_model.ListPrometheusVirtualInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListPrometheusVirtualInstancesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.namespace)) {
      query["namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.tenantId)) {
      query["tenantId"] = request.tenantId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListPrometheusVirtualInstances",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/virtual-instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPrometheusVirtualInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListPrometheusVirtualInstancesResponse({}));
  }

  /**
   * Retrieves Prometheus virtual instances.
   * 
   * @param request - ListPrometheusVirtualInstancesRequest
   * @returns ListPrometheusVirtualInstancesResponse
   */
  async listPrometheusVirtualInstances(request: $_model.ListPrometheusVirtualInstancesRequest): Promise<$_model.ListPrometheusVirtualInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listPrometheusVirtualInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Queries root cause analysis (RCA) tasks in a specified workspace. Specify a task ID to query a single task. Pagination is supported when querying by incident ID or by specifying both an alert rule ID and an alert flow ID.
   * 
   * @param request - ListRcaTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRcaTasksResponse
   */
  async listRcaTasksWithOptions(request: $_model.ListRcaTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRcaTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertRuleId)) {
      query["alertRuleId"] = request.alertRuleId;
    }

    if (!$dara.isNull(request.incidentUuid)) {
      query["incidentUuid"] = request.incidentUuid;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    if (!$dara.isNull(request.transId)) {
      query["transId"] = request.transId;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRcaTasks",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/rca/task/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRcaTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListRcaTasksResponse({}));
  }

  /**
   * Queries root cause analysis (RCA) tasks in a specified workspace. Specify a task ID to query a single task. Pagination is supported when querying by incident ID or by specifying both an alert rule ID and an alert flow ID.
   * 
   * @param request - ListRcaTasksRequest
   * @returns ListRcaTasksResponse
   */
  async listRcaTasks(request: $_model.ListRcaTasksRequest): Promise<$_model.ListRcaTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRcaTasksWithOptions(request, headers, runtime);
  }

  /**
   * Lists service association entries.
   * 
   * @remarks
   * Retrieves a paginated list of service association entries.
   * 
   * @param request - ListServiceRecordsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceRecordsResponse
   */
  async listServiceRecordsWithOptions(workspace: string, request: $_model.ListServiceRecordsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceRecordsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.recordType)) {
      query["recordType"] = request.recordType;
    }

    if (!$dara.isNull(request.search)) {
      query["search"] = request.search;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceRecords",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service-records`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceRecordsResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceRecordsResponse({}));
  }

  /**
   * Lists service association entries.
   * 
   * @remarks
   * Retrieves a paginated list of service association entries.
   * 
   * @param request - ListServiceRecordsRequest
   * @returns ListServiceRecordsResponse
   */
  async listServiceRecords(workspace: string, request: $_model.ListServiceRecordsRequest): Promise<$_model.ListServiceRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceRecordsWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Lists service tasks.
   * 
   * @remarks
   * Lists service tasks under an application by task type.
   * - type=heapdump: returns a list of heap dump tasks.
   * - type=pprof: returns a list of pprof dumps (requires searchCondition).
   * - type=live_debug_*: returns a list of corresponding LiveDebug tasks.
   * Supports pagination with nextToken and maxResults, and filtering with searchCondition.
   * 
   * @param request - ListServiceTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServiceTaskResponse
   */
  async listServiceTaskWithOptions(workspace: string, serviceId: string, request: $_model.ListServiceTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServiceTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.searchCondition)) {
      query["searchCondition"] = request.searchCondition;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServiceTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/serviceTask/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(serviceId)}/tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServiceTaskResponse>(await this.callApi(params, req, runtime), new $_model.ListServiceTaskResponse({}));
  }

  /**
   * Lists service tasks.
   * 
   * @remarks
   * Lists service tasks under an application by task type.
   * - type=heapdump: returns a list of heap dump tasks.
   * - type=pprof: returns a list of pprof dumps (requires searchCondition).
   * - type=live_debug_*: returns a list of corresponding LiveDebug tasks.
   * Supports pagination with nextToken and maxResults, and filtering with searchCondition.
   * 
   * @param request - ListServiceTaskRequest
   * @returns ListServiceTaskResponse
   */
  async listServiceTask(workspace: string, serviceId: string, request: $_model.ListServiceTaskRequest): Promise<$_model.ListServiceTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServiceTaskWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Queries application observability services in batches.
   * 
   * @param tmpReq - ListServicesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListServicesResponse
   */
  async listServicesWithOptions(workspace: string, tmpReq: $_model.ListServicesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListServicesResponse> {
    tmpReq.validate();
    let request = new $_model.ListServicesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.serviceName)) {
      query["serviceName"] = request.serviceName;
    }

    if (!$dara.isNull(request.serviceType)) {
      query["serviceType"] = request.serviceType;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListServices",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/services`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListServicesResponse>(await this.callApi(params, req, runtime), new $_model.ListServicesResponse({}));
  }

  /**
   * Queries application observability services in batches.
   * 
   * @param request - ListServicesRequest
   * @returns ListServicesResponse
   */
  async listServices(workspace: string, request: $_model.ListServicesRequest): Promise<$_model.ListServicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listServicesWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Lists site monitoring resources.
   * 
   * @param tmpReq - ListSiteMonitorsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSiteMonitorsResponse
   */
  async listSiteMonitorsWithOptions(tmpReq: $_model.ListSiteMonitorsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSiteMonitorsResponse> {
    tmpReq.validate();
    let request = new $_model.ListSiteMonitorsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskLabels)) {
      query["taskLabels"] = request.taskLabels;
    }

    if (!$dara.isNull(request.taskState)) {
      query["taskState"] = request.taskState;
    }

    if (!$dara.isNull(request.taskType)) {
      query["taskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSiteMonitors",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/siteMonitors`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSiteMonitorsResponse>(await this.callApi(params, req, runtime), new $_model.ListSiteMonitorsResponse({}));
  }

  /**
   * Lists site monitoring resources.
   * 
   * @param request - ListSiteMonitorsRequest
   * @returns ListSiteMonitorsResponse
   */
  async listSiteMonitors(request: $_model.ListSiteMonitorsRequest): Promise<$_model.ListSiteMonitorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSiteMonitorsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the subscription and notification policies in a specified workspace by using paging.
   * 
   * @param request - ListSubscriptionAndNotifyStrategiesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSubscriptionAndNotifyStrategiesResponse
   */
  async listSubscriptionAndNotifyStrategiesWithOptions(request: $_model.ListSubscriptionAndNotifyStrategiesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSubscriptionAndNotifyStrategiesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.name)) {
      query["name"] = request.name;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.orderDesc)) {
      query["orderDesc"] = request.orderDesc;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSubscriptionAndNotifyStrategies",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/listV2`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSubscriptionAndNotifyStrategiesResponse>(await this.callApi(params, req, runtime), new $_model.ListSubscriptionAndNotifyStrategiesResponse({}));
  }

  /**
   * Queries the subscription and notification policies in a specified workspace by using paging.
   * 
   * @param request - ListSubscriptionAndNotifyStrategiesRequest
   * @returns ListSubscriptionAndNotifyStrategiesResponse
   */
  async listSubscriptionAndNotifyStrategies(request: $_model.ListSubscriptionAndNotifyStrategiesRequest): Promise<$_model.ListSubscriptionAndNotifyStrategiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSubscriptionAndNotifyStrategiesWithOptions(request, headers, runtime);
  }

  /**
   * Queries subscriptions.
   * 
   * @param request - ListSubscriptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSubscriptionsResponse
   */
  async listSubscriptionsWithOptions(request: $_model.ListSubscriptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSubscriptionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentUuid)) {
      query["agentUuid"] = request.agentUuid;
    }

    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.notifyStrategyUuid)) {
      query["notifyStrategyUuid"] = request.notifyStrategyUuid;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.subscriptionId)) {
      query["subscriptionId"] = request.subscriptionId;
    }

    if (!$dara.isNull(request.subscriptionName)) {
      query["subscriptionName"] = request.subscriptionName;
    }

    if (!$dara.isNull(request.subscriptionType)) {
      query["subscriptionType"] = request.subscriptionType;
    }

    if (!$dara.isNull(request.unbound)) {
      query["unbound"] = request.unbound;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSubscriptions",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSubscriptionsResponse>(await this.callApi(params, req, runtime), new $_model.ListSubscriptionsResponse({}));
  }

  /**
   * Queries subscriptions.
   * 
   * @param request - ListSubscriptionsRequest
   * @returns ListSubscriptionsResponse
   */
  async listSubscriptions(request: $_model.ListSubscriptionsRequest): Promise<$_model.ListSubscriptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSubscriptionsWithOptions(request, headers, runtime);
  }

  /**
   * Lists tag keys.
   * 
   * @param request - ListTagKeysRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagKeysResponse
   */
  async listTagKeysWithOptions(request: $_model.ListTagKeysRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagKeysResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.category)) {
      query["category"] = request.category;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagKeys",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/tag-keys`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagKeysResponse>(await this.callApi(params, req, runtime), new $_model.ListTagKeysResponse({}));
  }

  /**
   * Lists tag keys.
   * 
   * @param request - ListTagKeysRequest
   * @returns ListTagKeysResponse
   */
  async listTagKeys(request: $_model.ListTagKeysRequest): Promise<$_model.ListTagKeysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTagKeysWithOptions(request, headers, runtime);
  }

  /**
   * Queries tags.
   * 
   * @param tmpReq - ListTagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(tmpReq: $_model.ListTagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    tmpReq.validate();
    let request = new $_model.ListTagResourcesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceId)) {
      request.resourceIdShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceId, "resourceId", "json");
    }

    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "tag", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceIdShrink)) {
      query["resourceId"] = request.resourceIdShrink;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagShrink)) {
      query["tag"] = request.tagShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/tags`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Queries tags.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Queries tag values by resource type and tag key, and supports filtering by tag category and pagination.
   * 
   * @param request - ListTagValuesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagValuesResponse
   */
  async listTagValuesWithOptions(request: $_model.ListTagValuesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagValuesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.category)) {
      query["category"] = request.category;
    }

    if (!$dara.isNull(request.key)) {
      query["key"] = request.key;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagValues",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/tag-values`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagValuesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagValuesResponse({}));
  }

  /**
   * Queries tag values by resource type and tag key, and supports filtering by tag category and pagination.
   * 
   * @param request - ListTagValuesRequest
   * @returns ListTagValuesResponse
   */
  async listTagValues(request: $_model.ListTagValuesRequest): Promise<$_model.ListTagValuesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTagValuesWithOptions(request, headers, runtime);
  }

  /**
   * Performs a paged query for the nodes to execute in a specified mission. Supports paging, filtering by blueprint, status, and trigger time, and returns the total number of matched nodes and the node count for each status.
   * 
   * @param request - ListTasksRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTasksResponse
   */
  async listTasksWithOptions(name: string, request: $_model.ListTasksRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTasksResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.blueprintId)) {
      query["blueprintId"] = request.blueprintId;
    }

    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTasks",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}/tasks`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTasksResponse>(await this.callApi(params, req, runtime), new $_model.ListTasksResponse({}));
  }

  /**
   * Performs a paged query for the nodes to execute in a specified mission. Supports paging, filtering by blueprint, status, and trigger time, and returns the total number of matched nodes and the node count for each status.
   * 
   * @param request - ListTasksRequest
   * @returns ListTasksResponse
   */
  async listTasks(name: string, request: $_model.ListTasksRequest): Promise<$_model.ListTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTasksWithOptions(name, request, headers, runtime);
  }

  /**
   * Lists sessions.
   * 
   * @remarks
   * Lists sessions.
   * 
   * @param tmpReq - ListThreadsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListThreadsResponse
   */
  async listThreadsWithOptions(name: string, tmpReq: $_model.ListThreadsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListThreadsResponse> {
    tmpReq.validate();
    let request = new $_model.ListThreadsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filter)) {
      request.filterShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filter, "filter", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterShrink)) {
      query["filter"] = request.filterShrink;
    }

    if (!$dara.isNull(request.includeMission)) {
      query["includeMission"] = request.includeMission;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.status)) {
      query["status"] = request.status;
    }

    if (!$dara.isNull(request.threadId)) {
      query["threadId"] = request.threadId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListThreads",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/threads`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListThreadsResponse>(await this.callApi(params, req, runtime), new $_model.ListThreadsResponse({}));
  }

  /**
   * Lists sessions.
   * 
   * @remarks
   * Lists sessions.
   * 
   * @param request - ListThreadsRequest
   * @returns ListThreadsResponse
   */
  async listThreads(name: string, request: $_model.ListThreadsRequest): Promise<$_model.ListThreadsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listThreadsWithOptions(name, request, headers, runtime);
  }

  /**
   * Queries event processing flows.
   * 
   * @param request - ListTransformersRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTransformersResponse
   */
  async listTransformersWithOptions(request: $_model.ListTransformersRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTransformersResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.direction)) {
      query["direction"] = request.direction;
    }

    if (!$dara.isNull(request.enable)) {
      query["enable"] = request.enable;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.orderBy)) {
      query["orderBy"] = request.orderBy;
    }

    if (!$dara.isNull(request.transformerId)) {
      query["transformerId"] = request.transformerId;
    }

    if (!$dara.isNull(request.transformerName)) {
      query["transformerName"] = request.transformerName;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTransformers",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/transformers`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTransformersResponse>(await this.callApi(params, req, runtime), new $_model.ListTransformersResponse({}));
  }

  /**
   * Queries event processing flows.
   * 
   * @param request - ListTransformersRequest
   * @returns ListTransformersResponse
   */
  async listTransformers(request: $_model.ListTransformersRequest): Promise<$_model.ListTransformersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTransformersWithOptions(request, headers, runtime);
  }

  /**
   * Queries the delivery history of alert notifications in a specified workspace by using paging. You can filter the results by notification channel, alert severity, subscription, alert rule, recipient, delivery result, and time range.
   * 
   * @param request - ListUserNotifyHistoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListUserNotifyHistoriesResponse
   */
  async listUserNotifyHistoriesWithOptions(request: $_model.ListUserNotifyHistoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListUserNotifyHistoriesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.batchId)) {
      query["batchId"] = request.batchId;
    }

    if (!$dara.isNull(request.bizSource)) {
      query["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.channel)) {
      query["channel"] = request.channel;
    }

    if (!$dara.isNull(request.channelCategory)) {
      query["channelCategory"] = request.channelCategory;
    }

    if (!$dara.isNull(request.from)) {
      query["from"] = request.from;
    }

    if (!$dara.isNull(request.group)) {
      query["group"] = request.group;
    }

    if (!$dara.isNull(request.incidentId)) {
      query["incidentId"] = request.incidentId;
    }

    if (!$dara.isNull(request.includeNoChannel)) {
      query["includeNoChannel"] = request.includeNoChannel;
    }

    if (!$dara.isNull(request.isDesc)) {
      query["isDesc"] = request.isDesc;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.notifyStrategyId)) {
      query["notifyStrategyId"] = request.notifyStrategyId;
    }

    if (!$dara.isNull(request.notifyStrategyName)) {
      query["notifyStrategyName"] = request.notifyStrategyName;
    }

    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    if (!$dara.isNull(request.receiver)) {
      query["receiver"] = request.receiver;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["ruleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["ruleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.sendType)) {
      query["sendType"] = request.sendType;
    }

    if (!$dara.isNull(request.severity)) {
      query["severity"] = request.severity;
    }

    if (!$dara.isNull(request.subscriptionId)) {
      query["subscriptionId"] = request.subscriptionId;
    }

    if (!$dara.isNull(request.subscriptionName)) {
      query["subscriptionName"] = request.subscriptionName;
    }

    if (!$dara.isNull(request.success)) {
      query["success"] = request.success;
    }

    if (!$dara.isNull(request.to)) {
      query["to"] = request.to;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListUserNotifyHistories",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/userHistories`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListUserNotifyHistoriesResponse>(await this.callApi(params, req, runtime), new $_model.ListUserNotifyHistoriesResponse({}));
  }

  /**
   * Queries the delivery history of alert notifications in a specified workspace by using paging. You can filter the results by notification channel, alert severity, subscription, alert rule, recipient, delivery result, and time range.
   * 
   * @param request - ListUserNotifyHistoriesRequest
   * @returns ListUserNotifyHistoriesResponse
   */
  async listUserNotifyHistories(request: $_model.ListUserNotifyHistoriesRequest): Promise<$_model.ListUserNotifyHistoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listUserNotifyHistoriesWithOptions(request, headers, runtime);
  }

  /**
   * Queries the releases in the current region by workspace and add-on name. The region is determined only by the endpoint.
   * 
   * @remarks
   * Queries installed add-on releases in the current region by workspace, add-on name, and environment type. Returns the release status, associated storage, and the entity query statement after intersecting with the entity types bound to the add-on.
   * 
   * @param tmpReq - ListWorkspaceAddonReleasesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspaceAddonReleasesResponse
   */
  async listWorkspaceAddonReleasesWithOptions(workspace: string, tmpReq: $_model.ListWorkspaceAddonReleasesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspaceAddonReleasesResponse> {
    tmpReq.validate();
    let request = new $_model.ListWorkspaceAddonReleasesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.addonName)) {
      request.addonNameShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.addonName, "addonName", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonNameShrink)) {
      query["addonName"] = request.addonNameShrink;
    }

    if (!$dara.isNull(request.envType)) {
      query["envType"] = request.envType;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaceAddonReleases",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspaces/${$dara.URL.percentEncode(workspace)}/addon-releases`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspaceAddonReleasesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspaceAddonReleasesResponse({}));
  }

  /**
   * Queries the releases in the current region by workspace and add-on name. The region is determined only by the endpoint.
   * 
   * @remarks
   * Queries installed add-on releases in the current region by workspace, add-on name, and environment type. Returns the release status, associated storage, and the entity query statement after intersecting with the entity types bound to the add-on.
   * 
   * @param request - ListWorkspaceAddonReleasesRequest
   * @returns ListWorkspaceAddonReleasesResponse
   */
  async listWorkspaceAddonReleases(workspace: string, request: $_model.ListWorkspaceAddonReleasesRequest): Promise<$_model.ListWorkspaceAddonReleasesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspaceAddonReleasesWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Retrieves a list of workspaces.
   * 
   * @param tmpReq - ListWorkspacesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspacesResponse
   */
  async listWorkspacesWithOptions(tmpReq: $_model.ListWorkspacesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspacesResponse> {
    tmpReq.validate();
    let request = new $_model.ListWorkspacesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "tags", "json");
    }

    if (!$dara.isNull(tmpReq.workspaceNameList)) {
      request.workspaceNameListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.workspaceNameList, "workspaceNameList", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.region)) {
      query["region"] = request.region;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tagsShrink)) {
      query["tags"] = request.tagsShrink;
    }

    if (!$dara.isNull(request.workspaceName)) {
      query["workspaceName"] = request.workspaceName;
    }

    if (!$dara.isNull(request.workspaceNameListShrink)) {
      query["workspaceNameList"] = request.workspaceNameListShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaces",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspacesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspacesResponse({}));
  }

  /**
   * Retrieves a list of workspaces.
   * 
   * @param request - ListWorkspacesRequest
   * @returns ListWorkspacesResponse
   */
  async listWorkspaces(request: $_model.ListWorkspacesRequest): Promise<$_model.ListWorkspacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspacesWithOptions(request, headers, runtime);
  }

  /**
   * Manages alert rules.
   * 
   * @param tmpReq - ManageAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ManageAlertRulesResponse
   */
  async manageAlertRulesWithOptions(tmpReq: $_model.ManageAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ManageAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.ManageAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.callSource)) {
      query["callSource"] = request.callSource;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ManageAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/manageAlertRules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ManageAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.ManageAlertRulesResponse({}));
  }

  /**
   * Manages alert rules.
   * 
   * @param request - ManageAlertRulesRequest
   * @returns ManageAlertRulesResponse
   */
  async manageAlertRules(request: $_model.ManageAlertRulesRequest): Promise<$_model.ManageAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.manageAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Simulates a CloudMonitor system event and returns the ID generated for the event.
   * 
   * @param request - MockSystemEventRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MockSystemEventResponse
   */
  async mockSystemEventWithOptions(request: $_model.MockSystemEventRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.MockSystemEventResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "MockSystemEvent",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/event/dryrun`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.MockSystemEventResponse>(await this.callApi(params, req, runtime), new $_model.MockSystemEventResponse({}));
  }

  /**
   * Simulates a CloudMonitor system event and returns the ID generated for the event.
   * 
   * @param request - MockSystemEventRequest
   * @returns MockSystemEventResponse
   */
  async mockSystemEvent(request: $_model.MockSystemEventRequest): Promise<$_model.MockSystemEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.mockSystemEventWithOptions(request, headers, runtime);
  }

  /**
   * Activates CloudMonitor services, including Hybrid Cloud Monitoring, Managed Service for Prometheus, and Simple Log Service.
   * 
   * @param request - OpenCmsServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenCmsServiceResponse
   */
  async openCmsServiceWithOptions(request: $_model.OpenCmsServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.OpenCmsServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenCmsService",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/cmsservice`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenCmsServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenCmsServiceResponse({}));
  }

  /**
   * Activates CloudMonitor services, including Hybrid Cloud Monitoring, Managed Service for Prometheus, and Simple Log Service.
   * 
   * @param request - OpenCmsServiceRequest
   * @returns OpenCmsServiceResponse
   */
  async openCmsService(request: $_model.OpenCmsServiceRequest): Promise<$_model.OpenCmsServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.openCmsServiceWithOptions(request, headers, runtime);
  }

  /**
   * Partially updates an alert rule in CloudMonitor 2.0. You do not need to specify all fields of the rule. After the API call, only the fields with specified values are updated. Fields without specified values remain unchanged.
   * 
   * @param request - PatchAlertRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PatchAlertRuleResponse
   */
  async patchAlertRuleWithOptions(alertRuleId: string, request: $_model.PatchAlertRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PatchAlertRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.annotations)) {
      body["annotations"] = request.annotations;
    }

    if (!$dara.isNull(request.condition)) {
      body["condition"] = request.condition;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.labels)) {
      body["labels"] = request.labels;
    }

    if (!$dara.isNull(request.level)) {
      body["level"] = request.level;
    }

    if (!$dara.isNull(request.message)) {
      body["message"] = request.message;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.send)) {
      body["send"] = request.send;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PatchAlertRule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/${$dara.URL.percentEncode(alertRuleId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PatchAlertRuleResponse>(await this.callApi(params, req, runtime), new $_model.PatchAlertRuleResponse({}));
  }

  /**
   * Partially updates an alert rule in CloudMonitor 2.0. You do not need to specify all fields of the rule. After the API call, only the fields with specified values are updated. Fields without specified values remain unchanged.
   * 
   * @param request - PatchAlertRuleRequest
   * @returns PatchAlertRuleResponse
   */
  async patchAlertRule(alertRuleId: string, request: $_model.PatchAlertRuleRequest): Promise<$_model.PatchAlertRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.patchAlertRuleWithOptions(alertRuleId, request, headers, runtime);
  }

  /**
   * Previews a data pipeline.
   * 
   * @remarks
   * Compiles the candidate configuration and queries read-only samples grouped by dataset within a specified time window.
   * 
   * @param request - PreviewDataPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewDataPipelineResponse
   */
  async previewDataPipelineWithOptions(workspace: string, request: $_model.PreviewDataPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewDataPipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.fromTime)) {
      body["fromTime"] = request.fromTime;
    }

    if (!$dara.isNull(request.kind)) {
      body["kind"] = request.kind;
    }

    if (!$dara.isNull(request.outputs)) {
      body["outputs"] = request.outputs;
    }

    if (!$dara.isNull(request.pipelineName)) {
      body["pipelineName"] = request.pipelineName;
    }

    if (!$dara.isNull(request.processors)) {
      body["processors"] = request.processors;
    }

    if (!$dara.isNull(request.sinks)) {
      body["sinks"] = request.sinks;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    if (!$dara.isNull(request.toTime)) {
      body["toTime"] = request.toTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewDataPipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/datapipeline/preview`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewDataPipelineResponse>(await this.callApi(params, req, runtime), new $_model.PreviewDataPipelineResponse({}));
  }

  /**
   * Previews a data pipeline.
   * 
   * @remarks
   * Compiles the candidate configuration and queries read-only samples grouped by dataset within a specified time window.
   * 
   * @param request - PreviewDataPipelineRequest
   * @returns PreviewDataPipelineResponse
   */
  async previewDataPipeline(workspace: string, request: $_model.PreviewDataPipelineRequest): Promise<$_model.PreviewDataPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewDataPipelineWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Renders the provided Go template content with the specified context data and returns the rendering results for each template. Supports previewing multiple templates simultaneously, such as title and content, to enable real-time preview in frontend template editors.
   * 
   * @remarks
   * Renders the provided Go template content with the specified context data and returns the rendering results for each template. Supports previewing multiple templates simultaneously, such as title and content, to enable real-time preview in frontend template editors.
   * 
   * @param request - PreviewNotifyTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PreviewNotifyTemplateResponse
   */
  async previewNotifyTemplateWithOptions(request: $_model.PreviewNotifyTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PreviewNotifyTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.data)) {
      body["data"] = request.data;
    }

    if (!$dara.isNull(request.templates)) {
      body["templates"] = request.templates;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PreviewNotifyTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/template/batchRender`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PreviewNotifyTemplateResponse>(await this.callApi(params, req, runtime), new $_model.PreviewNotifyTemplateResponse({}));
  }

  /**
   * Renders the provided Go template content with the specified context data and returns the rendering results for each template. Supports previewing multiple templates simultaneously, such as title and content, to enable real-time preview in frontend template editors.
   * 
   * @remarks
   * Renders the provided Go template content with the specified context data and returns the rendering results for each template. Supports previewing multiple templates simultaneously, such as title and content, to enable real-time preview in frontend template editors.
   * 
   * @param request - PreviewNotifyTemplateRequest
   * @returns PreviewNotifyTemplateResponse
   */
  async previewNotifyTemplate(request: $_model.PreviewNotifyTemplateRequest): Promise<$_model.PreviewNotifyTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.previewNotifyTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Proxies API access for member accounts.
   * 
   * @param request - ProxyApiForMemberAccountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ProxyApiForMemberAccountResponse
   */
  async proxyApiForMemberAccountWithOptions(proxyApi: string, memberAccountId: string, request: $_model.ProxyApiForMemberAccountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ProxyApiForMemberAccountResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: request.body,
    });
    let params = new $OpenApiUtil.Params({
      action: "ProxyApiForMemberAccount",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/member-account-proxy/${$dara.URL.percentEncode(proxyApi)}/${$dara.URL.percentEncode(memberAccountId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ProxyApiForMemberAccountResponse>(await this.callApi(params, req, runtime), new $_model.ProxyApiForMemberAccountResponse({}));
  }

  /**
   * Proxies API access for member accounts.
   * 
   * @param request - ProxyApiForMemberAccountRequest
   * @returns ProxyApiForMemberAccountResponse
   */
  async proxyApiForMemberAccount(proxyApi: string, memberAccountId: string, request: $_model.ProxyApiForMemberAccountRequest): Promise<$_model.ProxyApiForMemberAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.proxyApiForMemberAccountWithOptions(proxyApi, memberAccountId, request, headers, runtime);
  }

  /**
   * Executes handling commands such as claiming, unclaiming, or closing a specified event, or queries event details or lists based on the command.
   * 
   * @param request - PutIncidentCommandRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutIncidentCommandResponse
   */
  async putIncidentCommandWithOptions(uuid: string, request: $_model.PutIncidentCommandRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PutIncidentCommandResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.commandContent)) {
      query["commandContent"] = request.commandContent;
    }

    if (!$dara.isNull(request.session)) {
      query["session"] = request.session;
    }

    if (!$dara.isNull(request.token)) {
      query["token"] = request.token;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutIncidentCommand",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/incident/${$dara.URL.percentEncode(uuid)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutIncidentCommandResponse>(await this.callApi(params, req, runtime), new $_model.PutIncidentCommandResponse({}));
  }

  /**
   * Executes handling commands such as claiming, unclaiming, or closing a specified event, or queries event details or lists based on the command.
   * 
   * @param request - PutIncidentCommandRequest
   * @returns PutIncidentCommandResponse
   */
  async putIncidentCommand(uuid: string, request: $_model.PutIncidentCommandRequest): Promise<$_model.PutIncidentCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.putIncidentCommandWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Creates a workspace.
   * 
   * @param request - PutWorkspaceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutWorkspaceResponse
   */
  async putWorkspaceWithOptions(workspaceName: string, request: $_model.PutWorkspaceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.PutWorkspaceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.slsProject)) {
      body["slsProject"] = request.slsProject;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutWorkspace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspaceName)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutWorkspaceResponse>(await this.callApi(params, req, runtime), new $_model.PutWorkspaceResponse({}));
  }

  /**
   * Creates a workspace.
   * 
   * @param request - PutWorkspaceRequest
   * @returns PutWorkspaceResponse
   */
  async putWorkspace(workspaceName: string, request: $_model.PutWorkspaceRequest): Promise<$_model.PutWorkspaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.putWorkspaceWithOptions(workspaceName, request, headers, runtime);
  }

  /**
   * Queries alert rules.
   * 
   * @remarks
   * This topic provides an example of querying the list of alert templates. The response shows that the list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param tmpReq - QueryAlertRulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryAlertRulesResponse
   */
  async queryAlertRulesWithOptions(tmpReq: $_model.QueryAlertRulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryAlertRulesResponse> {
    tmpReq.validate();
    let request = new $_model.QueryAlertRulesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.body)) {
      request.bodyShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.body, "body", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.queryJson)) {
      query["queryJson"] = request.queryJson;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bodyShrink)) {
      body["body"] = request.bodyShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryAlertRules",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/queryAlertRules`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryAlertRulesResponse>(await this.callApi(params, req, runtime), new $_model.QueryAlertRulesResponse({}));
  }

  /**
   * Queries alert rules.
   * 
   * @remarks
   * This topic provides an example of querying the list of alert templates. The response shows that the list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - QueryAlertRulesRequest
   * @returns QueryAlertRulesResponse
   */
  async queryAlertRules(request: $_model.QueryAlertRulesRequest): Promise<$_model.QueryAlertRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryAlertRulesWithOptions(request, headers, runtime);
  }

  /**
   * Queries evidence for an entity profile.
   * 
   * @remarks
   * Retrieves factual evidence from an entity profile based on observed anomalies or issues. You can restrict the cognitive dimension and time range.
   * 
   * @param request - QueryEntityPortraitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryEntityPortraitResponse
   */
  async queryEntityPortraitWithOptions(workspace: string, entityType: string, entityId: string, request: $_model.QueryEntityPortraitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.QueryEntityPortraitResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dimension)) {
      body["dimension"] = request.dimension;
    }

    if (!$dara.isNull(request.lookbackDays)) {
      body["lookbackDays"] = request.lookbackDays;
    }

    if (!$dara.isNull(request.needRawEvidence)) {
      body["needRawEvidence"] = request.needRawEvidence;
    }

    if (!$dara.isNull(request.strictTimeFilter)) {
      body["strictTimeFilter"] = request.strictTimeFilter;
    }

    if (!$dara.isNull(request.symptom)) {
      body["symptom"] = request.symptom;
    }

    if (!$dara.isNull(request.tokenBudget)) {
      body["tokenBudget"] = request.tokenBudget;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryEntityPortrait",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait/query`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryEntityPortraitResponse>(await this.callApi(params, req, runtime), new $_model.QueryEntityPortraitResponse({}));
  }

  /**
   * Queries evidence for an entity profile.
   * 
   * @remarks
   * Retrieves factual evidence from an entity profile based on observed anomalies or issues. You can restrict the cognitive dimension and time range.
   * 
   * @param request - QueryEntityPortraitRequest
   * @returns QueryEntityPortraitResponse
   */
  async queryEntityPortrait(workspace: string, entityType: string, entityId: string, request: $_model.QueryEntityPortraitRequest): Promise<$_model.QueryEntityPortraitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.queryEntityPortraitWithOptions(workspace, entityType, entityId, request, headers, runtime);
  }

  /**
   * Performs inference based on an entity portrait.
   * 
   * @remarks
   * Answers a question based on an entity portrait and returns the facts, portraits, and behavioral directives cited in the answer.
   * 
   * @param request - ReflectEntityPortraitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReflectEntityPortraitResponse
   */
  async reflectEntityPortraitWithOptions(workspace: string, entityType: string, entityId: string, request: $_model.ReflectEntityPortraitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ReflectEntityPortraitResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dimension)) {
      body["dimension"] = request.dimension;
    }

    if (!$dara.isNull(request.maxTokens)) {
      body["maxTokens"] = request.maxTokens;
    }

    if (!$dara.isNull(request.question)) {
      body["question"] = request.question;
    }

    if (!$dara.isNull(request.responseSchema)) {
      body["responseSchema"] = request.responseSchema;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReflectEntityPortrait",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait/reflect`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReflectEntityPortraitResponse>(await this.callApi(params, req, runtime), new $_model.ReflectEntityPortraitResponse({}));
  }

  /**
   * Performs inference based on an entity portrait.
   * 
   * @remarks
   * Answers a question based on an entity portrait and returns the facts, portraits, and behavioral directives cited in the answer.
   * 
   * @param request - ReflectEntityPortraitRequest
   * @returns ReflectEntityPortraitResponse
   */
  async reflectEntityPortrait(workspace: string, entityType: string, entityId: string, request: $_model.ReflectEntityPortraitRequest): Promise<$_model.ReflectEntityPortraitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.reflectEntityPortraitWithOptions(workspace, entityType, entityId, request, headers, runtime);
  }

  /**
   * Renders CloudMonitor 2.0 alert metrics.
   * 
   * @param tmpReq - RenderAlertMetricRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenderAlertMetricResponse
   */
  async renderAlertMetricWithOptions(alertMetricId: string, tmpReq: $_model.RenderAlertMetricRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.RenderAlertMetricResponse> {
    tmpReq.validate();
    let request = new $_model.RenderAlertMetricShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.filterValues)) {
      request.filterValuesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.filterValues, "filterValues", "json");
    }

    if (!$dara.isNull(tmpReq.paramValues)) {
      request.paramValuesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.paramValues, "paramValues", "json");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterValuesShrink)) {
      query["filterValues"] = request.filterValuesShrink;
    }

    if (!$dara.isNull(request.paramValuesShrink)) {
      query["paramValues"] = request.paramValuesShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenderAlertMetric",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertMetrics/${$dara.URL.percentEncode(alertMetricId)}/render`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenderAlertMetricResponse>(await this.callApi(params, req, runtime), new $_model.RenderAlertMetricResponse({}));
  }

  /**
   * Renders CloudMonitor 2.0 alert metrics.
   * 
   * @param request - RenderAlertMetricRequest
   * @returns RenderAlertMetricResponse
   */
  async renderAlertMetric(alertMetricId: string, request: $_model.RenderAlertMetricRequest): Promise<$_model.RenderAlertMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.renderAlertMetricWithOptions(alertMetricId, request, headers, runtime);
  }

  /**
   * Resends the activation link.
   * 
   * @param request - ResendVerifyActivateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResendVerifyActivateResponse
   */
  async resendVerifyActivateWithOptions(contactId: string, request: $_model.ResendVerifyActivateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResendVerifyActivateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channelType)) {
      body["channelType"] = request.channelType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResendVerifyActivate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contact/${$dara.URL.percentEncode(contactId)}/action/reSendVerifyActivate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResendVerifyActivateResponse>(await this.callApi(params, req, runtime), new $_model.ResendVerifyActivateResponse({}));
  }

  /**
   * Resends the activation link.
   * 
   * @param request - ResendVerifyActivateRequest
   * @returns ResendVerifyActivateResponse
   */
  async resendVerifyActivate(contactId: string, request: $_model.ResendVerifyActivateRequest): Promise<$_model.ResendVerifyActivateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resendVerifyActivateWithOptions(contactId, request, headers, runtime);
  }

  /**
   * Resolves an incident.
   * 
   * @remarks
   * Resolves a specified incident and marks it as resolved.
   * 
   * @param request - ResolveIncidentRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResolveIncidentResponse
   */
  async resolveIncidentWithOptions(uuid: string, request: $_model.ResolveIncidentRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResolveIncidentResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operatorContactId)) {
      body["operatorContactId"] = request.operatorContactId;
    }

    if (!$dara.isNull(request.operatorName)) {
      body["operatorName"] = request.operatorName;
    }

    if (!$dara.isNull(request.rootCauseCategory)) {
      body["rootCauseCategory"] = request.rootCauseCategory;
    }

    if (!$dara.isNull(request.solution)) {
      body["solution"] = request.solution;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResolveIncident",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/incident/pop/${$dara.URL.percentEncode(uuid)}/resolve`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResolveIncidentResponse>(await this.callApi(params, req, runtime), new $_model.ResolveIncidentResponse({}));
  }

  /**
   * Resolves an incident.
   * 
   * @remarks
   * Resolves a specified incident and marks it as resolved.
   * 
   * @param request - ResolveIncidentRequest
   * @returns ResolveIncidentResponse
   */
  async resolveIncident(uuid: string, request: $_model.ResolveIncidentRequest): Promise<$_model.ResolveIncidentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resolveIncidentWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Searches the context.
   * 
   * @param request - SearchContextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchContextResponse
   */
  async searchContextWithOptions(workspace: string, contextStoreName: string, request: $_model.SearchContextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SearchContextResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      body["filter"] = request.filter;
    }

    if (!$dara.isNull(request.formatted)) {
      body["formatted"] = request.formatted;
    }

    if (!$dara.isNull(request.limit)) {
      body["limit"] = request.limit;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.retrievalOption)) {
      body["retrievalOption"] = request.retrievalOption;
    }

    if (!$dara.isNull(request.threshold)) {
      body["threshold"] = request.threshold;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchContext",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context/search`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchContextResponse>(await this.callApi(params, req, runtime), new $_model.SearchContextResponse({}));
  }

  /**
   * Searches the context.
   * 
   * @param request - SearchContextRequest
   * @returns SearchContextResponse
   */
  async searchContext(workspace: string, contextStoreName: string, request: $_model.SearchContextRequest): Promise<$_model.SearchContextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.searchContextWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Searches memories based on query conditions and filters.
   * 
   * @remarks
   * This topic provides an example on how to configure the Settings for a threshold-based alert rule for the `cpu_total` metric of the `i-uf6j91r34rnwawoo****` instance in the `acs_ecs_dashboard` namespace of Elastic Computing Service (ECS) server. The alert contact group for the alert rule is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator for the Critical level is `GreaterThanOrEqualToThreshold`, the threshold for the Critical level is `90`, and the number of alert retry attempts for the Critical level is `3`.
   * > On August 15, 2024, Statistics validation is increased. The statistical value can only be the Statistics corresponding to the metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service monitoring metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - SearchMemoriesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchMemoriesResponse
   */
  async searchMemoriesWithOptions(workspace: string, memoryStoreName: string, request: $_model.SearchMemoriesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SearchMemoriesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.agentId)) {
      body["agentId"] = request.agentId;
    }

    if (!$dara.isNull(request.appId)) {
      body["appId"] = request.appId;
    }

    if (!$dara.isNull(request.filters)) {
      body["filters"] = request.filters;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.rerank)) {
      body["rerank"] = request.rerank;
    }

    if (!$dara.isNull(request.retrievalOption)) {
      body["retrievalOption"] = request.retrievalOption;
    }

    if (!$dara.isNull(request.runId)) {
      body["runId"] = request.runId;
    }

    if (!$dara.isNull(request.searchType)) {
      body["searchType"] = request.searchType;
    }

    if (!$dara.isNull(request.threshold)) {
      body["threshold"] = request.threshold;
    }

    if (!$dara.isNull(request.topK)) {
      body["topK"] = request.topK;
    }

    if (!$dara.isNull(request.userId)) {
      body["userId"] = request.userId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchMemories",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory/search`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchMemoriesResponse>(await this.callApi(params, req, runtime), new $_model.SearchMemoriesResponse({}));
  }

  /**
   * Searches memories based on query conditions and filters.
   * 
   * @remarks
   * This topic provides an example on how to configure the Settings for a threshold-based alert rule for the `cpu_total` metric of the `i-uf6j91r34rnwawoo****` instance in the `acs_ecs_dashboard` namespace of Elastic Computing Service (ECS) server. The alert contact group for the alert rule is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator for the Critical level is `GreaterThanOrEqualToThreshold`, the threshold for the Critical level is `90`, and the number of alert retry attempts for the Critical level is `3`.
   * > On August 15, 2024, Statistics validation is increased. The statistical value can only be the Statistics corresponding to the metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service monitoring metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - SearchMemoriesRequest
   * @returns SearchMemoriesResponse
   */
  async searchMemories(workspace: string, memoryStoreName: string, request: $_model.SearchMemoriesRequest): Promise<$_model.SearchMemoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.searchMemoriesWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Sends a text message verification code to the mobile phone number of an ITSM operator. The recipient can be identified by a contact ID, or a verified contact can be matched by mobile phone number in an H5 session.
   * 
   * @param request - SendItsmVerifyCodeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendItsmVerifyCodeResponse
   */
  async sendItsmVerifyCodeWithOptions(request: $_model.SendItsmVerifyCodeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SendItsmVerifyCodeResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactId)) {
      query["contactId"] = request.contactId;
    }

    if (!$dara.isNull(request.phone)) {
      query["phone"] = request.phone;
    }

    if (!$dara.isNull(request.phoneCode)) {
      query["phoneCode"] = request.phoneCode;
    }

    if (!$dara.isNull(request.session)) {
      query["session"] = request.session;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendItsmVerifyCode",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/auth/sendVerifyCode`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendItsmVerifyCodeResponse>(await this.callApi(params, req, runtime), new $_model.SendItsmVerifyCodeResponse({}));
  }

  /**
   * Sends a text message verification code to the mobile phone number of an ITSM operator. The recipient can be identified by a contact ID, or a verified contact can be matched by mobile phone number in an H5 session.
   * 
   * @param request - SendItsmVerifyCodeRequest
   * @returns SendItsmVerifyCodeResponse
   */
  async sendItsmVerifyCode(request: $_model.SendItsmVerifyCodeRequest): Promise<$_model.SendItsmVerifyCodeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.sendItsmVerifyCodeWithOptions(request, headers, runtime);
  }

  /**
   * Synchronizes alert rules in batches for a specified group. The system creates or updates the rules in the list and deletes existing rules in the group that are not listed.
   * 
   * @param request - SyncAlertRulesByGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncAlertRulesByGroupResponse
   */
  async syncAlertRulesByGroupWithOptions(request: $_model.SyncAlertRulesByGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SyncAlertRulesByGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.bizSource)) {
      body["bizSource"] = request.bizSource;
    }

    if (!$dara.isNull(request.datasource)) {
      body["datasource"] = request.datasource;
    }

    if (!$dara.isNull(request.group)) {
      body["group"] = request.group;
    }

    if (!$dara.isNull(request.rules)) {
      body["rules"] = request.rules;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncAlertRulesByGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/syncAlertRulesByGroup`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncAlertRulesByGroupResponse>(await this.callApi(params, req, runtime), new $_model.SyncAlertRulesByGroupResponse({}));
  }

  /**
   * Synchronizes alert rules in batches for a specified group. The system creates or updates the rules in the list and deletes existing rules in the group that are not listed.
   * 
   * @param request - SyncAlertRulesByGroupRequest
   * @returns SyncAlertRulesByGroupResponse
   */
  async syncAlertRulesByGroup(request: $_model.SyncAlertRulesByGroupRequest): Promise<$_model.SyncAlertRulesByGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.syncAlertRulesByGroupWithOptions(request, headers, runtime);
  }

  /**
   * Synchronizes notification recipients from CMS, ARMS, and SLS to CloudMonitor 2.0.
   * 
   * @param request - SyncNotifyTargetFromV1Request
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncNotifyTargetFromV1Response
   */
  async syncNotifyTargetFromV1WithOptions(request: $_model.SyncNotifyTargetFromV1Request, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SyncNotifyTargetFromV1Response> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.mergeStrategy)) {
      query["mergeStrategy"] = request.mergeStrategy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncNotifyTargetFromV1",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyTarget`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncNotifyTargetFromV1Response>(await this.callApi(params, req, runtime), new $_model.SyncNotifyTargetFromV1Response({}));
  }

  /**
   * Synchronizes notification recipients from CMS, ARMS, and SLS to CloudMonitor 2.0.
   * 
   * @param request - SyncNotifyTargetFromV1Request
   * @returns SyncNotifyTargetFromV1Response
   */
  async syncNotifyTargetFromV1(request: $_model.SyncNotifyTargetFromV1Request): Promise<$_model.SyncNotifyTargetFromV1Response> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.syncNotifyTargetFromV1WithOptions(request, headers, runtime);
  }

  /**
   * Manually synchronizes notification recipients from CMS, ARMS, and SLS to CloudMonitor 2.0, and returns the merged recipients and detected conflicts.
   * 
   * @param request - SyncNotifyTargetFromV1ManuallyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncNotifyTargetFromV1ManuallyResponse
   */
  async syncNotifyTargetFromV1ManuallyWithOptions(request: $_model.SyncNotifyTargetFromV1ManuallyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SyncNotifyTargetFromV1ManuallyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncNotifyTargetFromV1Manually",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/compare/mergeByUserWithConflictInfo`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncNotifyTargetFromV1ManuallyResponse>(await this.callApi(params, req, runtime), new $_model.SyncNotifyTargetFromV1ManuallyResponse({}));
  }

  /**
   * Manually synchronizes notification recipients from CMS, ARMS, and SLS to CloudMonitor 2.0, and returns the merged recipients and detected conflicts.
   * 
   * @param request - SyncNotifyTargetFromV1ManuallyRequest
   * @returns SyncNotifyTargetFromV1ManuallyResponse
   */
  async syncNotifyTargetFromV1Manually(request: $_model.SyncNotifyTargetFromV1ManuallyRequest): Promise<$_model.SyncNotifyTargetFromV1ManuallyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.syncNotifyTargetFromV1ManuallyWithOptions(request, headers, runtime);
  }

  /**
   * Attaches tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceId)) {
      body["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      body["tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/tags`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Attaches tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.tagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Cancels the application of a Runbook alert rule template and deletes the delivered alert rules that match the template in a specified workspace.
   * 
   * @param request - UnapplyAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnapplyAlertRuleTemplateResponse
   */
  async unapplyAlertRuleTemplateWithOptions(request: $_model.UnapplyAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UnapplyAlertRuleTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.async)) {
      query["async"] = request.async;
    }

    if (!$dara.isNull(request.bizType)) {
      query["bizType"] = request.bizType;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["sourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      body["body"] = request.body;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnapplyAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplate/unapplyAlertRuleTemplate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnapplyAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UnapplyAlertRuleTemplateResponse({}));
  }

  /**
   * Cancels the application of a Runbook alert rule template and deletes the delivered alert rules that match the template in a specified workspace.
   * 
   * @param request - UnapplyAlertRuleTemplateRequest
   * @returns UnapplyAlertRuleTemplateResponse
   */
  async unapplyAlertRuleTemplate(request: $_model.UnapplyAlertRuleTemplateRequest): Promise<$_model.UnapplyAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.unapplyAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Removes tags.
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
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/tags`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UntagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.UntagResourcesResponse({}));
  }

  /**
   * Removes tags.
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
   * Upgrades an access component.
   * 
   * @param request - UpdateAddonReleaseRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAddonReleaseResponse
   */
  async updateAddonReleaseWithOptions(releaseName: string, policyId: string, request: $_model.UpdateAddonReleaseRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAddonReleaseResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.addonVersion)) {
      body["addonVersion"] = request.addonVersion;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.entityRules)) {
      body["entityRules"] = request.entityRules;
    }

    if (!$dara.isNull(request.values)) {
      body["values"] = request.values;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAddonRelease",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(policyId)}/addon-releases/${$dara.URL.percentEncode(releaseName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAddonReleaseResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAddonReleaseResponse({}));
  }

  /**
   * Upgrades an access component.
   * 
   * @param request - UpdateAddonReleaseRequest
   * @returns UpdateAddonReleaseResponse
   */
  async updateAddonRelease(releaseName: string, policyId: string, request: $_model.UpdateAddonReleaseRequest): Promise<$_model.UpdateAddonReleaseResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAddonReleaseWithOptions(releaseName, policyId, request, headers, runtime);
  }

  /**
   * Applies an aggregation task group.
   * 
   * @param request - UpdateAggTaskGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAggTaskGroupResponse
   */
  async updateAggTaskGroupWithOptions(instanceId: string, groupId: string, request: $_model.UpdateAggTaskGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAggTaskGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aggTaskGroupConfig)) {
      body["aggTaskGroupConfig"] = request.aggTaskGroupConfig;
    }

    if (!$dara.isNull(request.aggTaskGroupConfigType)) {
      body["aggTaskGroupConfigType"] = request.aggTaskGroupConfigType;
    }

    if (!$dara.isNull(request.aggTaskGroupName)) {
      body["aggTaskGroupName"] = request.aggTaskGroupName;
    }

    if (!$dara.isNull(request.cronExpr)) {
      body["cronExpr"] = request.cronExpr;
    }

    if (!$dara.isNull(request.delay)) {
      body["delay"] = request.delay;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.fromTime)) {
      body["fromTime"] = request.fromTime;
    }

    if (!$dara.isNull(request.maxRetries)) {
      body["maxRetries"] = request.maxRetries;
    }

    if (!$dara.isNull(request.maxRunTimeInSeconds)) {
      body["maxRunTimeInSeconds"] = request.maxRunTimeInSeconds;
    }

    if (!$dara.isNull(request.precheckString)) {
      body["precheckString"] = request.precheckString;
    }

    if (!$dara.isNull(request.scheduleMode)) {
      body["scheduleMode"] = request.scheduleMode;
    }

    if (!$dara.isNull(request.scheduleTimeExpr)) {
      body["scheduleTimeExpr"] = request.scheduleTimeExpr;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    if (!$dara.isNull(request.targetPrometheusId)) {
      body["targetPrometheusId"] = request.targetPrometheusId;
    }

    if (!$dara.isNull(request.toTime)) {
      body["toTime"] = request.toTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAggTaskGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(instanceId)}/agg-task-groups/${$dara.URL.percentEncode(groupId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAggTaskGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAggTaskGroupResponse({}));
  }

  /**
   * Applies an aggregation task group.
   * 
   * @param request - UpdateAggTaskGroupRequest
   * @returns UpdateAggTaskGroupResponse
   */
  async updateAggTaskGroup(instanceId: string, groupId: string, request: $_model.UpdateAggTaskGroupRequest): Promise<$_model.UpdateAggTaskGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAggTaskGroupWithOptions(instanceId, groupId, request, headers, runtime);
  }

  /**
   * Updates the status of an aggregation task group.
   * 
   * @param request - UpdateAggTaskGroupStatusRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAggTaskGroupStatusResponse
   */
  async updateAggTaskGroupStatusWithOptions(instanceId: string, groupId: string, request: $_model.UpdateAggTaskGroupStatusRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAggTaskGroupStatusResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAggTaskGroupStatus",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(instanceId)}/agg-task-groups/${$dara.URL.percentEncode(groupId)}/status`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAggTaskGroupStatusResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAggTaskGroupStatusResponse({}));
  }

  /**
   * Updates the status of an aggregation task group.
   * 
   * @param request - UpdateAggTaskGroupStatusRequest
   * @returns UpdateAggTaskGroupStatusResponse
   */
  async updateAggTaskGroupStatus(instanceId: string, groupId: string, request: $_model.UpdateAggTaskGroupStatusRequest): Promise<$_model.UpdateAggTaskGroupStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAggTaskGroupStatusWithOptions(instanceId, groupId, request, headers, runtime);
  }

  /**
   * Updates an alert action integration.
   * 
   * @param request - UpdateAlertActionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertActionResponse
   */
  async updateAlertActionWithOptions(alertActionId: string, request: $_model.UpdateAlertActionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertActionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertActionName)) {
      body["alertActionName"] = request.alertActionName;
    }

    if (!$dara.isNull(request.ebParam)) {
      body["ebParam"] = request.ebParam;
    }

    if (!$dara.isNull(request.essParam)) {
      body["essParam"] = request.essParam;
    }

    if (!$dara.isNull(request.fc3Param)) {
      body["fc3Param"] = request.fc3Param;
    }

    if (!$dara.isNull(request.fcParam)) {
      body["fcParam"] = request.fcParam;
    }

    if (!$dara.isNull(request.mnsParam)) {
      body["mnsParam"] = request.mnsParam;
    }

    if (!$dara.isNull(request.pagerDutyParam)) {
      body["pagerDutyParam"] = request.pagerDutyParam;
    }

    if (!$dara.isNull(request.slsParam)) {
      body["slsParam"] = request.slsParam;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.webhookParam)) {
      body["webhookParam"] = request.webhookParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertAction",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertAction/${$dara.URL.percentEncode(alertActionId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertActionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertActionResponse({}));
  }

  /**
   * Updates an alert action integration.
   * 
   * @param request - UpdateAlertActionRequest
   * @returns UpdateAlertActionResponse
   */
  async updateAlertAction(alertActionId: string, request: $_model.UpdateAlertActionRequest): Promise<$_model.UpdateAlertActionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertActionWithOptions(alertActionId, request, headers, runtime);
  }

  /**
   * Updates an integration.
   * 
   * @remarks
   * Updates the integration configuration.
   * 
   * @param request - UpdateAlertEventIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertEventIntegrationPolicyResponse
   */
  async updateAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId: string, request: $_model.UpdateAlertEventIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertEventIntegrationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertEventIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertEventIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertEventIntegrationPolicyResponse({}));
  }

  /**
   * Updates an integration.
   * 
   * @remarks
   * Updates the integration configuration.
   * 
   * @param request - UpdateAlertEventIntegrationPolicyRequest
   * @returns UpdateAlertEventIntegrationPolicyResponse
   */
  async updateAlertEventIntegrationPolicy(alertEventIntegrationPolicyId: string, request: $_model.UpdateAlertEventIntegrationPolicyRequest): Promise<$_model.UpdateAlertEventIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertEventIntegrationPolicyWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Updates the integration key.
   * 
   * @remarks
   * Updates the integration key.
   * 
   * @param request - UpdateAlertEventIntegrationPolicyTokenRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertEventIntegrationPolicyTokenResponse
   */
  async updateAlertEventIntegrationPolicyTokenWithOptions(alertEventIntegrationPolicyId: string, request: $_model.UpdateAlertEventIntegrationPolicyTokenRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertEventIntegrationPolicyTokenResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertEventIntegrationPolicyToken",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertEventIntegrationPolicies/${$dara.URL.percentEncode(alertEventIntegrationPolicyId)}/updateToken`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertEventIntegrationPolicyTokenResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertEventIntegrationPolicyTokenResponse({}));
  }

  /**
   * Updates the integration key.
   * 
   * @remarks
   * Updates the integration key.
   * 
   * @param request - UpdateAlertEventIntegrationPolicyTokenRequest
   * @returns UpdateAlertEventIntegrationPolicyTokenResponse
   */
  async updateAlertEventIntegrationPolicyToken(alertEventIntegrationPolicyId: string, request: $_model.UpdateAlertEventIntegrationPolicyTokenRequest): Promise<$_model.UpdateAlertEventIntegrationPolicyTokenResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertEventIntegrationPolicyTokenWithOptions(alertEventIntegrationPolicyId, request, headers, runtime);
  }

  /**
   * Updates a notification template.
   * 
   * @param request - UpdateAlertNotifyTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertNotifyTemplateResponse
   */
  async updateAlertNotifyTemplateWithOptions(alertNotifyTemplateId: string, request: $_model.UpdateAlertNotifyTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertNotifyTemplateResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.alertNotifyTemplateName)) {
      body["alertNotifyTemplateName"] = request.alertNotifyTemplateName;
    }

    if (!$dara.isNull(request.templates)) {
      body["templates"] = request.templates;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertNotifyTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertNotifyTemplate/${$dara.URL.percentEncode(alertNotifyTemplateId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertNotifyTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertNotifyTemplateResponse({}));
  }

  /**
   * Updates a notification template.
   * 
   * @param request - UpdateAlertNotifyTemplateRequest
   * @returns UpdateAlertNotifyTemplateResponse
   */
  async updateAlertNotifyTemplate(alertNotifyTemplateId: string, request: $_model.UpdateAlertNotifyTemplateRequest): Promise<$_model.UpdateAlertNotifyTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertNotifyTemplateWithOptions(alertNotifyTemplateId, request, headers, runtime);
  }

  /**
   * Updates a chatbot.
   * 
   * @param request - UpdateAlertRobotRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertRobotResponse
   */
  async updateAlertRobotWithOptions(robotId: string, request: $_model.UpdateAlertRobotRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertRobotResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.lang)) {
      body["lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.robotSignKey)) {
      body["robotSignKey"] = request.robotSignKey;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    if (!$dara.isNull(request.url)) {
      body["url"] = request.url;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertRobot",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/robot/${$dara.URL.percentEncode(robotId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertRobotResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertRobotResponse({}));
  }

  /**
   * Updates a chatbot.
   * 
   * @param request - UpdateAlertRobotRequest
   * @returns UpdateAlertRobotResponse
   */
  async updateAlertRobot(robotId: string, request: $_model.UpdateAlertRobotRequest): Promise<$_model.UpdateAlertRobotResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertRobotWithOptions(robotId, request, headers, runtime);
  }

  /**
   * Fully updates a CloudMonitor 2.0 alert rule. When you call this operation, you must provide values for all updatable fields of the alert rule. Fields for which no values are provided are set to null.
   * 
   * @param request - UpdateAlertRuleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertRuleResponse
   */
  async updateAlertRuleWithOptions(alertRuleId: string, request: $_model.UpdateAlertRuleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertRuleResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.partitionKey)) {
      query["partitionKey"] = request.partitionKey;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.annotations)) {
      body["annotations"] = request.annotations;
    }

    if (!$dara.isNull(request.condition)) {
      body["condition"] = request.condition;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.labels)) {
      body["labels"] = request.labels;
    }

    if (!$dara.isNull(request.level)) {
      body["level"] = request.level;
    }

    if (!$dara.isNull(request.message)) {
      body["message"] = request.message;
    }

    if (!$dara.isNull(request.query)) {
      body["query"] = request.query;
    }

    if (!$dara.isNull(request.send)) {
      body["send"] = request.send;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertRule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRules/${$dara.URL.percentEncode(alertRuleId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertRuleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertRuleResponse({}));
  }

  /**
   * Fully updates a CloudMonitor 2.0 alert rule. When you call this operation, you must provide values for all updatable fields of the alert rule. Fields for which no values are provided are set to null.
   * 
   * @param request - UpdateAlertRuleRequest
   * @returns UpdateAlertRuleResponse
   */
  async updateAlertRule(alertRuleId: string, request: $_model.UpdateAlertRuleRequest): Promise<$_model.UpdateAlertRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertRuleWithOptions(alertRuleId, request, headers, runtime);
  }

  /**
   * Updates a custom alert rule template. You can modify the template name or description by specifying the fields.
   * 
   * @param request - UpdateAlertRuleTemplateRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertRuleTemplateResponse
   */
  async updateAlertRuleTemplateWithOptions(request: $_model.UpdateAlertRuleTemplateRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertRuleTemplateResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.body)) {
      query["body"] = request.body;
    }

    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.uuid)) {
      query["uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.templateBody),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertRuleTemplate",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertRuleTemplate/update`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertRuleTemplateResponse({}));
  }

  /**
   * Updates a custom alert rule template. You can modify the template name or description by specifying the fields.
   * 
   * @param request - UpdateAlertRuleTemplateRequest
   * @returns UpdateAlertRuleTemplateResponse
   */
  async updateAlertRuleTemplate(request: $_model.UpdateAlertRuleTemplateRequest): Promise<$_model.UpdateAlertRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertRuleTemplateWithOptions(request, headers, runtime);
  }

  /**
   * Synchronizes ARMS alert rule templates of the current user to CloudMonitor 2.0 by creating new templates and updating existing ones, and returns the synchronization statistics.
   * 
   * @param request - UpdateAlertRuleTemplateArmsSyncRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertRuleTemplateArmsSyncResponse
   */
  async updateAlertRuleTemplateArmsSyncWithOptions(request: $_model.UpdateAlertRuleTemplateArmsSyncRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertRuleTemplateArmsSyncResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.lang)) {
      query["lang"] = request.lang;
    }

    if (!$dara.isNull(request.syncRegionId)) {
      query["syncRegionId"] = request.syncRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertRuleTemplateArmsSync",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/alertruleTemplate/arms/sync`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertRuleTemplateArmsSyncResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertRuleTemplateArmsSyncResponse({}));
  }

  /**
   * Synchronizes ARMS alert rule templates of the current user to CloudMonitor 2.0 by creating new templates and updating existing ones, and returns the synchronization statistics.
   * 
   * @param request - UpdateAlertRuleTemplateArmsSyncRequest
   * @returns UpdateAlertRuleTemplateArmsSyncResponse
   */
  async updateAlertRuleTemplateArmsSync(request: $_model.UpdateAlertRuleTemplateArmsSyncRequest): Promise<$_model.UpdateAlertRuleTemplateArmsSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertRuleTemplateArmsSyncWithOptions(request, headers, runtime);
  }

  /**
   * Updates a webhook.
   * 
   * @param request - UpdateAlertWebhookRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAlertWebhookResponse
   */
  async updateAlertWebhookWithOptions(webhookId: string, request: $_model.UpdateAlertWebhookRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAlertWebhookResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contentType)) {
      body["contentType"] = request.contentType;
    }

    if (!$dara.isNull(request.headers)) {
      body["headers"] = request.headers;
    }

    if (!$dara.isNull(request.lang)) {
      body["lang"] = request.lang;
    }

    if (!$dara.isNull(request.method)) {
      body["method"] = request.method;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.url)) {
      body["url"] = request.url;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAlertWebhook",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/webhook/${$dara.URL.percentEncode(webhookId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAlertWebhookResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAlertWebhookResponse({}));
  }

  /**
   * Updates a webhook.
   * 
   * @param request - UpdateAlertWebhookRequest
   * @returns UpdateAlertWebhookResponse
   */
  async updateAlertWebhook(webhookId: string, request: $_model.UpdateAlertWebhookRequest): Promise<$_model.UpdateAlertWebhookResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateAlertWebhookWithOptions(webhookId, request, headers, runtime);
  }

  /**
   * Updates a business trace.
   * 
   * @param request - UpdateBizTraceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateBizTraceResponse
   */
  async updateBizTraceWithOptions(bizTraceId: string, request: $_model.UpdateBizTraceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateBizTraceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.advancedConfig)) {
      body["advancedConfig"] = request.advancedConfig;
    }

    if (!$dara.isNull(request.bizTraceName)) {
      body["bizTraceName"] = request.bizTraceName;
    }

    if (!$dara.isNull(request.ruleConfig)) {
      body["ruleConfig"] = request.ruleConfig;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateBizTrace",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/bizTrace/${$dara.URL.percentEncode(bizTraceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateBizTraceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateBizTraceResponse({}));
  }

  /**
   * Updates a business trace.
   * 
   * @param request - UpdateBizTraceRequest
   * @returns UpdateBizTraceResponse
   */
  async updateBizTrace(bizTraceId: string, request: $_model.UpdateBizTraceRequest): Promise<$_model.UpdateBizTraceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateBizTraceWithOptions(bizTraceId, request, headers, runtime);
  }

  /**
   * Updates a contact.
   * 
   * @param request - UpdateContactRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateContactResponse
   */
  async updateContactWithOptions(contactId: string, request: $_model.UpdateContactRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateContactResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.email)) {
      body["email"] = request.email;
    }

    if (!$dara.isNull(request.imUserIds)) {
      body["imUserIds"] = request.imUserIds;
    }

    if (!$dara.isNull(request.lang)) {
      body["lang"] = request.lang;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    if (!$dara.isNull(request.phone)) {
      body["phone"] = request.phone;
    }

    if (!$dara.isNull(request.phoneCode)) {
      body["phoneCode"] = request.phoneCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateContact",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contact/${$dara.URL.percentEncode(contactId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateContactResponse>(await this.callApi(params, req, runtime), new $_model.UpdateContactResponse({}));
  }

  /**
   * Updates a contact.
   * 
   * @param request - UpdateContactRequest
   * @returns UpdateContactResponse
   */
  async updateContact(contactId: string, request: $_model.UpdateContactRequest): Promise<$_model.UpdateContactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateContactWithOptions(contactId, request, headers, runtime);
  }

  /**
   * Updates a contact group.
   * 
   * @param request - UpdateContactGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateContactGroupResponse
   */
  async updateContactGroupWithOptions(contactGroupId: string, request: $_model.UpdateContactGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateContactGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contacts)) {
      body["contacts"] = request.contacts;
    }

    if (!$dara.isNull(request.name)) {
      body["name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateContactGroup",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/contactGroup/${$dara.URL.percentEncode(contactGroupId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateContactGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateContactGroupResponse({}));
  }

  /**
   * Updates a contact group.
   * 
   * @param request - UpdateContactGroupRequest
   * @returns UpdateContactGroupResponse
   */
  async updateContactGroup(contactGroupId: string, request: $_model.UpdateContactGroupRequest): Promise<$_model.UpdateContactGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateContactGroupWithOptions(contactGroupId, request, headers, runtime);
  }

  /**
   * Modifies the context.
   * 
   * @param request - UpdateContextRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateContextResponse
   */
  async updateContextWithOptions(workspace: string, contextStoreName: string, contextId: string, request: $_model.UpdateContextRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateContextResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.experience)) {
      body["experience"] = request.experience;
    }

    if (!$dara.isNull(request.metadata)) {
      body["metadata"] = request.metadata;
    }

    if (!$dara.isNull(request.payload)) {
      body["payload"] = request.payload;
    }

    if (!$dara.isNull(request.triggerCondition)) {
      body["triggerCondition"] = request.triggerCondition;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateContext",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}/context/${$dara.URL.percentEncode(contextId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateContextResponse>(await this.callApi(params, req, runtime), new $_model.UpdateContextResponse({}));
  }

  /**
   * Modifies the context.
   * 
   * @param request - UpdateContextRequest
   * @returns UpdateContextResponse
   */
  async updateContext(workspace: string, contextStoreName: string, contextId: string, request: $_model.UpdateContextRequest): Promise<$_model.UpdateContextResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateContextWithOptions(workspace, contextStoreName, contextId, request, headers, runtime);
  }

  /**
   * Modifies the configuration of a context store.
   * 
   * @remarks
   * Only Alibaba Cloud accounts that have activated Network Analysis and Monitoring can create one-time detection tasks.
   * This topic provides an example on how to create a one-time detection task. The task is named `task1`, the detection address is `http://www.aliyun.com`, the detection type is `HTTP`, and the number of detection points is `1`.
   * 
   * @param request - UpdateContextStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateContextStoreResponse
   */
  async updateContextStoreWithOptions(workspace: string, contextStoreName: string, request: $_model.UpdateContextStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateContextStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.contextType)) {
      body["contextType"] = request.contextType;
    }

    if (!$dara.isNull(request.dataset)) {
      body["dataset"] = request.dataset;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateContextStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/contextstore/${$dara.URL.percentEncode(contextStoreName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateContextStoreResponse>(await this.callApi(params, req, runtime), new $_model.UpdateContextStoreResponse({}));
  }

  /**
   * Modifies the configuration of a context store.
   * 
   * @remarks
   * Only Alibaba Cloud accounts that have activated Network Analysis and Monitoring can create one-time detection tasks.
   * This topic provides an example on how to create a one-time detection task. The task is named `task1`, the detection address is `http://www.aliyun.com`, the detection type is `HTTP`, and the number of detection points is `1`.
   * 
   * @param request - UpdateContextStoreRequest
   * @returns UpdateContextStoreResponse
   */
  async updateContextStore(workspace: string, contextStoreName: string, request: $_model.UpdateContextStoreRequest): Promise<$_model.UpdateContextStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateContextStoreWithOptions(workspace, contextStoreName, request, headers, runtime);
  }

  /**
   * Updates a data pipeline.
   * 
   * @remarks
   * Modifies the specified data pipeline by using a full candidate configuration.
   * 
   * @param request - UpdateDataPipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDataPipelineResponse
   */
  async updateDataPipelineWithOptions(workspace: string, pipelineName: string, request: $_model.UpdateDataPipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDataPipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.kind)) {
      body["kind"] = request.kind;
    }

    if (!$dara.isNull(request.outputs)) {
      body["outputs"] = request.outputs;
    }

    if (!$dara.isNull(request.processors)) {
      body["processors"] = request.processors;
    }

    if (!$dara.isNull(request.sinks)) {
      body["sinks"] = request.sinks;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataPipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/datapipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDataPipelineResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDataPipelineResponse({}));
  }

  /**
   * Updates a data pipeline.
   * 
   * @remarks
   * Modifies the specified data pipeline by using a full candidate configuration.
   * 
   * @param request - UpdateDataPipelineRequest
   * @returns UpdateDataPipelineResponse
   */
  async updateDataPipeline(workspace: string, pipelineName: string, request: $_model.UpdateDataPipelineRequest): Promise<$_model.UpdateDataPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDataPipelineWithOptions(workspace, pipelineName, request, headers, runtime);
  }

  /**
   * Updates a dataset.
   * 
   * @param request - UpdateDatasetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDatasetResponse
   */
  async updateDatasetWithOptions(workspace: string, datasetName: string, request: $_model.UpdateDatasetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDatasetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDataset",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/dataset/${$dara.URL.percentEncode(datasetName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDatasetResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDatasetResponse({}));
  }

  /**
   * Updates a dataset.
   * 
   * @param request - UpdateDatasetRequest
   * @returns UpdateDatasetResponse
   */
  async updateDataset(workspace: string, datasetName: string, request: $_model.UpdateDatasetRequest): Promise<$_model.UpdateDatasetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDatasetWithOptions(workspace, datasetName, request, headers, runtime);
  }

  /**
   * Updates a data delivery task.
   * 
   * @param request - UpdateDeliveryTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDeliveryTaskResponse
   */
  async updateDeliveryTaskWithOptions(taskId: string, request: $_model.UpdateDeliveryTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDeliveryTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dataSourceId)) {
      body["dataSourceId"] = request.dataSourceId;
    }

    if (!$dara.isNull(request.externalLabels)) {
      body["externalLabels"] = request.externalLabels;
    }

    if (!$dara.isNull(request.labelFilters)) {
      body["labelFilters"] = request.labelFilters;
    }

    if (!$dara.isNull(request.labelFiltersType)) {
      body["labelFiltersType"] = request.labelFiltersType;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.sinkList)) {
      body["sinkList"] = request.sinkList;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.taskDescription)) {
      body["taskDescription"] = request.taskDescription;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDeliveryTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/delivery-task/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDeliveryTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDeliveryTaskResponse({}));
  }

  /**
   * Updates a data delivery task.
   * 
   * @param request - UpdateDeliveryTaskRequest
   * @returns UpdateDeliveryTaskResponse
   */
  async updateDeliveryTask(taskId: string, request: $_model.UpdateDeliveryTaskRequest): Promise<$_model.UpdateDeliveryTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDeliveryTaskWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Updates a digital employee.
   * 
   * @remarks
   * Updates a digital employee.
   * 
   * @param request - UpdateDigitalEmployeeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDigitalEmployeeResponse
   */
  async updateDigitalEmployeeWithOptions(name: string, request: $_model.UpdateDigitalEmployeeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDigitalEmployeeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.defaultRule)) {
      body["defaultRule"] = request.defaultRule;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.knowledges)) {
      body["knowledges"] = request.knowledges;
    }

    if (!$dara.isNull(request.roleArn)) {
      body["roleArn"] = request.roleArn;
    }

    if (!$dara.isNull(request.sandboxNetworkPolicy)) {
      body["sandboxNetworkPolicy"] = request.sandboxNetworkPolicy;
    }

    if (!$dara.isNull(request.toolPolicy)) {
      body["toolPolicy"] = request.toolPolicy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDigitalEmployee",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digital-employee/${$dara.URL.percentEncode(name)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDigitalEmployeeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDigitalEmployeeResponse({}));
  }

  /**
   * Updates a digital employee.
   * 
   * @remarks
   * Updates a digital employee.
   * 
   * @param request - UpdateDigitalEmployeeRequest
   * @returns UpdateDigitalEmployeeResponse
   */
  async updateDigitalEmployee(name: string, request: $_model.UpdateDigitalEmployeeRequest): Promise<$_model.UpdateDigitalEmployeeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDigitalEmployeeWithOptions(name, request, headers, runtime);
  }

  /**
   * Updates a skill.
   * 
   * @remarks
   * Updates a skill.
   * 
   * @param request - UpdateDigitalEmployeeSkillRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDigitalEmployeeSkillResponse
   */
  async updateDigitalEmployeeSkillWithOptions(name: string, skillName: string, request: $_model.UpdateDigitalEmployeeSkillRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDigitalEmployeeSkillResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enable)) {
      body["enable"] = request.enable;
    }

    if (!$dara.isNull(request.files)) {
      body["files"] = request.files;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDigitalEmployeeSkill",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/skill/${$dara.URL.percentEncode(skillName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDigitalEmployeeSkillResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDigitalEmployeeSkillResponse({}));
  }

  /**
   * Updates a skill.
   * 
   * @remarks
   * Updates a skill.
   * 
   * @param request - UpdateDigitalEmployeeSkillRequest
   * @returns UpdateDigitalEmployeeSkillResponse
   */
  async updateDigitalEmployeeSkill(name: string, skillName: string, request: $_model.UpdateDigitalEmployeeSkillRequest): Promise<$_model.UpdateDigitalEmployeeSkillResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDigitalEmployeeSkillWithOptions(name, skillName, request, headers, runtime);
  }

  /**
   * Updates an incident escalation policy in a specified workspace.
   * 
   * @param request - UpdateEscalationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEscalationPolicyResponse
   */
  async updateEscalationPolicyWithOptions(uuid: string, request: $_model.UpdateEscalationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEscalationPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEscalationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/escalationPolicies/${$dara.URL.percentEncode(uuid)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEscalationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEscalationPolicyResponse({}));
  }

  /**
   * Updates an incident escalation policy in a specified workspace.
   * 
   * @param request - UpdateEscalationPolicyRequest
   * @returns UpdateEscalationPolicyResponse
   */
  async updateEscalationPolicy(uuid: string, request: $_model.UpdateEscalationPolicyRequest): Promise<$_model.UpdateEscalationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEscalationPolicyWithOptions(uuid, request, headers, runtime);
  }

  /**
   * Updates the configuration of an evaluation task in a specified workspace.
   * 
   * @param request - UpdateEvaluationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateEvaluationTaskResponse
   */
  async updateEvaluationTaskWithOptions(workspace: string, taskId: string, request: $_model.UpdateEvaluationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateEvaluationTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.channel)) {
      body["channel"] = request.channel;
    }

    if (!$dara.isNull(request.config)) {
      body["config"] = request.config;
    }

    if (!$dara.isNull(request.dataFilter)) {
      body["dataFilter"] = request.dataFilter;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.evaluators)) {
      body["evaluators"] = request.evaluators;
    }

    if (!$dara.isNull(request.runStrategies)) {
      body["runStrategies"] = request.runStrategies;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateEvaluationTask",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/v1/evaluation-task/${$dara.URL.percentEncode(workspace)}/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateEvaluationTaskResponse>(await this.callApi(params, req, runtime), new $_model.UpdateEvaluationTaskResponse({}));
  }

  /**
   * Updates the configuration of an evaluation task in a specified workspace.
   * 
   * @param request - UpdateEvaluationTaskRequest
   * @returns UpdateEvaluationTaskResponse
   */
  async updateEvaluationTask(workspace: string, taskId: string, request: $_model.UpdateEvaluationTaskRequest): Promise<$_model.UpdateEvaluationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateEvaluationTaskWithOptions(workspace, taskId, request, headers, runtime);
  }

  /**
   * Updates the specified policy.
   * 
   * @param request - UpdateIntegrationPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateIntegrationPolicyResponse
   */
  async updateIntegrationPolicyWithOptions(integrationPolicyId: string, request: $_model.UpdateIntegrationPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateIntegrationPolicyResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.feePackage)) {
      body["feePackage"] = request.feePackage;
    }

    if (!$dara.isNull(request.policyName)) {
      body["policyName"] = request.policyName;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.tags)) {
      body["tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateIntegrationPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/integration-policies/${$dara.URL.percentEncode(integrationPolicyId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateIntegrationPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateIntegrationPolicyResponse({}));
  }

  /**
   * Updates the specified policy.
   * 
   * @param request - UpdateIntegrationPolicyRequest
   * @returns UpdateIntegrationPolicyResponse
   */
  async updateIntegrationPolicy(integrationPolicyId: string, request: $_model.UpdateIntegrationPolicyRequest): Promise<$_model.UpdateIntegrationPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateIntegrationPolicyWithOptions(integrationPolicyId, request, headers, runtime);
  }

  /**
   * Updates a silence policy.
   * 
   * @remarks
   * Updates the configuration of a specified silence policy. If maintainWindowName is empty, the original name is retained. The description, filterSetting, effective, effectTimeRange, startTime, and endTime fields are updated based on the values in the request body. If these fields are not provided, they are set to empty. Call GetMaintainWindow to obtain the current configuration before you submit modifications.
   * This operation does not modify the enabled status of the policy. To enable or pause the policy, call EnableMaintainWindow or DisableMaintainWindow. The time configuration validation is the same as that of CreateMaintainWindow. If the policy name is duplicated within the same workspace, InvalidParameterValue is returned. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - UpdateMaintainWindowRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMaintainWindowResponse
   */
  async updateMaintainWindowWithOptions(maintainWindowId: string, request: $_model.UpdateMaintainWindowRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMaintainWindowResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMaintainWindow",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/maintainWindows/${$dara.URL.percentEncode(maintainWindowId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMaintainWindowResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMaintainWindowResponse({}));
  }

  /**
   * Updates a silence policy.
   * 
   * @remarks
   * Updates the configuration of a specified silence policy. If maintainWindowName is empty, the original name is retained. The description, filterSetting, effective, effectTimeRange, startTime, and endTime fields are updated based on the values in the request body. If these fields are not provided, they are set to empty. Call GetMaintainWindow to obtain the current configuration before you submit modifications.
   * This operation does not modify the enabled status of the policy. To enable or pause the policy, call EnableMaintainWindow or DisableMaintainWindow. The time configuration validation is the same as that of CreateMaintainWindow. If the policy name is duplicated within the same workspace, InvalidParameterValue is returned. If the specified silence policy does not exist, ResourceNotFound is returned.
   * 
   * @param request - UpdateMaintainWindowRequest
   * @returns UpdateMaintainWindowResponse
   */
  async updateMaintainWindow(maintainWindowId: string, request: $_model.UpdateMaintainWindowRequest): Promise<$_model.UpdateMaintainWindowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMaintainWindowWithOptions(maintainWindowId, request, headers, runtime);
  }

  /**
   * Modifies the native YAML, open-source version, OTLP receiving protocols, TLS credential references, or customer self-monitoring delivery configurations of a specified instance, or requests to restore the previous running configuration.
   * 
   * @remarks
   * Modifies the native YAML, open-source version, OTLP receiving protocols, TLS credential references, or customer self-monitoring delivery configurations of a specified instance, or requests to restore the previous running configuration.
   * 
   * @param request - UpdateManagedCollectorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateManagedCollectorResponse
   */
  async updateManagedCollectorWithOptions(workspace: string, collectorId: string, request: $_model.UpdateManagedCollectorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateManagedCollectorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      body["clientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.collectorVersion)) {
      body["collectorVersion"] = request.collectorVersion;
    }

    if (!$dara.isNull(request.configYaml)) {
      body["configYaml"] = request.configYaml;
    }

    if (!$dara.isNull(request.dryRun)) {
      body["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.expectedVersion)) {
      body["expectedVersion"] = request.expectedVersion;
    }

    if (!$dara.isNull(request.protocols)) {
      body["protocols"] = request.protocols;
    }

    if (!$dara.isNull(request.restorePrevious)) {
      body["restorePrevious"] = request.restorePrevious;
    }

    if (!$dara.isNull(request.telemetry)) {
      body["telemetry"] = request.telemetry;
    }

    if (!$dara.isNull(request.tlsSecretRef)) {
      body["tlsSecretRef"] = request.tlsSecretRef;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateManagedCollector",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/managedcollector/${$dara.URL.percentEncode(collectorId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateManagedCollectorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateManagedCollectorResponse({}));
  }

  /**
   * Modifies the native YAML, open-source version, OTLP receiving protocols, TLS credential references, or customer self-monitoring delivery configurations of a specified instance, or requests to restore the previous running configuration.
   * 
   * @remarks
   * Modifies the native YAML, open-source version, OTLP receiving protocols, TLS credential references, or customer self-monitoring delivery configurations of a specified instance, or requests to restore the previous running configuration.
   * 
   * @param request - UpdateManagedCollectorRequest
   * @returns UpdateManagedCollectorResponse
   */
  async updateManagedCollector(workspace: string, collectorId: string, request: $_model.UpdateManagedCollectorRequest): Promise<$_model.UpdateManagedCollectorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateManagedCollectorWithOptions(workspace, collectorId, request, headers, runtime);
  }

  /**
   * Updates a memory.
   * 
   * @param request - UpdateMemoryRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryResponse
   */
  async updateMemoryWithOptions(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.UpdateMemoryRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.metadata)) {
      body["metadata"] = request.metadata;
    }

    if (!$dara.isNull(request.text)) {
      body["text"] = request.text;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemory",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}/memory/${$dara.URL.percentEncode(memoryId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryResponse({}));
  }

  /**
   * Updates a memory.
   * 
   * @param request - UpdateMemoryRequest
   * @returns UpdateMemoryResponse
   */
  async updateMemory(workspace: string, memoryStoreName: string, memoryId: string, request: $_model.UpdateMemoryRequest): Promise<$_model.UpdateMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMemoryWithOptions(workspace, memoryStoreName, memoryId, request, headers, runtime);
  }

  /**
   * Modifies a memory store.
   * 
   * @param request - UpdateMemoryStoreRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryStoreResponse
   */
  async updateMemoryStoreWithOptions(workspace: string, memoryStoreName: string, request: $_model.UpdateMemoryStoreRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryStoreResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.customExtractionStrategies)) {
      body["customExtractionStrategies"] = request.customExtractionStrategies;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.extractionStrategies)) {
      body["extractionStrategies"] = request.extractionStrategies;
    }

    if (!$dara.isNull(request.shortTermTtl)) {
      body["shortTermTtl"] = request.shortTermTtl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemoryStore",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/memorystore/${$dara.URL.percentEncode(memoryStoreName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryStoreResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryStoreResponse({}));
  }

  /**
   * Modifies a memory store.
   * 
   * @param request - UpdateMemoryStoreRequest
   * @returns UpdateMemoryStoreResponse
   */
  async updateMemoryStore(workspace: string, memoryStoreName: string, request: $_model.UpdateMemoryStoreRequest): Promise<$_model.UpdateMemoryStoreResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMemoryStoreWithOptions(workspace, memoryStoreName, request, headers, runtime);
  }

  /**
   * Updates a mission.
   * 
   * @param request - UpdateMissionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMissionResponse
   */
  async updateMissionWithOptions(name: string, request: $_model.UpdateMissionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMissionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.blueprint)) {
      body["blueprint"] = request.blueprint;
    }

    if (!$dara.isNull(request.configuration)) {
      body["configuration"] = request.configuration;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.digitalEmployeeName)) {
      body["digitalEmployeeName"] = request.digitalEmployeeName;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.enabled)) {
      body["enabled"] = request.enabled;
    }

    if (!$dara.isNull(request.notification)) {
      body["notification"] = request.notification;
    }

    if (!$dara.isNull(request.notificationPolicy)) {
      body["notificationPolicy"] = request.notificationPolicy;
    }

    if (!$dara.isNull(request.variables)) {
      body["variables"] = request.variables;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMission",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/mission/${$dara.URL.percentEncode(name)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMissionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMissionResponse({}));
  }

  /**
   * Updates a mission.
   * 
   * @param request - UpdateMissionRequest
   * @returns UpdateMissionResponse
   */
  async updateMission(name: string, request: $_model.UpdateMissionRequest): Promise<$_model.UpdateMissionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateMissionWithOptions(name, request, headers, runtime);
  }

  /**
   * Updates a notification policy.
   * 
   * @remarks
   * Updates a notification policy by using the workspace and the request body that includes the UUID and version. The version is an optimistic lock version number and must match the current record in the backend. Otherwise, an OptimisticLockFailed error is returned. After the update succeeds, the latest policy details are returned.
   * 
   * @param request - UpdateNotifyPolicyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNotifyPolicyResponse
   */
  async updateNotifyPolicyWithOptions(request: $_model.UpdateNotifyPolicyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNotifyPolicyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNotifyPolicy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/notify-policy/update`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNotifyPolicyResponse({}));
  }

  /**
   * Updates a notification policy.
   * 
   * @remarks
   * Updates a notification policy by using the workspace and the request body that includes the UUID and version. The version is an optimistic lock version number and must match the current record in the backend. Otherwise, an OptimisticLockFailed error is returned. After the update succeeds, the latest policy details are returned.
   * 
   * @param request - UpdateNotifyPolicyRequest
   * @returns UpdateNotifyPolicyResponse
   */
  async updateNotifyPolicy(request: $_model.UpdateNotifyPolicyRequest): Promise<$_model.UpdateNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateNotifyPolicyWithOptions(request, headers, runtime);
  }

  /**
   * Updates a notification policy.
   * 
   * @param request - UpdateNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateNotifyStrategyResponse
   */
  async updateNotifyStrategyWithOptions(notifyStrategyId: string, request: $_model.UpdateNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/notifyStrategies/${$dara.URL.percentEncode(notifyStrategyId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateNotifyStrategyResponse({}));
  }

  /**
   * Updates a notification policy.
   * 
   * @param request - UpdateNotifyStrategyRequest
   * @returns UpdateNotifyStrategyResponse
   */
  async updateNotifyStrategy(notifyStrategyId: string, request: $_model.UpdateNotifyStrategyRequest): Promise<$_model.UpdateNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateNotifyStrategyWithOptions(notifyStrategyId, request, headers, runtime);
  }

  /**
   * Updates an on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - UpdateOncallScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateOncallScheduleResponse
   */
  async updateOncallScheduleWithOptions(oncallScheduleId: string, request: $_model.UpdateOncallScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateOncallScheduleResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.oncallScheduleName)) {
      body["oncallScheduleName"] = request.oncallScheduleName;
    }

    if (!$dara.isNull(request.rotations)) {
      body["rotations"] = request.rotations;
    }

    if (!$dara.isNull(request.shiftRobotId)) {
      body["shiftRobotId"] = request.shiftRobotId;
    }

    if (!$dara.isNull(request.substitudes)) {
      body["substitudes"] = request.substitudes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateOncallSchedule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallSchedule/${$dara.URL.percentEncode(oncallScheduleId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateOncallScheduleResponse>(await this.callApi(params, req, runtime), new $_model.UpdateOncallScheduleResponse({}));
  }

  /**
   * Updates an on-call schedule.
   * 
   * @remarks
   * Creates an on-call schedule.
   * 
   * @param request - UpdateOncallScheduleRequest
   * @returns UpdateOncallScheduleResponse
   */
  async updateOncallSchedule(oncallScheduleId: string, request: $_model.UpdateOncallScheduleRequest): Promise<$_model.UpdateOncallScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateOncallScheduleWithOptions(oncallScheduleId, request, headers, runtime);
  }

  /**
   * Updates a pipeline.
   * 
   * @param request - UpdatePipelineRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePipelineResponse
   */
  async updatePipelineWithOptions(workspace: string, pipelineName: string, request: $_model.UpdatePipelineRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePipelineResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.executePolicy)) {
      body["executePolicy"] = request.executePolicy;
    }

    if (!$dara.isNull(request.pipeline)) {
      body["pipeline"] = request.pipeline;
    }

    if (!$dara.isNull(request.sink)) {
      body["sink"] = request.sink;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePipeline",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/pipeline/${$dara.URL.percentEncode(pipelineName)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePipelineResponse({}));
  }

  /**
   * Updates a pipeline.
   * 
   * @param request - UpdatePipelineRequest
   * @returns UpdatePipelineResponse
   */
  async updatePipeline(workspace: string, pipelineName: string, request: $_model.UpdatePipelineRequest): Promise<$_model.UpdatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePipelineWithOptions(workspace, pipelineName, request, headers, runtime);
  }

  /**
   * Updates a Prometheus instance.
   * 
   * @remarks
   * Updates the information of a Prometheus instance.
   * 
   * @param request - UpdatePrometheusInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePrometheusInstanceResponse
   */
  async updatePrometheusInstanceWithOptions(prometheusInstanceId: string, request: $_model.UpdatePrometheusInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePrometheusInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.archiveDuration)) {
      body["archiveDuration"] = request.archiveDuration;
    }

    if (!$dara.isNull(request.authFreeReadPolicy)) {
      body["authFreeReadPolicy"] = request.authFreeReadPolicy;
    }

    if (!$dara.isNull(request.authFreeWritePolicy)) {
      body["authFreeWritePolicy"] = request.authFreeWritePolicy;
    }

    if (!$dara.isNull(request.dryrun)) {
      body["dryrun"] = request.dryrun;
    }

    if (!$dara.isNull(request.enableAuthFreeRead)) {
      body["enableAuthFreeRead"] = request.enableAuthFreeRead;
    }

    if (!$dara.isNull(request.enableAuthFreeWrite)) {
      body["enableAuthFreeWrite"] = request.enableAuthFreeWrite;
    }

    if (!$dara.isNull(request.enableAuthToken)) {
      body["enableAuthToken"] = request.enableAuthToken;
    }

    if (!$dara.isNull(request.paymentType)) {
      body["paymentType"] = request.paymentType;
    }

    if (!$dara.isNull(request.prometheusInstanceName)) {
      body["prometheusInstanceName"] = request.prometheusInstanceName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.storageDuration)) {
      body["storageDuration"] = request.storageDuration;
    }

    if (!$dara.isNull(request.storeConfig)) {
      body["storeConfig"] = request.storeConfig;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePrometheusInstance",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-instances/${$dara.URL.percentEncode(prometheusInstanceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePrometheusInstanceResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePrometheusInstanceResponse({}));
  }

  /**
   * Updates a Prometheus instance.
   * 
   * @remarks
   * Updates the information of a Prometheus instance.
   * 
   * @param request - UpdatePrometheusInstanceRequest
   * @returns UpdatePrometheusInstanceResponse
   */
  async updatePrometheusInstance(prometheusInstanceId: string, request: $_model.UpdatePrometheusInstanceRequest): Promise<$_model.UpdatePrometheusInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePrometheusInstanceWithOptions(prometheusInstanceId, request, headers, runtime);
  }

  /**
   * Updates the user configuration for Prometheus. Note: Modifying settingKey=financeUsageRegion switches Prometheus usage data to Log Service in the specified region, and historical usage data will no longer be available in the Prometheus console.
   * 
   * @param request - UpdatePrometheusUserSettingRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePrometheusUserSettingResponse
   */
  async updatePrometheusUserSettingWithOptions(settingKey: string, request: $_model.UpdatePrometheusUserSettingRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePrometheusUserSettingResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.settingValue)) {
      query["settingValue"] = request.settingValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePrometheusUserSetting",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-user-setting/${$dara.URL.percentEncode(settingKey)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePrometheusUserSettingResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePrometheusUserSettingResponse({}));
  }

  /**
   * Updates the user configuration for Prometheus. Note: Modifying settingKey=financeUsageRegion switches Prometheus usage data to Log Service in the specified region, and historical usage data will no longer be available in the Prometheus console.
   * 
   * @param request - UpdatePrometheusUserSettingRequest
   * @returns UpdatePrometheusUserSettingResponse
   */
  async updatePrometheusUserSetting(settingKey: string, request: $_model.UpdatePrometheusUserSettingRequest): Promise<$_model.UpdatePrometheusUserSettingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePrometheusUserSettingWithOptions(settingKey, request, headers, runtime);
  }

  /**
   * Updates the information of a Prometheus view instance.
   * 
   * @remarks
   * Updates the information of a Prometheus view instance.
   * 
   * @param request - UpdatePrometheusViewRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePrometheusViewResponse
   */
  async updatePrometheusViewWithOptions(prometheusViewId: string, request: $_model.UpdatePrometheusViewRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePrometheusViewResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.authFreeReadPolicy)) {
      body["authFreeReadPolicy"] = request.authFreeReadPolicy;
    }

    if (!$dara.isNull(request.enableAuthFreeRead)) {
      body["enableAuthFreeRead"] = request.enableAuthFreeRead;
    }

    if (!$dara.isNull(request.enableAuthToken)) {
      body["enableAuthToken"] = request.enableAuthToken;
    }

    if (!$dara.isNull(request.prometheusInstances)) {
      body["prometheusInstances"] = request.prometheusInstances;
    }

    if (!$dara.isNull(request.prometheusViewName)) {
      body["prometheusViewName"] = request.prometheusViewName;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.workspace)) {
      body["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePrometheusView",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/prometheus-views/${$dara.URL.percentEncode(prometheusViewId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePrometheusViewResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePrometheusViewResponse({}));
  }

  /**
   * Updates the information of a Prometheus view instance.
   * 
   * @remarks
   * Updates the information of a Prometheus view instance.
   * 
   * @param request - UpdatePrometheusViewRequest
   * @returns UpdatePrometheusViewResponse
   */
  async updatePrometheusView(prometheusViewId: string, request: $_model.UpdatePrometheusViewRequest): Promise<$_model.UpdatePrometheusViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updatePrometheusViewWithOptions(prometheusViewId, request, headers, runtime);
  }

  /**
   * Updates the application observability service.
   * 
   * @param request - UpdateServiceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceResponse
   */
  async updateServiceWithOptions(workspace: string, serviceId: string, request: $_model.UpdateServiceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    if (!$dara.isNull(request.displayName)) {
      body["displayName"] = request.displayName;
    }

    if (!$dara.isNull(request.serviceStatus)) {
      body["serviceStatus"] = request.serviceStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateService",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceResponse({}));
  }

  /**
   * Updates the application observability service.
   * 
   * @param request - UpdateServiceRequest
   * @returns UpdateServiceResponse
   */
  async updateService(workspace: string, serviceId: string, request: $_model.UpdateServiceRequest): Promise<$_model.UpdateServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Updates a service association entry.
   * 
   * @remarks
   * Updates an existing service association entry.
   * 
   * @param request - UpdateServiceRecordRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateServiceRecordResponse
   */
  async updateServiceRecordWithOptions(workspace: string, serviceId: string, request: $_model.UpdateServiceRecordRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateServiceRecordResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.recordContent)) {
      body["recordContent"] = request.recordContent;
    }

    if (!$dara.isNull(request.recordType)) {
      body["recordType"] = request.recordType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateServiceRecord",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/service/${$dara.URL.percentEncode(serviceId)}/record`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateServiceRecordResponse>(await this.callApi(params, req, runtime), new $_model.UpdateServiceRecordResponse({}));
  }

  /**
   * Updates a service association entry.
   * 
   * @remarks
   * Updates an existing service association entry.
   * 
   * @param request - UpdateServiceRecordRequest
   * @returns UpdateServiceRecordResponse
   */
  async updateServiceRecord(workspace: string, serviceId: string, request: $_model.UpdateServiceRecordRequest): Promise<$_model.UpdateServiceRecordResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateServiceRecordWithOptions(workspace, serviceId, request, headers, runtime);
  }

  /**
   * Updates the configuration of an existing site monitoring task based on the task ID.
   * 
   * @param request - UpdateSiteMonitorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSiteMonitorResponse
   */
  async updateSiteMonitorWithOptions(taskId: string, request: $_model.UpdateSiteMonitorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSiteMonitorResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.address)) {
      body["address"] = request.address;
    }

    if (!$dara.isNull(request.customSchedule)) {
      body["customSchedule"] = request.customSchedule;
    }

    if (!$dara.isNull(request.interval)) {
      body["interval"] = request.interval;
    }

    if (!$dara.isNull(request.intervalUnit)) {
      body["intervalUnit"] = request.intervalUnit;
    }

    if (!$dara.isNull(request.ispCities)) {
      body["ispCities"] = request.ispCities;
    }

    if (!$dara.isNull(request.option)) {
      body["option"] = request.option;
    }

    if (!$dara.isNull(request.taskName)) {
      body["taskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSiteMonitor",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/sitemonitor/${$dara.URL.percentEncode(taskId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSiteMonitorResponse({}));
  }

  /**
   * Updates the configuration of an existing site monitoring task based on the task ID.
   * 
   * @param request - UpdateSiteMonitorRequest
   * @returns UpdateSiteMonitorResponse
   */
  async updateSiteMonitor(taskId: string, request: $_model.UpdateSiteMonitorRequest): Promise<$_model.UpdateSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSiteMonitorWithOptions(taskId, request, headers, runtime);
  }

  /**
   * Updates a subscription.
   * 
   * @param request - UpdateSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSubscriptionResponse
   */
  async updateSubscriptionWithOptions(subscriptionId: string, request: $_model.UpdateSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSubscription",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/subscriptions/${$dara.URL.percentEncode(subscriptionId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSubscriptionResponse({}));
  }

  /**
   * Updates a subscription.
   * 
   * @param request - UpdateSubscriptionRequest
   * @returns UpdateSubscriptionResponse
   */
  async updateSubscription(subscriptionId: string, request: $_model.UpdateSubscriptionRequest): Promise<$_model.UpdateSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSubscriptionWithOptions(subscriptionId, request, headers, runtime);
  }

  /**
   * Updates the subscription and notification policy in a specified workspace and returns the updated policy.
   * 
   * @param request - UpdateSubscriptionAndNotifyStrategyRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSubscriptionAndNotifyStrategyResponse
   */
  async updateSubscriptionAndNotifyStrategyWithOptions(request: $_model.UpdateSubscriptionAndNotifyStrategyRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSubscriptionAndNotifyStrategyResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSubscriptionAndNotifyStrategy",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/api/eventbase/strategy/subscription-and-notify/update`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSubscriptionAndNotifyStrategyResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSubscriptionAndNotifyStrategyResponse({}));
  }

  /**
   * Updates the subscription and notification policy in a specified workspace and returns the updated policy.
   * 
   * @param request - UpdateSubscriptionAndNotifyStrategyRequest
   * @returns UpdateSubscriptionAndNotifyStrategyResponse
   */
  async updateSubscriptionAndNotifyStrategy(request: $_model.UpdateSubscriptionAndNotifyStrategyRequest): Promise<$_model.UpdateSubscriptionAndNotifyStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateSubscriptionAndNotifyStrategyWithOptions(request, headers, runtime);
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates a session.
   * 
   * @param request - UpdateThreadRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateThreadResponse
   */
  async updateThreadWithOptions(name: string, threadId: string, request: $_model.UpdateThreadRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateThreadResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attributes)) {
      body["attributes"] = request.attributes;
    }

    if (!$dara.isNull(request.status)) {
      body["status"] = request.status;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateThread",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/digitalEmployee/${$dara.URL.percentEncode(name)}/thread/${$dara.URL.percentEncode(threadId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateThreadResponse>(await this.callApi(params, req, runtime), new $_model.UpdateThreadResponse({}));
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates a session.
   * 
   * @param request - UpdateThreadRequest
   * @returns UpdateThreadResponse
   */
  async updateThread(name: string, threadId: string, request: $_model.UpdateThreadRequest): Promise<$_model.UpdateThreadResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateThreadWithOptions(name, threadId, request, headers, runtime);
  }

  /**
   * Updates an event processing flow.
   * 
   * @param request - UpdateTransformerRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTransformerResponse
   */
  async updateTransformerWithOptions(transformerId: string, request: $_model.UpdateTransformerRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTransformerResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(request.body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTransformer",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/transformers/${$dara.URL.percentEncode(transformerId)}`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTransformerResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTransformerResponse({}));
  }

  /**
   * Updates an event processing flow.
   * 
   * @param request - UpdateTransformerRequest
   * @returns UpdateTransformerResponse
   */
  async updateTransformer(transformerId: string, request: $_model.UpdateTransformerRequest): Promise<$_model.UpdateTransformerResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTransformerWithOptions(transformerId, request, headers, runtime);
  }

  /**
   * Modifies the execution order of an event processing flow.
   * 
   * @param request - UpdateTransformerSortIdRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTransformerSortIdResponse
   */
  async updateTransformerSortIdWithOptions(transformerId: string, request: $_model.UpdateTransformerSortIdRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTransformerSortIdResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.sortId)) {
      query["sortId"] = request.sortId;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTransformerSortId",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/transformers/${$dara.URL.percentEncode(transformerId)}/updateSortId`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTransformerSortIdResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTransformerSortIdResponse({}));
  }

  /**
   * Modifies the execution order of an event processing flow.
   * 
   * @param request - UpdateTransformerSortIdRequest
   * @returns UpdateTransformerSortIdResponse
   */
  async updateTransformerSortId(transformerId: string, request: $_model.UpdateTransformerSortIdRequest): Promise<$_model.UpdateTransformerSortIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTransformerSortIdWithOptions(transformerId, request, headers, runtime);
  }

  /**
   * Updates the configuration of a Umodel.
   * 
   * @remarks
   * Updates the configuration of a Umodel.
   * 
   * @param request - UpdateUmodelRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateUmodelResponse
   */
  async updateUmodelWithOptions(workspace: string, request: $_model.UpdateUmodelRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateUmodelResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.description)) {
      body["description"] = request.description;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateUmodel",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateUmodelResponse>(await this.callApi(params, req, runtime), new $_model.UpdateUmodelResponse({}));
  }

  /**
   * Updates the configuration of a Umodel.
   * 
   * @remarks
   * Updates the configuration of a Umodel.
   * 
   * @param request - UpdateUmodelRequest
   * @returns UpdateUmodelResponse
   */
  async updateUmodel(workspace: string, request: $_model.UpdateUmodelRequest): Promise<$_model.UpdateUmodelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateUmodelWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Updates the referenced public Umodel schema.
   * 
   * @param request - UpsertUmodelCommonSchemaRefRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertUmodelCommonSchemaRefResponse
   */
  async upsertUmodelCommonSchemaRefWithOptions(workspace: string, request: $_model.UpsertUmodelCommonSchemaRefRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertUmodelCommonSchemaRefResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.group)) {
      query["group"] = request.group;
    }

    if (!$dara.isNull(request.version)) {
      query["version"] = request.version;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertUmodelCommonSchemaRef",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel/common-schema-ref`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertUmodelCommonSchemaRefResponse>(await this.callApi(params, req, runtime), new $_model.UpsertUmodelCommonSchemaRefResponse({}));
  }

  /**
   * Updates the referenced public Umodel schema.
   * 
   * @param request - UpsertUmodelCommonSchemaRefRequest
   * @returns UpsertUmodelCommonSchemaRefResponse
   */
  async upsertUmodelCommonSchemaRef(workspace: string, request: $_model.UpsertUmodelCommonSchemaRefRequest): Promise<$_model.UpsertUmodelCommonSchemaRefResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upsertUmodelCommonSchemaRefWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Writes Umodel elements.
   * 
   * @param request - UpsertUmodelDataRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpsertUmodelDataResponse
   */
  async upsertUmodelDataWithOptions(workspace: string, request: $_model.UpsertUmodelDataRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpsertUmodelDataResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.dryRun)) {
      query["dryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.method)) {
      query["method"] = request.method;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.elements)) {
      body["elements"] = request.elements;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpsertUmodelData",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/workspace/${$dara.URL.percentEncode(workspace)}/umodel/data`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpsertUmodelDataResponse>(await this.callApi(params, req, runtime), new $_model.UpsertUmodelDataResponse({}));
  }

  /**
   * Writes Umodel elements.
   * 
   * @param request - UpsertUmodelDataRequest
   * @returns UpsertUmodelDataResponse
   */
  async upsertUmodelData(workspace: string, request: $_model.UpsertUmodelDataRequest): Promise<$_model.UpsertUmodelDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.upsertUmodelDataWithOptions(workspace, request, headers, runtime);
  }

  /**
   * Verifies the text message verification code of the operator in the CloudMonitor Event Center and returns the operator name and operation token upon successful verification.
   * 
   * @param request - VerifyItsmOperatorRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyItsmOperatorResponse
   */
  async verifyItsmOperatorWithOptions(request: $_model.VerifyItsmOperatorRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyItsmOperatorResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.contactId)) {
      query["contactId"] = request.contactId;
    }

    if (!$dara.isNull(request.phone)) {
      query["phone"] = request.phone;
    }

    if (!$dara.isNull(request.phoneCode)) {
      query["phoneCode"] = request.phoneCode;
    }

    if (!$dara.isNull(request.session)) {
      query["session"] = request.session;
    }

    if (!$dara.isNull(request.workspace)) {
      query["workspace"] = request.workspace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyItsmOperator",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/auth/verify`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyItsmOperatorResponse>(await this.callApi(params, req, runtime), new $_model.VerifyItsmOperatorResponse({}));
  }

  /**
   * Verifies the text message verification code of the operator in the CloudMonitor Event Center and returns the operator name and operation token upon successful verification.
   * 
   * @param request - VerifyItsmOperatorRequest
   * @returns VerifyItsmOperatorResponse
   */
  async verifyItsmOperator(request: $_model.VerifyItsmOperatorRequest): Promise<$_model.VerifyItsmOperatorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyItsmOperatorWithOptions(request, headers, runtime);
  }

  /**
   * Queries the on-call calendar of a specified on-call schedule within a given date range, and returns the contacts and start and end times of each on-call period grouped by shift name.
   * 
   * @remarks
   * Retrieves the on-call calendar. Returns the on-call arrangements for a specified on-call schedule within the queried date range. The response is grouped by shift name, where each key is a shift name and the value is a list of on-call periods for that shift. Each period includes the on-call contact and the start and end times.
   * 
   * @param request - ViewOncallScheduleRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ViewOncallScheduleResponse
   */
  async viewOncallScheduleWithOptions(oncallScheduleId: string, request: $_model.ViewOncallScheduleRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ViewOncallScheduleResponse> {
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
      action: "ViewOncallSchedule",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/oncallSchedule/${$dara.URL.percentEncode(oncallScheduleId)}/calendar`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ViewOncallScheduleResponse>(await this.callApi(params, req, runtime), new $_model.ViewOncallScheduleResponse({}));
  }

  /**
   * Queries the on-call calendar of a specified on-call schedule within a given date range, and returns the contacts and start and end times of each on-call period grouped by shift name.
   * 
   * @remarks
   * Retrieves the on-call calendar. Returns the on-call arrangements for a specified on-call schedule within the queried date range. The response is grouped by shift name, where each key is a shift name and the value is a list of on-call periods for that shift. Each period includes the on-call contact and the start and end times.
   * 
   * @param request - ViewOncallScheduleRequest
   * @returns ViewOncallScheduleResponse
   */
  async viewOncallSchedule(oncallScheduleId: string, request: $_model.ViewOncallScheduleRequest): Promise<$_model.ViewOncallScheduleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.viewOncallScheduleWithOptions(oncallScheduleId, request, headers, runtime);
  }

  /**
   * Writes materials to an entity profile.
   * 
   * @remarks
   * Writes inspection raw text or architecture documents to an entity profile. For architecture documents, fact extraction is completed before this call returns, and summary refresh starts immediately.
   * 
   * @param request - WriteEntityPortraitRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns WriteEntityPortraitResponse
   */
  async writeEntityPortraitWithOptions(workspace: string, entityType: string, entityId: string, request: $_model.WriteEntityPortraitRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.WriteEntityPortraitResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.dimension)) {
      body["dimension"] = request.dimension;
    }

    if (!$dara.isNull(request.docSlug)) {
      body["docSlug"] = request.docSlug;
    }

    if (!$dara.isNull(request.kind)) {
      body["kind"] = request.kind;
    }

    if (!$dara.isNull(request.occurredAt)) {
      body["occurredAt"] = request.occurredAt;
    }

    if (!$dara.isNull(request.source)) {
      body["source"] = request.source;
    }

    if (!$dara.isNull(request.syncIngest)) {
      body["syncIngest"] = request.syncIngest;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "WriteEntityPortrait",
      version: "2024-03-30",
      protocol: "HTTPS",
      pathname: `/v1/workspaces/${$dara.URL.percentEncode(workspace)}/entities/${$dara.URL.percentEncode(entityType)}/${$dara.URL.percentEncode(entityId)}/portrait`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.WriteEntityPortraitResponse>(await this.callApi(params, req, runtime), new $_model.WriteEntityPortraitResponse({}));
  }

  /**
   * Writes materials to an entity profile.
   * 
   * @remarks
   * Writes inspection raw text or architecture documents to an entity profile. For architecture documents, fact extraction is completed before this call returns, and summary refresh starts immediately.
   * 
   * @param request - WriteEntityPortraitRequest
   * @returns WriteEntityPortraitResponse
   */
  async writeEntityPortrait(workspace: string, entityType: string, entityId: string, request: $_model.WriteEntityPortraitRequest): Promise<$_model.WriteEntityPortraitResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.writeEntityPortraitWithOptions(workspace, entityType, entityId, request, headers, runtime);
  }

}
