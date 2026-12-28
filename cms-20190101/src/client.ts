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
   * Activates the corresponding alert notification method by using the site identifier and verification code.
   * 
   * @param request - ActiveContactChannelRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ActiveContactChannelResponse
   */
  async activeContactChannelWithOptions(request: $_model.ActiveContactChannelRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ActiveContactChannelResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.activeCode)) {
      query["ActiveCode"] = request.activeCode;
    }

    if (!$dara.isNull(request.channel)) {
      query["Channel"] = request.channel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ActiveContactChannel",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ActiveContactChannelResponse>(await this.callApi(params, req, runtime), new $_model.ActiveContactChannelResponse({}));
  }

  /**
   * Activates the corresponding alert notification method by using the site identifier and verification code.
   * 
   * @param request - ActiveContactChannelRequest
   * @returns ActiveContactChannelResponse
   */
  async activeContactChannel(request: $_model.ActiveContactChannelRequest): Promise<$_model.ActiveContactChannelResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.activeContactChannelWithOptions(request, runtime);
  }

  /**
   * Attaches tags to a specified application group.
   * 
   * @remarks
   * This topic provides an example to attach a tag to the application group `7301****`. The tag key is `key1` and the tag value is `value1`.
   * 
   * @param request - AddTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTagsResponse
   */
  async addTagsWithOptions(request: $_model.AddTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupIds)) {
      query["GroupIds"] = request.groupIds;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTags",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTagsResponse>(await this.callApi(params, req, runtime), new $_model.AddTagsResponse({}));
  }

  /**
   * Attaches tags to a specified application group.
   * 
   * @remarks
   * This topic provides an example to attach a tag to the application group `7301****`. The tag key is `key1` and the tag value is `value1`.
   * 
   * @param request - AddTagsRequest
   * @returns AddTagsResponse
   */
  async addTags(request: $_model.AddTagsRequest): Promise<$_model.AddTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTagsWithOptions(request, runtime);
  }

  /**
   * Applies an alert template to an application group to generate alert rules.
   * 
   * @remarks
   * This topic provides an example of applying the alert template `700****` to the application group `123456`. The ID of the generated alert rule is `applyTemplate8ab74c6b-9f27-47ab-8841-de01dc08****`, and the name is `test123`.
   * 
   * @param request - ApplyMetricRuleTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ApplyMetricRuleTemplateResponse
   */
  async applyMetricRuleTemplateWithOptions(request: $_model.ApplyMetricRuleTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ApplyMetricRuleTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appendMode)) {
      query["AppendMode"] = request.appendMode;
    }

    if (!$dara.isNull(request.applyMode)) {
      query["ApplyMode"] = request.applyMode;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.enableEndTime)) {
      query["EnableEndTime"] = request.enableEndTime;
    }

    if (!$dara.isNull(request.enableStartTime)) {
      query["EnableStartTime"] = request.enableStartTime;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.notifyLevel)) {
      query["NotifyLevel"] = request.notifyLevel;
    }

    if (!$dara.isNull(request.silenceTime)) {
      query["SilenceTime"] = request.silenceTime;
    }

    if (!$dara.isNull(request.templateIds)) {
      query["TemplateIds"] = request.templateIds;
    }

    if (!$dara.isNull(request.webhook)) {
      query["Webhook"] = request.webhook;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ApplyMetricRuleTemplate",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ApplyMetricRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ApplyMetricRuleTemplateResponse({}));
  }

  /**
   * Applies an alert template to an application group to generate alert rules.
   * 
   * @remarks
   * This topic provides an example of applying the alert template `700****` to the application group `123456`. The ID of the generated alert rule is `applyTemplate8ab74c6b-9f27-47ab-8841-de01dc08****`, and the name is `test123`.
   * 
   * @param request - ApplyMetricRuleTemplateRequest
   * @returns ApplyMetricRuleTemplateResponse
   */
  async applyMetricRuleTemplate(request: $_model.ApplyMetricRuleTemplateRequest): Promise<$_model.ApplyMetricRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.applyMetricRuleTemplateWithOptions(request, runtime);
  }

  /**
   * Creates multiple site monitoring tasks in a batch.
   * 
   * @remarks
   * This topic provides an example of creating a site monitoring task named `HangZhou_ECS1`. The monitored address of the task is `https://www.aliyun.com`, and the monitoring type is `HTTP`. The response shows that the site monitoring task is created. The name of the task is `HangZhou_ECS1`, and the ID is `679fbe4f-b80b-4706-91b2-5427b43e****`.
   * 
   * @param request - BatchCreateInstantSiteMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchCreateInstantSiteMonitorResponse
   */
  async batchCreateInstantSiteMonitorWithOptions(request: $_model.BatchCreateInstantSiteMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchCreateInstantSiteMonitorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskList)) {
      query["TaskList"] = request.taskList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchCreateInstantSiteMonitor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchCreateInstantSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.BatchCreateInstantSiteMonitorResponse({}));
  }

  /**
   * Creates multiple site monitoring tasks in a batch.
   * 
   * @remarks
   * This topic provides an example of creating a site monitoring task named `HangZhou_ECS1`. The monitored address of the task is `https://www.aliyun.com`, and the monitoring type is `HTTP`. The response shows that the site monitoring task is created. The name of the task is `HangZhou_ECS1`, and the ID is `679fbe4f-b80b-4706-91b2-5427b43e****`.
   * 
   * @param request - BatchCreateInstantSiteMonitorRequest
   * @returns BatchCreateInstantSiteMonitorResponse
   */
  async batchCreateInstantSiteMonitor(request: $_model.BatchCreateInstantSiteMonitorRequest): Promise<$_model.BatchCreateInstantSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchCreateInstantSiteMonitorWithOptions(request, runtime);
  }

  /**
   * Exports the monitoring data defined in the Cursor operation.
   * 
   * @remarks
   * ### Before you begin
   * Make sure that you have called the [Cursor](https://help.aliyun.com/document_detail/2330730.html) operation to obtain the initial `Cursor`.
   * ### Usage notes
   * This topic provides an example on how to export the monitoring data of the `cpu_idle` metric for the `acs_ecs_dashboard` Alibaba Cloud service by using an initial `Cursor`. A maximum of 1,000 data records are returned each time.
   * 
   * @param tmpReq - BatchExportRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BatchExportResponse
   */
  async batchExportWithOptions(tmpReq: $_model.BatchExportRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BatchExportResponse> {
    tmpReq.validate();
    let request = new $_model.BatchExportShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.measurements)) {
      request.measurementsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.measurements, "Measurements", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.cursor)) {
      body["Cursor"] = request.cursor;
    }

    if (!$dara.isNull(request.length)) {
      body["Length"] = request.length;
    }

    if (!$dara.isNull(request.measurementsShrink)) {
      body["Measurements"] = request.measurementsShrink;
    }

    if (!$dara.isNull(request.metric)) {
      body["Metric"] = request.metric;
    }

    if (!$dara.isNull(request.namespace)) {
      body["Namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BatchExport",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BatchExportResponse>(await this.callApi(params, req, runtime), new $_model.BatchExportResponse({}));
  }

  /**
   * Exports the monitoring data defined in the Cursor operation.
   * 
   * @remarks
   * ### Before you begin
   * Make sure that you have called the [Cursor](https://help.aliyun.com/document_detail/2330730.html) operation to obtain the initial `Cursor`.
   * ### Usage notes
   * This topic provides an example on how to export the monitoring data of the `cpu_idle` metric for the `acs_ecs_dashboard` Alibaba Cloud service by using an initial `Cursor`. A maximum of 1,000 data records are returned each time.
   * 
   * @param request - BatchExportRequest
   * @returns BatchExportResponse
   */
  async batchExport(request: $_model.BatchExportRequest): Promise<$_model.BatchExportResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.batchExportWithOptions(request, runtime);
  }

  /**
   * Invokes the CreateDynamicTagGroup operation to automatically create an application group based on tags.
   * 
   * @remarks
   * This operation supports the following Alibaba Cloud services: Elastic Computing Service (ECS) servers, ApsaraDB RDS databases, and Server Load Balancer (SLB).
   * This topic provides an example of automatically creating an application group for resources that are attached with the `ecs_instance` tag key. The alert contact group of the application group is `ECS_Group`.
   * 
   * @param request - CreateDynamicTagGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDynamicTagGroupResponse
   */
  async createDynamicTagGroupWithOptions(request: $_model.CreateDynamicTagGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDynamicTagGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.contactGroupList)) {
      query["ContactGroupList"] = request.contactGroupList;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.enableInstallAgent)) {
      query["EnableInstallAgent"] = request.enableInstallAgent;
    }

    if (!$dara.isNull(request.enableSubscribeEvent)) {
      query["EnableSubscribeEvent"] = request.enableSubscribeEvent;
    }

    if (!$dara.isNull(request.matchExpress)) {
      query["MatchExpress"] = request.matchExpress;
    }

    if (!$dara.isNull(request.matchExpressFilterRelation)) {
      query["MatchExpressFilterRelation"] = request.matchExpressFilterRelation;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    if (!$dara.isNull(request.tagRegionId)) {
      query["TagRegionId"] = request.tagRegionId;
    }

    if (!$dara.isNull(request.templateIdList)) {
      query["TemplateIdList"] = request.templateIdList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDynamicTagGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDynamicTagGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateDynamicTagGroupResponse({}));
  }

  /**
   * Invokes the CreateDynamicTagGroup operation to automatically create an application group based on tags.
   * 
   * @remarks
   * This operation supports the following Alibaba Cloud services: Elastic Computing Service (ECS) servers, ApsaraDB RDS databases, and Server Load Balancer (SLB).
   * This topic provides an example of automatically creating an application group for resources that are attached with the `ecs_instance` tag key. The alert contact group of the application group is `ECS_Group`.
   * 
   * @param request - CreateDynamicTagGroupRequest
   * @returns CreateDynamicTagGroupResponse
   */
  async createDynamicTagGroup(request: $_model.CreateDynamicTagGroupRequest): Promise<$_model.CreateDynamicTagGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createDynamicTagGroupWithOptions(request, runtime);
  }

  /**
   * Creates alert rules in batches for a specified application group.
   * 
   * @remarks
   * This topic provides an example on how to create an alert rule for the `cpu_total` metric of the Alibaba Cloud service Elastic Compute Service (ECS) in the application group `123456`. The alert rule ID is `456789`, the alert rule name is `ECS_Rule1`, the alert level is `Critical`, the statistical method is `Average`, the threshold comparison operator is `GreaterThanOrEqualToThreshold`, the threshold is `90`, and the retry count is `3`. The response shows that the alert rule `ECS_Rule1` is created.
   * 
   * @param request - CreateGroupMetricRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupMetricRulesResponse
   */
  async createGroupMetricRulesWithOptions(request: $_model.CreateGroupMetricRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupMetricRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupMetricRules)) {
      query["GroupMetricRules"] = request.groupMetricRules;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupMetricRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupMetricRulesResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupMetricRulesResponse({}));
  }

  /**
   * Creates alert rules in batches for a specified application group.
   * 
   * @remarks
   * This topic provides an example on how to create an alert rule for the `cpu_total` metric of the Alibaba Cloud service Elastic Compute Service (ECS) in the application group `123456`. The alert rule ID is `456789`, the alert rule name is `ECS_Rule1`, the alert level is `Critical`, the statistical method is `Average`, the threshold comparison operator is `GreaterThanOrEqualToThreshold`, the threshold is `90`, and the retry count is `3`. The response shows that the alert rule `ECS_Rule1` is created.
   * 
   * @param request - CreateGroupMetricRulesRequest
   * @returns CreateGroupMetricRulesResponse
   */
  async createGroupMetricRules(request: $_model.CreateGroupMetricRulesRequest): Promise<$_model.CreateGroupMetricRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGroupMetricRulesWithOptions(request, runtime);
  }

  /**
   * Creates a group process monitoring configuration.
   * 
   * @param request - CreateGroupMonitoringAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGroupMonitoringAgentProcessResponse
   */
  async createGroupMonitoringAgentProcessWithOptions(request: $_model.CreateGroupMonitoringAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGroupMonitoringAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertConfig)) {
      query["AlertConfig"] = request.alertConfig;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.matchExpress)) {
      query["MatchExpress"] = request.matchExpress;
    }

    if (!$dara.isNull(request.matchExpressFilterRelation)) {
      query["MatchExpressFilterRelation"] = request.matchExpressFilterRelation;
    }

    if (!$dara.isNull(request.processName)) {
      query["ProcessName"] = request.processName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGroupMonitoringAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGroupMonitoringAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.CreateGroupMonitoringAgentProcessResponse({}));
  }

  /**
   * Creates a group process monitoring configuration.
   * 
   * @param request - CreateGroupMonitoringAgentProcessRequest
   * @returns CreateGroupMonitoringAgentProcessResponse
   */
  async createGroupMonitoringAgentProcess(request: $_model.CreateGroupMonitoringAgentProcessRequest): Promise<$_model.CreateGroupMonitoringAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGroupMonitoringAgentProcessWithOptions(request, runtime);
  }

  /**
   * Creates an availability monitoring task.
   * 
   * @remarks
   * This topic provides an example of creating an availability monitoring task named `task1` with the `HTTP` probe type in the application group `123456`. Alert notifications are sent to you by email and DingTalk chatbot.
   * 
   * @param request - CreateHostAvailabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHostAvailabilityResponse
   */
  async createHostAvailabilityWithOptions(request: $_model.CreateHostAvailabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHostAvailabilityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertConfigEscalationList)) {
      query["AlertConfigEscalationList"] = request.alertConfigEscalationList;
    }

    if (!$dara.isNull(request.alertConfigTargetList)) {
      query["AlertConfigTargetList"] = request.alertConfigTargetList;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceList)) {
      query["InstanceList"] = request.instanceList;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskScope)) {
      query["TaskScope"] = request.taskScope;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    if (!$dara.isNull(request.alertConfig)) {
      query["AlertConfig"] = request.alertConfig;
    }

    if (!$dara.isNull(request.taskOption)) {
      query["TaskOption"] = request.taskOption;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHostAvailability",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHostAvailabilityResponse>(await this.callApi(params, req, runtime), new $_model.CreateHostAvailabilityResponse({}));
  }

  /**
   * Creates an availability monitoring task.
   * 
   * @remarks
   * This topic provides an example of creating an availability monitoring task named `task1` with the `HTTP` probe type in the application group `123456`. Alert notifications are sent to you by email and DingTalk chatbot.
   * 
   * @param request - CreateHostAvailabilityRequest
   * @returns CreateHostAvailabilityResponse
   */
  async createHostAvailability(request: $_model.CreateHostAvailabilityRequest): Promise<$_model.CreateHostAvailabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createHostAvailabilityWithOptions(request, runtime);
  }

  /**
   * Creates a metric repository.
   * 
   * @remarks
   * ## Before you begin
   * Make sure that you have activated Hybrid Cloud Monitoring. For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ## Usage notes
   * This topic provides an example of creating a metric repository named `aliyun` with a data storage duration of `cms.s1.3xlarge`. The response indicates that the metric repository was created.
   * 
   * @param request - CreateHybridMonitorNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHybridMonitorNamespaceResponse
   */
  async createHybridMonitorNamespaceWithOptions(request: $_model.CreateHybridMonitorNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHybridMonitorNamespaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.namespaceRegion)) {
      query["NamespaceRegion"] = request.namespaceRegion;
    }

    if (!$dara.isNull(request.namespaceType)) {
      query["NamespaceType"] = request.namespaceType;
    }

    if (!$dara.isNull(request.spec)) {
      query["Spec"] = request.spec;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHybridMonitorNamespace",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHybridMonitorNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateHybridMonitorNamespaceResponse({}));
  }

  /**
   * Creates a metric repository.
   * 
   * @remarks
   * ## Before you begin
   * Make sure that you have activated Hybrid Cloud Monitoring. For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ## Usage notes
   * This topic provides an example of creating a metric repository named `aliyun` with a data storage duration of `cms.s1.3xlarge`. The response indicates that the metric repository was created.
   * 
   * @param request - CreateHybridMonitorNamespaceRequest
   * @returns CreateHybridMonitorNamespaceResponse
   */
  async createHybridMonitorNamespace(request: $_model.CreateHybridMonitorNamespaceRequest): Promise<$_model.CreateHybridMonitorNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createHybridMonitorNamespaceWithOptions(request, runtime);
  }

  /**
   * Creates a Logstore group for Hybrid Cloud Monitoring.
   * 
   * @remarks
   * ### Before you begin
   * Make sure that Simple Log Service is activated, and a project and a Logstore are created. For more information, see [Quick Start](https://help.aliyun.com/document_detail/54604.html).
   * ### Usage notes
   * This topic provides an example of creating a Logstore group named `Logstore_test`. The region is `cn-hangzhou`, the project is `aliyun-project`, and the Logstore is `Logstore-ECS`. The response indicates that the Logstore group is created.
   * 
   * @param request - CreateHybridMonitorSLSGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHybridMonitorSLSGroupResponse
   */
  async createHybridMonitorSLSGroupWithOptions(request: $_model.CreateHybridMonitorSLSGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHybridMonitorSLSGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.SLSGroupConfig)) {
      query["SLSGroupConfig"] = request.SLSGroupConfig;
    }

    if (!$dara.isNull(request.SLSGroupDescription)) {
      query["SLSGroupDescription"] = request.SLSGroupDescription;
    }

    if (!$dara.isNull(request.SLSGroupName)) {
      query["SLSGroupName"] = request.SLSGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHybridMonitorSLSGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHybridMonitorSLSGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateHybridMonitorSLSGroupResponse({}));
  }

  /**
   * Creates a Logstore group for Hybrid Cloud Monitoring.
   * 
   * @remarks
   * ### Before you begin
   * Make sure that Simple Log Service is activated, and a project and a Logstore are created. For more information, see [Quick Start](https://help.aliyun.com/document_detail/54604.html).
   * ### Usage notes
   * This topic provides an example of creating a Logstore group named `Logstore_test`. The region is `cn-hangzhou`, the project is `aliyun-project`, and the Logstore is `Logstore-ECS`. The response indicates that the Logstore group is created.
   * 
   * @param request - CreateHybridMonitorSLSGroupRequest
   * @returns CreateHybridMonitorSLSGroupResponse
   */
  async createHybridMonitorSLSGroup(request: $_model.CreateHybridMonitorSLSGroupRequest): Promise<$_model.CreateHybridMonitorSLSGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createHybridMonitorSLSGroupWithOptions(request, runtime);
  }

  /**
   * Creates a metric import task for Alibaba Cloud services or Simple Log Service (SLS) logs.
   * 
   * @remarks
   * ## Request description
   * - Before you call this operation, make sure that Hybrid Cloud Monitoring is activated.
   * - If you want to create a metric for SLS logs, make sure that Simple Log Service is activated, and a project and a Logstore are created.
   * - Some parameters are required based on the TaskType. For example, if TaskType is set to aliyun_fc, you must specify YARMConfig. If TaskType is set to aliyun_sls, you must specify parameters such as CollectInterval.
   * - For cross-account operations, you can specify TargetUserId or TargetUserIdList to import the resources of other members to Hybrid Cloud Monitoring.
   * 
   * @param request - CreateHybridMonitorTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateHybridMonitorTaskResponse
   */
  async createHybridMonitorTaskWithOptions(request: $_model.CreateHybridMonitorTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateHybridMonitorTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attachLabels)) {
      query["AttachLabels"] = request.attachLabels;
    }

    if (!$dara.isNull(request.cloudAccessId)) {
      query["CloudAccessId"] = request.cloudAccessId;
    }

    if (!$dara.isNull(request.collectInterval)) {
      query["CollectInterval"] = request.collectInterval;
    }

    if (!$dara.isNull(request.collectTargetType)) {
      query["CollectTargetType"] = request.collectTargetType;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.SLSProcessConfig)) {
      query["SLSProcessConfig"] = request.SLSProcessConfig;
    }

    if (!$dara.isNull(request.targetUserId)) {
      query["TargetUserId"] = request.targetUserId;
    }

    if (!$dara.isNull(request.targetUserIdList)) {
      query["TargetUserIdList"] = request.targetUserIdList;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    if (!$dara.isNull(request.YARMConfig)) {
      query["YARMConfig"] = request.YARMConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateHybridMonitorTask",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateHybridMonitorTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateHybridMonitorTaskResponse({}));
  }

  /**
   * Creates a metric import task for Alibaba Cloud services or Simple Log Service (SLS) logs.
   * 
   * @remarks
   * ## Request description
   * - Before you call this operation, make sure that Hybrid Cloud Monitoring is activated.
   * - If you want to create a metric for SLS logs, make sure that Simple Log Service is activated, and a project and a Logstore are created.
   * - Some parameters are required based on the TaskType. For example, if TaskType is set to aliyun_fc, you must specify YARMConfig. If TaskType is set to aliyun_sls, you must specify parameters such as CollectInterval.
   * - For cross-account operations, you can specify TargetUserId or TargetUserIdList to import the resources of other members to Hybrid Cloud Monitoring.
   * 
   * @param request - CreateHybridMonitorTaskRequest
   * @returns CreateHybridMonitorTaskResponse
   */
  async createHybridMonitorTask(request: $_model.CreateHybridMonitorTaskRequest): Promise<$_model.CreateHybridMonitorTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createHybridMonitorTaskWithOptions(request, runtime);
  }

  /**
   * Creates a one-time detection task.
   * 
   * @remarks
   * Only Alibaba Cloud accounts that have activated Network Analysis and Monitoring can create one-time detection tasks.
   * This topic provides an example of creating a one-time detection task. The name of the detection task is `task1`, the detection address is `http://www.aliyun.com`, the detection type is `HTTP`, and the number of detection points is `1`.
   * 
   * @param request - CreateInstantSiteMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstantSiteMonitorResponse
   */
  async createInstantSiteMonitorWithOptions(request: $_model.CreateInstantSiteMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstantSiteMonitorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.address)) {
      query["Address"] = request.address;
    }

    if (!$dara.isNull(request.agentGroup)) {
      query["AgentGroup"] = request.agentGroup;
    }

    if (!$dara.isNull(request.ispCities)) {
      query["IspCities"] = request.ispCities;
    }

    if (!$dara.isNull(request.optionsJson)) {
      query["OptionsJson"] = request.optionsJson;
    }

    if (!$dara.isNull(request.randomIspCity)) {
      query["RandomIspCity"] = request.randomIspCity;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstantSiteMonitor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstantSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstantSiteMonitorResponse({}));
  }

  /**
   * Creates a one-time detection task.
   * 
   * @remarks
   * Only Alibaba Cloud accounts that have activated Network Analysis and Monitoring can create one-time detection tasks.
   * This topic provides an example of creating a one-time detection task. The name of the detection task is `task1`, the detection address is `http://www.aliyun.com`, the detection type is `HTTP`, and the number of detection points is `1`.
   * 
   * @param request - CreateInstantSiteMonitorRequest
   * @returns CreateInstantSiteMonitorResponse
   */
  async createInstantSiteMonitor(request: $_model.CreateInstantSiteMonitorRequest): Promise<$_model.CreateInstantSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createInstantSiteMonitorWithOptions(request, runtime);
  }

  /**
   * Creates an alert blacklist policy.
   * 
   * @remarks
   * ### Background information
   * - An alert blacklist allows CloudMonitor to block alert notifications based on an alert blacklist policy. If you do not need to receive alert notifications for a specific metric of an instance that belongs to an Alibaba Cloud service in a threshold alert rule, you can configure an alert blacklist policy to block the alert notifications.
   * - CloudMonitor supports alert blacklist policies only for threshold metrics, not for system events. For more information about the Alibaba Cloud services and threshold metrics supported by CloudMonitor, see [Cloud service metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @param request - CreateMetricRuleBlackListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMetricRuleBlackListResponse
   */
  async createMetricRuleBlackListWithOptions(request: $_model.CreateMetricRuleBlackListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMetricRuleBlackListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.effectiveTime)) {
      query["EffectiveTime"] = request.effectiveTime;
    }

    if (!$dara.isNull(request.enableEndTime)) {
      query["EnableEndTime"] = request.enableEndTime;
    }

    if (!$dara.isNull(request.enableStartTime)) {
      query["EnableStartTime"] = request.enableStartTime;
    }

    if (!$dara.isNull(request.instances)) {
      query["Instances"] = request.instances;
    }

    if (!$dara.isNull(request.metrics)) {
      query["Metrics"] = request.metrics;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.scopeType)) {
      query["ScopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.scopeValue)) {
      query["ScopeValue"] = request.scopeValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMetricRuleBlackList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMetricRuleBlackListResponse>(await this.callApi(params, req, runtime), new $_model.CreateMetricRuleBlackListResponse({}));
  }

  /**
   * Creates an alert blacklist policy.
   * 
   * @remarks
   * ### Background information
   * - An alert blacklist allows CloudMonitor to block alert notifications based on an alert blacklist policy. If you do not need to receive alert notifications for a specific metric of an instance that belongs to an Alibaba Cloud service in a threshold alert rule, you can configure an alert blacklist policy to block the alert notifications.
   * - CloudMonitor supports alert blacklist policies only for threshold metrics, not for system events. For more information about the Alibaba Cloud services and threshold metrics supported by CloudMonitor, see [Cloud service metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @param request - CreateMetricRuleBlackListRequest
   * @returns CreateMetricRuleBlackListResponse
   */
  async createMetricRuleBlackList(request: $_model.CreateMetricRuleBlackListRequest): Promise<$_model.CreateMetricRuleBlackListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMetricRuleBlackListWithOptions(request, runtime);
  }

  /**
   * Creates a resource associated with an alert rule.
   * 
   * @param request - CreateMetricRuleResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMetricRuleResourcesResponse
   */
  async createMetricRuleResourcesWithOptions(request: $_model.CreateMetricRuleResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMetricRuleResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.overwrite)) {
      query["Overwrite"] = request.overwrite;
    }

    if (!$dara.isNull(request.resources)) {
      query["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMetricRuleResources",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMetricRuleResourcesResponse>(await this.callApi(params, req, runtime), new $_model.CreateMetricRuleResourcesResponse({}));
  }

  /**
   * Creates a resource associated with an alert rule.
   * 
   * @param request - CreateMetricRuleResourcesRequest
   * @returns CreateMetricRuleResourcesResponse
   */
  async createMetricRuleResources(request: $_model.CreateMetricRuleResourcesRequest): Promise<$_model.CreateMetricRuleResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMetricRuleResourcesWithOptions(request, runtime);
  }

  /**
   * Creates an alert template.
   * 
   * @param request - CreateMetricRuleTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMetricRuleTemplateResponse
   */
  async createMetricRuleTemplateWithOptions(request: $_model.CreateMetricRuleTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMetricRuleTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertTemplates)) {
      query["AlertTemplates"] = request.alertTemplates;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMetricRuleTemplate",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMetricRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.CreateMetricRuleTemplateResponse({}));
  }

  /**
   * Creates an alert template.
   * 
   * @param request - CreateMetricRuleTemplateRequest
   * @returns CreateMetricRuleTemplateResponse
   */
  async createMetricRuleTemplate(request: $_model.CreateMetricRuleTemplateRequest): Promise<$_model.CreateMetricRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMetricRuleTemplateWithOptions(request, runtime);
  }

  /**
   * Creates process monitoring.
   * 
   * @param request - CreateMonitorAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMonitorAgentProcessResponse
   */
  async createMonitorAgentProcessWithOptions(request: $_model.CreateMonitorAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMonitorAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.processName)) {
      query["ProcessName"] = request.processName;
    }

    if (!$dara.isNull(request.processUser)) {
      query["ProcessUser"] = request.processUser;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMonitorAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMonitorAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.CreateMonitorAgentProcessResponse({}));
  }

  /**
   * Creates process monitoring.
   * 
   * @param request - CreateMonitorAgentProcessRequest
   * @returns CreateMonitorAgentProcessResponse
   */
  async createMonitorAgentProcess(request: $_model.CreateMonitorAgentProcessRequest): Promise<$_model.CreateMonitorAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMonitorAgentProcessWithOptions(request, runtime);
  }

  /**
   * Creates an application group.
   * 
   * @remarks
   * This topic provides an example of creating an application group named `ECS_Group`.
   * 
   * @param request - CreateMonitorGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMonitorGroupResponse
   */
  async createMonitorGroupWithOptions(request: $_model.CreateMonitorGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMonitorGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.contactGroups)) {
      query["ContactGroups"] = request.contactGroups;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMonitorGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMonitorGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateMonitorGroupResponse({}));
  }

  /**
   * Creates an application group.
   * 
   * @remarks
   * This topic provides an example of creating an application group named `ECS_Group`.
   * 
   * @param request - CreateMonitorGroupRequest
   * @returns CreateMonitorGroupResponse
   */
  async createMonitorGroup(request: $_model.CreateMonitorGroupRequest): Promise<$_model.CreateMonitorGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMonitorGroupWithOptions(request, runtime);
  }

  /**
   * Creates an application group based on a resource group.
   * 
   * @remarks
   * This topic provides an example of creating an application group for the `CloudMonitor` resource group in the `cn-hangzhou` region. The alert contact group for the application group is `ECS_Group`.
   * 
   * @param request - CreateMonitorGroupByResourceGroupIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMonitorGroupByResourceGroupIdResponse
   */
  async createMonitorGroupByResourceGroupIdWithOptions(request: $_model.CreateMonitorGroupByResourceGroupIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMonitorGroupByResourceGroupIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroupList)) {
      query["ContactGroupList"] = request.contactGroupList;
    }

    if (!$dara.isNull(request.enableInstallAgent)) {
      query["EnableInstallAgent"] = request.enableInstallAgent;
    }

    if (!$dara.isNull(request.enableSubscribeEvent)) {
      query["EnableSubscribeEvent"] = request.enableSubscribeEvent;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceGroupName)) {
      query["ResourceGroupName"] = request.resourceGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMonitorGroupByResourceGroupId",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMonitorGroupByResourceGroupIdResponse>(await this.callApi(params, req, runtime), new $_model.CreateMonitorGroupByResourceGroupIdResponse({}));
  }

  /**
   * Creates an application group based on a resource group.
   * 
   * @remarks
   * This topic provides an example of creating an application group for the `CloudMonitor` resource group in the `cn-hangzhou` region. The alert contact group for the application group is `ECS_Group`.
   * 
   * @param request - CreateMonitorGroupByResourceGroupIdRequest
   * @returns CreateMonitorGroupByResourceGroupIdResponse
   */
  async createMonitorGroupByResourceGroupId(request: $_model.CreateMonitorGroupByResourceGroupIdRequest): Promise<$_model.CreateMonitorGroupByResourceGroupIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMonitorGroupByResourceGroupIdWithOptions(request, runtime);
  }

  /**
   * Adds the specified resources to the specified application group.
   * 
   * @remarks
   * In an application group, you can add up to 3,000 resources for a single Alibaba Cloud service, and up to 1,000 resources per request. There is no limit on the total number of resources in an application group.
   * This topic provides an example on how to add a cloud server (ECS) instance (instance ID: `i-2ze26xj5wwy12****`, instance name: `test-instance-ecs`) in the `cn-hangzhou` region to the application group `3607****`.
   * 
   * @param request - CreateMonitorGroupInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMonitorGroupInstancesResponse
   */
  async createMonitorGroupInstancesWithOptions(request: $_model.CreateMonitorGroupInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMonitorGroupInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instances)) {
      query["Instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMonitorGroupInstances",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMonitorGroupInstancesResponse>(await this.callApi(params, req, runtime), new $_model.CreateMonitorGroupInstancesResponse({}));
  }

  /**
   * Adds the specified resources to the specified application group.
   * 
   * @remarks
   * In an application group, you can add up to 3,000 resources for a single Alibaba Cloud service, and up to 1,000 resources per request. There is no limit on the total number of resources in an application group.
   * This topic provides an example on how to add a cloud server (ECS) instance (instance ID: `i-2ze26xj5wwy12****`, instance name: `test-instance-ecs`) in the `cn-hangzhou` region to the application group `3607****`.
   * 
   * @param request - CreateMonitorGroupInstancesRequest
   * @returns CreateMonitorGroupInstancesResponse
   */
  async createMonitorGroupInstances(request: $_model.CreateMonitorGroupInstancesRequest): Promise<$_model.CreateMonitorGroupInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMonitorGroupInstancesWithOptions(request, runtime);
  }

  /**
   * Calls the CreateMonitorGroupNotifyPolicy operation to create a pause alert notification policy for an application group.
   * 
   * @remarks
   * Creates a pause alert notification policy for a specified application group. After the policy is created, alert notifications for the application group are paused during the time period specified by StartTime and EndTime (unit: milliseconds). Currently, PolicyType supports only PauseNotify (pause notification).
   * 
   * @param request - CreateMonitorGroupNotifyPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMonitorGroupNotifyPolicyResponse
   */
  async createMonitorGroupNotifyPolicyWithOptions(request: $_model.CreateMonitorGroupNotifyPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMonitorGroupNotifyPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.policyType)) {
      query["PolicyType"] = request.policyType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMonitorGroupNotifyPolicy",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMonitorGroupNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.CreateMonitorGroupNotifyPolicyResponse({}));
  }

  /**
   * Calls the CreateMonitorGroupNotifyPolicy operation to create a pause alert notification policy for an application group.
   * 
   * @remarks
   * Creates a pause alert notification policy for a specified application group. After the policy is created, alert notifications for the application group are paused during the time period specified by StartTime and EndTime (unit: milliseconds). Currently, PolicyType supports only PauseNotify (pause notification).
   * 
   * @param request - CreateMonitorGroupNotifyPolicyRequest
   * @returns CreateMonitorGroupNotifyPolicyResponse
   */
  async createMonitorGroupNotifyPolicy(request: $_model.CreateMonitorGroupNotifyPolicyRequest): Promise<$_model.CreateMonitorGroupNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMonitorGroupNotifyPolicyWithOptions(request, runtime);
  }

  /**
   * Creates a process monitoring task.
   * 
   * @param request - CreateMonitoringAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMonitoringAgentProcessResponse
   */
  async createMonitoringAgentProcessWithOptions(request: $_model.CreateMonitoringAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMonitoringAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.processName)) {
      query["ProcessName"] = request.processName;
    }

    if (!$dara.isNull(request.processUser)) {
      query["ProcessUser"] = request.processUser;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMonitoringAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMonitoringAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.CreateMonitoringAgentProcessResponse({}));
  }

  /**
   * Creates a process monitoring task.
   * 
   * @param request - CreateMonitoringAgentProcessRequest
   * @returns CreateMonitoringAgentProcessResponse
   */
  async createMonitoringAgentProcess(request: $_model.CreateMonitoringAgentProcessRequest): Promise<$_model.CreateMonitoringAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMonitoringAgentProcessWithOptions(request, runtime);
  }

  /**
   * Creates a site monitoring task.
   * 
   * @remarks
   * This topic provides an example of creating a site monitoring task named `HanZhou_ECS1`. The monitored address of the task is `https://www.aliyun.com`, and the monitoring type is `HTTP`.
   * 
   * @param request - CreateSiteMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSiteMonitorResponse
   */
  async createSiteMonitorWithOptions(request: $_model.CreateSiteMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSiteMonitorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.address)) {
      query["Address"] = request.address;
    }

    if (!$dara.isNull(request.agentGroup)) {
      query["AgentGroup"] = request.agentGroup;
    }

    if (!$dara.isNull(request.alertIds)) {
      query["AlertIds"] = request.alertIds;
    }

    if (!$dara.isNull(request.customSchedule)) {
      query["CustomSchedule"] = request.customSchedule;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.ispCities)) {
      query["IspCities"] = request.ispCities;
    }

    if (!$dara.isNull(request.optionsJson)) {
      query["OptionsJson"] = request.optionsJson;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    if (!$dara.isNull(request.vpcConfig)) {
      query["VpcConfig"] = request.vpcConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSiteMonitor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.CreateSiteMonitorResponse({}));
  }

  /**
   * Creates a site monitoring task.
   * 
   * @remarks
   * This topic provides an example of creating a site monitoring task named `HanZhou_ECS1`. The monitored address of the task is `https://www.aliyun.com`, and the monitoring type is `HTTP`.
   * 
   * @param request - CreateSiteMonitorRequest
   * @returns CreateSiteMonitorResponse
   */
  async createSiteMonitor(request: $_model.CreateSiteMonitorRequest): Promise<$_model.CreateSiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createSiteMonitorWithOptions(request, runtime);
  }

  /**
   * Registers third-party cloud access keys in CloudMonitor, creates an access record, and returns the record ID and desensitized key information.
   * 
   * @param request - CreateUserCloudAccessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateUserCloudAccessResponse
   */
  async createUserCloudAccessWithOptions(request: $_model.CreateUserCloudAccessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateUserCloudAccessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cloudAccessDesc)) {
      query["CloudAccessDesc"] = request.cloudAccessDesc;
    }

    if (!$dara.isNull(request.cloudAccessKey)) {
      query["CloudAccessKey"] = request.cloudAccessKey;
    }

    if (!$dara.isNull(request.cloudAccessSecret)) {
      query["CloudAccessSecret"] = request.cloudAccessSecret;
    }

    if (!$dara.isNull(request.cloudType)) {
      query["CloudType"] = request.cloudType;
    }

    if (!$dara.isNull(request.cloudUserId)) {
      query["CloudUserId"] = request.cloudUserId;
    }

    if (!$dara.isNull(request.kmsKeyRegion)) {
      query["KmsKeyRegion"] = request.kmsKeyRegion;
    }

    if (!$dara.isNull(request.kmsMainKeyId)) {
      query["KmsMainKeyId"] = request.kmsMainKeyId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateUserCloudAccess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateUserCloudAccessResponse>(await this.callApi(params, req, runtime), new $_model.CreateUserCloudAccessResponse({}));
  }

  /**
   * Registers third-party cloud access keys in CloudMonitor, creates an access record, and returns the record ID and desensitized key information.
   * 
   * @param request - CreateUserCloudAccessRequest
   * @returns CreateUserCloudAccessResponse
   */
  async createUserCloudAccess(request: $_model.CreateUserCloudAccessRequest): Promise<$_model.CreateUserCloudAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createUserCloudAccessWithOptions(request, runtime);
  }

  /**
   * Defines the scope of monitoring data to export and returns a cursor value for the initial call to the BatchExport operation.
   * 
   * @remarks
   * ### Before you begin
   * Make sure that Hybrid Cloud Monitoring is activated. For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ### Background information
   * Call this operation to obtain an initial cursor, and then call the [BatchExport](https://help.aliyun.com/document_detail/2329847.html) operation to export monitoring data.
   * ### Usage notes
   * This topic provides an example to define the data export scope for the `cpu_idle` metric of the `acs_ecs_dashboard` cloud service at a 60-second interval from `1641627000000` (2022-01-08 15:30:00) to `1641645000000` (2022-01-08 20:30:00). The response shows the `Cursor` information.
   * 
   * @param tmpReq - CursorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CursorResponse
   */
  async cursorWithOptions(tmpReq: $_model.CursorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CursorResponse> {
    tmpReq.validate();
    let request = new $_model.CursorShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.matchers)) {
      request.matchersShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.matchers, "Matchers", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      body["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.matchersShrink)) {
      body["Matchers"] = request.matchersShrink;
    }

    if (!$dara.isNull(request.metric)) {
      body["Metric"] = request.metric;
    }

    if (!$dara.isNull(request.namespace)) {
      body["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.period)) {
      body["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      body["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "Cursor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CursorResponse>(await this.callApi(params, req, runtime), new $_model.CursorResponse({}));
  }

  /**
   * Defines the scope of monitoring data to export and returns a cursor value for the initial call to the BatchExport operation.
   * 
   * @remarks
   * ### Before you begin
   * Make sure that Hybrid Cloud Monitoring is activated. For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ### Background information
   * Call this operation to obtain an initial cursor, and then call the [BatchExport](https://help.aliyun.com/document_detail/2329847.html) operation to export monitoring data.
   * ### Usage notes
   * This topic provides an example to define the data export scope for the `cpu_idle` metric of the `acs_ecs_dashboard` cloud service at a 60-second interval from `1641627000000` (2022-01-08 15:30:00) to `1641645000000` (2022-01-08 20:30:00). The response shows the `Cursor` information.
   * 
   * @param request - CursorRequest
   * @returns CursorResponse
   */
  async cursor(request: $_model.CursorRequest): Promise<$_model.CursorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cursorWithOptions(request, runtime);
  }

  /**
   * Dissociates an alert from a notification policy.
   * 
   * @param request - DeleteAlertStrategyRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteAlertStrategyRelationResponse
   */
  async deleteAlertStrategyRelationWithOptions(request: $_model.DeleteAlertStrategyRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteAlertStrategyRelationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertName)) {
      query["AlertName"] = request.alertName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteAlertStrategyRelation",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteAlertStrategyRelationResponse>(await this.callApi(params, req, runtime), new $_model.DeleteAlertStrategyRelationResponse({}));
  }

  /**
   * Dissociates an alert from a notification policy.
   * 
   * @param request - DeleteAlertStrategyRelationRequest
   * @returns DeleteAlertStrategyRelationResponse
   */
  async deleteAlertStrategyRelation(request: $_model.DeleteAlertStrategyRelationRequest): Promise<$_model.DeleteAlertStrategyRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteAlertStrategyRelationWithOptions(request, runtime);
  }

  /**
   * Deletes an alert contact.
   * 
   * @param request - DeleteContactRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContactResponse
   */
  async deleteContactWithOptions(request: $_model.DeleteContactRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContactResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactName)) {
      query["ContactName"] = request.contactName;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContact",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContactResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContactResponse({}));
  }

  /**
   * Deletes an alert contact.
   * 
   * @param request - DeleteContactRequest
   * @returns DeleteContactResponse
   */
  async deleteContact(request: $_model.DeleteContactRequest): Promise<$_model.DeleteContactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteContactWithOptions(request, runtime);
  }

  /**
   * Deletes an alert contact group.
   * 
   * @param request - DeleteContactGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteContactGroupResponse
   */
  async deleteContactGroupWithOptions(request: $_model.DeleteContactGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteContactGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroupName)) {
      query["ContactGroupName"] = request.contactGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteContactGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteContactGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteContactGroupResponse({}));
  }

  /**
   * Deletes an alert contact group.
   * 
   * @param request - DeleteContactGroupRequest
   * @returns DeleteContactGroupResponse
   */
  async deleteContactGroup(request: $_model.DeleteContactGroupRequest): Promise<$_model.DeleteContactGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteContactGroupWithOptions(request, runtime);
  }

  /**
   * Deletes the reported monitoring data of a metric.
   * 
   * @param request - DeleteCustomMetricRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomMetricResponse
   */
  async deleteCustomMetricWithOptions(request: $_model.DeleteCustomMetricRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomMetricResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.md5)) {
      query["Md5"] = request.md5;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.UUID)) {
      query["UUID"] = request.UUID;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomMetric",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomMetricResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomMetricResponse({}));
  }

  /**
   * Deletes the reported monitoring data of a metric.
   * 
   * @param request - DeleteCustomMetricRequest
   * @returns DeleteCustomMetricResponse
   */
  async deleteCustomMetric(request: $_model.DeleteCustomMetricRequest): Promise<$_model.DeleteCustomMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomMetricWithOptions(request, runtime);
  }

  /**
   * Deletes a tag rule.
   * 
   * @param request - DeleteDynamicTagGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDynamicTagGroupResponse
   */
  async deleteDynamicTagGroupWithOptions(request: $_model.DeleteDynamicTagGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDynamicTagGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dynamicTagRuleId)) {
      query["DynamicTagRuleId"] = request.dynamicTagRuleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDynamicTagGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDynamicTagGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDynamicTagGroupResponse({}));
  }

  /**
   * Deletes a tag rule.
   * 
   * @param request - DeleteDynamicTagGroupRequest
   * @returns DeleteDynamicTagGroupResponse
   */
  async deleteDynamicTagGroup(request: $_model.DeleteDynamicTagGroupRequest): Promise<$_model.DeleteDynamicTagGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteDynamicTagGroupWithOptions(request, runtime);
  }

  /**
   * Deletes the notification targets of an event-triggered alert rule.
   * 
   * @param request - DeleteEventRuleTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEventRuleTargetsResponse
   */
  async deleteEventRuleTargetsWithOptions(request: $_model.DeleteEventRuleTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEventRuleTargetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ids)) {
      query["Ids"] = request.ids;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEventRuleTargets",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEventRuleTargetsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEventRuleTargetsResponse({}));
  }

  /**
   * Deletes the notification targets of an event-triggered alert rule.
   * 
   * @param request - DeleteEventRuleTargetsRequest
   * @returns DeleteEventRuleTargetsResponse
   */
  async deleteEventRuleTargets(request: $_model.DeleteEventRuleTargetsRequest): Promise<$_model.DeleteEventRuleTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEventRuleTargetsWithOptions(request, runtime);
  }

  /**
   * Deletes event-triggered alert rules.
   * 
   * @param request - DeleteEventRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteEventRulesResponse
   */
  async deleteEventRulesWithOptions(request: $_model.DeleteEventRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteEventRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleNames)) {
      query["RuleNames"] = request.ruleNames;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteEventRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteEventRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteEventRulesResponse({}));
  }

  /**
   * Deletes event-triggered alert rules.
   * 
   * @param request - DeleteEventRulesRequest
   * @returns DeleteEventRulesResponse
   */
  async deleteEventRules(request: $_model.DeleteEventRulesRequest): Promise<$_model.DeleteEventRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteEventRulesWithOptions(request, runtime);
  }

  /**
   * Deletes a monitoring data export configuration.
   * 
   * @deprecated OpenAPI DeleteExporterOutput is deprecated
   * 
   * @param request - DeleteExporterOutputRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExporterOutputResponse
   */
  async deleteExporterOutputWithOptions(request: $_model.DeleteExporterOutputRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExporterOutputResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.destName)) {
      query["DestName"] = request.destName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExporterOutput",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExporterOutputResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExporterOutputResponse({}));
  }

  /**
   * Deletes a monitoring data export configuration.
   * 
   * @deprecated OpenAPI DeleteExporterOutput is deprecated
   * 
   * @param request - DeleteExporterOutputRequest
   * @returns DeleteExporterOutputResponse
   */
  // Deprecated
  async deleteExporterOutput(request: $_model.DeleteExporterOutputRequest): Promise<$_model.DeleteExporterOutputResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteExporterOutputWithOptions(request, runtime);
  }

  /**
   * Invokes the DeleteExporterRule operation to delete data export rules.
   * 
   * @deprecated OpenAPI DeleteExporterRule is deprecated
   * 
   * @param request - DeleteExporterRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExporterRuleResponse
   */
  async deleteExporterRuleWithOptions(request: $_model.DeleteExporterRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExporterRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExporterRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExporterRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExporterRuleResponse({}));
  }

  /**
   * Invokes the DeleteExporterRule operation to delete data export rules.
   * 
   * @deprecated OpenAPI DeleteExporterRule is deprecated
   * 
   * @param request - DeleteExporterRuleRequest
   * @returns DeleteExporterRuleResponse
   */
  // Deprecated
  async deleteExporterRule(request: $_model.DeleteExporterRuleRequest): Promise<$_model.DeleteExporterRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteExporterRuleWithOptions(request, runtime);
  }

  /**
   * Deletes a group process monitoring task by calling the DeleteGroupMonitoringAgentProcess operation.
   * 
   * @param request - DeleteGroupMonitoringAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGroupMonitoringAgentProcessResponse
   */
  async deleteGroupMonitoringAgentProcessWithOptions(request: $_model.DeleteGroupMonitoringAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGroupMonitoringAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGroupMonitoringAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGroupMonitoringAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGroupMonitoringAgentProcessResponse({}));
  }

  /**
   * Deletes a group process monitoring task by calling the DeleteGroupMonitoringAgentProcess operation.
   * 
   * @param request - DeleteGroupMonitoringAgentProcessRequest
   * @returns DeleteGroupMonitoringAgentProcessResponse
   */
  async deleteGroupMonitoringAgentProcess(request: $_model.DeleteGroupMonitoringAgentProcessRequest): Promise<$_model.DeleteGroupMonitoringAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGroupMonitoringAgentProcessWithOptions(request, runtime);
  }

  /**
   * Deletes a host availability monitoring task.
   * 
   * @param request - DeleteHostAvailabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHostAvailabilityResponse
   */
  async deleteHostAvailabilityWithOptions(request: $_model.DeleteHostAvailabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHostAvailabilityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHostAvailability",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHostAvailabilityResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHostAvailabilityResponse({}));
  }

  /**
   * Deletes a host availability monitoring task.
   * 
   * @param request - DeleteHostAvailabilityRequest
   * @returns DeleteHostAvailabilityResponse
   */
  async deleteHostAvailability(request: $_model.DeleteHostAvailabilityRequest): Promise<$_model.DeleteHostAvailabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteHostAvailabilityWithOptions(request, runtime);
  }

  /**
   * Deletes a namespace.
   * 
   * @remarks
   * > If a metric import task is created for metrics in a namespace, you cannot delete the namespace unless you delete the task first.
   * This topic provides an example on how to delete a namespace named `aliyun`. The response shows that the namespace is deleted.
   * 
   * @param request - DeleteHybridMonitorNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHybridMonitorNamespaceResponse
   */
  async deleteHybridMonitorNamespaceWithOptions(request: $_model.DeleteHybridMonitorNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHybridMonitorNamespaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHybridMonitorNamespace",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHybridMonitorNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHybridMonitorNamespaceResponse({}));
  }

  /**
   * Deletes a namespace.
   * 
   * @remarks
   * > If a metric import task is created for metrics in a namespace, you cannot delete the namespace unless you delete the task first.
   * This topic provides an example on how to delete a namespace named `aliyun`. The response shows that the namespace is deleted.
   * 
   * @param request - DeleteHybridMonitorNamespaceRequest
   * @returns DeleteHybridMonitorNamespaceResponse
   */
  async deleteHybridMonitorNamespace(request: $_model.DeleteHybridMonitorNamespaceRequest): Promise<$_model.DeleteHybridMonitorNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteHybridMonitorNamespaceWithOptions(request, runtime);
  }

  /**
   * Deletes a Logstore group.
   * 
   * @remarks
   * This topic provides an example on how to delete a Logstore group named `Logstore_test`. The response shows that the Logstore group is deleted.
   * 
   * @param request - DeleteHybridMonitorSLSGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHybridMonitorSLSGroupResponse
   */
  async deleteHybridMonitorSLSGroupWithOptions(request: $_model.DeleteHybridMonitorSLSGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHybridMonitorSLSGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.SLSGroupName)) {
      query["SLSGroupName"] = request.SLSGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHybridMonitorSLSGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHybridMonitorSLSGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHybridMonitorSLSGroupResponse({}));
  }

  /**
   * Deletes a Logstore group.
   * 
   * @remarks
   * This topic provides an example on how to delete a Logstore group named `Logstore_test`. The response shows that the Logstore group is deleted.
   * 
   * @param request - DeleteHybridMonitorSLSGroupRequest
   * @returns DeleteHybridMonitorSLSGroupResponse
   */
  async deleteHybridMonitorSLSGroup(request: $_model.DeleteHybridMonitorSLSGroupRequest): Promise<$_model.DeleteHybridMonitorSLSGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteHybridMonitorSLSGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a metric import task for Alibaba Cloud services or a metric for the logs that are imported from Log Service.
   * 
   * @remarks
   * This topic provides an example on how to delete a metric import task whose ID is `36****`. The returned result indicates that the metric import task is deleted.
   * 
   * @param request - DeleteHybridMonitorTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteHybridMonitorTaskResponse
   */
  async deleteHybridMonitorTaskWithOptions(request: $_model.DeleteHybridMonitorTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteHybridMonitorTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.targetUserId)) {
      query["TargetUserId"] = request.targetUserId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteHybridMonitorTask",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteHybridMonitorTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteHybridMonitorTaskResponse({}));
  }

  /**
   * Deletes a metric import task for Alibaba Cloud services or a metric for the logs that are imported from Log Service.
   * 
   * @remarks
   * This topic provides an example on how to delete a metric import task whose ID is `36****`. The returned result indicates that the metric import task is deleted.
   * 
   * @param request - DeleteHybridMonitorTaskRequest
   * @returns DeleteHybridMonitorTaskResponse
   */
  async deleteHybridMonitorTask(request: $_model.DeleteHybridMonitorTaskRequest): Promise<$_model.DeleteHybridMonitorTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteHybridMonitorTaskWithOptions(request, runtime);
  }

  /**
   * Deletes a log monitoring metric.
   * 
   * @param request - DeleteLogMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteLogMonitorResponse
   */
  async deleteLogMonitorWithOptions(request: $_model.DeleteLogMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteLogMonitorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.logId)) {
      query["LogId"] = request.logId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteLogMonitor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteLogMonitorResponse>(await this.callApi(params, req, runtime), new $_model.DeleteLogMonitorResponse({}));
  }

  /**
   * Deletes a log monitoring metric.
   * 
   * @param request - DeleteLogMonitorRequest
   * @returns DeleteLogMonitorResponse
   */
  async deleteLogMonitor(request: $_model.DeleteLogMonitorRequest): Promise<$_model.DeleteLogMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteLogMonitorWithOptions(request, runtime);
  }

  /**
   * Calls the DeleteMetricRuleBlackList operation to delete alert blacklist policies.
   * 
   * @param request - DeleteMetricRuleBlackListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMetricRuleBlackListResponse
   */
  async deleteMetricRuleBlackListWithOptions(request: $_model.DeleteMetricRuleBlackListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMetricRuleBlackListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMetricRuleBlackList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMetricRuleBlackListResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMetricRuleBlackListResponse({}));
  }

  /**
   * Calls the DeleteMetricRuleBlackList operation to delete alert blacklist policies.
   * 
   * @param request - DeleteMetricRuleBlackListRequest
   * @returns DeleteMetricRuleBlackListResponse
   */
  async deleteMetricRuleBlackList(request: $_model.DeleteMetricRuleBlackListRequest): Promise<$_model.DeleteMetricRuleBlackListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMetricRuleBlackListWithOptions(request, runtime);
  }

  /**
   * Disassociates resources from an alert rule.
   * 
   * @param request - DeleteMetricRuleResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMetricRuleResourcesResponse
   */
  async deleteMetricRuleResourcesWithOptions(request: $_model.DeleteMetricRuleResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMetricRuleResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.resources)) {
      query["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMetricRuleResources",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMetricRuleResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMetricRuleResourcesResponse({}));
  }

  /**
   * Disassociates resources from an alert rule.
   * 
   * @param request - DeleteMetricRuleResourcesRequest
   * @returns DeleteMetricRuleResourcesResponse
   */
  async deleteMetricRuleResources(request: $_model.DeleteMetricRuleResourcesRequest): Promise<$_model.DeleteMetricRuleResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMetricRuleResourcesWithOptions(request, runtime);
  }

  /**
   * Deletes the push channels of an alert rule.
   * 
   * @param request - DeleteMetricRuleTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMetricRuleTargetsResponse
   */
  async deleteMetricRuleTargetsWithOptions(request: $_model.DeleteMetricRuleTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMetricRuleTargetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.targetIds)) {
      query["TargetIds"] = request.targetIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMetricRuleTargets",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMetricRuleTargetsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMetricRuleTargetsResponse({}));
  }

  /**
   * Deletes the push channels of an alert rule.
   * 
   * @param request - DeleteMetricRuleTargetsRequest
   * @returns DeleteMetricRuleTargetsResponse
   */
  async deleteMetricRuleTargets(request: $_model.DeleteMetricRuleTargetsRequest): Promise<$_model.DeleteMetricRuleTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMetricRuleTargetsWithOptions(request, runtime);
  }

  /**
   * Deletes an alert rule template.
   * 
   * @param request - DeleteMetricRuleTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMetricRuleTemplateResponse
   */
  async deleteMetricRuleTemplateWithOptions(request: $_model.DeleteMetricRuleTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMetricRuleTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMetricRuleTemplate",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMetricRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMetricRuleTemplateResponse({}));
  }

  /**
   * Deletes an alert rule template.
   * 
   * @param request - DeleteMetricRuleTemplateRequest
   * @returns DeleteMetricRuleTemplateResponse
   */
  async deleteMetricRuleTemplate(request: $_model.DeleteMetricRuleTemplateRequest): Promise<$_model.DeleteMetricRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMetricRuleTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes one or more alert rules.
   * 
   * @param request - DeleteMetricRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMetricRulesResponse
   */
  async deleteMetricRulesWithOptions(request: $_model.DeleteMetricRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMetricRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMetricRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMetricRulesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMetricRulesResponse({}));
  }

  /**
   * Deletes one or more alert rules.
   * 
   * @param request - DeleteMetricRulesRequest
   * @returns DeleteMetricRulesResponse
   */
  async deleteMetricRules(request: $_model.DeleteMetricRulesRequest): Promise<$_model.DeleteMetricRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMetricRulesWithOptions(request, runtime);
  }

  /**
   * Deletes a specified application group.
   * 
   * @param request - DeleteMonitorGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMonitorGroupResponse
   */
  async deleteMonitorGroupWithOptions(request: $_model.DeleteMonitorGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMonitorGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMonitorGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMonitorGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMonitorGroupResponse({}));
  }

  /**
   * Deletes a specified application group.
   * 
   * @param request - DeleteMonitorGroupRequest
   * @returns DeleteMonitorGroupResponse
   */
  async deleteMonitorGroup(request: $_model.DeleteMonitorGroupRequest): Promise<$_model.DeleteMonitorGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMonitorGroupWithOptions(request, runtime);
  }

  /**
   * Deletes a rule that is used to dynamically add the instances of a service to an application group.
   * 
   * @param request - DeleteMonitorGroupDynamicRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMonitorGroupDynamicRuleResponse
   */
  async deleteMonitorGroupDynamicRuleWithOptions(request: $_model.DeleteMonitorGroupDynamicRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMonitorGroupDynamicRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMonitorGroupDynamicRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMonitorGroupDynamicRuleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMonitorGroupDynamicRuleResponse({}));
  }

  /**
   * Deletes a rule that is used to dynamically add the instances of a service to an application group.
   * 
   * @param request - DeleteMonitorGroupDynamicRuleRequest
   * @returns DeleteMonitorGroupDynamicRuleResponse
   */
  async deleteMonitorGroupDynamicRule(request: $_model.DeleteMonitorGroupDynamicRuleRequest): Promise<$_model.DeleteMonitorGroupDynamicRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMonitorGroupDynamicRuleWithOptions(request, runtime);
  }

  /**
   * Deletes resource instances from an application group.
   * 
   * @param request - DeleteMonitorGroupInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMonitorGroupInstancesResponse
   */
  async deleteMonitorGroupInstancesWithOptions(request: $_model.DeleteMonitorGroupInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMonitorGroupInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceIdList)) {
      query["InstanceIdList"] = request.instanceIdList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMonitorGroupInstances",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMonitorGroupInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMonitorGroupInstancesResponse({}));
  }

  /**
   * Deletes resource instances from an application group.
   * 
   * @param request - DeleteMonitorGroupInstancesRequest
   * @returns DeleteMonitorGroupInstancesResponse
   */
  async deleteMonitorGroupInstances(request: $_model.DeleteMonitorGroupInstancesRequest): Promise<$_model.DeleteMonitorGroupInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMonitorGroupInstancesWithOptions(request, runtime);
  }

  /**
   * Calls the DeleteMonitorGroupNotifyPolicy operation to delete the pause alert notification policy for a specified application group.
   * 
   * @param request - DeleteMonitorGroupNotifyPolicyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMonitorGroupNotifyPolicyResponse
   */
  async deleteMonitorGroupNotifyPolicyWithOptions(request: $_model.DeleteMonitorGroupNotifyPolicyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMonitorGroupNotifyPolicyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.policyType)) {
      query["PolicyType"] = request.policyType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMonitorGroupNotifyPolicy",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMonitorGroupNotifyPolicyResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMonitorGroupNotifyPolicyResponse({}));
  }

  /**
   * Calls the DeleteMonitorGroupNotifyPolicy operation to delete the pause alert notification policy for a specified application group.
   * 
   * @param request - DeleteMonitorGroupNotifyPolicyRequest
   * @returns DeleteMonitorGroupNotifyPolicyResponse
   */
  async deleteMonitorGroupNotifyPolicy(request: $_model.DeleteMonitorGroupNotifyPolicyRequest): Promise<$_model.DeleteMonitorGroupNotifyPolicyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMonitorGroupNotifyPolicyWithOptions(request, runtime);
  }

  /**
   * Deletes a specified process monitoring task on a specified host.
   * 
   * @remarks
   * Before deleting a process monitoring task, call [DescribeMonitoringAgentProcesses](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitoringagentprocesses) to query the configured process monitoring tasks for the target `InstanceId` and obtain the process identifier from the returned records for the same host. If no process monitoring task is configured, call [CreateMonitoringAgentProcess](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-createmonitoringagentprocess) to create one first. A process name alone does not indicate that a corresponding monitoring configuration exists.
   * 
   * @param request - DeleteMonitoringAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMonitoringAgentProcessResponse
   */
  async deleteMonitoringAgentProcessWithOptions(request: $_model.DeleteMonitoringAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMonitoringAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.processId)) {
      query["ProcessId"] = request.processId;
    }

    if (!$dara.isNull(request.processName)) {
      query["ProcessName"] = request.processName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMonitoringAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMonitoringAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMonitoringAgentProcessResponse({}));
  }

  /**
   * Deletes a specified process monitoring task on a specified host.
   * 
   * @remarks
   * Before deleting a process monitoring task, call [DescribeMonitoringAgentProcesses](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitoringagentprocesses) to query the configured process monitoring tasks for the target `InstanceId` and obtain the process identifier from the returned records for the same host. If no process monitoring task is configured, call [CreateMonitoringAgentProcess](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-createmonitoringagentprocess) to create one first. A process name alone does not indicate that a corresponding monitoring configuration exists.
   * 
   * @param request - DeleteMonitoringAgentProcessRequest
   * @returns DeleteMonitoringAgentProcessResponse
   */
  async deleteMonitoringAgentProcess(request: $_model.DeleteMonitoringAgentProcessRequest): Promise<$_model.DeleteMonitoringAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMonitoringAgentProcessWithOptions(request, runtime);
  }

  /**
   * Deletes a specified resource report task based on the task UUID. The API rejects the deletion if the task is running or has succeeded.
   * 
   * @param request - DeleteResourceReportTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteResourceReportTaskResponse
   */
  async deleteResourceReportTaskWithOptions(request: $_model.DeleteResourceReportTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteResourceReportTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.reportTaskUuid)) {
      query["ReportTaskUuid"] = request.reportTaskUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteResourceReportTask",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteResourceReportTaskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteResourceReportTaskResponse({}));
  }

  /**
   * Deletes a specified resource report task based on the task UUID. The API rejects the deletion if the task is running or has succeeded.
   * 
   * @param request - DeleteResourceReportTaskRequest
   * @returns DeleteResourceReportTaskResponse
   */
  async deleteResourceReportTask(request: $_model.DeleteResourceReportTaskRequest): Promise<$_model.DeleteResourceReportTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteResourceReportTaskWithOptions(request, runtime);
  }

  /**
   * Deletes site monitoring tasks.
   * 
   * @remarks
   * This operation manages existing site monitoring tasks. Call [DescribeSiteMonitorList](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describesitemonitorlist) to query the tasks within the target account and obtain the `TaskId`. If no tasks exist, use CreateSiteMonitor to create one. Before creating a task, call [DescribeMonitorResourceQuotaAttribute](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) to verify the quota and usage of `ResourceQuota.SiteMonitorTask` and the `SuitInfo` plan information. If the available quota is insufficient, adjust the plan or quota first.
   * 
   * @param request - DeleteSiteMonitorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSiteMonitorsResponse
   */
  async deleteSiteMonitorsWithOptions(request: $_model.DeleteSiteMonitorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSiteMonitorsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.isDeleteAlarms)) {
      query["IsDeleteAlarms"] = request.isDeleteAlarms;
    }

    if (!$dara.isNull(request.taskIds)) {
      query["TaskIds"] = request.taskIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSiteMonitors",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSiteMonitorsResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSiteMonitorsResponse({}));
  }

  /**
   * Deletes site monitoring tasks.
   * 
   * @remarks
   * This operation manages existing site monitoring tasks. Call [DescribeSiteMonitorList](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describesitemonitorlist) to query the tasks within the target account and obtain the `TaskId`. If no tasks exist, use CreateSiteMonitor to create one. Before creating a task, call [DescribeMonitorResourceQuotaAttribute](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) to verify the quota and usage of `ResourceQuota.SiteMonitorTask` and the `SuitInfo` plan information. If the available quota is insufficient, adjust the plan or quota first.
   * 
   * @param request - DeleteSiteMonitorsRequest
   * @returns DeleteSiteMonitorsResponse
   */
  async deleteSiteMonitors(request: $_model.DeleteSiteMonitorsRequest): Promise<$_model.DeleteSiteMonitorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSiteMonitorsWithOptions(request, runtime);
  }

  /**
   * Deletes a registered third-party cloud access configuration in CloudMonitor. The deletion fails if the configuration is still referenced by data access tasks of other cloud providers.
   * 
   * @param request - DeleteUserCloudAccessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteUserCloudAccessResponse
   */
  async deleteUserCloudAccessWithOptions(request: $_model.DeleteUserCloudAccessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteUserCloudAccessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cloudAccessId)) {
      query["CloudAccessId"] = request.cloudAccessId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteUserCloudAccess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteUserCloudAccessResponse>(await this.callApi(params, req, runtime), new $_model.DeleteUserCloudAccessResponse({}));
  }

  /**
   * Deletes a registered third-party cloud access configuration in CloudMonitor. The deletion fails if the configuration is still referenced by data access tasks of other cloud providers.
   * 
   * @param request - DeleteUserCloudAccessRequest
   * @returns DeleteUserCloudAccessResponse
   */
  async deleteUserCloudAccess(request: $_model.DeleteUserCloudAccessRequest): Promise<$_model.DeleteUserCloudAccessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteUserCloudAccessWithOptions(request, runtime);
  }

  /**
   * Queries initiative alert rules.
   * 
   * @param request - DescribeActiveMetricRuleListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeActiveMetricRuleListResponse
   */
  async describeActiveMetricRuleListWithOptions(request: $_model.DescribeActiveMetricRuleListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeActiveMetricRuleListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeActiveMetricRuleList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeActiveMetricRuleListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeActiveMetricRuleListResponse({}));
  }

  /**
   * Queries initiative alert rules.
   * 
   * @param request - DescribeActiveMetricRuleListRequest
   * @returns DescribeActiveMetricRuleListResponse
   */
  async describeActiveMetricRuleList(request: $_model.DescribeActiveMetricRuleListRequest): Promise<$_model.DescribeActiveMetricRuleListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeActiveMetricRuleListWithOptions(request, runtime);
  }

  /**
   * Queries historical alerts.
   * 
   * @remarks
   * This API operation is no longer maintained. We recommend that you call the [DescribeAlertLogList](https://help.aliyun.com/document_detail/201087.html) operation.
   * 
   * @deprecated OpenAPI DescribeAlertHistoryList is deprecated, please use Cms::2019-01-01::DescribeAlertLogList instead.
   * 
   * @param request - DescribeAlertHistoryListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAlertHistoryListResponse
   */
  async describeAlertHistoryListWithOptions(request: $_model.DescribeAlertHistoryListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAlertHistoryListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ascending)) {
      query["Ascending"] = request.ascending;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAlertHistoryList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAlertHistoryListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAlertHistoryListResponse({}));
  }

  /**
   * Queries historical alerts.
   * 
   * @remarks
   * This API operation is no longer maintained. We recommend that you call the [DescribeAlertLogList](https://help.aliyun.com/document_detail/201087.html) operation.
   * 
   * @deprecated OpenAPI DescribeAlertHistoryList is deprecated, please use Cms::2019-01-01::DescribeAlertLogList instead.
   * 
   * @param request - DescribeAlertHistoryListRequest
   * @returns DescribeAlertHistoryListResponse
   */
  // Deprecated
  async describeAlertHistoryList(request: $_model.DescribeAlertHistoryListRequest): Promise<$_model.DescribeAlertHistoryListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAlertHistoryListWithOptions(request, runtime);
  }

  /**
   * Queries the alert history statistics.
   * 
   * @remarks
   * This operation queries only the alert history within the last year.
   * This topic provides an example of querying the alert history statistics of Elastic Compute Service (ECS) by the `product` dimension of cloud services.
   * 
   * @param request - DescribeAlertLogCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAlertLogCountResponse
   */
  async describeAlertLogCountWithOptions(request: $_model.DescribeAlertLogCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAlertLogCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroup)) {
      query["ContactGroup"] = request.contactGroup;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["GroupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.lastMin)) {
      query["LastMin"] = request.lastMin;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.sendStatus)) {
      query["SendStatus"] = request.sendStatus;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAlertLogCount",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAlertLogCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAlertLogCountResponse({}));
  }

  /**
   * Queries the alert history statistics.
   * 
   * @remarks
   * This operation queries only the alert history within the last year.
   * This topic provides an example of querying the alert history statistics of Elastic Compute Service (ECS) by the `product` dimension of cloud services.
   * 
   * @param request - DescribeAlertLogCountRequest
   * @returns DescribeAlertLogCountResponse
   */
  async describeAlertLogCount(request: $_model.DescribeAlertLogCountRequest): Promise<$_model.DescribeAlertLogCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAlertLogCountWithOptions(request, runtime);
  }

  /**
   * Queries the histogram list of alert history.
   * 
   * @remarks
   * This topic provides an example of querying the histogram list of alert history for Elastic Compute Service (ECS) based on the `product` dimension.
   * 
   * @param request - DescribeAlertLogHistogramRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAlertLogHistogramResponse
   */
  async describeAlertLogHistogramWithOptions(request: $_model.DescribeAlertLogHistogramRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAlertLogHistogramResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroup)) {
      query["ContactGroup"] = request.contactGroup;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["GroupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.lastMin)) {
      query["LastMin"] = request.lastMin;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.sendStatus)) {
      query["SendStatus"] = request.sendStatus;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAlertLogHistogram",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAlertLogHistogramResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAlertLogHistogramResponse({}));
  }

  /**
   * Queries the histogram list of alert history.
   * 
   * @remarks
   * This topic provides an example of querying the histogram list of alert history for Elastic Compute Service (ECS) based on the `product` dimension.
   * 
   * @param request - DescribeAlertLogHistogramRequest
   * @returns DescribeAlertLogHistogramResponse
   */
  async describeAlertLogHistogram(request: $_model.DescribeAlertLogHistogramRequest): Promise<$_model.DescribeAlertLogHistogramResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAlertLogHistogramWithOptions(request, runtime);
  }

  /**
   * Queries the alert history.
   * 
   * @remarks
   * This operation queries only the alert history within the last year.
   * This topic provides an example to query the alert history of Elastic Compute Service (ECS) servers by the `product` dimension of the Alibaba Cloud service.
   * 
   * @param request - DescribeAlertLogListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAlertLogListResponse
   */
  async describeAlertLogListWithOptions(request: $_model.DescribeAlertLogListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAlertLogListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroup)) {
      query["ContactGroup"] = request.contactGroup;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupBy)) {
      query["GroupBy"] = request.groupBy;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.lastMin)) {
      query["LastMin"] = request.lastMin;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.searchKey)) {
      query["SearchKey"] = request.searchKey;
    }

    if (!$dara.isNull(request.sendStatus)) {
      query["SendStatus"] = request.sendStatus;
    }

    if (!$dara.isNull(request.sourceType)) {
      query["SourceType"] = request.sourceType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAlertLogList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAlertLogListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAlertLogListResponse({}));
  }

  /**
   * Queries the alert history.
   * 
   * @remarks
   * This operation queries only the alert history within the last year.
   * This topic provides an example to query the alert history of Elastic Compute Service (ECS) servers by the `product` dimension of the Alibaba Cloud service.
   * 
   * @param request - DescribeAlertLogListRequest
   * @returns DescribeAlertLogListResponse
   */
  async describeAlertLogList(request: $_model.DescribeAlertLogListRequest): Promise<$_model.DescribeAlertLogListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAlertLogListWithOptions(request, runtime);
  }

  /**
   * Queries association records by alert rule name to retrieve the corresponding notification policy UUID.
   * 
   * @param request - DescribeAlertStrategyRelationAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAlertStrategyRelationAttributeResponse
   */
  async describeAlertStrategyRelationAttributeWithOptions(request: $_model.DescribeAlertStrategyRelationAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAlertStrategyRelationAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertName)) {
      query["AlertName"] = request.alertName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAlertStrategyRelationAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAlertStrategyRelationAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAlertStrategyRelationAttributeResponse({}));
  }

  /**
   * Queries association records by alert rule name to retrieve the corresponding notification policy UUID.
   * 
   * @param request - DescribeAlertStrategyRelationAttributeRequest
   * @returns DescribeAlertStrategyRelationAttributeResponse
   */
  async describeAlertStrategyRelationAttribute(request: $_model.DescribeAlertStrategyRelationAttributeRequest): Promise<$_model.DescribeAlertStrategyRelationAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAlertStrategyRelationAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the resources that are triggering alerts for a specified alert rule.
   * 
   * @remarks
   * This topic provides an example of configuring a threshold-based alert rule for the `cpu_total` metric of the instance `i-uf6j91r34rnwawoo****` in the `acs_ecs_dashboard` namespace of Elastic Compute Service (ECS). The alert contact group is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator is `GreaterThanOrEqualToThreshold`, the threshold is `90`, and the number of alert retries is `3`.
   * > 2024-08-15: Added Statistics validation. The statistical value must be the Statistics value corresponding to the metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - DescribeAlertingMetricRuleResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAlertingMetricRuleResourcesResponse
   */
  async describeAlertingMetricRuleResourcesWithOptions(request: $_model.DescribeAlertingMetricRuleResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAlertingMetricRuleResourcesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAlertingMetricRuleResources",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAlertingMetricRuleResourcesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAlertingMetricRuleResourcesResponse({}));
  }

  /**
   * Queries the resources that are triggering alerts for a specified alert rule.
   * 
   * @remarks
   * This topic provides an example of configuring a threshold-based alert rule for the `cpu_total` metric of the instance `i-uf6j91r34rnwawoo****` in the `acs_ecs_dashboard` namespace of Elastic Compute Service (ECS). The alert contact group is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator is `GreaterThanOrEqualToThreshold`, the threshold is `90`, and the number of alert retries is `3`.
   * > 2024-08-15: Added Statistics validation. The statistical value must be the Statistics value corresponding to the metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - DescribeAlertingMetricRuleResourcesRequest
   * @returns DescribeAlertingMetricRuleResourcesResponse
   */
  async describeAlertingMetricRuleResources(request: $_model.DescribeAlertingMetricRuleResourcesRequest): Promise<$_model.DescribeAlertingMetricRuleResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAlertingMetricRuleResourcesWithOptions(request, runtime);
  }

  /**
   * Queries alert contact groups.
   * 
   * @param request - DescribeContactGroupListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContactGroupListResponse
   */
  async describeContactGroupListWithOptions(request: $_model.DescribeContactGroupListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContactGroupListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContactGroupList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContactGroupListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContactGroupListResponse({}));
  }

  /**
   * Queries alert contact groups.
   * 
   * @param request - DescribeContactGroupListRequest
   * @returns DescribeContactGroupListResponse
   */
  async describeContactGroupList(request: $_model.DescribeContactGroupListRequest): Promise<$_model.DescribeContactGroupListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContactGroupListWithOptions(request, runtime);
  }

  /**
   * Queries alert contacts.
   * 
   * @param request - DescribeContactListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContactListResponse
   */
  async describeContactListWithOptions(request: $_model.DescribeContactListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContactListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.chanelType)) {
      query["ChanelType"] = request.chanelType;
    }

    if (!$dara.isNull(request.chanelValue)) {
      query["ChanelValue"] = request.chanelValue;
    }

    if (!$dara.isNull(request.contactName)) {
      query["ContactName"] = request.contactName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContactList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContactListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContactListResponse({}));
  }

  /**
   * Queries alert contacts.
   * 
   * @param request - DescribeContactListRequest
   * @returns DescribeContactListResponse
   */
  async describeContactList(request: $_model.DescribeContactListRequest): Promise<$_model.DescribeContactListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContactListWithOptions(request, runtime);
  }

  /**
   * Queries the alert contacts in an alert contact group.
   * 
   * @param request - DescribeContactListByContactGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeContactListByContactGroupResponse
   */
  async describeContactListByContactGroupWithOptions(request: $_model.DescribeContactListByContactGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeContactListByContactGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroupName)) {
      query["ContactGroupName"] = request.contactGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeContactListByContactGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeContactListByContactGroupResponse>(await this.callApi(params, req, runtime), new $_model.DescribeContactListByContactGroupResponse({}));
  }

  /**
   * Queries the alert contacts in an alert contact group.
   * 
   * @param request - DescribeContactListByContactGroupRequest
   * @returns DescribeContactListByContactGroupResponse
   */
  async describeContactListByContactGroup(request: $_model.DescribeContactListByContactGroupRequest): Promise<$_model.DescribeContactListByContactGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeContactListByContactGroupWithOptions(request, runtime);
  }

  /**
   * Queries the details of custom events.
   * 
   * @param request - DescribeCustomEventAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomEventAttributeResponse
   */
  async describeCustomEventAttributeWithOptions(request: $_model.DescribeCustomEventAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomEventAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventId)) {
      query["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchKeywords)) {
      query["SearchKeywords"] = request.searchKeywords;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomEventAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomEventAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomEventAttributeResponse({}));
  }

  /**
   * Queries the details of custom events.
   * 
   * @param request - DescribeCustomEventAttributeRequest
   * @returns DescribeCustomEventAttributeResponse
   */
  async describeCustomEventAttribute(request: $_model.DescribeCustomEventAttributeRequest): Promise<$_model.DescribeCustomEventAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomEventAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the statistics of custom events.
   * 
   * @remarks
   * >This API operation counts the number of custom events for each Alibaba Cloud service.
   * 
   * @param request - DescribeCustomEventCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomEventCountResponse
   */
  async describeCustomEventCountWithOptions(request: $_model.DescribeCustomEventCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomEventCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventId)) {
      query["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.searchKeywords)) {
      query["SearchKeywords"] = request.searchKeywords;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomEventCount",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomEventCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomEventCountResponse({}));
  }

  /**
   * Queries the statistics of custom events.
   * 
   * @remarks
   * >This API operation counts the number of custom events for each Alibaba Cloud service.
   * 
   * @param request - DescribeCustomEventCountRequest
   * @returns DescribeCustomEventCountResponse
   */
  async describeCustomEventCount(request: $_model.DescribeCustomEventCountRequest): Promise<$_model.DescribeCustomEventCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomEventCountWithOptions(request, runtime);
  }

  /**
   * Queries the time-segmented count distribution of custom reported events.
   * 
   * @param request - DescribeCustomEventHistogramRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomEventHistogramResponse
   */
  async describeCustomEventHistogramWithOptions(request: $_model.DescribeCustomEventHistogramRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomEventHistogramResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventId)) {
      query["EventId"] = request.eventId;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.searchKeywords)) {
      query["SearchKeywords"] = request.searchKeywords;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomEventHistogram",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomEventHistogramResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomEventHistogramResponse({}));
  }

  /**
   * Queries the time-segmented count distribution of custom reported events.
   * 
   * @param request - DescribeCustomEventHistogramRequest
   * @returns DescribeCustomEventHistogramResponse
   */
  async describeCustomEventHistogram(request: $_model.DescribeCustomEventHistogramRequest): Promise<$_model.DescribeCustomEventHistogramResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomEventHistogramWithOptions(request, runtime);
  }

  /**
   * Queries the reported monitoring data.
   * 
   * @remarks
   * > You can call the DescribeMetricList operation to query the metrics of cloud services. For more information, see [DescribeMetricList](https://help.aliyun.com/document_detail/51936.html).
   * 
   * @param request - DescribeCustomMetricListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCustomMetricListResponse
   */
  async describeCustomMetricListWithOptions(request: $_model.DescribeCustomMetricListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCustomMetricListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dimension)) {
      query["Dimension"] = request.dimension;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.md5)) {
      query["Md5"] = request.md5;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCustomMetricList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCustomMetricListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCustomMetricListResponse({}));
  }

  /**
   * Queries the reported monitoring data.
   * 
   * @remarks
   * > You can call the DescribeMetricList operation to query the metrics of cloud services. For more information, see [DescribeMetricList](https://help.aliyun.com/document_detail/51936.html).
   * 
   * @param request - DescribeCustomMetricListRequest
   * @returns DescribeCustomMetricListResponse
   */
  async describeCustomMetricList(request: $_model.DescribeCustomMetricListRequest): Promise<$_model.DescribeCustomMetricListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCustomMetricListWithOptions(request, runtime);
  }

  /**
   * Queries the list of dynamic tag rules.
   * 
   * @remarks
   * This topic provides an example of querying the rule list for the tag key `tagkey1`. The response shows that two rules exist, and their rule IDs are `1536df65-a719-429d-8813-73cc40d7****` and `56e8cebb-b3d7-4a91-9880-78a8c84f****`.
   * 
   * @param request - DescribeDynamicTagRuleListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeDynamicTagRuleListResponse
   */
  async describeDynamicTagRuleListWithOptions(request: $_model.DescribeDynamicTagRuleListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeDynamicTagRuleListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dynamicTagRuleId)) {
      query["DynamicTagRuleId"] = request.dynamicTagRuleId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    if (!$dara.isNull(request.tagRegionId)) {
      query["TagRegionId"] = request.tagRegionId;
    }

    if (!$dara.isNull(request.tagValue)) {
      query["TagValue"] = request.tagValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeDynamicTagRuleList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeDynamicTagRuleListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeDynamicTagRuleListResponse({}));
  }

  /**
   * Queries the list of dynamic tag rules.
   * 
   * @remarks
   * This topic provides an example of querying the rule list for the tag key `tagkey1`. The response shows that two rules exist, and their rule IDs are `1536df65-a719-429d-8813-73cc40d7****` and `56e8cebb-b3d7-4a91-9880-78a8c84f****`.
   * 
   * @param request - DescribeDynamicTagRuleListRequest
   * @returns DescribeDynamicTagRuleListResponse
   */
  async describeDynamicTagRuleList(request: $_model.DescribeDynamicTagRuleListRequest): Promise<$_model.DescribeDynamicTagRuleListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeDynamicTagRuleListWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified event-triggered alert rule by calling the DescribeEventRuleAttribute operation.
   * 
   * @remarks
   * This topic provides an example on how to query the details of the event-triggered alert rule `testRule`.
   * 
   * @param request - DescribeEventRuleAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEventRuleAttributeResponse
   */
  async describeEventRuleAttributeWithOptions(request: $_model.DescribeEventRuleAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEventRuleAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.silenceTime)) {
      query["SilenceTime"] = request.silenceTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEventRuleAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEventRuleAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEventRuleAttributeResponse({}));
  }

  /**
   * Queries the details of a specified event-triggered alert rule by calling the DescribeEventRuleAttribute operation.
   * 
   * @remarks
   * This topic provides an example on how to query the details of the event-triggered alert rule `testRule`.
   * 
   * @param request - DescribeEventRuleAttributeRequest
   * @returns DescribeEventRuleAttributeResponse
   */
  async describeEventRuleAttribute(request: $_model.DescribeEventRuleAttributeRequest): Promise<$_model.DescribeEventRuleAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEventRuleAttributeWithOptions(request, runtime);
  }

  /**
   * Queries event-triggered alert rules.
   * 
   * @param request - DescribeEventRuleListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEventRuleListResponse
   */
  async describeEventRuleListWithOptions(request: $_model.DescribeEventRuleListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEventRuleListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.isEnable)) {
      query["IsEnable"] = request.isEnable;
    }

    if (!$dara.isNull(request.namePrefix)) {
      query["NamePrefix"] = request.namePrefix;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEventRuleList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEventRuleListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEventRuleListResponse({}));
  }

  /**
   * Queries event-triggered alert rules.
   * 
   * @param request - DescribeEventRuleListRequest
   * @returns DescribeEventRuleListResponse
   */
  async describeEventRuleList(request: $_model.DescribeEventRuleListRequest): Promise<$_model.DescribeEventRuleListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEventRuleListWithOptions(request, runtime);
  }

  /**
   * Queries the list of event-triggered alert rules.
   * 
   * @remarks
   * This topic provides an example to query the details of the event-triggered alert rule `testRule`.
   * 
   * @param request - DescribeEventRuleTargetListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeEventRuleTargetListResponse
   */
  async describeEventRuleTargetListWithOptions(request: $_model.DescribeEventRuleTargetListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeEventRuleTargetListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeEventRuleTargetList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeEventRuleTargetListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeEventRuleTargetListResponse({}));
  }

  /**
   * Queries the list of event-triggered alert rules.
   * 
   * @remarks
   * This topic provides an example to query the details of the event-triggered alert rule `testRule`.
   * 
   * @param request - DescribeEventRuleTargetListRequest
   * @returns DescribeEventRuleTargetListResponse
   */
  async describeEventRuleTargetList(request: $_model.DescribeEventRuleTargetListRequest): Promise<$_model.DescribeEventRuleTargetListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeEventRuleTargetListWithOptions(request, runtime);
  }

  /**
   * Queries the monitoring data export list.
   * 
   * @deprecated OpenAPI DescribeExporterOutputList is deprecated
   * 
   * @param request - DescribeExporterOutputListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExporterOutputListResponse
   */
  async describeExporterOutputListWithOptions(request: $_model.DescribeExporterOutputListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExporterOutputListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExporterOutputList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExporterOutputListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExporterOutputListResponse({}));
  }

  /**
   * Queries the monitoring data export list.
   * 
   * @deprecated OpenAPI DescribeExporterOutputList is deprecated
   * 
   * @param request - DescribeExporterOutputListRequest
   * @returns DescribeExporterOutputListResponse
   */
  // Deprecated
  async describeExporterOutputList(request: $_model.DescribeExporterOutputListRequest): Promise<$_model.DescribeExporterOutputListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExporterOutputListWithOptions(request, runtime);
  }

  /**
   * Queries the list of data export rules.
   * 
   * @remarks
   * This topic provides an example that queries all alert rules in the alert rule list of the current Alibaba Cloud account. The response shows that the alert rule list contains only one alert rule named `Rule_01` with the ID `applyTemplate344cfd42-0f32-4fd6-805a-88d7908a****`.
   * 
   * @deprecated OpenAPI DescribeExporterRuleList is deprecated
   * 
   * @param request - DescribeExporterRuleListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExporterRuleListResponse
   */
  async describeExporterRuleListWithOptions(request: $_model.DescribeExporterRuleListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExporterRuleListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExporterRuleList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExporterRuleListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExporterRuleListResponse({}));
  }

  /**
   * Queries the list of data export rules.
   * 
   * @remarks
   * This topic provides an example that queries all alert rules in the alert rule list of the current Alibaba Cloud account. The response shows that the alert rule list contains only one alert rule named `Rule_01` with the ID `applyTemplate344cfd42-0f32-4fd6-805a-88d7908a****`.
   * 
   * @deprecated OpenAPI DescribeExporterRuleList is deprecated
   * 
   * @param request - DescribeExporterRuleListRequest
   * @returns DescribeExporterRuleListResponse
   */
  // Deprecated
  async describeExporterRuleList(request: $_model.DescribeExporterRuleListRequest): Promise<$_model.DescribeExporterRuleListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExporterRuleListWithOptions(request, runtime);
  }

  /**
   * Queries the process monitoring tasks for an application group.
   * 
   * @remarks
   * You can create a process monitoring task to monitor all or the specified Elastic Compute Service (ECS) instances in an application group and configure alert rules for the process monitoring task.
   * 
   * @param request - DescribeGroupMonitoringAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGroupMonitoringAgentProcessResponse
   */
  async describeGroupMonitoringAgentProcessWithOptions(request: $_model.DescribeGroupMonitoringAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGroupMonitoringAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.processName)) {
      query["ProcessName"] = request.processName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGroupMonitoringAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGroupMonitoringAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGroupMonitoringAgentProcessResponse({}));
  }

  /**
   * Queries the process monitoring tasks for an application group.
   * 
   * @remarks
   * You can create a process monitoring task to monitor all or the specified Elastic Compute Service (ECS) instances in an application group and configure alert rules for the process monitoring task.
   * 
   * @param request - DescribeGroupMonitoringAgentProcessRequest
   * @returns DescribeGroupMonitoringAgentProcessResponse
   */
  async describeGroupMonitoringAgentProcess(request: $_model.DescribeGroupMonitoringAgentProcessRequest): Promise<$_model.DescribeGroupMonitoringAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGroupMonitoringAgentProcessWithOptions(request, runtime);
  }

  /**
   * Queries the list of availability monitoring tasks.
   * 
   * @remarks
   * This topic provides an example on how to query the list of availability monitoring tasks for the current account. The response shows that the current account has one availability monitoring task record `ecs_instance`.
   * 
   * @param request - DescribeHostAvailabilityListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHostAvailabilityListResponse
   */
  async describeHostAvailabilityListWithOptions(request: $_model.DescribeHostAvailabilityListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHostAvailabilityListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.ids)) {
      query["Ids"] = request.ids;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHostAvailabilityList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHostAvailabilityListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHostAvailabilityListResponse({}));
  }

  /**
   * Queries the list of availability monitoring tasks.
   * 
   * @remarks
   * This topic provides an example on how to query the list of availability monitoring tasks for the current account. The response shows that the current account has one availability monitoring task record `ecs_instance`.
   * 
   * @param request - DescribeHostAvailabilityListRequest
   * @returns DescribeHostAvailabilityListResponse
   */
  async describeHostAvailabilityList(request: $_model.DescribeHostAvailabilityListRequest): Promise<$_model.DescribeHostAvailabilityListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHostAvailabilityListWithOptions(request, runtime);
  }

  /**
   * Queries the monitoring data in a namespace.
   * 
   * @remarks
   * ## [](#)Prerequisites
   * Hybrid Cloud Monitoring is activated. For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ## [](#)Limits
   * The size of monitoring data that is returned in each call cannot exceed 1.5 MB. If the returned data reaches the upper limit, the query fails. You must reset the query conditions.
   * ## [](#)Operation description
   * This topic provides an example to show how to query the monitoring data of the `AliyunEcs_cpu_total` metric in the `default-aliyun` namespace from `1653804865` (14:14:25 on May 29, 2022) to `1653805225` (14:20:25 on May 29, 2022).
   * 
   * @param request - DescribeHybridMonitorDataListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHybridMonitorDataListResponse
   */
  async describeHybridMonitorDataListWithOptions(request: $_model.DescribeHybridMonitorDataListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHybridMonitorDataListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.end)) {
      query["End"] = request.end;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.promSQL)) {
      query["PromSQL"] = request.promSQL;
    }

    if (!$dara.isNull(request.start)) {
      query["Start"] = request.start;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHybridMonitorDataList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHybridMonitorDataListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHybridMonitorDataListResponse({}));
  }

  /**
   * Queries the monitoring data in a namespace.
   * 
   * @remarks
   * ## [](#)Prerequisites
   * Hybrid Cloud Monitoring is activated. For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ## [](#)Limits
   * The size of monitoring data that is returned in each call cannot exceed 1.5 MB. If the returned data reaches the upper limit, the query fails. You must reset the query conditions.
   * ## [](#)Operation description
   * This topic provides an example to show how to query the monitoring data of the `AliyunEcs_cpu_total` metric in the `default-aliyun` namespace from `1653804865` (14:14:25 on May 29, 2022) to `1653805225` (14:20:25 on May 29, 2022).
   * 
   * @param request - DescribeHybridMonitorDataListRequest
   * @returns DescribeHybridMonitorDataListResponse
   */
  async describeHybridMonitorDataList(request: $_model.DescribeHybridMonitorDataListRequest): Promise<$_model.DescribeHybridMonitorDataListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHybridMonitorDataListWithOptions(request, runtime);
  }

  /**
   * Queries a list of namespaces and the details of their data sources.
   * 
   * @remarks
   * This example shows how to query all namespaces that belong to the current account. The response indicates that only one namespace, `aliyun-test`, exists.
   * 
   * @param request - DescribeHybridMonitorNamespaceListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHybridMonitorNamespaceListResponse
   */
  async describeHybridMonitorNamespaceListWithOptions(request: $_model.DescribeHybridMonitorNamespaceListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHybridMonitorNamespaceListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.showTaskStatistic)) {
      query["ShowTaskStatistic"] = request.showTaskStatistic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHybridMonitorNamespaceList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHybridMonitorNamespaceListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHybridMonitorNamespaceListResponse({}));
  }

  /**
   * Queries a list of namespaces and the details of their data sources.
   * 
   * @remarks
   * This example shows how to query all namespaces that belong to the current account. The response indicates that only one namespace, `aliyun-test`, exists.
   * 
   * @param request - DescribeHybridMonitorNamespaceListRequest
   * @returns DescribeHybridMonitorNamespaceListResponse
   */
  async describeHybridMonitorNamespaceList(request: $_model.DescribeHybridMonitorNamespaceListRequest): Promise<$_model.DescribeHybridMonitorNamespaceListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHybridMonitorNamespaceListWithOptions(request, runtime);
  }

  /**
   * Queries the list of Logstore groups by calling the DescribeHybridMonitorSLSGroup operation.
   * 
   * @remarks
   * This topic provides an example of how to query all Logstore groups in the current account. The response shows that the current account has two Logstore groups: `Logstore_test` and `Logstore_aliyun`.
   * 
   * @param request - DescribeHybridMonitorSLSGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHybridMonitorSLSGroupResponse
   */
  async describeHybridMonitorSLSGroupWithOptions(request: $_model.DescribeHybridMonitorSLSGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHybridMonitorSLSGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.SLSGroupName)) {
      query["SLSGroupName"] = request.SLSGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHybridMonitorSLSGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHybridMonitorSLSGroupResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHybridMonitorSLSGroupResponse({}));
  }

  /**
   * Queries the list of Logstore groups by calling the DescribeHybridMonitorSLSGroup operation.
   * 
   * @remarks
   * This topic provides an example of how to query all Logstore groups in the current account. The response shows that the current account has two Logstore groups: `Logstore_test` and `Logstore_aliyun`.
   * 
   * @param request - DescribeHybridMonitorSLSGroupRequest
   * @returns DescribeHybridMonitorSLSGroupResponse
   */
  async describeHybridMonitorSLSGroup(request: $_model.DescribeHybridMonitorSLSGroupRequest): Promise<$_model.DescribeHybridMonitorSLSGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHybridMonitorSLSGroupWithOptions(request, runtime);
  }

  /**
   * Queries the list of data import tasks.
   * 
   * @remarks
   * This topic provides an example of querying all data import tasks under the current account. The response shows that there is only one data import task named aliyun_task under the current account.
   * 
   * @param request - DescribeHybridMonitorTaskListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeHybridMonitorTaskListResponse
   */
  async describeHybridMonitorTaskListWithOptions(request: $_model.DescribeHybridMonitorTaskListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeHybridMonitorTaskListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.includeAliyunTask)) {
      query["IncludeAliyunTask"] = request.includeAliyunTask;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.targetUserId)) {
      query["TargetUserId"] = request.targetUserId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeHybridMonitorTaskList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeHybridMonitorTaskListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeHybridMonitorTaskListResponse({}));
  }

  /**
   * Queries the list of data import tasks.
   * 
   * @remarks
   * This topic provides an example of querying all data import tasks under the current account. The response shows that there is only one data import task named aliyun_task under the current account.
   * 
   * @param request - DescribeHybridMonitorTaskListRequest
   * @returns DescribeHybridMonitorTaskListResponse
   */
  async describeHybridMonitorTaskList(request: $_model.DescribeHybridMonitorTaskListRequest): Promise<$_model.DescribeHybridMonitorTaskListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeHybridMonitorTaskListWithOptions(request, runtime);
  }

  /**
   * Performs a paging query on instances protected by an intelligent protection task. You can filter the instances by task ID, instance ID, and protection type, and retrieve the protection status of each instance.
   * 
   * @param request - DescribeIntelligentGuardTaskInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeIntelligentGuardTaskInstanceResponse
   */
  async describeIntelligentGuardTaskInstanceWithOptions(request: $_model.DescribeIntelligentGuardTaskInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeIntelligentGuardTaskInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.guardType)) {
      query["GuardType"] = request.guardType;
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

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeIntelligentGuardTaskInstance",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeIntelligentGuardTaskInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeIntelligentGuardTaskInstanceResponse({}));
  }

  /**
   * Performs a paging query on instances protected by an intelligent protection task. You can filter the instances by task ID, instance ID, and protection type, and retrieve the protection status of each instance.
   * 
   * @param request - DescribeIntelligentGuardTaskInstanceRequest
   * @returns DescribeIntelligentGuardTaskInstanceResponse
   */
  async describeIntelligentGuardTaskInstance(request: $_model.DescribeIntelligentGuardTaskInstanceRequest): Promise<$_model.DescribeIntelligentGuardTaskInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeIntelligentGuardTaskInstanceWithOptions(request, runtime);
  }

  /**
   * Queries a Log Monitoring task.
   * 
   * @remarks
   * 调用前可使用 [DescribeMonitorResourceQuotaAttribute](https://help.aliyun.com/zh/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) 查询当前账号的 `ResourceQuota.LogMonitor` 配额和 `SuitInfo` 套餐信息。创建日志监控前应确认当前配额允许继续创建；配额不足时先调整套餐或配额。 本接口查询已有日志监控：先通过 PutLogMonitor 创建，再通过 DescribeLogMonitorList 查询有效的 MetricName，使用该名称读取属性。
   * 
   * @param request - DescribeLogMonitorAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLogMonitorAttributeResponse
   */
  async describeLogMonitorAttributeWithOptions(request: $_model.DescribeLogMonitorAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLogMonitorAttributeResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLogMonitorAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLogMonitorAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLogMonitorAttributeResponse({}));
  }

  /**
   * Queries a Log Monitoring task.
   * 
   * @remarks
   * 调用前可使用 [DescribeMonitorResourceQuotaAttribute](https://help.aliyun.com/zh/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) 查询当前账号的 `ResourceQuota.LogMonitor` 配额和 `SuitInfo` 套餐信息。创建日志监控前应确认当前配额允许继续创建；配额不足时先调整套餐或配额。 本接口查询已有日志监控：先通过 PutLogMonitor 创建，再通过 DescribeLogMonitorList 查询有效的 MetricName，使用该名称读取属性。
   * 
   * @param request - DescribeLogMonitorAttributeRequest
   * @returns DescribeLogMonitorAttributeResponse
   */
  async describeLogMonitorAttribute(request: $_model.DescribeLogMonitorAttributeRequest): Promise<$_model.DescribeLogMonitorAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLogMonitorAttributeWithOptions(request, runtime);
  }

  /**
   * Queries log monitoring metrics.
   * 
   * @param request - DescribeLogMonitorListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeLogMonitorListResponse
   */
  async describeLogMonitorListWithOptions(request: $_model.DescribeLogMonitorListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeLogMonitorListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.searchValue)) {
      query["SearchValue"] = request.searchValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeLogMonitorList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeLogMonitorListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeLogMonitorListResponse({}));
  }

  /**
   * Queries log monitoring metrics.
   * 
   * @param request - DescribeLogMonitorListRequest
   * @returns DescribeLogMonitorListResponse
   */
  async describeLogMonitorList(request: $_model.DescribeLogMonitorListRequest): Promise<$_model.DescribeLogMonitorListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeLogMonitorListWithOptions(request, runtime);
  }

  /**
   * Queries the monitoring data of a metric for a cloud service.
   * 
   * @remarks
   * ### [](#)Limits
   * - The total free quota is 1 million calls per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If the free quota is used up and CloudMonitor Basic (pay-as-you-go) is not activated, these API operations can no longer be called as expected. If you have activated CloudMonitor Basic (pay-as-you-go), these API operations can still be called even if the free quota is used up. If the free quota is used up, you are automatically charged for the excess usage based on the pay-as-you-go billing method. For more information about how to activate CloudMonitor Basic (pay-as-you-go), see [Enable the pay-as-you-go billing method](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG\\&commodityCode=cms_basic_public_cn\\&from_biz_channel=help_bill).
   * - Each API operation can be called up to 10 times per second. An Alibaba Cloud account and the Resource Access Management (RAM) users within the account share the quota.
   * ### [](#)Description
   * > Different from [DescribeMetricList](https://help.aliyun.com/document_detail/51936.html), the DescribeMetricData operation provides statistical features. You can set the Dimension parameter to `{"instanceId": "i-abcdefgh12****"}` to aggregate all data of your Alibaba Cloud account.
   * This topic provides an example on how to query the monitoring data of the `cpu_idle` metric for Elastic Compute Service (ECS). The namespace of ECS is `acs_ecs_dashboard`.
   * 
   * @param request - DescribeMetricDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricDataResponse
   */
  async describeMetricDataWithOptions(request: $_model.DescribeMetricDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dimensions)) {
      query["Dimensions"] = request.dimensions;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.express)) {
      query["Express"] = request.express;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricData",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricDataResponse({}));
  }

  /**
   * Queries the monitoring data of a metric for a cloud service.
   * 
   * @remarks
   * ### [](#)Limits
   * - The total free quota is 1 million calls per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If the free quota is used up and CloudMonitor Basic (pay-as-you-go) is not activated, these API operations can no longer be called as expected. If you have activated CloudMonitor Basic (pay-as-you-go), these API operations can still be called even if the free quota is used up. If the free quota is used up, you are automatically charged for the excess usage based on the pay-as-you-go billing method. For more information about how to activate CloudMonitor Basic (pay-as-you-go), see [Enable the pay-as-you-go billing method](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG\\&commodityCode=cms_basic_public_cn\\&from_biz_channel=help_bill).
   * - Each API operation can be called up to 10 times per second. An Alibaba Cloud account and the Resource Access Management (RAM) users within the account share the quota.
   * ### [](#)Description
   * > Different from [DescribeMetricList](https://help.aliyun.com/document_detail/51936.html), the DescribeMetricData operation provides statistical features. You can set the Dimension parameter to `{"instanceId": "i-abcdefgh12****"}` to aggregate all data of your Alibaba Cloud account.
   * This topic provides an example on how to query the monitoring data of the `cpu_idle` metric for Elastic Compute Service (ECS). The namespace of ECS is `acs_ecs_dashboard`.
   * 
   * @param request - DescribeMetricDataRequest
   * @returns DescribeMetricDataResponse
   */
  async describeMetricData(request: $_model.DescribeMetricDataRequest): Promise<$_model.DescribeMetricDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricDataWithOptions(request, runtime);
  }

  /**
   * Queries the latest monitoring data of a specified metric.
   * 
   * @remarks
   * ### Limits
   * - You have a total free quota of 1,000,000 invocations per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If the free quota is exhausted and you have not enabled the pay-as-you-go billing method for CloudMonitor Basic, you cannot invoke these operations in a Normal state. If you have enabled the pay-as-you-go billing method for CloudMonitor Basic, you can still invoke these operations after the free quota is exhausted. The excess invocations are automatically billed based on your usage. For more information, see [Enable pay-as-you-go billing](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG&commodityCode=cms_basic_public_cn&from_biz_channel=help_bill).
   * - The rate limit for a single API operation is 50 invocations per second. This limit is shared among an Alibaba Cloud account and all Resource Access Management (RAM) users under the account.
   * > If the `Throttling.User` or `Request was denied due to user flow control` message is returned when you invoke the API operation, the API operation is throttled. For more information about how to handle this issue, see [How to handle API throttling issues](https://help.aliyun.com/document_detail/2615031.html).
   * ### Precautions
   * The storage duration of cloud service monitoring data depends on the `Period` (statistical period). A larger `Period` results in sparser monitoring data and a longer storage duration. The specific relationships are as follows:
   * - If `Period` is less than 60 seconds, the storage duration is 7 days.
   * - If `Period` is 60 seconds, the storage duration is 31 days.
   * - If `Period` is greater than or equal to 300 seconds, the storage duration is 91 days.
   * ### Usage notes
   * This topic provides an example of querying the latest monitoring data of the `CPUUtilization` metric for the `acs_ecs_dashboard` cloud service. The response shows that for the instance `i-abcdefgh12****` under the account `123456789876****`, the maximum value is 100, the minimum value is 93.1, and the average value is 99.52 at a 60-second interval.
   * 
   * @param request - DescribeMetricLastRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricLastResponse
   */
  async describeMetricLastWithOptions(request: $_model.DescribeMetricLastRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricLastResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dimensions)) {
      query["Dimensions"] = request.dimensions;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.express)) {
      query["Express"] = request.express;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricLast",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricLastResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricLastResponse({}));
  }

  /**
   * Queries the latest monitoring data of a specified metric.
   * 
   * @remarks
   * ### Limits
   * - You have a total free quota of 1,000,000 invocations per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If the free quota is exhausted and you have not enabled the pay-as-you-go billing method for CloudMonitor Basic, you cannot invoke these operations in a Normal state. If you have enabled the pay-as-you-go billing method for CloudMonitor Basic, you can still invoke these operations after the free quota is exhausted. The excess invocations are automatically billed based on your usage. For more information, see [Enable pay-as-you-go billing](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG&commodityCode=cms_basic_public_cn&from_biz_channel=help_bill).
   * - The rate limit for a single API operation is 50 invocations per second. This limit is shared among an Alibaba Cloud account and all Resource Access Management (RAM) users under the account.
   * > If the `Throttling.User` or `Request was denied due to user flow control` message is returned when you invoke the API operation, the API operation is throttled. For more information about how to handle this issue, see [How to handle API throttling issues](https://help.aliyun.com/document_detail/2615031.html).
   * ### Precautions
   * The storage duration of cloud service monitoring data depends on the `Period` (statistical period). A larger `Period` results in sparser monitoring data and a longer storage duration. The specific relationships are as follows:
   * - If `Period` is less than 60 seconds, the storage duration is 7 days.
   * - If `Period` is 60 seconds, the storage duration is 31 days.
   * - If `Period` is greater than or equal to 300 seconds, the storage duration is 91 days.
   * ### Usage notes
   * This topic provides an example of querying the latest monitoring data of the `CPUUtilization` metric for the `acs_ecs_dashboard` cloud service. The response shows that for the instance `i-abcdefgh12****` under the account `123456789876****`, the maximum value is 100, the minimum value is 93.1, and the average value is 99.52 at a 60-second interval.
   * 
   * @param request - DescribeMetricLastRequest
   * @returns DescribeMetricLastResponse
   */
  async describeMetricLast(request: $_model.DescribeMetricLastRequest): Promise<$_model.DescribeMetricLastResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricLastWithOptions(request, runtime);
  }

  /**
   * The DescribeMetricList operation queries the monitoring data of a specific metric for a cloud service.
   * 
   * @remarks
   * ### Limits
   * - You have a free quota of 1 million total API calls per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If you use up the free quota and have not enabled the pay-as-you-go billing method for CloudMonitor Basic, you can no longer use these API operations. If you have enabled the pay-as-you-go billing method, you can continue to use the API operations after the free quota is used up. API calls that exceed the free quota are automatically charged on a pay-as-you-go basis. For more information, see [Enable pay-as-you-go](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG\\&commodityCode=cms_basic_public_cn\\&from_biz_channel=help_bill).
   * - You can call each API operation up to 50 times per second. This limit is shared between an Alibaba Cloud account and its RAM users.
   * > If you receive the `Throttling.User` or `Request was denied due to user flow control` error message when you call an API operation, the API call is throttled. For more information, see [How do I resolve an API call throttling issue?](https://help.aliyun.com/document_detail/2615031.html).
   * ### Notes
   * The storage duration of monitoring data for a cloud service depends on the `Period` (statistical period). A larger `Period` value indicates that the monitoring data is less granular and is stored for a longer period. The relationship is as follows:
   * - If the value of `Period` is less than 60 seconds, the storage duration is 7 days.
   * - If the value of `Period` is 60 seconds, the storage duration is 31 days.
   * - If the value of `Period` is 300 seconds or greater, the storage duration is 91 days.
   * ### Usage notes
   * This topic provides an example of how to query the monitoring data of the `cpu_idle` metric for the `acs_ecs_dashboard` cloud service. The response shows the data for the instance `i-abcdefgh12****`, which belongs to the Alibaba Cloud account `120886317861****`. At a 60 second interval, the maximum, minimum, and average values of the metric are 100, 93.1, and 99.52, respectively.
   * 
   * @param request - DescribeMetricListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricListResponse
   */
  async describeMetricListWithOptions(request: $_model.DescribeMetricListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dimensions)) {
      query["Dimensions"] = request.dimensions;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.express)) {
      query["Express"] = request.express;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricListResponse({}));
  }

  /**
   * The DescribeMetricList operation queries the monitoring data of a specific metric for a cloud service.
   * 
   * @remarks
   * ### Limits
   * - You have a free quota of 1 million total API calls per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If you use up the free quota and have not enabled the pay-as-you-go billing method for CloudMonitor Basic, you can no longer use these API operations. If you have enabled the pay-as-you-go billing method, you can continue to use the API operations after the free quota is used up. API calls that exceed the free quota are automatically charged on a pay-as-you-go basis. For more information, see [Enable pay-as-you-go](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG\\&commodityCode=cms_basic_public_cn\\&from_biz_channel=help_bill).
   * - You can call each API operation up to 50 times per second. This limit is shared between an Alibaba Cloud account and its RAM users.
   * > If you receive the `Throttling.User` or `Request was denied due to user flow control` error message when you call an API operation, the API call is throttled. For more information, see [How do I resolve an API call throttling issue?](https://help.aliyun.com/document_detail/2615031.html).
   * ### Notes
   * The storage duration of monitoring data for a cloud service depends on the `Period` (statistical period). A larger `Period` value indicates that the monitoring data is less granular and is stored for a longer period. The relationship is as follows:
   * - If the value of `Period` is less than 60 seconds, the storage duration is 7 days.
   * - If the value of `Period` is 60 seconds, the storage duration is 31 days.
   * - If the value of `Period` is 300 seconds or greater, the storage duration is 91 days.
   * ### Usage notes
   * This topic provides an example of how to query the monitoring data of the `cpu_idle` metric for the `acs_ecs_dashboard` cloud service. The response shows the data for the instance `i-abcdefgh12****`, which belongs to the Alibaba Cloud account `120886317861****`. At a 60 second interval, the maximum, minimum, and average values of the metric are 100, 93.1, and 99.52, respectively.
   * 
   * @param request - DescribeMetricListRequest
   * @returns DescribeMetricListResponse
   */
  async describeMetricList(request: $_model.DescribeMetricListRequest): Promise<$_model.DescribeMetricListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricListWithOptions(request, runtime);
  }

  /**
   * Queries the details of metrics available in CloudMonitor.
   * 
   * @remarks
   * This operation is typically used together with the [DescribeMetricList](https://help.aliyun.com/document_detail/51936.html) and [DescribeMetricLast](https://help.aliyun.com/document_detail/51939.html) operations to query monitoring data.
   * 
   * @param request - DescribeMetricMetaListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricMetaListResponse
   */
  async describeMetricMetaListWithOptions(request: $_model.DescribeMetricMetaListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricMetaListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.labels)) {
      query["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricMetaList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricMetaListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricMetaListResponse({}));
  }

  /**
   * Queries the details of metrics available in CloudMonitor.
   * 
   * @remarks
   * This operation is typically used together with the [DescribeMetricList](https://help.aliyun.com/document_detail/51936.html) and [DescribeMetricLast](https://help.aliyun.com/document_detail/51939.html) operations to query monitoring data.
   * 
   * @param request - DescribeMetricMetaListRequest
   * @returns DescribeMetricMetaListResponse
   */
  async describeMetricMetaList(request: $_model.DescribeMetricMetaListRequest): Promise<$_model.DescribeMetricMetaListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricMetaListWithOptions(request, runtime);
  }

  /**
   * Queries the list of alert blacklist policies.
   * 
   * @param request - DescribeMetricRuleBlackListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricRuleBlackListResponse
   */
  async describeMetricRuleBlackListWithOptions(request: $_model.DescribeMetricRuleBlackListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricRuleBlackListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.ids)) {
      query["Ids"] = request.ids;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.isEnable)) {
      query["IsEnable"] = request.isEnable;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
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

    if (!$dara.isNull(request.scopeType)) {
      query["ScopeType"] = request.scopeType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricRuleBlackList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricRuleBlackListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricRuleBlackListResponse({}));
  }

  /**
   * Queries the list of alert blacklist policies.
   * 
   * @param request - DescribeMetricRuleBlackListRequest
   * @returns DescribeMetricRuleBlackListResponse
   */
  async describeMetricRuleBlackList(request: $_model.DescribeMetricRuleBlackListRequest): Promise<$_model.DescribeMetricRuleBlackListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricRuleBlackListWithOptions(request, runtime);
  }

  /**
   * Queries the number of alert rules in each state.
   * 
   * @param request - DescribeMetricRuleCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricRuleCountResponse
   */
  async describeMetricRuleCountWithOptions(request: $_model.DescribeMetricRuleCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricRuleCountResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricRuleCount",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricRuleCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricRuleCountResponse({}));
  }

  /**
   * Queries the number of alert rules in each state.
   * 
   * @param request - DescribeMetricRuleCountRequest
   * @returns DescribeMetricRuleCountResponse
   */
  async describeMetricRuleCount(request: $_model.DescribeMetricRuleCountRequest): Promise<$_model.DescribeMetricRuleCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricRuleCountWithOptions(request, runtime);
  }

  /**
   * Query all rules in the alert rule list.
   * 
   * @remarks
   * This topic provides an example on how to query all alert rules in the alert rule list under the current Alibaba Cloud account. The response shows that the alert rule list contains only one alert rule. The name of the alert rule is `Rule_01` and the ID is `applyTemplate344cfd42-0f32-4fd6-805a-88d7908a****`.
   * 
   * @param request - DescribeMetricRuleListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricRuleListResponse
   */
  async describeMetricRuleListWithOptions(request: $_model.DescribeMetricRuleListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricRuleListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertState)) {
      query["AlertState"] = request.alertState;
    }

    if (!$dara.isNull(request.dimensions)) {
      query["Dimensions"] = request.dimensions;
    }

    if (!$dara.isNull(request.enableState)) {
      query["EnableState"] = request.enableState;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.ruleIds)) {
      query["RuleIds"] = request.ruleIds;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricRuleList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricRuleListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricRuleListResponse({}));
  }

  /**
   * Query all rules in the alert rule list.
   * 
   * @remarks
   * This topic provides an example on how to query all alert rules in the alert rule list under the current Alibaba Cloud account. The response shows that the alert rule list contains only one alert rule. The name of the alert rule is `Rule_01` and the ID is `applyTemplate344cfd42-0f32-4fd6-805a-88d7908a****`.
   * 
   * @param request - DescribeMetricRuleListRequest
   * @returns DescribeMetricRuleListResponse
   */
  async describeMetricRuleList(request: $_model.DescribeMetricRuleListRequest): Promise<$_model.DescribeMetricRuleListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricRuleListWithOptions(request, runtime);
  }

  /**
   * Queries the notification channels of a specified alert rule by calling the DescribeMetricRuleTargets operation.
   * 
   * @remarks
   * ## Usage notes
   * This topic provides an example to query the target resources associated with the alert rule `ae06917_75a8c43178ab66****`.
   * 
   * @param request - DescribeMetricRuleTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricRuleTargetsResponse
   */
  async describeMetricRuleTargetsWithOptions(request: $_model.DescribeMetricRuleTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricRuleTargetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricRuleTargets",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricRuleTargetsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricRuleTargetsResponse({}));
  }

  /**
   * Queries the notification channels of a specified alert rule by calling the DescribeMetricRuleTargets operation.
   * 
   * @remarks
   * ## Usage notes
   * This topic provides an example to query the target resources associated with the alert rule `ae06917_75a8c43178ab66****`.
   * 
   * @param request - DescribeMetricRuleTargetsRequest
   * @returns DescribeMetricRuleTargetsResponse
   */
  async describeMetricRuleTargets(request: $_model.DescribeMetricRuleTargetsRequest): Promise<$_model.DescribeMetricRuleTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricRuleTargetsWithOptions(request, runtime);
  }

  /**
   * Queries the details of an alert template by calling the DescribeMetricRuleTemplateAttribute operation.
   * 
   * @remarks
   * This topic provides an example on how to query the details of the alert template `70****`.
   * 
   * @param request - DescribeMetricRuleTemplateAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricRuleTemplateAttributeResponse
   */
  async describeMetricRuleTemplateAttributeWithOptions(request: $_model.DescribeMetricRuleTemplateAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricRuleTemplateAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricRuleTemplateAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricRuleTemplateAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricRuleTemplateAttributeResponse({}));
  }

  /**
   * Queries the details of an alert template by calling the DescribeMetricRuleTemplateAttribute operation.
   * 
   * @remarks
   * This topic provides an example on how to query the details of the alert template `70****`.
   * 
   * @param request - DescribeMetricRuleTemplateAttributeRequest
   * @returns DescribeMetricRuleTemplateAttributeResponse
   */
  async describeMetricRuleTemplateAttribute(request: $_model.DescribeMetricRuleTemplateAttributeRequest): Promise<$_model.DescribeMetricRuleTemplateAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricRuleTemplateAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the list of alert templates.
   * 
   * @remarks
   * This topic provides an example of querying alert templates. The response shows that the alert template list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - DescribeMetricRuleTemplateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricRuleTemplateListResponse
   */
  async describeMetricRuleTemplateListWithOptions(request: $_model.DescribeMetricRuleTemplateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricRuleTemplateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.history)) {
      query["History"] = request.history;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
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

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricRuleTemplateList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricRuleTemplateListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricRuleTemplateListResponse({}));
  }

  /**
   * Queries the list of alert templates.
   * 
   * @remarks
   * This topic provides an example of querying alert templates. The response shows that the alert template list contains two alert templates: `ECS_Template1` and `ECS_Template2`.
   * 
   * @param request - DescribeMetricRuleTemplateListRequest
   * @returns DescribeMetricRuleTemplateListResponse
   */
  async describeMetricRuleTemplateList(request: $_model.DescribeMetricRuleTemplateListRequest): Promise<$_model.DescribeMetricRuleTemplateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricRuleTemplateListWithOptions(request, runtime);
  }

  /**
   * Queries the latest monitoring data of a metric for a cloud service. The data can be sorted by a specified order.
   * 
   * @remarks
   * ### [](#)Limits
   * - The total free quota is 1 million calls per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If the free quota is used up and CloudMonitor Basic (pay-as-you-go) is not activated, these API operations can no longer be called as expected. If you have activated CloudMonitor Basic (pay-as-you-go), these API operations can still be called even if the free quota is used up. After the free quota is used up, you are charged for the excess usage based on the pay-as-you-go billing method. For more information about how to activate CloudMonitor Basic (pay-as-you-go), see [Enable the pay-as-you-go billing method](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG\\&commodityCode=cms_basic_public_cn\\&from_biz_channel=help_bill).
   * - Each API operation can be called up to 10 times per second. An Alibaba Cloud account and the Resource Access Management (RAM) users within the account share the quota.
   * ### [](#)Precautions
   * The storage duration of the monitoring data of each cloud service is related to the `Period` parameter (statistical period). A larger value of the `Period` parameter indicates that the monitoring data is distributed in a larger time range and the storage duration of the monitoring data is longer. The following list describes the specific relationships:
   * - The storage duration is 7 days if the value of the `Period` parameter is less than 60 seconds.
   * - The storage duration is 31 days if the value of the `Period` parameter is 60 seconds.
   * - The storage duration is 91 days if the value of the `Period` is greater than or equal to 300 seconds.
   * ### [](#)Operation description
   * This topic provides an example on how to query the monitoring data of the `cpu_idle` metric in the last 60 seconds for Elastic Compute Service (ECS). The namespace of ECS is `acs_ecs_dashboard`. The monitoring data is sorted in descending order based on the `Average` field.
   * 
   * @param request - DescribeMetricTopRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricTopResponse
   */
  async describeMetricTopWithOptions(request: $_model.DescribeMetricTopRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricTopResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dimensions)) {
      query["Dimensions"] = request.dimensions;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.express)) {
      query["Express"] = request.express;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.orderDesc)) {
      query["OrderDesc"] = request.orderDesc;
    }

    if (!$dara.isNull(request.orderby)) {
      query["Orderby"] = request.orderby;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricTop",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricTopResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricTopResponse({}));
  }

  /**
   * Queries the latest monitoring data of a metric for a cloud service. The data can be sorted by a specified order.
   * 
   * @remarks
   * ### [](#)Limits
   * - The total free quota is 1 million calls per month for the DescribeMetricLast, DescribeMetricList, DescribeMetricData, and DescribeMetricTop operations. If the free quota is used up and CloudMonitor Basic (pay-as-you-go) is not activated, these API operations can no longer be called as expected. If you have activated CloudMonitor Basic (pay-as-you-go), these API operations can still be called even if the free quota is used up. After the free quota is used up, you are charged for the excess usage based on the pay-as-you-go billing method. For more information about how to activate CloudMonitor Basic (pay-as-you-go), see [Enable the pay-as-you-go billing method](https://common-buy.aliyun.com/?spm=a2c4g.11186623.0.0.6c8f3481IbSHgG\\&commodityCode=cms_basic_public_cn\\&from_biz_channel=help_bill).
   * - Each API operation can be called up to 10 times per second. An Alibaba Cloud account and the Resource Access Management (RAM) users within the account share the quota.
   * ### [](#)Precautions
   * The storage duration of the monitoring data of each cloud service is related to the `Period` parameter (statistical period). A larger value of the `Period` parameter indicates that the monitoring data is distributed in a larger time range and the storage duration of the monitoring data is longer. The following list describes the specific relationships:
   * - The storage duration is 7 days if the value of the `Period` parameter is less than 60 seconds.
   * - The storage duration is 31 days if the value of the `Period` parameter is 60 seconds.
   * - The storage duration is 91 days if the value of the `Period` is greater than or equal to 300 seconds.
   * ### [](#)Operation description
   * This topic provides an example on how to query the monitoring data of the `cpu_idle` metric in the last 60 seconds for Elastic Compute Service (ECS). The namespace of ECS is `acs_ecs_dashboard`. The monitoring data is sorted in descending order based on the `Average` field.
   * 
   * @param request - DescribeMetricTopRequest
   * @returns DescribeMetricTopResponse
   */
  async describeMetricTop(request: $_model.DescribeMetricTopRequest): Promise<$_model.DescribeMetricTopResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricTopWithOptions(request, runtime);
  }

  /**
   * Queries all metric units.
   * 
   * @param request - DescribeMetricUnitListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMetricUnitListResponse
   */
  async describeMetricUnitListWithOptions(request: $_model.DescribeMetricUnitListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMetricUnitListResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMetricUnitList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMetricUnitListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMetricUnitListResponse({}));
  }

  /**
   * Queries all metric units.
   * 
   * @param request - DescribeMetricUnitListRequest
   * @returns DescribeMetricUnitListResponse
   */
  async describeMetricUnitList(request: $_model.DescribeMetricUnitListRequest): Promise<$_model.DescribeMetricUnitListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMetricUnitListWithOptions(request, runtime);
  }

  /**
   * Queries the cloud services to which the resources in an application group belong and the number of resources that belong to each cloud service in the application group.
   * 
   * @param request - DescribeMonitorGroupCategoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorGroupCategoriesResponse
   */
  async describeMonitorGroupCategoriesWithOptions(request: $_model.DescribeMonitorGroupCategoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorGroupCategoriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorGroupCategories",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorGroupCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorGroupCategoriesResponse({}));
  }

  /**
   * Queries the cloud services to which the resources in an application group belong and the number of resources that belong to each cloud service in the application group.
   * 
   * @param request - DescribeMonitorGroupCategoriesRequest
   * @returns DescribeMonitorGroupCategoriesResponse
   */
  async describeMonitorGroupCategories(request: $_model.DescribeMonitorGroupCategoriesRequest): Promise<$_model.DescribeMonitorGroupCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorGroupCategoriesWithOptions(request, runtime);
  }

  /**
   * Queries the dynamic rules of an application group.
   * 
   * @param request - DescribeMonitorGroupDynamicRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorGroupDynamicRulesResponse
   */
  async describeMonitorGroupDynamicRulesWithOptions(request: $_model.DescribeMonitorGroupDynamicRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorGroupDynamicRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorGroupDynamicRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorGroupDynamicRulesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorGroupDynamicRulesResponse({}));
  }

  /**
   * Queries the dynamic rules of an application group.
   * 
   * @param request - DescribeMonitorGroupDynamicRulesRequest
   * @returns DescribeMonitorGroupDynamicRulesResponse
   */
  async describeMonitorGroupDynamicRules(request: $_model.DescribeMonitorGroupDynamicRulesRequest): Promise<$_model.DescribeMonitorGroupDynamicRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorGroupDynamicRulesWithOptions(request, runtime);
  }

  /**
   * Queries the resources in an application group.
   * 
   * @param request - DescribeMonitorGroupInstanceAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorGroupInstanceAttributeResponse
   */
  async describeMonitorGroupInstanceAttributeWithOptions(request: $_model.DescribeMonitorGroupInstanceAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorGroupInstanceAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.total)) {
      query["Total"] = request.total;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorGroupInstanceAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorGroupInstanceAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorGroupInstanceAttributeResponse({}));
  }

  /**
   * Queries the resources in an application group.
   * 
   * @param request - DescribeMonitorGroupInstanceAttributeRequest
   * @returns DescribeMonitorGroupInstanceAttributeResponse
   */
  async describeMonitorGroupInstanceAttribute(request: $_model.DescribeMonitorGroupInstanceAttributeRequest): Promise<$_model.DescribeMonitorGroupInstanceAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorGroupInstanceAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the resources in an application group.
   * 
   * @param request - DescribeMonitorGroupInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorGroupInstancesResponse
   */
  async describeMonitorGroupInstancesWithOptions(request: $_model.DescribeMonitorGroupInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorGroupInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorGroupInstances",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorGroupInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorGroupInstancesResponse({}));
  }

  /**
   * Queries the resources in an application group.
   * 
   * @param request - DescribeMonitorGroupInstancesRequest
   * @returns DescribeMonitorGroupInstancesResponse
   */
  async describeMonitorGroupInstances(request: $_model.DescribeMonitorGroupInstancesRequest): Promise<$_model.DescribeMonitorGroupInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorGroupInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the list of alert notification pause policies for an application group.
   * 
   * @param request - DescribeMonitorGroupNotifyPolicyListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorGroupNotifyPolicyListResponse
   */
  async describeMonitorGroupNotifyPolicyListWithOptions(request: $_model.DescribeMonitorGroupNotifyPolicyListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorGroupNotifyPolicyListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.policyType)) {
      query["PolicyType"] = request.policyType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorGroupNotifyPolicyList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorGroupNotifyPolicyListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorGroupNotifyPolicyListResponse({}));
  }

  /**
   * Queries the list of alert notification pause policies for an application group.
   * 
   * @param request - DescribeMonitorGroupNotifyPolicyListRequest
   * @returns DescribeMonitorGroupNotifyPolicyListResponse
   */
  async describeMonitorGroupNotifyPolicyList(request: $_model.DescribeMonitorGroupNotifyPolicyListRequest): Promise<$_model.DescribeMonitorGroupNotifyPolicyListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorGroupNotifyPolicyListWithOptions(request, runtime);
  }

  /**
   * Queries the application groups.
   * 
   * @remarks
   * This topic provides an example to query the application groups of the current account. The response shows that the current account has two application groups: `testGroup124` and `test123`.
   * 
   * @param request - DescribeMonitorGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorGroupsResponse
   */
  async describeMonitorGroupsWithOptions(request: $_model.DescribeMonitorGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dynamicTagRuleId)) {
      query["DynamicTagRuleId"] = request.dynamicTagRuleId;
    }

    if (!$dara.isNull(request.groupFounderTagKey)) {
      query["GroupFounderTagKey"] = request.groupFounderTagKey;
    }

    if (!$dara.isNull(request.groupFounderTagValue)) {
      query["GroupFounderTagValue"] = request.groupFounderTagValue;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    if (!$dara.isNull(request.includeTemplateHistory)) {
      query["IncludeTemplateHistory"] = request.includeTemplateHistory;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.selectContactGroups)) {
      query["SelectContactGroups"] = request.selectContactGroups;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.types)) {
      query["Types"] = request.types;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorGroups",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorGroupsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorGroupsResponse({}));
  }

  /**
   * Queries the application groups.
   * 
   * @remarks
   * This topic provides an example to query the application groups of the current account. The response shows that the current account has two application groups: `testGroup124` and `test123`.
   * 
   * @param request - DescribeMonitorGroupsRequest
   * @returns DescribeMonitorGroupsResponse
   */
  async describeMonitorGroups(request: $_model.DescribeMonitorGroupsRequest): Promise<$_model.DescribeMonitorGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorGroupsWithOptions(request, runtime);
  }

  /**
   * Queries the quotas of various resources in CloudMonitor.
   * 
   * @param request - DescribeMonitorResourceQuotaAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitorResourceQuotaAttributeResponse
   */
  async describeMonitorResourceQuotaAttributeWithOptions(request: $_model.DescribeMonitorResourceQuotaAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitorResourceQuotaAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.showUsed)) {
      query["ShowUsed"] = request.showUsed;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitorResourceQuotaAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitorResourceQuotaAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitorResourceQuotaAttributeResponse({}));
  }

  /**
   * Queries the quotas of various resources in CloudMonitor.
   * 
   * @param request - DescribeMonitorResourceQuotaAttributeRequest
   * @returns DescribeMonitorResourceQuotaAttributeResponse
   */
  async describeMonitorResourceQuotaAttribute(request: $_model.DescribeMonitorResourceQuotaAttributeRequest): Promise<$_model.DescribeMonitorResourceQuotaAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitorResourceQuotaAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the AccessKey ID and AccessKey secret that are required to install the CloudMonitor agent on a third-party host.
   * 
   * @param request - DescribeMonitoringAgentAccessKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitoringAgentAccessKeyResponse
   */
  async describeMonitoringAgentAccessKeyWithOptions(request: $_model.DescribeMonitoringAgentAccessKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitoringAgentAccessKeyResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitoringAgentAccessKey",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitoringAgentAccessKeyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitoringAgentAccessKeyResponse({}));
  }

  /**
   * Queries the AccessKey ID and AccessKey secret that are required to install the CloudMonitor agent on a third-party host.
   * 
   * @param request - DescribeMonitoringAgentAccessKeyRequest
   * @returns DescribeMonitoringAgentAccessKeyResponse
   */
  async describeMonitoringAgentAccessKey(request: $_model.DescribeMonitoringAgentAccessKeyRequest): Promise<$_model.DescribeMonitoringAgentAccessKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitoringAgentAccessKeyWithOptions(request, runtime);
  }

  /**
   * Queries the configuration information of the CloudMonitor agent.
   * 
   * @param request - DescribeMonitoringAgentConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitoringAgentConfigResponse
   */
  async describeMonitoringAgentConfigWithOptions(request: $_model.DescribeMonitoringAgentConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitoringAgentConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitoringAgentConfig",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitoringAgentConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitoringAgentConfigResponse({}));
  }

  /**
   * Queries the configuration information of the CloudMonitor agent.
   * 
   * @param request - DescribeMonitoringAgentConfigRequest
   * @returns DescribeMonitoringAgentConfigResponse
   */
  async describeMonitoringAgentConfig(request: $_model.DescribeMonitoringAgentConfigRequest): Promise<$_model.DescribeMonitoringAgentConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitoringAgentConfigWithOptions(request, runtime);
  }

  /**
   * You can call the DescribeMonitoringAgentHosts operation to query a list of all hosts, regardless of whether the CloudMonitor agent is installed.
   * 
   * @param request - DescribeMonitoringAgentHostsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitoringAgentHostsResponse
   */
  async describeMonitoringAgentHostsWithOptions(request: $_model.DescribeMonitoringAgentHostsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitoringAgentHostsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aliyunHost)) {
      query["AliyunHost"] = request.aliyunHost;
    }

    if (!$dara.isNull(request.hostName)) {
      query["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    if (!$dara.isNull(request.instanceRegionId)) {
      query["InstanceRegionId"] = request.instanceRegionId;
    }

    if (!$dara.isNull(request.keyWord)) {
      query["KeyWord"] = request.keyWord;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.serialNumbers)) {
      query["SerialNumbers"] = request.serialNumbers;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    if (!$dara.isNull(request.sysomStatus)) {
      query["SysomStatus"] = request.sysomStatus;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitoringAgentHosts",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitoringAgentHostsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitoringAgentHostsResponse({}));
  }

  /**
   * You can call the DescribeMonitoringAgentHosts operation to query a list of all hosts, regardless of whether the CloudMonitor agent is installed.
   * 
   * @param request - DescribeMonitoringAgentHostsRequest
   * @returns DescribeMonitoringAgentHostsResponse
   */
  async describeMonitoringAgentHosts(request: $_model.DescribeMonitoringAgentHostsRequest): Promise<$_model.DescribeMonitoringAgentHostsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitoringAgentHostsWithOptions(request, runtime);
  }

  /**
   * Call the DescribeMonitoringAgentProcesses operation to query the list of processes for a specified resource.
   * 
   * @remarks
   * > Before you call this operation, you must call the CreateMonitoringAgentProcess operation to create a process monitoring task. For more information, see [CreateMonitoringAgentProcess](https://help.aliyun.com/document_detail/2513212.html).
   * This topic provides an example of how to query the list of processes for the resource i-hp3hl3cx1pbahzy8\\*\\*\\*\\*. The response shows the details of the Nginx and HTTP processes.
   * 
   * @param request - DescribeMonitoringAgentProcessesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitoringAgentProcessesResponse
   */
  async describeMonitoringAgentProcessesWithOptions(request: $_model.DescribeMonitoringAgentProcessesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitoringAgentProcessesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitoringAgentProcesses",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitoringAgentProcessesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitoringAgentProcessesResponse({}));
  }

  /**
   * Call the DescribeMonitoringAgentProcesses operation to query the list of processes for a specified resource.
   * 
   * @remarks
   * > Before you call this operation, you must call the CreateMonitoringAgentProcess operation to create a process monitoring task. For more information, see [CreateMonitoringAgentProcess](https://help.aliyun.com/document_detail/2513212.html).
   * This topic provides an example of how to query the list of processes for the resource i-hp3hl3cx1pbahzy8\\*\\*\\*\\*. The response shows the details of the Nginx and HTTP processes.
   * 
   * @param request - DescribeMonitoringAgentProcessesRequest
   * @returns DescribeMonitoringAgentProcessesResponse
   */
  async describeMonitoringAgentProcesses(request: $_model.DescribeMonitoringAgentProcessesRequest): Promise<$_model.DescribeMonitoringAgentProcessesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitoringAgentProcessesWithOptions(request, runtime);
  }

  /**
   * Queries the status of the CloudMonitor agent.
   * 
   * @remarks
   * This topic describes how to query the status of the CloudMonitor agent that is installed on the `i-hp3dunahluwajv6f****` instance. The result indicates that the CloudMonitor agent is in the `running` state.
   * 
   * @param request - DescribeMonitoringAgentStatusesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitoringAgentStatusesResponse
   */
  async describeMonitoringAgentStatusesWithOptions(request: $_model.DescribeMonitoringAgentStatusesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitoringAgentStatusesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.hostAvailabilityTaskId)) {
      query["HostAvailabilityTaskId"] = request.hostAvailabilityTaskId;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitoringAgentStatuses",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitoringAgentStatusesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitoringAgentStatusesResponse({}));
  }

  /**
   * Queries the status of the CloudMonitor agent.
   * 
   * @remarks
   * This topic describes how to query the status of the CloudMonitor agent that is installed on the `i-hp3dunahluwajv6f****` instance. The result indicates that the CloudMonitor agent is in the `running` state.
   * 
   * @param request - DescribeMonitoringAgentStatusesRequest
   * @returns DescribeMonitoringAgentStatusesResponse
   */
  async describeMonitoringAgentStatuses(request: $_model.DescribeMonitoringAgentStatusesRequest): Promise<$_model.DescribeMonitoringAgentStatusesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitoringAgentStatusesWithOptions(request, runtime);
  }

  /**
   * Queries the global configurations of the CloudMonitor agent.
   * 
   * @param request - DescribeMonitoringConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMonitoringConfigResponse
   */
  async describeMonitoringConfigWithOptions(request: $_model.DescribeMonitoringConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMonitoringConfigResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMonitoringConfig",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMonitoringConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMonitoringConfigResponse({}));
  }

  /**
   * Queries the global configurations of the CloudMonitor agent.
   * 
   * @param request - DescribeMonitoringConfigRequest
   * @returns DescribeMonitoringConfigResponse
   */
  async describeMonitoringConfig(request: $_model.DescribeMonitoringConfigRequest): Promise<$_model.DescribeMonitoringConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMonitoringConfigWithOptions(request, runtime);
  }

  /**
   * Lists alert policies.
   * 
   * @param request - DescribeNotificationStrategyListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNotificationStrategyListResponse
   */
  async describeNotificationStrategyListWithOptions(request: $_model.DescribeNotificationStrategyListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNotificationStrategyListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.uuid)) {
      query["Uuid"] = request.uuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNotificationStrategyList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNotificationStrategyListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNotificationStrategyListResponse({}));
  }

  /**
   * Lists alert policies.
   * 
   * @param request - DescribeNotificationStrategyListRequest
   * @returns DescribeNotificationStrategyListResponse
   */
  async describeNotificationStrategyList(request: $_model.DescribeNotificationStrategyListRequest): Promise<$_model.DescribeNotificationStrategyListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNotificationStrategyListWithOptions(request, runtime);
  }

  /**
   * Call the DescribeProductResourceTagKeyList operation to query all tag keys of cloud resources in a specified region.
   * 
   * @param request - DescribeProductResourceTagKeyListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProductResourceTagKeyListResponse
   */
  async describeProductResourceTagKeyListWithOptions(request: $_model.DescribeProductResourceTagKeyListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProductResourceTagKeyListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProductResourceTagKeyList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProductResourceTagKeyListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProductResourceTagKeyListResponse({}));
  }

  /**
   * Call the DescribeProductResourceTagKeyList operation to query all tag keys of cloud resources in a specified region.
   * 
   * @param request - DescribeProductResourceTagKeyListRequest
   * @returns DescribeProductResourceTagKeyListResponse
   */
  async describeProductResourceTagKeyList(request: $_model.DescribeProductResourceTagKeyListRequest): Promise<$_model.DescribeProductResourceTagKeyListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProductResourceTagKeyListWithOptions(request, runtime);
  }

  /**
   * Queries the cloud services for which the initiative alert feature is enabled.
   * 
   * @param request - DescribeProductsOfActiveMetricRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProductsOfActiveMetricRuleResponse
   */
  async describeProductsOfActiveMetricRuleWithOptions(request: $_model.DescribeProductsOfActiveMetricRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProductsOfActiveMetricRuleResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProductsOfActiveMetricRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProductsOfActiveMetricRuleResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProductsOfActiveMetricRuleResponse({}));
  }

  /**
   * Queries the cloud services for which the initiative alert feature is enabled.
   * 
   * @param request - DescribeProductsOfActiveMetricRuleRequest
   * @returns DescribeProductsOfActiveMetricRuleResponse
   */
  async describeProductsOfActiveMetricRule(request: $_model.DescribeProductsOfActiveMetricRuleRequest): Promise<$_model.DescribeProductsOfActiveMetricRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProductsOfActiveMetricRuleWithOptions(request, runtime);
  }

  /**
   * Calls the DescribeProjectMeta operation to query the list of cloud services that support time series monitoring metrics in CloudMonitor.
   * 
   * @remarks
   * Obtains the information about the connected cloud services, including the description, namespace, and tags of each service.
   * 
   * @param request - DescribeProjectMetaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeProjectMetaResponse
   */
  async describeProjectMetaWithOptions(request: $_model.DescribeProjectMetaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeProjectMetaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.labels)) {
      query["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeProjectMeta",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeProjectMetaResponse>(await this.callApi(params, req, runtime), new $_model.DescribeProjectMetaResponse({}));
  }

  /**
   * Calls the DescribeProjectMeta operation to query the list of cloud services that support time series monitoring metrics in CloudMonitor.
   * 
   * @remarks
   * Obtains the information about the connected cloud services, including the description, namespace, and tags of each service.
   * 
   * @param request - DescribeProjectMetaRequest
   * @returns DescribeProjectMetaResponse
   */
  async describeProjectMeta(request: $_model.DescribeProjectMetaRequest): Promise<$_model.DescribeProjectMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeProjectMetaWithOptions(request, runtime);
  }

  /**
   * Queries the details of a site monitoring task.
   * 
   * @remarks
   * This topic provides an example of querying the details of the site monitoring task `cc641dff-c19d-45f3-ad0a-818a0c4f****`. The response shows that the task name is `test123`, the probe address is `https://aliyun.com`, and the carrier is `Alibaba`.
   * 
   * @param request - DescribeSiteMonitorAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorAttributeResponse
   */
  async describeSiteMonitorAttributeWithOptions(request: $_model.DescribeSiteMonitorAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.includeAlert)) {
      query["IncludeAlert"] = request.includeAlert;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorAttributeResponse({}));
  }

  /**
   * Queries the details of a site monitoring task.
   * 
   * @remarks
   * This topic provides an example of querying the details of the site monitoring task `cc641dff-c19d-45f3-ad0a-818a0c4f****`. The response shows that the task name is `test123`, the probe address is `https://aliyun.com`, and the carrier is `Alibaba`.
   * 
   * @param request - DescribeSiteMonitorAttributeRequest
   * @returns DescribeSiteMonitorAttributeResponse
   */
  async describeSiteMonitorAttribute(request: $_model.DescribeSiteMonitorAttributeRequest): Promise<$_model.DescribeSiteMonitorAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the fine-grained monitoring data of a task.
   * 
   * @param request - DescribeSiteMonitorDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorDataResponse
   */
  async describeSiteMonitorDataWithOptions(request: $_model.DescribeSiteMonitorDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorData",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorDataResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorDataResponse({}));
  }

  /**
   * Queries the fine-grained monitoring data of a task.
   * 
   * @param request - DescribeSiteMonitorDataRequest
   * @returns DescribeSiteMonitorDataResponse
   */
  async describeSiteMonitorData(request: $_model.DescribeSiteMonitorDataRequest): Promise<$_model.DescribeSiteMonitorDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorDataWithOptions(request, runtime);
  }

  /**
   * Retrieves the packet capture data generated during the execution of a site monitoring task.
   * 
   * @param request - DescribeSiteMonitorExecutionPackageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorExecutionPackageResponse
   */
  async describeSiteMonitorExecutionPackageWithOptions(request: $_model.DescribeSiteMonitorExecutionPackageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorExecutionPackageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.probeIp)) {
      query["ProbeIp"] = request.probeIp;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.transactionId)) {
      query["TransactionId"] = request.transactionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorExecutionPackage",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorExecutionPackageResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorExecutionPackageResponse({}));
  }

  /**
   * Retrieves the packet capture data generated during the execution of a site monitoring task.
   * 
   * @param request - DescribeSiteMonitorExecutionPackageRequest
   * @returns DescribeSiteMonitorExecutionPackageResponse
   */
  async describeSiteMonitorExecutionPackage(request: $_model.DescribeSiteMonitorExecutionPackageRequest): Promise<$_model.DescribeSiteMonitorExecutionPackageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorExecutionPackageWithOptions(request, runtime);
  }

  /**
   * Queries the details of all carrier detection points by calling the DescribeSiteMonitorISPCityList operation.
   * 
   * @remarks
   * This topic provides an example of how to query the details about the detection points of the carrier “Unicom” in the city of “Guiyang”.
   * 
   * @param request - DescribeSiteMonitorISPCityListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorISPCityListResponse
   */
  async describeSiteMonitorISPCityListWithOptions(request: $_model.DescribeSiteMonitorISPCityListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorISPCityListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.city)) {
      query["City"] = request.city;
    }

    if (!$dara.isNull(request.IPV4)) {
      query["IPV4"] = request.IPV4;
    }

    if (!$dara.isNull(request.IPV6)) {
      query["IPV6"] = request.IPV6;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.viewAll)) {
      query["ViewAll"] = request.viewAll;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorISPCityList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorISPCityListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorISPCityListResponse({}));
  }

  /**
   * Queries the details of all carrier detection points by calling the DescribeSiteMonitorISPCityList operation.
   * 
   * @remarks
   * This topic provides an example of how to query the details about the detection points of the carrier “Unicom” in the city of “Guiyang”.
   * 
   * @param request - DescribeSiteMonitorISPCityListRequest
   * @returns DescribeSiteMonitorISPCityListResponse
   */
  async describeSiteMonitorISPCityList(request: $_model.DescribeSiteMonitorISPCityListRequest): Promise<$_model.DescribeSiteMonitorISPCityListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorISPCityListWithOptions(request, runtime);
  }

  /**
   * Queries the list of site monitoring tasks by calling the DescribeSiteMonitorList operation.
   * 
   * @remarks
   * This topic provides an example of how to query the list of site monitoring tasks for the current account. The response shows that the current account has one site monitoring record named `HanZhou_ECS2`.
   * 
   * @param request - DescribeSiteMonitorListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorListResponse
   */
  async describeSiteMonitorListWithOptions(request: $_model.DescribeSiteMonitorListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.agentGroup)) {
      query["AgentGroup"] = request.agentGroup;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskState)) {
      query["TaskState"] = request.taskState;
    }

    if (!$dara.isNull(request.taskType)) {
      query["TaskType"] = request.taskType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorListResponse({}));
  }

  /**
   * Queries the list of site monitoring tasks by calling the DescribeSiteMonitorList operation.
   * 
   * @remarks
   * This topic provides an example of how to query the list of site monitoring tasks for the current account. The response shows that the current account has one site monitoring record named `HanZhou_ECS2`.
   * 
   * @param request - DescribeSiteMonitorListRequest
   * @returns DescribeSiteMonitorListResponse
   */
  async describeSiteMonitorList(request: $_model.DescribeSiteMonitorListRequest): Promise<$_model.DescribeSiteMonitorListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorListWithOptions(request, runtime);
  }

  /**
   * Queries the detection logs of a one-time detection task.
   * 
   * @remarks
   * Only Alibaba Cloud accounts that have activated Network Analysis and Monitoring can create one-time detection tasks.
   * This topic provides an example of querying the detection logs of the one-time detection task `afa5c3ce-f944-4363-9edb-ce919a29****`.
   * 
   * @param request - DescribeSiteMonitorLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorLogResponse
   */
  async describeSiteMonitorLogWithOptions(request: $_model.DescribeSiteMonitorLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.browser)) {
      query["Browser"] = request.browser;
    }

    if (!$dara.isNull(request.browserInfo)) {
      query["BrowserInfo"] = request.browserInfo;
    }

    if (!$dara.isNull(request.city)) {
      query["City"] = request.city;
    }

    if (!$dara.isNull(request.device)) {
      query["Device"] = request.device;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.filter)) {
      query["Filter"] = request.filter;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.length)) {
      query["Length"] = request.length;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.taskIds)) {
      query["TaskIds"] = request.taskIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorLog",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorLogResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorLogResponse({}));
  }

  /**
   * Queries the detection logs of a one-time detection task.
   * 
   * @remarks
   * Only Alibaba Cloud accounts that have activated Network Analysis and Monitoring can create one-time detection tasks.
   * This topic provides an example of querying the detection logs of the one-time detection task `afa5c3ce-f944-4363-9edb-ce919a29****`.
   * 
   * @param request - DescribeSiteMonitorLogRequest
   * @returns DescribeSiteMonitorLogResponse
   */
  async describeSiteMonitorLog(request: $_model.DescribeSiteMonitorLogRequest): Promise<$_model.DescribeSiteMonitorLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorLogWithOptions(request, runtime);
  }

  /**
   * Calls the DescribeSiteMonitorQuota operation to query the quota and version of site monitoring.
   * 
   * @param request - DescribeSiteMonitorQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorQuotaResponse
   */
  async describeSiteMonitorQuotaWithOptions(request: $_model.DescribeSiteMonitorQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorQuotaResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorQuota",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorQuotaResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorQuotaResponse({}));
  }

  /**
   * Calls the DescribeSiteMonitorQuota operation to query the quota and version of site monitoring.
   * 
   * @param request - DescribeSiteMonitorQuotaRequest
   * @returns DescribeSiteMonitorQuotaResponse
   */
  async describeSiteMonitorQuota(request: $_model.DescribeSiteMonitorQuotaRequest): Promise<$_model.DescribeSiteMonitorQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorQuotaWithOptions(request, runtime);
  }

  /**
   * Queries the average statistics of a specified metric in a specified site monitoring task.
   * 
   * @remarks
   * This topic provides an example to query the average statistics of the `Availability` (availability) metric in the site monitoring task `ef4cdc8b-9dc7-43e7-810e-f950e56c****`. The response shows that the availability is `100`.
   * 
   * @param request - DescribeSiteMonitorStatisticsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSiteMonitorStatisticsResponse
   */
  async describeSiteMonitorStatisticsWithOptions(request: $_model.DescribeSiteMonitorStatisticsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSiteMonitorStatisticsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.timeRange)) {
      query["TimeRange"] = request.timeRange;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSiteMonitorStatistics",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSiteMonitorStatisticsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSiteMonitorStatisticsResponse({}));
  }

  /**
   * Queries the average statistics of a specified metric in a specified site monitoring task.
   * 
   * @remarks
   * This topic provides an example to query the average statistics of the `Availability` (availability) metric in the site monitoring task `ef4cdc8b-9dc7-43e7-810e-f950e56c****`. The response shows that the availability is `100`.
   * 
   * @param request - DescribeSiteMonitorStatisticsRequest
   * @returns DescribeSiteMonitorStatisticsResponse
   */
  async describeSiteMonitorStatistics(request: $_model.DescribeSiteMonitorStatisticsRequest): Promise<$_model.DescribeSiteMonitorStatisticsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSiteMonitorStatisticsWithOptions(request, runtime);
  }

  /**
   * Queries the list of detection points.
   * 
   * @remarks
   * This topic provides an example that queries the details of detection points for the carrier China Unicom in Beijing.
   * 
   * @param request - DescribeSyntheticProbeListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSyntheticProbeListResponse
   */
  async describeSyntheticProbeListWithOptions(request: $_model.DescribeSyntheticProbeListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSyntheticProbeListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.city)) {
      query["City"] = request.city;
    }

    if (!$dara.isNull(request.idcProbe)) {
      query["IdcProbe"] = request.idcProbe;
    }

    if (!$dara.isNull(request.ipv4)) {
      query["Ipv4"] = request.ipv4;
    }

    if (!$dara.isNull(request.ipv6)) {
      query["Ipv6"] = request.ipv6;
    }

    if (!$dara.isNull(request.isp)) {
      query["Isp"] = request.isp;
    }

    if (!$dara.isNull(request.lmProbe)) {
      query["LmProbe"] = request.lmProbe;
    }

    if (!$dara.isNull(request.mbProbe)) {
      query["MbProbe"] = request.mbProbe;
    }

    if (!$dara.isNull(request.viewAll)) {
      query["ViewAll"] = request.viewAll;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSyntheticProbeList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSyntheticProbeListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSyntheticProbeListResponse({}));
  }

  /**
   * Queries the list of detection points.
   * 
   * @remarks
   * This topic provides an example that queries the details of detection points for the carrier China Unicom in Beijing.
   * 
   * @param request - DescribeSyntheticProbeListRequest
   * @returns DescribeSyntheticProbeListResponse
   */
  async describeSyntheticProbeList(request: $_model.DescribeSyntheticProbeListRequest): Promise<$_model.DescribeSyntheticProbeListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSyntheticProbeListWithOptions(request, runtime);
  }

  /**
   * Queries the details of system events.
   * 
   * @param request - DescribeSystemEventAttributeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSystemEventAttributeResponse
   */
  async describeSystemEventAttributeWithOptions(request: $_model.DescribeSystemEventAttributeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSystemEventAttributeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    if (!$dara.isNull(request.searchKeywords)) {
      query["SearchKeywords"] = request.searchKeywords;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSystemEventAttribute",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSystemEventAttributeResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSystemEventAttributeResponse({}));
  }

  /**
   * Queries the details of system events.
   * 
   * @param request - DescribeSystemEventAttributeRequest
   * @returns DescribeSystemEventAttributeResponse
   */
  async describeSystemEventAttribute(request: $_model.DescribeSystemEventAttributeRequest): Promise<$_model.DescribeSystemEventAttributeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSystemEventAttributeWithOptions(request, runtime);
  }

  /**
   * Queries the number of events that occurred for each Alibaba Cloud service under the current account.
   * 
   * @remarks
   * ### Background information
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation to obtain the Alibaba Cloud services supported by CloudMonitor and their system events.
   * ### Instructions
   * This topic provides an example on how to query the number of events that occurred for Elastic Compute Service (ECS) under the current account. The response indicates that a total of three events occurred.
   * 
   * @param request - DescribeSystemEventCountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSystemEventCountResponse
   */
  async describeSystemEventCountWithOptions(request: $_model.DescribeSystemEventCountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSystemEventCountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    if (!$dara.isNull(request.searchKeywords)) {
      query["SearchKeywords"] = request.searchKeywords;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSystemEventCount",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSystemEventCountResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSystemEventCountResponse({}));
  }

  /**
   * Queries the number of events that occurred for each Alibaba Cloud service under the current account.
   * 
   * @remarks
   * ### Background information
   * You can call the [DescribeSystemEventMetaList](https://help.aliyun.com/document_detail/114972.html) operation to obtain the Alibaba Cloud services supported by CloudMonitor and their system events.
   * ### Instructions
   * This topic provides an example on how to query the number of events that occurred for Elastic Compute Service (ECS) under the current account. The response indicates that a total of three events occurred.
   * 
   * @param request - DescribeSystemEventCountRequest
   * @returns DescribeSystemEventCountResponse
   */
  async describeSystemEventCount(request: $_model.DescribeSystemEventCountRequest): Promise<$_model.DescribeSystemEventCountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSystemEventCountWithOptions(request, runtime);
  }

  /**
   * Queries the histogram of system event counts by time period.
   * 
   * @param request - DescribeSystemEventHistogramRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSystemEventHistogramResponse
   */
  async describeSystemEventHistogramWithOptions(request: $_model.DescribeSystemEventHistogramRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSystemEventHistogramResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    if (!$dara.isNull(request.searchKeywords)) {
      query["SearchKeywords"] = request.searchKeywords;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSystemEventHistogram",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSystemEventHistogramResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSystemEventHistogramResponse({}));
  }

  /**
   * Queries the histogram of system event counts by time period.
   * 
   * @param request - DescribeSystemEventHistogramRequest
   * @returns DescribeSystemEventHistogramResponse
   */
  async describeSystemEventHistogram(request: $_model.DescribeSystemEventHistogramRequest): Promise<$_model.DescribeSystemEventHistogramResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSystemEventHistogramWithOptions(request, runtime);
  }

  /**
   * Queries the metadata of system events.
   * 
   * @param request - DescribeSystemEventMetaListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSystemEventMetaListResponse
   */
  async describeSystemEventMetaListWithOptions(request: $_model.DescribeSystemEventMetaListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSystemEventMetaListResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSystemEventMetaList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSystemEventMetaListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSystemEventMetaListResponse({}));
  }

  /**
   * Queries the metadata of system events.
   * 
   * @param request - DescribeSystemEventMetaListRequest
   * @returns DescribeSystemEventMetaListResponse
   */
  async describeSystemEventMetaList(request: $_model.DescribeSystemEventMetaListRequest): Promise<$_model.DescribeSystemEventMetaListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSystemEventMetaListWithOptions(request, runtime);
  }

  /**
   * Queries a list of tag keys.
   * 
   * @param request - DescribeTagKeyListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTagKeyListResponse
   */
  async describeTagKeyListWithOptions(request: $_model.DescribeTagKeyListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTagKeyListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTagKeyList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTagKeyListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTagKeyListResponse({}));
  }

  /**
   * Queries a list of tag keys.
   * 
   * @param request - DescribeTagKeyListRequest
   * @returns DescribeTagKeyListResponse
   */
  async describeTagKeyList(request: $_model.DescribeTagKeyListRequest): Promise<$_model.DescribeTagKeyListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTagKeyListWithOptions(request, runtime);
  }

  /**
   * Queries the tag values for a specified tag key.
   * 
   * @param request - DescribeTagValueListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTagValueListResponse
   */
  async describeTagValueListWithOptions(request: $_model.DescribeTagValueListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTagValueListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTagValueList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTagValueListResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTagValueListResponse({}));
  }

  /**
   * Queries the tag values for a specified tag key.
   * 
   * @param request - DescribeTagValueListRequest
   * @returns DescribeTagValueListResponse
   */
  async describeTagValueList(request: $_model.DescribeTagValueListRequest): Promise<$_model.DescribeTagValueListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTagValueListWithOptions(request, runtime);
  }

  /**
   * Queries the list of servers with abnormal detection results.
   * 
   * @param request - DescribeUnhealthyHostAvailabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeUnhealthyHostAvailabilityResponse
   */
  async describeUnhealthyHostAvailabilityWithOptions(request: $_model.DescribeUnhealthyHostAvailabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeUnhealthyHostAvailabilityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeUnhealthyHostAvailability",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeUnhealthyHostAvailabilityResponse>(await this.callApi(params, req, runtime), new $_model.DescribeUnhealthyHostAvailabilityResponse({}));
  }

  /**
   * Queries the list of servers with abnormal detection results.
   * 
   * @param request - DescribeUnhealthyHostAvailabilityRequest
   * @returns DescribeUnhealthyHostAvailabilityResponse
   */
  async describeUnhealthyHostAvailability(request: $_model.DescribeUnhealthyHostAvailabilityRequest): Promise<$_model.DescribeUnhealthyHostAvailabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeUnhealthyHostAvailabilityWithOptions(request, runtime);
  }

  /**
   * Disables one-click alert rules.
   * 
   * @param request - DisableActiveMetricRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableActiveMetricRuleResponse
   */
  async disableActiveMetricRuleWithOptions(request: $_model.DisableActiveMetricRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableActiveMetricRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableActiveMetricRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableActiveMetricRuleResponse>(await this.callApi(params, req, runtime), new $_model.DisableActiveMetricRuleResponse({}));
  }

  /**
   * Disables one-click alert rules.
   * 
   * @param request - DisableActiveMetricRuleRequest
   * @returns DisableActiveMetricRuleResponse
   */
  async disableActiveMetricRule(request: $_model.DisableActiveMetricRuleRequest): Promise<$_model.DisableActiveMetricRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableActiveMetricRuleWithOptions(request, runtime);
  }

  /**
   * Disables one or more event-triggered alert rules.
   * 
   * @param request - DisableEventRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableEventRulesResponse
   */
  async disableEventRulesWithOptions(request: $_model.DisableEventRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableEventRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleNames)) {
      query["RuleNames"] = request.ruleNames;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableEventRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableEventRulesResponse>(await this.callApi(params, req, runtime), new $_model.DisableEventRulesResponse({}));
  }

  /**
   * Disables one or more event-triggered alert rules.
   * 
   * @param request - DisableEventRulesRequest
   * @returns DisableEventRulesResponse
   */
  async disableEventRules(request: $_model.DisableEventRulesRequest): Promise<$_model.DisableEventRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableEventRulesWithOptions(request, runtime);
  }

  /**
   * Disables a specified availability monitoring task.
   * 
   * @param request - DisableHostAvailabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableHostAvailabilityResponse
   */
  async disableHostAvailabilityWithOptions(request: $_model.DisableHostAvailabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableHostAvailabilityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableHostAvailability",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableHostAvailabilityResponse>(await this.callApi(params, req, runtime), new $_model.DisableHostAvailabilityResponse({}));
  }

  /**
   * Disables a specified availability monitoring task.
   * 
   * @param request - DisableHostAvailabilityRequest
   * @returns DisableHostAvailabilityResponse
   */
  async disableHostAvailability(request: $_model.DisableHostAvailabilityRequest): Promise<$_model.DisableHostAvailabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableHostAvailabilityWithOptions(request, runtime);
  }

  /**
   * Disables alert rules.
   * 
   * @param request - DisableMetricRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableMetricRulesResponse
   */
  async disableMetricRulesWithOptions(request: $_model.DisableMetricRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableMetricRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableMetricRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableMetricRulesResponse>(await this.callApi(params, req, runtime), new $_model.DisableMetricRulesResponse({}));
  }

  /**
   * Disables alert rules.
   * 
   * @param request - DisableMetricRulesRequest
   * @returns DisableMetricRulesResponse
   */
  async disableMetricRules(request: $_model.DisableMetricRulesRequest): Promise<$_model.DisableMetricRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableMetricRulesWithOptions(request, runtime);
  }

  /**
   * Disables one or more site monitoring tasks.
   * 
   * @param request - DisableSiteMonitorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableSiteMonitorsResponse
   */
  async disableSiteMonitorsWithOptions(request: $_model.DisableSiteMonitorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableSiteMonitorsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.taskIds)) {
      query["TaskIds"] = request.taskIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableSiteMonitors",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableSiteMonitorsResponse>(await this.callApi(params, req, runtime), new $_model.DisableSiteMonitorsResponse({}));
  }

  /**
   * Disables one or more site monitoring tasks.
   * 
   * @param request - DisableSiteMonitorsRequest
   * @returns DisableSiteMonitorsResponse
   */
  async disableSiteMonitors(request: $_model.DisableSiteMonitorsRequest): Promise<$_model.DisableSiteMonitorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableSiteMonitorsWithOptions(request, runtime);
  }

  /**
   * Enables one-click alert rules.
   * 
   * @remarks
   * This topic provides an example of setting a threshold alert rule for the `cpu_total` metric of the instance `i-uf6j91r34rnwawoo****` in the `acs_ecs_dashboard` namespace of Elastic Compute Service (ECS). The alert contact group for the alert rule is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator for the Critical level is `GreaterThanOrEqualToThreshold`, the threshold for the Critical level is `90`, and the alert retry count for the Critical level is `3`.
   * > On August 15, 2024, Statistics validation was added. The statistical value must be the Statistics value corresponding to the metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service monitoring metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - EnableActiveMetricRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableActiveMetricRuleResponse
   */
  async enableActiveMetricRuleWithOptions(request: $_model.EnableActiveMetricRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableActiveMetricRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableActiveMetricRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableActiveMetricRuleResponse>(await this.callApi(params, req, runtime), new $_model.EnableActiveMetricRuleResponse({}));
  }

  /**
   * Enables one-click alert rules.
   * 
   * @remarks
   * This topic provides an example of setting a threshold alert rule for the `cpu_total` metric of the instance `i-uf6j91r34rnwawoo****` in the `acs_ecs_dashboard` namespace of Elastic Compute Service (ECS). The alert contact group for the alert rule is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator for the Critical level is `GreaterThanOrEqualToThreshold`, the threshold for the Critical level is `90`, and the alert retry count for the Critical level is `3`.
   * > On August 15, 2024, Statistics validation was added. The statistical value must be the Statistics value corresponding to the metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service monitoring metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - EnableActiveMetricRuleRequest
   * @returns EnableActiveMetricRuleResponse
   */
  async enableActiveMetricRule(request: $_model.EnableActiveMetricRuleRequest): Promise<$_model.EnableActiveMetricRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableActiveMetricRuleWithOptions(request, runtime);
  }

  /**
   * Enables one or more event monitoring alert rules.
   * 
   * @param request - EnableEventRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableEventRulesResponse
   */
  async enableEventRulesWithOptions(request: $_model.EnableEventRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableEventRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ruleNames)) {
      query["RuleNames"] = request.ruleNames;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableEventRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableEventRulesResponse>(await this.callApi(params, req, runtime), new $_model.EnableEventRulesResponse({}));
  }

  /**
   * Enables one or more event monitoring alert rules.
   * 
   * @param request - EnableEventRulesRequest
   * @returns EnableEventRulesResponse
   */
  async enableEventRules(request: $_model.EnableEventRulesRequest): Promise<$_model.EnableEventRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableEventRulesWithOptions(request, runtime);
  }

  /**
   * Enables the specified availability monitoring task.
   * 
   * @param request - EnableHostAvailabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableHostAvailabilityResponse
   */
  async enableHostAvailabilityWithOptions(request: $_model.EnableHostAvailabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableHostAvailabilityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableHostAvailability",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableHostAvailabilityResponse>(await this.callApi(params, req, runtime), new $_model.EnableHostAvailabilityResponse({}));
  }

  /**
   * Enables the specified availability monitoring task.
   * 
   * @param request - EnableHostAvailabilityRequest
   * @returns EnableHostAvailabilityResponse
   */
  async enableHostAvailability(request: $_model.EnableHostAvailabilityRequest): Promise<$_model.EnableHostAvailabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableHostAvailabilityWithOptions(request, runtime);
  }

  /**
   * Enables or disables multiple blacklist policies at a time.
   * 
   * @param request - EnableMetricRuleBlackListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableMetricRuleBlackListResponse
   */
  async enableMetricRuleBlackListWithOptions(request: $_model.EnableMetricRuleBlackListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableMetricRuleBlackListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.isEnable)) {
      query["IsEnable"] = request.isEnable;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableMetricRuleBlackList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableMetricRuleBlackListResponse>(await this.callApi(params, req, runtime), new $_model.EnableMetricRuleBlackListResponse({}));
  }

  /**
   * Enables or disables multiple blacklist policies at a time.
   * 
   * @param request - EnableMetricRuleBlackListRequest
   * @returns EnableMetricRuleBlackListResponse
   */
  async enableMetricRuleBlackList(request: $_model.EnableMetricRuleBlackListRequest): Promise<$_model.EnableMetricRuleBlackListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableMetricRuleBlackListWithOptions(request, runtime);
  }

  /**
   * Enables one or more alert rules.
   * 
   * @param request - EnableMetricRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableMetricRulesResponse
   */
  async enableMetricRulesWithOptions(request: $_model.EnableMetricRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableMetricRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableMetricRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableMetricRulesResponse>(await this.callApi(params, req, runtime), new $_model.EnableMetricRulesResponse({}));
  }

  /**
   * Enables one or more alert rules.
   * 
   * @param request - EnableMetricRulesRequest
   * @returns EnableMetricRulesResponse
   */
  async enableMetricRules(request: $_model.EnableMetricRulesRequest): Promise<$_model.EnableMetricRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableMetricRulesWithOptions(request, runtime);
  }

  /**
   * Enables site monitoring tasks.
   * 
   * @param request - EnableSiteMonitorsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableSiteMonitorsResponse
   */
  async enableSiteMonitorsWithOptions(request: $_model.EnableSiteMonitorsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableSiteMonitorsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.taskIds)) {
      query["TaskIds"] = request.taskIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableSiteMonitors",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableSiteMonitorsResponse>(await this.callApi(params, req, runtime), new $_model.EnableSiteMonitorsResponse({}));
  }

  /**
   * Enables site monitoring tasks.
   * 
   * @param request - EnableSiteMonitorsRequest
   * @returns EnableSiteMonitorsResponse
   */
  async enableSiteMonitors(request: $_model.EnableSiteMonitorsRequest): Promise<$_model.EnableSiteMonitorsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableSiteMonitorsWithOptions(request, runtime);
  }

  /**
   * Retrieves the OSS pre-signed upload URL for a synthetic monitoring file and returns the file name generated by the server.
   * 
   * @param request - GetSyntheticFileUploadURLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSyntheticFileUploadURLResponse
   */
  async getSyntheticFileUploadURLWithOptions(request: $_model.GetSyntheticFileUploadURLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetSyntheticFileUploadURLResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileName)) {
      query["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSyntheticFileUploadURL",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSyntheticFileUploadURLResponse>(await this.callApi(params, req, runtime), new $_model.GetSyntheticFileUploadURLResponse({}));
  }

  /**
   * Retrieves the OSS pre-signed upload URL for a synthetic monitoring file and returns the file name generated by the server.
   * 
   * @param request - GetSyntheticFileUploadURLRequest
   * @returns GetSyntheticFileUploadURLResponse
   */
  async getSyntheticFileUploadURL(request: $_model.GetSyntheticFileUploadURLRequest): Promise<$_model.GetSyntheticFileUploadURLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getSyntheticFileUploadURLWithOptions(request, runtime);
  }

  /**
   * Installs the CloudMonitor agent on a specified Alibaba Cloud host.
   * 
   * @remarks
   * ## Before you begin
   * Make sure that the Cloud Assistant agent is installed on the Alibaba Cloud host. For more information about how to install the Cloud Assistant agent, see [Cloud Assistant overview](https://help.aliyun.com/document_detail/64601.html).
   * ## Background information
   * This operation applies only to Alibaba Cloud hosts, which are ECS instances.
   * The success rate of installing the CloudMonitor agent by calling this API operation is approximately 95%. If the installation fails, install the agent manually. For more information about how to install the CloudMonitor agent, see [Install and uninstall the C++ agent](https://help.aliyun.com/document_detail/183482.html).
   * ## Usage notes
   * This topic provides an example to show how to forcibly install the latest version of the CloudMonitor agent on the Alibaba Cloud host `i-m5e0k0bexac8tykr****`.
   * 
   * @param request - InstallMonitoringAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InstallMonitoringAgentResponse
   */
  async installMonitoringAgentWithOptions(request: $_model.InstallMonitoringAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InstallMonitoringAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.force)) {
      query["Force"] = request.force;
    }

    if (!$dara.isNull(request.installCommand)) {
      query["InstallCommand"] = request.installCommand;
    }

    if (!$dara.isNull(request.instanceIds)) {
      query["InstanceIds"] = request.instanceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InstallMonitoringAgent",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InstallMonitoringAgentResponse>(await this.callApi(params, req, runtime), new $_model.InstallMonitoringAgentResponse({}));
  }

  /**
   * Installs the CloudMonitor agent on a specified Alibaba Cloud host.
   * 
   * @remarks
   * ## Before you begin
   * Make sure that the Cloud Assistant agent is installed on the Alibaba Cloud host. For more information about how to install the Cloud Assistant agent, see [Cloud Assistant overview](https://help.aliyun.com/document_detail/64601.html).
   * ## Background information
   * This operation applies only to Alibaba Cloud hosts, which are ECS instances.
   * The success rate of installing the CloudMonitor agent by calling this API operation is approximately 95%. If the installation fails, install the agent manually. For more information about how to install the CloudMonitor agent, see [Install and uninstall the C++ agent](https://help.aliyun.com/document_detail/183482.html).
   * ## Usage notes
   * This topic provides an example to show how to forcibly install the latest version of the CloudMonitor agent on the Alibaba Cloud host `i-m5e0k0bexac8tykr****`.
   * 
   * @param request - InstallMonitoringAgentRequest
   * @returns InstallMonitoringAgentResponse
   */
  async installMonitoringAgent(request: $_model.InstallMonitoringAgentRequest): Promise<$_model.InstallMonitoringAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.installMonitoringAgentWithOptions(request, runtime);
  }

  /**
   * Modifies the process monitoring in an application group.
   * 
   * @param request - ModifyGroupMonitoringAgentProcessRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyGroupMonitoringAgentProcessResponse
   */
  async modifyGroupMonitoringAgentProcessWithOptions(request: $_model.ModifyGroupMonitoringAgentProcessRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyGroupMonitoringAgentProcessResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertConfig)) {
      query["AlertConfig"] = request.alertConfig;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.matchExpressFilterRelation)) {
      query["MatchExpressFilterRelation"] = request.matchExpressFilterRelation;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyGroupMonitoringAgentProcess",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyGroupMonitoringAgentProcessResponse>(await this.callApi(params, req, runtime), new $_model.ModifyGroupMonitoringAgentProcessResponse({}));
  }

  /**
   * Modifies the process monitoring in an application group.
   * 
   * @param request - ModifyGroupMonitoringAgentProcessRequest
   * @returns ModifyGroupMonitoringAgentProcessResponse
   */
  async modifyGroupMonitoringAgentProcess(request: $_model.ModifyGroupMonitoringAgentProcessRequest): Promise<$_model.ModifyGroupMonitoringAgentProcessResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyGroupMonitoringAgentProcessWithOptions(request, runtime);
  }

  /**
   * Modifies an availability monitoring task.
   * 
   * @remarks
   * This topic provides an example on how to change the name of availability monitoring task `12345` in application group `123456` to `task2`.
   * 
   * @param request - ModifyHostAvailabilityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyHostAvailabilityResponse
   */
  async modifyHostAvailabilityWithOptions(request: $_model.ModifyHostAvailabilityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyHostAvailabilityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertConfigEscalationList)) {
      query["AlertConfigEscalationList"] = request.alertConfigEscalationList;
    }

    if (!$dara.isNull(request.alertConfigTargetList)) {
      query["AlertConfigTargetList"] = request.alertConfigTargetList;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.instanceList)) {
      query["InstanceList"] = request.instanceList;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    if (!$dara.isNull(request.taskScope)) {
      query["TaskScope"] = request.taskScope;
    }

    if (!$dara.isNull(request.alertConfig)) {
      query["AlertConfig"] = request.alertConfig;
    }

    if (!$dara.isNull(request.taskOption)) {
      query["TaskOption"] = request.taskOption;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyHostAvailability",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyHostAvailabilityResponse>(await this.callApi(params, req, runtime), new $_model.ModifyHostAvailabilityResponse({}));
  }

  /**
   * Modifies an availability monitoring task.
   * 
   * @remarks
   * This topic provides an example on how to change the name of availability monitoring task `12345` in application group `123456` to `task2`.
   * 
   * @param request - ModifyHostAvailabilityRequest
   * @returns ModifyHostAvailabilityResponse
   */
  async modifyHostAvailability(request: $_model.ModifyHostAvailabilityRequest): Promise<$_model.ModifyHostAvailabilityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyHostAvailabilityWithOptions(request, runtime);
  }

  /**
   * Modifies the display information of a non-Alibaba Cloud host.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyHostInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyHostInfoResponse
   */
  async modifyHostInfoWithOptions(request: $_model.ModifyHostInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyHostInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.hostName)) {
      query["HostName"] = request.hostName;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyHostInfo",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyHostInfoResponse>(await this.callApi(params, req, runtime), new $_model.ModifyHostInfoResponse({}));
  }

  /**
   * Modifies the display information of a non-Alibaba Cloud host.
   * 
   * @remarks
   * ***
   * 
   * @param request - ModifyHostInfoRequest
   * @returns ModifyHostInfoResponse
   */
  async modifyHostInfo(request: $_model.ModifyHostInfoRequest): Promise<$_model.ModifyHostInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyHostInfoWithOptions(request, runtime);
  }

  /**
   * Calls the ModifyHybridMonitorNamespace operation to modify a metric store.
   * 
   * @remarks
   * This topic provides an example on how to change the data storage duration of the metric store `aliyun` to `cms.s1.2xlarge`. The response shows that the metric store is modified.
   * 
   * @param request - ModifyHybridMonitorNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyHybridMonitorNamespaceResponse
   */
  async modifyHybridMonitorNamespaceWithOptions(request: $_model.ModifyHybridMonitorNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyHybridMonitorNamespaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.spec)) {
      query["Spec"] = request.spec;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyHybridMonitorNamespace",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyHybridMonitorNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.ModifyHybridMonitorNamespaceResponse({}));
  }

  /**
   * Calls the ModifyHybridMonitorNamespace operation to modify a metric store.
   * 
   * @remarks
   * This topic provides an example on how to change the data storage duration of the metric store `aliyun` to `cms.s1.2xlarge`. The response shows that the metric store is modified.
   * 
   * @param request - ModifyHybridMonitorNamespaceRequest
   * @returns ModifyHybridMonitorNamespaceResponse
   */
  async modifyHybridMonitorNamespace(request: $_model.ModifyHybridMonitorNamespaceRequest): Promise<$_model.ModifyHybridMonitorNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyHybridMonitorNamespaceWithOptions(request, runtime);
  }

  /**
   * Modifies a Logstore group by calling the ModifyHybridMonitorSLSGroup operation.
   * 
   * @remarks
   * This topic provides an example on how to change the Logstore in the `aliyun-project` log project in the `ap-southeast-1` region of the Logstore group `Logstore_test` to `Logstore-aliyun-all`. The response shows that the Logstore group is modified.
   * 
   * @param request - ModifyHybridMonitorSLSGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyHybridMonitorSLSGroupResponse
   */
  async modifyHybridMonitorSLSGroupWithOptions(request: $_model.ModifyHybridMonitorSLSGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyHybridMonitorSLSGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.SLSGroupConfig)) {
      query["SLSGroupConfig"] = request.SLSGroupConfig;
    }

    if (!$dara.isNull(request.SLSGroupDescription)) {
      query["SLSGroupDescription"] = request.SLSGroupDescription;
    }

    if (!$dara.isNull(request.SLSGroupName)) {
      query["SLSGroupName"] = request.SLSGroupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyHybridMonitorSLSGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyHybridMonitorSLSGroupResponse>(await this.callApi(params, req, runtime), new $_model.ModifyHybridMonitorSLSGroupResponse({}));
  }

  /**
   * Modifies a Logstore group by calling the ModifyHybridMonitorSLSGroup operation.
   * 
   * @remarks
   * This topic provides an example on how to change the Logstore in the `aliyun-project` log project in the `ap-southeast-1` region of the Logstore group `Logstore_test` to `Logstore-aliyun-all`. The response shows that the Logstore group is modified.
   * 
   * @param request - ModifyHybridMonitorSLSGroupRequest
   * @returns ModifyHybridMonitorSLSGroupResponse
   */
  async modifyHybridMonitorSLSGroup(request: $_model.ModifyHybridMonitorSLSGroupRequest): Promise<$_model.ModifyHybridMonitorSLSGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyHybridMonitorSLSGroupWithOptions(request, runtime);
  }

  /**
   * Modifies the metric for Simple Log Service (SLS) logs.
   * 
   * @remarks
   * This topic provides an example of changing the collection interval of the SLS log monitoring task `36****` to `15` seconds. The response indicates that the metric is successfully modified.
   * 
   * @param request - ModifyHybridMonitorTaskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyHybridMonitorTaskResponse
   */
  async modifyHybridMonitorTaskWithOptions(request: $_model.ModifyHybridMonitorTaskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyHybridMonitorTaskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.attachLabels)) {
      query["AttachLabels"] = request.attachLabels;
    }

    if (!$dara.isNull(request.collectInterval)) {
      query["CollectInterval"] = request.collectInterval;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.SLSProcessConfig)) {
      query["SLSProcessConfig"] = request.SLSProcessConfig;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyHybridMonitorTask",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyHybridMonitorTaskResponse>(await this.callApi(params, req, runtime), new $_model.ModifyHybridMonitorTaskResponse({}));
  }

  /**
   * Modifies the metric for Simple Log Service (SLS) logs.
   * 
   * @remarks
   * This topic provides an example of changing the collection interval of the SLS log monitoring task `36****` to `15` seconds. The response indicates that the metric is successfully modified.
   * 
   * @param request - ModifyHybridMonitorTaskRequest
   * @returns ModifyHybridMonitorTaskResponse
   */
  async modifyHybridMonitorTask(request: $_model.ModifyHybridMonitorTaskRequest): Promise<$_model.ModifyHybridMonitorTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyHybridMonitorTaskWithOptions(request, runtime);
  }

  /**
   * Modifies an alert blacklist policy.
   * 
   * @param request - ModifyMetricRuleBlackListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyMetricRuleBlackListResponse
   */
  async modifyMetricRuleBlackListWithOptions(request: $_model.ModifyMetricRuleBlackListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyMetricRuleBlackListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.effectiveTime)) {
      query["EffectiveTime"] = request.effectiveTime;
    }

    if (!$dara.isNull(request.enableEndTime)) {
      query["EnableEndTime"] = request.enableEndTime;
    }

    if (!$dara.isNull(request.enableStartTime)) {
      query["EnableStartTime"] = request.enableStartTime;
    }

    if (!$dara.isNull(request.id)) {
      query["Id"] = request.id;
    }

    if (!$dara.isNull(request.instances)) {
      query["Instances"] = request.instances;
    }

    if (!$dara.isNull(request.metrics)) {
      query["Metrics"] = request.metrics;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.scopeType)) {
      query["ScopeType"] = request.scopeType;
    }

    if (!$dara.isNull(request.scopeValue)) {
      query["ScopeValue"] = request.scopeValue;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyMetricRuleBlackList",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyMetricRuleBlackListResponse>(await this.callApi(params, req, runtime), new $_model.ModifyMetricRuleBlackListResponse({}));
  }

  /**
   * Modifies an alert blacklist policy.
   * 
   * @param request - ModifyMetricRuleBlackListRequest
   * @returns ModifyMetricRuleBlackListResponse
   */
  async modifyMetricRuleBlackList(request: $_model.ModifyMetricRuleBlackListRequest): Promise<$_model.ModifyMetricRuleBlackListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyMetricRuleBlackListWithOptions(request, runtime);
  }

  /**
   * Modifies an alert template.
   * 
   * @remarks
   * This topic provides an example on how to modify the alert template `123456` of version `1`. In this example, the alert level is modified to `Critical`, the statistical method to `Average`, the threshold comparison operator to `GreaterThanOrEqualToThreshold`, the alert threshold to `90`, and the number of alert retries to `3`. The response indicates that the alert template is successfully modified.
   * 
   * @param request - ModifyMetricRuleTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyMetricRuleTemplateResponse
   */
  async modifyMetricRuleTemplateWithOptions(request: $_model.ModifyMetricRuleTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyMetricRuleTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertTemplates)) {
      query["AlertTemplates"] = request.alertTemplates;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.restVersion)) {
      query["RestVersion"] = request.restVersion;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyMetricRuleTemplate",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyMetricRuleTemplateResponse>(await this.callApi(params, req, runtime), new $_model.ModifyMetricRuleTemplateResponse({}));
  }

  /**
   * Modifies an alert template.
   * 
   * @remarks
   * This topic provides an example on how to modify the alert template `123456` of version `1`. In this example, the alert level is modified to `Critical`, the statistical method to `Average`, the threshold comparison operator to `GreaterThanOrEqualToThreshold`, the alert threshold to `90`, and the number of alert retries to `3`. The response indicates that the alert template is successfully modified.
   * 
   * @param request - ModifyMetricRuleTemplateRequest
   * @returns ModifyMetricRuleTemplateResponse
   */
  async modifyMetricRuleTemplate(request: $_model.ModifyMetricRuleTemplateRequest): Promise<$_model.ModifyMetricRuleTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyMetricRuleTemplateWithOptions(request, runtime);
  }

  /**
   * Modifies an application group.
   * 
   * @param request - ModifyMonitorGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyMonitorGroupResponse
   */
  async modifyMonitorGroupWithOptions(request: $_model.ModifyMonitorGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyMonitorGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroups)) {
      query["ContactGroups"] = request.contactGroups;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupName)) {
      query["GroupName"] = request.groupName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyMonitorGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyMonitorGroupResponse>(await this.callApi(params, req, runtime), new $_model.ModifyMonitorGroupResponse({}));
  }

  /**
   * Modifies an application group.
   * 
   * @param request - ModifyMonitorGroupRequest
   * @returns ModifyMonitorGroupResponse
   */
  async modifyMonitorGroup(request: $_model.ModifyMonitorGroupRequest): Promise<$_model.ModifyMonitorGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyMonitorGroupWithOptions(request, runtime);
  }

  /**
   * The ModifyMonitorGroupInstances operation modifies the resources in an application group.
   * 
   * @param request - ModifyMonitorGroupInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyMonitorGroupInstancesResponse
   */
  async modifyMonitorGroupInstancesWithOptions(request: $_model.ModifyMonitorGroupInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyMonitorGroupInstancesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instances)) {
      query["Instances"] = request.instances;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyMonitorGroupInstances",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyMonitorGroupInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ModifyMonitorGroupInstancesResponse({}));
  }

  /**
   * The ModifyMonitorGroupInstances operation modifies the resources in an application group.
   * 
   * @param request - ModifyMonitorGroupInstancesRequest
   * @returns ModifyMonitorGroupInstancesResponse
   */
  async modifyMonitorGroupInstances(request: $_model.ModifyMonitorGroupInstancesRequest): Promise<$_model.ModifyMonitorGroupInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyMonitorGroupInstancesWithOptions(request, runtime);
  }

  /**
   * Modifies a site monitoring task.
   * 
   * @remarks
   * This operation modifies an existing site monitoring task. First, call [DescribeSiteMonitorList](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describesitemonitorlist) to query the tasks within the target account and obtain the `TaskId`. If no task exists, use CreateSiteMonitor to create one. Before creation, call [DescribeMonitorResourceQuotaAttribute](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) to verify the quota and usage of `ResourceQuota.SiteMonitorTask` and the `SuitInfo` plan details. If no quota is available for creation, adjust the plan or quota first.
   * 
   * @param request - ModifySiteMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifySiteMonitorResponse
   */
  async modifySiteMonitorWithOptions(request: $_model.ModifySiteMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifySiteMonitorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.address)) {
      query["Address"] = request.address;
    }

    if (!$dara.isNull(request.alertIds)) {
      query["AlertIds"] = request.alertIds;
    }

    if (!$dara.isNull(request.customSchedule)) {
      query["CustomSchedule"] = request.customSchedule;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.intervalUnit)) {
      query["IntervalUnit"] = request.intervalUnit;
    }

    if (!$dara.isNull(request.ispCities)) {
      query["IspCities"] = request.ispCities;
    }

    if (!$dara.isNull(request.optionsJson)) {
      query["OptionsJson"] = request.optionsJson;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.taskName)) {
      query["TaskName"] = request.taskName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifySiteMonitor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifySiteMonitorResponse>(await this.callApi(params, req, runtime), new $_model.ModifySiteMonitorResponse({}));
  }

  /**
   * Modifies a site monitoring task.
   * 
   * @remarks
   * This operation modifies an existing site monitoring task. First, call [DescribeSiteMonitorList](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describesitemonitorlist) to query the tasks within the target account and obtain the `TaskId`. If no task exists, use CreateSiteMonitor to create one. Before creation, call [DescribeMonitorResourceQuotaAttribute](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) to verify the quota and usage of `ResourceQuota.SiteMonitorTask` and the `SuitInfo` plan details. If no quota is available for creation, adjust the plan or quota first.
   * 
   * @param request - ModifySiteMonitorRequest
   * @returns ModifySiteMonitorResponse
   */
  async modifySiteMonitor(request: $_model.ModifySiteMonitorRequest): Promise<$_model.ModifySiteMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifySiteMonitorWithOptions(request, runtime);
  }

  /**
   * Activates the pay-as-you-go CloudMonitor service and returns the order ID upon successful activation.
   * 
   * @deprecated OpenAPI OpenCmsService is deprecated
   * 
   * @param request - OpenCmsServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenCmsServiceResponse
   */
  async openCmsServiceWithOptions(request: $_model.OpenCmsServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OpenCmsServiceResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "OpenCmsService",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenCmsServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenCmsServiceResponse({}));
  }

  /**
   * Activates the pay-as-you-go CloudMonitor service and returns the order ID upon successful activation.
   * 
   * @deprecated OpenAPI OpenCmsService is deprecated
   * 
   * @param request - OpenCmsServiceRequest
   * @returns OpenCmsServiceResponse
   */
  // Deprecated
  async openCmsService(request: $_model.OpenCmsServiceRequest): Promise<$_model.OpenCmsServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.openCmsServiceWithOptions(request, runtime);
  }

  /**
   * upsert 报警通知策略关联
   * 
   * @param request - PutAlertStrategyRelationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutAlertStrategyRelationResponse
   */
  async putAlertStrategyRelationWithOptions(request: $_model.PutAlertStrategyRelationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutAlertStrategyRelationResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.alertName)) {
      query["AlertName"] = request.alertName;
    }

    if (!$dara.isNull(request.strategyUuid)) {
      query["StrategyUuid"] = request.strategyUuid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutAlertStrategyRelation",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutAlertStrategyRelationResponse>(await this.callApi(params, req, runtime), new $_model.PutAlertStrategyRelationResponse({}));
  }

  /**
   * upsert 报警通知策略关联
   * 
   * @param request - PutAlertStrategyRelationRequest
   * @returns PutAlertStrategyRelationResponse
   */
  async putAlertStrategyRelation(request: $_model.PutAlertStrategyRelationRequest): Promise<$_model.PutAlertStrategyRelationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putAlertStrategyRelationWithOptions(request, runtime);
  }

  /**
   * Creates or modifies an alert contact.
   * 
   * @param request - PutContactRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutContactResponse
   */
  async putContactWithOptions(request: $_model.PutContactRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutContactResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactName)) {
      query["ContactName"] = request.contactName;
    }

    if (!$dara.isNull(request.describe)) {
      query["Describe"] = request.describe;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.lang)) {
      query["Lang"] = request.lang;
    }

    if (!$dara.isNull(request.channels)) {
      query["Channels"] = request.channels;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutContact",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutContactResponse>(await this.callApi(params, req, runtime), new $_model.PutContactResponse({}));
  }

  /**
   * Creates or modifies an alert contact.
   * 
   * @param request - PutContactRequest
   * @returns PutContactResponse
   */
  async putContact(request: $_model.PutContactRequest): Promise<$_model.PutContactResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putContactWithOptions(request, runtime);
  }

  /**
   * Creates or modifies an alert contact group.
   * 
   * @param request - PutContactGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutContactGroupResponse
   */
  async putContactGroupWithOptions(request: $_model.PutContactGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutContactGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroupName)) {
      query["ContactGroupName"] = request.contactGroupName;
    }

    if (!$dara.isNull(request.contactNames)) {
      query["ContactNames"] = request.contactNames;
    }

    if (!$dara.isNull(request.describe)) {
      query["Describe"] = request.describe;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.enableSubscribed)) {
      query["EnableSubscribed"] = request.enableSubscribed;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutContactGroup",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutContactGroupResponse>(await this.callApi(params, req, runtime), new $_model.PutContactGroupResponse({}));
  }

  /**
   * Creates or modifies an alert contact group.
   * 
   * @param request - PutContactGroupRequest
   * @returns PutContactGroupResponse
   */
  async putContactGroup(request: $_model.PutContactGroupRequest): Promise<$_model.PutContactGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putContactGroupWithOptions(request, runtime);
  }

  /**
   * Reports monitoring data for custom events.
   * 
   * @param request - PutCustomEventRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutCustomEventResponse
   */
  async putCustomEventWithOptions(request: $_model.PutCustomEventRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutCustomEventResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eventInfo)) {
      query["EventInfo"] = request.eventInfo;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutCustomEvent",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutCustomEventResponse>(await this.callApi(params, req, runtime), new $_model.PutCustomEventResponse({}));
  }

  /**
   * Reports monitoring data for custom events.
   * 
   * @param request - PutCustomEventRequest
   * @returns PutCustomEventResponse
   */
  async putCustomEvent(request: $_model.PutCustomEventRequest): Promise<$_model.PutCustomEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putCustomEventWithOptions(request, runtime);
  }

  /**
   * Creates a custom event-triggered alert rule.
   * 
   * @remarks
   * Before calling this operation, call the PutCustomEvent operation to report the monitoring data of custom events. For more information, see [PutCustomEvent](https://help.aliyun.com/document_detail/115012.html).
   * 
   * @param request - PutCustomEventRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutCustomEventRuleResponse
   */
  async putCustomEventRuleWithOptions(request: $_model.PutCustomEventRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutCustomEventRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactGroups)) {
      query["ContactGroups"] = request.contactGroups;
    }

    if (!$dara.isNull(request.effectiveInterval)) {
      query["EffectiveInterval"] = request.effectiveInterval;
    }

    if (!$dara.isNull(request.emailSubject)) {
      query["EmailSubject"] = request.emailSubject;
    }

    if (!$dara.isNull(request.eventName)) {
      query["EventName"] = request.eventName;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.threshold)) {
      query["Threshold"] = request.threshold;
    }

    if (!$dara.isNull(request.webhook)) {
      query["Webhook"] = request.webhook;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutCustomEventRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutCustomEventRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutCustomEventRuleResponse({}));
  }

  /**
   * Creates a custom event-triggered alert rule.
   * 
   * @remarks
   * Before calling this operation, call the PutCustomEvent operation to report the monitoring data of custom events. For more information, see [PutCustomEvent](https://help.aliyun.com/document_detail/115012.html).
   * 
   * @param request - PutCustomEventRuleRequest
   * @returns PutCustomEventRuleResponse
   */
  async putCustomEventRule(request: $_model.PutCustomEventRuleRequest): Promise<$_model.PutCustomEventRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putCustomEventRuleWithOptions(request, runtime);
  }

  /**
   * Reports custom monitoring data.
   * 
   * @remarks
   * > Use the [PutHybridMonitorMetricData](https://help.aliyun.com/document_detail/383455.html) operation in Hybrid Cloud Monitoring.
   * 
   * @param request - PutCustomMetricRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutCustomMetricResponse
   */
  async putCustomMetricWithOptions(request: $_model.PutCustomMetricRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutCustomMetricResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.metricList)) {
      query["MetricList"] = request.metricList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutCustomMetric",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutCustomMetricResponse>(await this.callApi(params, req, runtime), new $_model.PutCustomMetricResponse({}));
  }

  /**
   * Reports custom monitoring data.
   * 
   * @remarks
   * > Use the [PutHybridMonitorMetricData](https://help.aliyun.com/document_detail/383455.html) operation in Hybrid Cloud Monitoring.
   * 
   * @param request - PutCustomMetricRequest
   * @returns PutCustomMetricResponse
   */
  async putCustomMetric(request: $_model.PutCustomMetricRequest): Promise<$_model.PutCustomMetricResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putCustomMetricWithOptions(request, runtime);
  }

  /**
   * Creates an alert rule for custom monitoring.
   * 
   * @remarks
   * Before calling this operation, call the PutCustomMetric operation to report custom monitoring data. For more information, see [PutCustomMetric](https://help.aliyun.com/document_detail/115004.html).
   * 
   * @param request - PutCustomMetricRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutCustomMetricRuleResponse
   */
  async putCustomMetricRuleWithOptions(request: $_model.PutCustomMetricRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutCustomMetricRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.comparisonOperator)) {
      query["ComparisonOperator"] = request.comparisonOperator;
    }

    if (!$dara.isNull(request.contactGroups)) {
      query["ContactGroups"] = request.contactGroups;
    }

    if (!$dara.isNull(request.effectiveInterval)) {
      query["EffectiveInterval"] = request.effectiveInterval;
    }

    if (!$dara.isNull(request.emailSubject)) {
      query["EmailSubject"] = request.emailSubject;
    }

    if (!$dara.isNull(request.evaluationCount)) {
      query["EvaluationCount"] = request.evaluationCount;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.resources)) {
      query["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.silenceTime)) {
      query["SilenceTime"] = request.silenceTime;
    }

    if (!$dara.isNull(request.statistics)) {
      query["Statistics"] = request.statistics;
    }

    if (!$dara.isNull(request.threshold)) {
      query["Threshold"] = request.threshold;
    }

    if (!$dara.isNull(request.webhook)) {
      query["Webhook"] = request.webhook;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutCustomMetricRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutCustomMetricRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutCustomMetricRuleResponse({}));
  }

  /**
   * Creates an alert rule for custom monitoring.
   * 
   * @remarks
   * Before calling this operation, call the PutCustomMetric operation to report custom monitoring data. For more information, see [PutCustomMetric](https://help.aliyun.com/document_detail/115004.html).
   * 
   * @param request - PutCustomMetricRuleRequest
   * @returns PutCustomMetricRuleResponse
   */
  async putCustomMetricRule(request: $_model.PutCustomMetricRuleRequest): Promise<$_model.PutCustomMetricRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putCustomMetricRuleWithOptions(request, runtime);
  }

  /**
   * Creates or modifies an event-triggered alert rule.
   * 
   * @remarks
   * If the alert rule name does not exist, a new alert rule is created. If the alert rule name already exists, the existing alert rule is modified.
   * This topic provides an example of creating an event-triggered alert rule named `myRuleName` for the `ecs` Alibaba Cloud service.
   * 
   * @param request - PutEventRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutEventRuleResponse
   */
  async putEventRuleWithOptions(request: $_model.PutEventRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutEventRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.eventPattern)) {
      query["EventPattern"] = request.eventPattern;
    }

    if (!$dara.isNull(request.eventType)) {
      query["EventType"] = request.eventType;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.silenceTime)) {
      query["SilenceTime"] = request.silenceTime;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutEventRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutEventRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutEventRuleResponse({}));
  }

  /**
   * Creates or modifies an event-triggered alert rule.
   * 
   * @remarks
   * If the alert rule name does not exist, a new alert rule is created. If the alert rule name already exists, the existing alert rule is modified.
   * This topic provides an example of creating an event-triggered alert rule named `myRuleName` for the `ecs` Alibaba Cloud service.
   * 
   * @param request - PutEventRuleRequest
   * @returns PutEventRuleResponse
   */
  async putEventRule(request: $_model.PutEventRuleRequest): Promise<$_model.PutEventRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putEventRuleWithOptions(request, runtime);
  }

  /**
   * Adds or modifies the notification channels for a rule.
   * 
   * @param request - PutEventRuleTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutEventRuleTargetsResponse
   */
  async putEventRuleTargetsWithOptions(request: $_model.PutEventRuleTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutEventRuleTargetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.contactParameters)) {
      query["ContactParameters"] = request.contactParameters;
    }

    if (!$dara.isNull(request.fcParameters)) {
      query["FcParameters"] = request.fcParameters;
    }

    if (!$dara.isNull(request.mnsParameters)) {
      query["MnsParameters"] = request.mnsParameters;
    }

    if (!$dara.isNull(request.openApiParameters)) {
      query["OpenApiParameters"] = request.openApiParameters;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.slsParameters)) {
      query["SlsParameters"] = request.slsParameters;
    }

    if (!$dara.isNull(request.webhookParameters)) {
      query["WebhookParameters"] = request.webhookParameters;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutEventRuleTargets",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutEventRuleTargetsResponse>(await this.callApi(params, req, runtime), new $_model.PutEventRuleTargetsResponse({}));
  }

  /**
   * Adds or modifies the notification channels for a rule.
   * 
   * @param request - PutEventRuleTargetsRequest
   * @returns PutEventRuleTargetsResponse
   */
  async putEventRuleTargets(request: $_model.PutEventRuleTargetsRequest): Promise<$_model.PutEventRuleTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putEventRuleTargetsWithOptions(request, runtime);
  }

  /**
   * Creates or modifies a monitoring data export configuration.
   * 
   * @remarks
   * > Currently, only Simple Log Service (SLS) is supported. More services will be supported for export in the future.
   * 
   * @deprecated OpenAPI PutExporterOutput is deprecated
   * 
   * @param request - PutExporterOutputRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutExporterOutputResponse
   */
  async putExporterOutputWithOptions(request: $_model.PutExporterOutputRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutExporterOutputResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.configJson)) {
      query["ConfigJson"] = request.configJson;
    }

    if (!$dara.isNull(request.desc)) {
      query["Desc"] = request.desc;
    }

    if (!$dara.isNull(request.destName)) {
      query["DestName"] = request.destName;
    }

    if (!$dara.isNull(request.destType)) {
      query["DestType"] = request.destType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutExporterOutput",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutExporterOutputResponse>(await this.callApi(params, req, runtime), new $_model.PutExporterOutputResponse({}));
  }

  /**
   * Creates or modifies a monitoring data export configuration.
   * 
   * @remarks
   * > Currently, only Simple Log Service (SLS) is supported. More services will be supported for export in the future.
   * 
   * @deprecated OpenAPI PutExporterOutput is deprecated
   * 
   * @param request - PutExporterOutputRequest
   * @returns PutExporterOutputResponse
   */
  // Deprecated
  async putExporterOutput(request: $_model.PutExporterOutputRequest): Promise<$_model.PutExporterOutputResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putExporterOutputWithOptions(request, runtime);
  }

  /**
   * Invokes the PutExporterRule operation to create or modify export rules.
   * 
   * @deprecated OpenAPI PutExporterRule is deprecated
   * 
   * @param request - PutExporterRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutExporterRuleResponse
   */
  async putExporterRuleWithOptions(request: $_model.PutExporterRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutExporterRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.describe)) {
      query["Describe"] = request.describe;
    }

    if (!$dara.isNull(request.dstNames)) {
      query["DstNames"] = request.dstNames;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.targetWindows)) {
      query["TargetWindows"] = request.targetWindows;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutExporterRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutExporterRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutExporterRuleResponse({}));
  }

  /**
   * Invokes the PutExporterRule operation to create or modify export rules.
   * 
   * @deprecated OpenAPI PutExporterRule is deprecated
   * 
   * @param request - PutExporterRuleRequest
   * @returns PutExporterRuleResponse
   */
  // Deprecated
  async putExporterRule(request: $_model.PutExporterRuleRequest): Promise<$_model.PutExporterRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putExporterRuleWithOptions(request, runtime);
  }

  /**
   * Creates or modifies an alert rule in a specified application group.
   * 
   * @remarks
   * This topic provides an example on how to create an alert rule for the `cpu_total` monitoring metric of the Alibaba Cloud service Elastic Computing Service server in the application group `17285****`. The alert rule ID is `123456`, the alert rule name is `Rule_test`, the alert level is `Critical`, the statistical method is `Average`, the comparison operator is `GreaterThanOrEqualToThreshold`, the threshold is `90`, and the retry count is `3`. The response shows that the alert rule is created and the alert rule ID is `123456`.
   * 
   * @param request - PutGroupMetricRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutGroupMetricRuleResponse
   */
  async putGroupMetricRuleWithOptions(request: $_model.PutGroupMetricRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutGroupMetricRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.contactGroups)) {
      query["ContactGroups"] = request.contactGroups;
    }

    if (!$dara.isNull(request.dimensions)) {
      query["Dimensions"] = request.dimensions;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.effectiveInterval)) {
      query["EffectiveInterval"] = request.effectiveInterval;
    }

    if (!$dara.isNull(request.emailSubject)) {
      query["EmailSubject"] = request.emailSubject;
    }

    if (!$dara.isNull(request.extraDimensionJson)) {
      query["ExtraDimensionJson"] = request.extraDimensionJson;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.labels)) {
      query["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.noDataPolicy)) {
      query["NoDataPolicy"] = request.noDataPolicy;
    }

    if (!$dara.isNull(request.noEffectiveInterval)) {
      query["NoEffectiveInterval"] = request.noEffectiveInterval;
    }

    if (!$dara.isNull(request.options)) {
      query["Options"] = request.options;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.silenceTime)) {
      query["SilenceTime"] = request.silenceTime;
    }

    if (!$dara.isNull(request.webhook)) {
      query["Webhook"] = request.webhook;
    }

    if (!$dara.isNull(request.escalations)) {
      query["Escalations"] = request.escalations;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutGroupMetricRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutGroupMetricRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutGroupMetricRuleResponse({}));
  }

  /**
   * Creates or modifies an alert rule in a specified application group.
   * 
   * @remarks
   * This topic provides an example on how to create an alert rule for the `cpu_total` monitoring metric of the Alibaba Cloud service Elastic Computing Service server in the application group `17285****`. The alert rule ID is `123456`, the alert rule name is `Rule_test`, the alert level is `Critical`, the statistical method is `Average`, the comparison operator is `GreaterThanOrEqualToThreshold`, the threshold is `90`, and the retry count is `3`. The response shows that the alert rule is created and the alert rule ID is `123456`.
   * 
   * @param request - PutGroupMetricRuleRequest
   * @returns PutGroupMetricRuleResponse
   */
  async putGroupMetricRule(request: $_model.PutGroupMetricRuleRequest): Promise<$_model.PutGroupMetricRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putGroupMetricRuleWithOptions(request, runtime);
  }

  /**
   * Reports specified monitoring data to a specified metric repository in Hybrid Cloud Monitoring.
   * 
   * @remarks
   * ## Before you begin
   * Make sure you have activated Hybrid Cloud Monitoring (CloudMonitor). For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ## Limits
   * The size of monitoring data reported in a single call cannot exceed 1 MB.
   * ## Usage notes
   * This topic provides an example to show how to report the monitoring data of the monitoring metrics `CPU_Usage` to the `default-aliyun` metric repository in Hybrid Cloud Monitoring (CloudMonitor).
   * 
   * @param request - PutHybridMonitorMetricDataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutHybridMonitorMetricDataResponse
   */
  async putHybridMonitorMetricDataWithOptions(request: $_model.PutHybridMonitorMetricDataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutHybridMonitorMetricDataResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.metricList)) {
      query["MetricList"] = request.metricList;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutHybridMonitorMetricData",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutHybridMonitorMetricDataResponse>(await this.callApi(params, req, runtime), new $_model.PutHybridMonitorMetricDataResponse({}));
  }

  /**
   * Reports specified monitoring data to a specified metric repository in Hybrid Cloud Monitoring.
   * 
   * @remarks
   * ## Before you begin
   * Make sure you have activated Hybrid Cloud Monitoring (CloudMonitor). For more information, see [Activate Hybrid Cloud Monitoring](https://help.aliyun.com/document_detail/250773.html).
   * ## Limits
   * The size of monitoring data reported in a single call cannot exceed 1 MB.
   * ## Usage notes
   * This topic provides an example to show how to report the monitoring data of the monitoring metrics `CPU_Usage` to the `default-aliyun` metric repository in Hybrid Cloud Monitoring (CloudMonitor).
   * 
   * @param request - PutHybridMonitorMetricDataRequest
   * @returns PutHybridMonitorMetricDataResponse
   */
  async putHybridMonitorMetricData(request: $_model.PutHybridMonitorMetricDataRequest): Promise<$_model.PutHybridMonitorMetricDataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putHybridMonitorMetricDataWithOptions(request, runtime);
  }

  /**
   * Creates or modifies a log monitoring task.
   * 
   * @remarks
   * This topic provides an example of creating a log monitoring task named `cpu_total`. The response shows that the log monitoring task is created and the log monitoring ID is `16****`.
   * Before you call this operation, you can call [DescribeMonitorResourceQuotaAttribute](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) to query the `ResourceQuota.LogMonitor` quota and `SuitInfo` plan information of the current account. Before creating a log monitoring task, make sure that the current quota allows you to create more tasks. If the quota is insufficient, adjust the plan or quota first.
   * 
   * @param request - PutLogMonitorRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutLogMonitorResponse
   */
  async putLogMonitorWithOptions(request: $_model.PutLogMonitorRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutLogMonitorResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.aggregates)) {
      query["Aggregates"] = request.aggregates;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupbys)) {
      query["Groupbys"] = request.groupbys;
    }

    if (!$dara.isNull(request.logId)) {
      query["LogId"] = request.logId;
    }

    if (!$dara.isNull(request.metricExpress)) {
      query["MetricExpress"] = request.metricExpress;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.slsLogstore)) {
      query["SlsLogstore"] = request.slsLogstore;
    }

    if (!$dara.isNull(request.slsProject)) {
      query["SlsProject"] = request.slsProject;
    }

    if (!$dara.isNull(request.slsRegionId)) {
      query["SlsRegionId"] = request.slsRegionId;
    }

    if (!$dara.isNull(request.tumblingwindows)) {
      query["Tumblingwindows"] = request.tumblingwindows;
    }

    if (!$dara.isNull(request.unit)) {
      query["Unit"] = request.unit;
    }

    if (!$dara.isNull(request.valueFilter)) {
      query["ValueFilter"] = request.valueFilter;
    }

    if (!$dara.isNull(request.valueFilterRelation)) {
      query["ValueFilterRelation"] = request.valueFilterRelation;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutLogMonitor",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutLogMonitorResponse>(await this.callApi(params, req, runtime), new $_model.PutLogMonitorResponse({}));
  }

  /**
   * Creates or modifies a log monitoring task.
   * 
   * @remarks
   * This topic provides an example of creating a log monitoring task named `cpu_total`. The response shows that the log monitoring task is created and the log monitoring ID is `16****`.
   * Before you call this operation, you can call [DescribeMonitorResourceQuotaAttribute](https://www.alibabacloud.com/help/en/cms/cloudmonitor-1-0/developer-reference/api-cms-2019-01-01-describemonitorresourcequotaattribute) to query the `ResourceQuota.LogMonitor` quota and `SuitInfo` plan information of the current account. Before creating a log monitoring task, make sure that the current quota allows you to create more tasks. If the quota is insufficient, adjust the plan or quota first.
   * 
   * @param request - PutLogMonitorRequest
   * @returns PutLogMonitorResponse
   */
  async putLogMonitor(request: $_model.PutLogMonitorRequest): Promise<$_model.PutLogMonitorResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putLogMonitorWithOptions(request, runtime);
  }

  /**
   * Adds or modifies the push channels for a specified alert rule.
   * 
   * @remarks
   * ## Usage notes
   * This topic provides an example of associating the resource `acs:mns:cn-hangzhou:120886317861****:/queues/test/message` with the alert rule `ae06917_75a8c43178ab66****`. The alert trigger target ID is `1`. The response shows that the associated resource is added.
   * 
   * @param request - PutMetricRuleTargetsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutMetricRuleTargetsResponse
   */
  async putMetricRuleTargetsWithOptions(request: $_model.PutMetricRuleTargetsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutMetricRuleTargetsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.targets)) {
      query["Targets"] = request.targets;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutMetricRuleTargets",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutMetricRuleTargetsResponse>(await this.callApi(params, req, runtime), new $_model.PutMetricRuleTargetsResponse({}));
  }

  /**
   * Adds or modifies the push channels for a specified alert rule.
   * 
   * @remarks
   * ## Usage notes
   * This topic provides an example of associating the resource `acs:mns:cn-hangzhou:120886317861****:/queues/test/message` with the alert rule `ae06917_75a8c43178ab66****`. The alert trigger target ID is `1`. The response shows that the associated resource is added.
   * 
   * @param request - PutMetricRuleTargetsRequest
   * @returns PutMetricRuleTargetsResponse
   */
  async putMetricRuleTargets(request: $_model.PutMetricRuleTargetsRequest): Promise<$_model.PutMetricRuleTargetsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putMetricRuleTargetsWithOptions(request, runtime);
  }

  /**
   * Creates or modifies an application group that dynamically matches instances by name. All instances that meet the matching rules are automatically added to the application group.
   * 
   * @param request - PutMonitorGroupDynamicRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutMonitorGroupDynamicRuleResponse
   */
  async putMonitorGroupDynamicRuleWithOptions(request: $_model.PutMonitorGroupDynamicRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutMonitorGroupDynamicRuleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupRules)) {
      query["GroupRules"] = request.groupRules;
    }

    if (!$dara.isNull(request.isAsync)) {
      query["IsAsync"] = request.isAsync;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutMonitorGroupDynamicRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutMonitorGroupDynamicRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutMonitorGroupDynamicRuleResponse({}));
  }

  /**
   * Creates or modifies an application group that dynamically matches instances by name. All instances that meet the matching rules are automatically added to the application group.
   * 
   * @param request - PutMonitorGroupDynamicRuleRequest
   * @returns PutMonitorGroupDynamicRuleResponse
   */
  async putMonitorGroupDynamicRule(request: $_model.PutMonitorGroupDynamicRuleRequest): Promise<$_model.PutMonitorGroupDynamicRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putMonitorGroupDynamicRuleWithOptions(request, runtime);
  }

  /**
   * Configures the global settings of the CloudMonitor agent.
   * 
   * @param request - PutMonitoringConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutMonitoringConfigResponse
   */
  async putMonitoringConfigWithOptions(request: $_model.PutMonitoringConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutMonitoringConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.autoInstall)) {
      query["AutoInstall"] = request.autoInstall;
    }

    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.enableInstallAgentNewECS)) {
      query["EnableInstallAgentNewECS"] = request.enableInstallAgentNewECS;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutMonitoringConfig",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutMonitoringConfigResponse>(await this.callApi(params, req, runtime), new $_model.PutMonitoringConfigResponse({}));
  }

  /**
   * Configures the global settings of the CloudMonitor agent.
   * 
   * @param request - PutMonitoringConfigRequest
   * @returns PutMonitoringConfigResponse
   */
  async putMonitoringConfig(request: $_model.PutMonitoringConfigRequest): Promise<$_model.PutMonitoringConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putMonitoringConfigWithOptions(request, runtime);
  }

  /**
   * Configures an alert rule.
   * 
   * @remarks
   * This topic provides an example on how to configure the Settings for a threshold alert rule for the `cpu_total` metric of the ECS cloud server instance `i-uf6j91r34rnwawoo****` in the `acs_ecs_dashboard` namespace. The alert contact group for the alert rule is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator for the Critical level is `GreaterThanOrEqualToThreshold`, the threshold for the Critical level is `90`, and the number of alert retries for the Critical level is `3`.
   * > On August 15, 2024, Statistics validation was added. The statistical value must match the Statistics of the corresponding metric. For more information about how to obtain the valid values for this parameter, see [Alibaba Cloud service metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param tmpReq - PutResourceMetricRuleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutResourceMetricRuleResponse
   */
  async putResourceMetricRuleWithOptions(tmpReq: $_model.PutResourceMetricRuleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutResourceMetricRuleResponse> {
    tmpReq.validate();
    let request = new $_model.PutResourceMetricRuleShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.compositeExpression)) {
      request.compositeExpressionShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.compositeExpression, "CompositeExpression", "json");
    }

    if (!$dara.isNull(tmpReq.prometheus)) {
      request.prometheusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.prometheus, "Prometheus", "json");
    }

    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.compositeExpressionShrink)) {
      query["CompositeExpression"] = request.compositeExpressionShrink;
    }

    if (!$dara.isNull(request.contactGroups)) {
      query["ContactGroups"] = request.contactGroups;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.effectiveInterval)) {
      query["EffectiveInterval"] = request.effectiveInterval;
    }

    if (!$dara.isNull(request.emailSubject)) {
      query["EmailSubject"] = request.emailSubject;
    }

    if (!$dara.isNull(request.interval)) {
      query["Interval"] = request.interval;
    }

    if (!$dara.isNull(request.labels)) {
      query["Labels"] = request.labels;
    }

    if (!$dara.isNull(request.metricName)) {
      query["MetricName"] = request.metricName;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.noDataPolicy)) {
      query["NoDataPolicy"] = request.noDataPolicy;
    }

    if (!$dara.isNull(request.noEffectiveInterval)) {
      query["NoEffectiveInterval"] = request.noEffectiveInterval;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.prometheusShrink)) {
      query["Prometheus"] = request.prometheusShrink;
    }

    if (!$dara.isNull(request.resources)) {
      query["Resources"] = request.resources;
    }

    if (!$dara.isNull(request.ruleId)) {
      query["RuleId"] = request.ruleId;
    }

    if (!$dara.isNull(request.ruleName)) {
      query["RuleName"] = request.ruleName;
    }

    if (!$dara.isNull(request.sendOK)) {
      query["SendOK"] = request.sendOK;
    }

    if (!$dara.isNull(request.silenceTime)) {
      query["SilenceTime"] = request.silenceTime;
    }

    if (!$dara.isNull(request.webhook)) {
      query["Webhook"] = request.webhook;
    }

    if (!$dara.isNull(request.escalations)) {
      query["Escalations"] = request.escalations;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutResourceMetricRule",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutResourceMetricRuleResponse>(await this.callApi(params, req, runtime), new $_model.PutResourceMetricRuleResponse({}));
  }

  /**
   * Configures an alert rule.
   * 
   * @remarks
   * This topic provides an example on how to configure the Settings for a threshold alert rule for the `cpu_total` metric of the ECS cloud server instance `i-uf6j91r34rnwawoo****` in the `acs_ecs_dashboard` namespace. The alert contact group for the alert rule is `ECS_Group`, the alert rule name is `test123`, the alert rule ID is `a151cd6023eacee2f0978e03863cc1697c89508****`, the statistical method for the Critical level is `Average`, the comparison operator for the Critical level is `GreaterThanOrEqualToThreshold`, the threshold for the Critical level is `90`, and the number of alert retries for the Critical level is `3`.
   * > On August 15, 2024, Statistics validation was added. The statistical value must match the Statistics of the corresponding metric. For more information about how to obtain the valid values for this parameter, see [Alibaba Cloud service metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - PutResourceMetricRuleRequest
   * @returns PutResourceMetricRuleResponse
   */
  async putResourceMetricRule(request: $_model.PutResourceMetricRuleRequest): Promise<$_model.PutResourceMetricRuleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putResourceMetricRuleWithOptions(request, runtime);
  }

  /**
   * Sets multiple threshold alert rules for a specified metric of a specified resource.
   * 
   * @remarks
   * This topic provides an example of the Settings for a threshold alert rule for the cpu_total metric of the i-uf6j91r34rnwawoo**** instance in the acs_ecs_dashboard namespace of the Elastic Computing Service (ECS) server. The alert contact group for the alert rule is ECS_Group, the alert rule name is test123, the alert rule ID is a151cd6023eacee2f0978e03863cc1697c89508****, the statistical method for the Critical level is Average, the comparison operator for the Critical level is GreaterThanOrEqualToThreshold, the threshold for the Critical level is 90, and the alert retry count for the Critical level is 3.
   * > On August 15, 2024, Statistics validation was increased. The statistical value must match the Statistics of the corresponding metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service monitoring metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - PutResourceMetricRulesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PutResourceMetricRulesResponse
   */
  async putResourceMetricRulesWithOptions(request: $_model.PutResourceMetricRulesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PutResourceMetricRulesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientToken)) {
      query["ClientToken"] = request.clientToken;
    }

    if (!$dara.isNull(request.dryRun)) {
      query["DryRun"] = request.dryRun;
    }

    if (!$dara.isNull(request.rules)) {
      query["Rules"] = request.rules;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PutResourceMetricRules",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PutResourceMetricRulesResponse>(await this.callApi(params, req, runtime), new $_model.PutResourceMetricRulesResponse({}));
  }

  /**
   * Sets multiple threshold alert rules for a specified metric of a specified resource.
   * 
   * @remarks
   * This topic provides an example of the Settings for a threshold alert rule for the cpu_total metric of the i-uf6j91r34rnwawoo**** instance in the acs_ecs_dashboard namespace of the Elastic Computing Service (ECS) server. The alert contact group for the alert rule is ECS_Group, the alert rule name is test123, the alert rule ID is a151cd6023eacee2f0978e03863cc1697c89508****, the statistical method for the Critical level is Average, the comparison operator for the Critical level is GreaterThanOrEqualToThreshold, the threshold for the Critical level is 90, and the alert retry count for the Critical level is 3.
   * > On August 15, 2024, Statistics validation was increased. The statistical value must match the Statistics of the corresponding metric. For more information about how to obtain the value of this parameter, see [Alibaba Cloud service monitoring metrics](https://www.alibabacloud.com/help/en/cms/support/appendix-1-metrics).
   * 
   * @param request - PutResourceMetricRulesRequest
   * @returns PutResourceMetricRulesResponse
   */
  async putResourceMetricRules(request: $_model.PutResourceMetricRulesRequest): Promise<$_model.PutResourceMetricRulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.putResourceMetricRulesWithOptions(request, runtime);
  }

  /**
   * Removes tags.
   * 
   * @param request - RemoveTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveTagsResponse
   */
  async removeTagsWithOptions(request: $_model.RemoveTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupIds)) {
      query["GroupIds"] = request.groupIds;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveTags",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveTagsResponse>(await this.callApi(params, req, runtime), new $_model.RemoveTagsResponse({}));
  }

  /**
   * Removes tags.
   * 
   * @param request - RemoveTagsRequest
   * @returns RemoveTagsResponse
   */
  async removeTags(request: $_model.RemoveTagsRequest): Promise<$_model.RemoveTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeTagsWithOptions(request, runtime);
  }

  /**
   * Checks and registers the uploaded CA certificate file for site monitoring after the file is uploaded.
   * 
   * @param request - ReportSyntheticFileUploadedRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ReportSyntheticFileUploadedResponse
   */
  async reportSyntheticFileUploadedWithOptions(request: $_model.ReportSyntheticFileUploadedRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ReportSyntheticFileUploadedResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileName)) {
      query["FileName"] = request.fileName;
    }

    if (!$dara.isNull(request.fileType)) {
      query["FileType"] = request.fileType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ReportSyntheticFileUploaded",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ReportSyntheticFileUploadedResponse>(await this.callApi(params, req, runtime), new $_model.ReportSyntheticFileUploadedResponse({}));
  }

  /**
   * Checks and registers the uploaded CA certificate file for site monitoring after the file is uploaded.
   * 
   * @param request - ReportSyntheticFileUploadedRequest
   * @returns ReportSyntheticFileUploadedResponse
   */
  async reportSyntheticFileUploaded(request: $_model.ReportSyntheticFileUploadedRequest): Promise<$_model.ReportSyntheticFileUploadedResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.reportSyntheticFileUploadedWithOptions(request, runtime);
  }

  /**
   * Simulates system events for cloud resources.
   * 
   * @remarks
   * This operation tests whether the trigger logic of resource configurations meets expectations. It sends a test event to help you verify whether the content returned after the corresponding event triggers an alert meets expectations.
   * 
   * @param request - SendDryRunSystemEventRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendDryRunSystemEventResponse
   */
  async sendDryRunSystemEventWithOptions(request: $_model.SendDryRunSystemEventRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SendDryRunSystemEventResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.eventContent)) {
      query["EventContent"] = request.eventContent;
    }

    if (!$dara.isNull(request.eventName)) {
      query["EventName"] = request.eventName;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.product)) {
      query["Product"] = request.product;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendDryRunSystemEvent",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SendDryRunSystemEventResponse>(await this.callApi(params, req, runtime), new $_model.SendDryRunSystemEventResponse({}));
  }

  /**
   * Simulates system events for cloud resources.
   * 
   * @remarks
   * This operation tests whether the trigger logic of resource configurations meets expectations. It sends a test event to help you verify whether the content returned after the corresponding event triggers an alert meets expectations.
   * 
   * @param request - SendDryRunSystemEventRequest
   * @returns SendDryRunSystemEventResponse
   */
  async sendDryRunSystemEvent(request: $_model.SendDryRunSystemEventRequest): Promise<$_model.SendDryRunSystemEventResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.sendDryRunSystemEventWithOptions(request, runtime);
  }

  /**
   * Uninstalls the CloudMonitor agent from a third-party host.
   * 
   * @remarks
   * > This API operation is not applicable to Elastic Compute Service (ECS) instances. To uninstall the agent from an ECS instance, see [Install and uninstall the CloudMonitor agent](https://help.aliyun.com/document_detail/183482.html).
   * 
   * @param request - UninstallMonitoringAgentRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UninstallMonitoringAgentResponse
   */
  async uninstallMonitoringAgentWithOptions(request: $_model.UninstallMonitoringAgentRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UninstallMonitoringAgentResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UninstallMonitoringAgent",
      version: "2019-01-01",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UninstallMonitoringAgentResponse>(await this.callApi(params, req, runtime), new $_model.UninstallMonitoringAgentResponse({}));
  }

  /**
   * Uninstalls the CloudMonitor agent from a third-party host.
   * 
   * @remarks
   * > This API operation is not applicable to Elastic Compute Service (ECS) instances. To uninstall the agent from an ECS instance, see [Install and uninstall the CloudMonitor agent](https://help.aliyun.com/document_detail/183482.html).
   * 
   * @param request - UninstallMonitoringAgentRequest
   * @returns UninstallMonitoringAgentResponse
   */
  async uninstallMonitoringAgent(request: $_model.UninstallMonitoringAgentRequest): Promise<$_model.UninstallMonitoringAgentResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.uninstallMonitoringAgentWithOptions(request, runtime);
  }

}
