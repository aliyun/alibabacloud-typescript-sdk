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
    this._productId = "RocketMQ";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-guangzhou': "rocketmq.cn-guangzhou.aliyuncs.com	",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("rocketmq", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds a backup mapping task.
   * 
   * @param request - AddDisasterRecoveryItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddDisasterRecoveryItemResponse
   */
  async addDisasterRecoveryItemWithOptions(planId: string, request: $_model.AddDisasterRecoveryItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.AddDisasterRecoveryItemResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.topics)) {
      body["topics"] = request.topics;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddDisasterRecoveryItem",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddDisasterRecoveryItemResponse>(await this.callApi(params, req, runtime), new $_model.AddDisasterRecoveryItemResponse({}));
  }

  /**
   * Adds a backup mapping task.
   * 
   * @param request - AddDisasterRecoveryItemRequest
   * @returns AddDisasterRecoveryItemResponse
   */
  async addDisasterRecoveryItem(planId: string, request: $_model.AddDisasterRecoveryItemRequest): Promise<$_model.AddDisasterRecoveryItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.addDisasterRecoveryItemWithOptions(planId, request, headers, runtime);
  }

  /**
   * Modifies the resource group of an instance.
   * 
   * @param request - ChangeResourceGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroupWithOptions(request: $_model.ChangeResourceGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeResourceGroupResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeResourceGroup",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/resourceGroup/change`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeResourceGroupResponse({}));
  }

  /**
   * Modifies the resource group of an instance.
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
   * Creates a consumer group (ConsumerGroup) for ApsaraMQ for RocketMQ. A consumer group is a load balancing group in ApsaraMQ for RocketMQ that contains multiple consumers with consistent consumption behavior. Consumers must subscribe to related topics by specifying a consumer group to implement message subscription.
   * 
   * @remarks
   * >Notice: The OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query Alibaba Cloud service resources. Use these operations only in the management link. Do not use them in the core data link for sending and receiving messages, as this may introduce risks to the link.
   * 
   * @param request - CreateConsumerGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateConsumerGroupResponse
   */
  async createConsumerGroupWithOptions(instanceId: string, consumerGroupId: string, request: $_model.CreateConsumerGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateConsumerGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumeRetryPolicy)) {
      body["consumeRetryPolicy"] = request.consumeRetryPolicy;
    }

    if (!$dara.isNull(request.deliveryOrderType)) {
      body["deliveryOrderType"] = request.deliveryOrderType;
    }

    if (!$dara.isNull(request.exclusive)) {
      body["exclusive"] = request.exclusive;
    }

    if (!$dara.isNull(request.maxReceiveTps)) {
      body["maxReceiveTps"] = request.maxReceiveTps;
    }

    if (!$dara.isNull(request.messageModel)) {
      body["messageModel"] = request.messageModel;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    if (!$dara.isNull(request.topicName)) {
      body["topicName"] = request.topicName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateConsumerGroup",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateConsumerGroupResponse({}));
  }

  /**
   * Creates a consumer group (ConsumerGroup) for ApsaraMQ for RocketMQ. A consumer group is a load balancing group in ApsaraMQ for RocketMQ that contains multiple consumers with consistent consumption behavior. Consumers must subscribe to related topics by specifying a consumer group to implement message subscription.
   * 
   * @remarks
   * >Notice: The OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query Alibaba Cloud service resources. Use these operations only in the management link. Do not use them in the core data link for sending and receiving messages, as this may introduce risks to the link.
   * 
   * @param request - CreateConsumerGroupRequest
   * @returns CreateConsumerGroupResponse
   */
  async createConsumerGroup(instanceId: string, consumerGroupId: string, request: $_model.CreateConsumerGroupRequest): Promise<$_model.CreateConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createConsumerGroupWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Creates a backup plan.
   * 
   * @remarks
   * Creates a Global Replicator backup plan to synchronize data between RocketMQ instances involved in the backup.
   * ## Preparations before invoking
   * - Activate the EventBridge event bus: Global Replicator relies on EventBridge for data synchronization. Before invoking this operation, you must activate EventBridge for the current account. You can activate it in the EventBridge console. For more information, see https://www.aliyun.com/product/eventbridge. If EventBridge is not activated, the operation returns the EventBridge.NotOpen error.
   * - Service-linked role: When you create a backup plan for the first time, the system automatically creates the service-linked role AliyunServiceRoleForRMQDisasterRecovery for ApsaraMQ for RocketMQ to associate with and access cloud resources such as EventBridge. Make sure that the current account has the permissions to create service-linked roles.
   * - Request parameters: planName, planType, and instances are required. For instances, you must specify the instance IDs and roles of the source instance and target instance involved in the backup. A backup plan must contain exactly two instances, and you cannot add the same instance more than once.
   * After the backup plan is created, the planId is returned. You must use this planId when you invoke operations such as AddDisasterRecoveryItem and ListDisasterRecoveryCheckpoints.
   * 
   * @param request - CreateDisasterRecoveryPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateDisasterRecoveryPlanResponse
   */
  async createDisasterRecoveryPlanWithOptions(request: $_model.CreateDisasterRecoveryPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateDisasterRecoveryPlanResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoSyncCheckpoint)) {
      body["autoSyncCheckpoint"] = request.autoSyncCheckpoint;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    if (!$dara.isNull(request.planDesc)) {
      body["planDesc"] = request.planDesc;
    }

    if (!$dara.isNull(request.planName)) {
      body["planName"] = request.planName;
    }

    if (!$dara.isNull(request.planType)) {
      body["planType"] = request.planType;
    }

    if (!$dara.isNull(request.syncCheckpointEnabled)) {
      body["syncCheckpointEnabled"] = request.syncCheckpointEnabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateDisasterRecoveryPlan",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateDisasterRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.CreateDisasterRecoveryPlanResponse({}));
  }

  /**
   * Creates a backup plan.
   * 
   * @remarks
   * Creates a Global Replicator backup plan to synchronize data between RocketMQ instances involved in the backup.
   * ## Preparations before invoking
   * - Activate the EventBridge event bus: Global Replicator relies on EventBridge for data synchronization. Before invoking this operation, you must activate EventBridge for the current account. You can activate it in the EventBridge console. For more information, see https://www.aliyun.com/product/eventbridge. If EventBridge is not activated, the operation returns the EventBridge.NotOpen error.
   * - Service-linked role: When you create a backup plan for the first time, the system automatically creates the service-linked role AliyunServiceRoleForRMQDisasterRecovery for ApsaraMQ for RocketMQ to associate with and access cloud resources such as EventBridge. Make sure that the current account has the permissions to create service-linked roles.
   * - Request parameters: planName, planType, and instances are required. For instances, you must specify the instance IDs and roles of the source instance and target instance involved in the backup. A backup plan must contain exactly two instances, and you cannot add the same instance more than once.
   * After the backup plan is created, the planId is returned. You must use this planId when you invoke operations such as AddDisasterRecoveryItem and ListDisasterRecoveryCheckpoints.
   * 
   * @param request - CreateDisasterRecoveryPlanRequest
   * @returns CreateDisasterRecoveryPlanResponse
   */
  async createDisasterRecoveryPlan(request: $_model.CreateDisasterRecoveryPlanRequest): Promise<$_model.CreateDisasterRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createDisasterRecoveryPlanWithOptions(request, headers, runtime);
  }

  /**
   * Creates an ApsaraMQ for RocketMQ 5.x series instance.
   * 
   * @remarks
   * >Notice: OpenAPIs provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Use them only for management workflow integration. Do not rely on OpenAPIs in the core data link for sending and receiving messages. Otherwise, the workflow may be exposed to risks.
   * 
   * @param request - CreateInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceResponse
   */
  async createInstanceWithOptions(request: $_model.CreateInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientToken)) {
      query["clientToken"] = request.clientToken;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aclInfo)) {
      body["aclInfo"] = request.aclInfo;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["autoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.autoRenewPeriod)) {
      body["autoRenewPeriod"] = request.autoRenewPeriod;
    }

    if (!$dara.isNull(request.commodityCode)) {
      body["commodityCode"] = request.commodityCode;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["instanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.networkInfo)) {
      body["networkInfo"] = request.networkInfo;
    }

    if (!$dara.isNull(request.paymentType)) {
      body["paymentType"] = request.paymentType;
    }

    if (!$dara.isNull(request.period)) {
      body["period"] = request.period;
    }

    if (!$dara.isNull(request.periodUnit)) {
      body["periodUnit"] = request.periodUnit;
    }

    if (!$dara.isNull(request.productInfo)) {
      body["productInfo"] = request.productInfo;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.seriesCode)) {
      body["seriesCode"] = request.seriesCode;
    }

    if (!$dara.isNull(request.serviceCode)) {
      body["serviceCode"] = request.serviceCode;
    }

    if (!$dara.isNull(request.subSeriesCode)) {
      body["subSeriesCode"] = request.subSeriesCode;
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
      action: "CreateInstance",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceResponse({}));
  }

  /**
   * Creates an ApsaraMQ for RocketMQ 5.x series instance.
   * 
   * @remarks
   * >Notice: OpenAPIs provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Use them only for management workflow integration. Do not rely on OpenAPIs in the core data link for sending and receiving messages. Otherwise, the workflow may be exposed to risks.
   * 
   * @param request - CreateInstanceRequest
   * @returns CreateInstanceResponse
   */
  async createInstance(request: $_model.CreateInstanceRequest): Promise<$_model.CreateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createInstanceWithOptions(request, headers, runtime);
  }

  /**
   * Creates an access account for an instance.
   * 
   * @param request - CreateInstanceAccountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceAccountResponse
   */
  async createInstanceAccountWithOptions(instanceId: string, request: $_model.CreateInstanceAccountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceAccountResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.password)) {
      body["password"] = request.password;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    if (!$dara.isNull(request.username)) {
      body["username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstanceAccount",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/accounts`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceAccountResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceAccountResponse({}));
  }

  /**
   * Creates an access account for an instance.
   * 
   * @param request - CreateInstanceAccountRequest
   * @returns CreateInstanceAccountResponse
   */
  async createInstanceAccount(instanceId: string, request: $_model.CreateInstanceAccountRequest): Promise<$_model.CreateInstanceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createInstanceAccountWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Creates access permissions for a specified instance.
   * 
   * @param request - CreateInstanceAclRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceAclResponse
   */
  async createInstanceAclWithOptions(instanceId: string, username: string, request: $_model.CreateInstanceAclRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceAclResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.actions)) {
      body["actions"] = request.actions;
    }

    if (!$dara.isNull(request.decision)) {
      body["decision"] = request.decision;
    }

    if (!$dara.isNull(request.ipWhitelists)) {
      body["ipWhitelists"] = request.ipWhitelists;
    }

    if (!$dara.isNull(request.resourceName)) {
      body["resourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstanceAcl",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/acl/account/${$dara.URL.percentEncode(username)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceAclResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceAclResponse({}));
  }

  /**
   * Creates access permissions for a specified instance.
   * 
   * @param request - CreateInstanceAclRequest
   * @returns CreateInstanceAclResponse
   */
  async createInstanceAcl(instanceId: string, username: string, request: $_model.CreateInstanceAclRequest): Promise<$_model.CreateInstanceAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createInstanceAclWithOptions(instanceId, username, request, headers, runtime);
  }

  /**
   * Creates an IP address whitelist for access control.
   * 
   * @param request - CreateInstanceIpWhitelistRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceIpWhitelistResponse
   */
  async createInstanceIpWhitelistWithOptions(instanceId: string, request: $_model.CreateInstanceIpWhitelistRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceIpWhitelistResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ipWhitelists)) {
      body["ipWhitelists"] = request.ipWhitelists;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstanceIpWhitelist",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/ip/whitelist`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceIpWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceIpWhitelistResponse({}));
  }

  /**
   * Creates an IP address whitelist for access control.
   * 
   * @param request - CreateInstanceIpWhitelistRequest
   * @returns CreateInstanceIpWhitelistResponse
   */
  async createInstanceIpWhitelist(instanceId: string, request: $_model.CreateInstanceIpWhitelistRequest): Promise<$_model.CreateInstanceIpWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createInstanceIpWhitelistWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Creates a topic for ApsaraMQ for RocketMQ. A topic is the top-level container for message transmission and storage in ApsaraMQ for RocketMQ and is used to identify messages of the same business logic. In the messaging model, producers send messages to topics, and consumers consume messages by subscribing to specified topics.
   * 
   * @param request - CreateTopicRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateTopicResponse
   */
  async createTopicWithOptions(instanceId: string, topicName: string, request: $_model.CreateTopicRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateTopicResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.liteTopicExpiration)) {
      body["liteTopicExpiration"] = request.liteTopicExpiration;
    }

    if (!$dara.isNull(request.maxSendTps)) {
      body["maxSendTps"] = request.maxSendTps;
    }

    if (!$dara.isNull(request.messageType)) {
      body["messageType"] = request.messageType;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateTopic",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateTopicResponse>(await this.callApi(params, req, runtime), new $_model.CreateTopicResponse({}));
  }

  /**
   * Creates a topic for ApsaraMQ for RocketMQ. A topic is the top-level container for message transmission and storage in ApsaraMQ for RocketMQ and is used to identify messages of the same business logic. In the messaging model, producers send messages to topics, and consumers consume messages by subscribing to specified topics.
   * 
   * @param request - CreateTopicRequest
   * @returns CreateTopicResponse
   */
  async createTopic(instanceId: string, topicName: string, request: $_model.CreateTopicRequest): Promise<$_model.CreateTopicResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createTopicWithOptions(instanceId, topicName, request, headers, runtime);
  }

  /**
   * Deletes a specified consumer group.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * After you delete a specified consumer group, consumer clients with the identity of the consumer group cannot consume messages. Invoke this operation with caution.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConsumerGroupResponse
   */
  async deleteConsumerGroupWithOptions(instanceId: string, consumerGroupId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConsumerGroupResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConsumerGroup",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConsumerGroupResponse({}));
  }

  /**
   * Deletes a specified consumer group.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * After you delete a specified consumer group, consumer clients with the identity of the consumer group cannot consume messages. Invoke this operation with caution.
   * @returns DeleteConsumerGroupResponse
   */
  async deleteConsumerGroup(instanceId: string, consumerGroupId: string): Promise<$_model.DeleteConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteConsumerGroupWithOptions(instanceId, consumerGroupId, headers, runtime);
  }

  /**
   * Deletes a consumer group subscription.
   * 
   * @param request - DeleteConsumerGroupSubscriptionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteConsumerGroupSubscriptionResponse
   */
  async deleteConsumerGroupSubscriptionWithOptions(instanceId: string, consumerGroupId: string, request: $_model.DeleteConsumerGroupSubscriptionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteConsumerGroupSubscriptionResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filterExpression)) {
      query["filterExpression"] = request.filterExpression;
    }

    if (!$dara.isNull(request.filterType)) {
      query["filterType"] = request.filterType;
    }

    if (!$dara.isNull(request.topicName)) {
      query["topicName"] = request.topicName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteConsumerGroupSubscription",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/subscriptions`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteConsumerGroupSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteConsumerGroupSubscriptionResponse({}));
  }

  /**
   * Deletes a consumer group subscription.
   * 
   * @param request - DeleteConsumerGroupSubscriptionRequest
   * @returns DeleteConsumerGroupSubscriptionResponse
   */
  async deleteConsumerGroupSubscription(instanceId: string, consumerGroupId: string, request: $_model.DeleteConsumerGroupSubscriptionRequest): Promise<$_model.DeleteConsumerGroupSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteConsumerGroupSubscriptionWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Deletes a backup mapping task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDisasterRecoveryItemResponse
   */
  async deleteDisasterRecoveryItemWithOptions(planId: string, itemId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDisasterRecoveryItemResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDisasterRecoveryItem",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDisasterRecoveryItemResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDisasterRecoveryItemResponse({}));
  }

  /**
   * Deletes a backup mapping task.
   * @returns DeleteDisasterRecoveryItemResponse
   */
  async deleteDisasterRecoveryItem(planId: string, itemId: string): Promise<$_model.DeleteDisasterRecoveryItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDisasterRecoveryItemWithOptions(planId, itemId, headers, runtime);
  }

  /**
   * Deletes a backup plan.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteDisasterRecoveryPlanResponse
   */
  async deleteDisasterRecoveryPlanWithOptions(planId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteDisasterRecoveryPlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteDisasterRecoveryPlan",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteDisasterRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.DeleteDisasterRecoveryPlanResponse({}));
  }

  /**
   * Deletes a backup plan.
   * @returns DeleteDisasterRecoveryPlanResponse
   */
  async deleteDisasterRecoveryPlan(planId: string): Promise<$_model.DeleteDisasterRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteDisasterRecoveryPlanWithOptions(planId, headers, runtime);
  }

  /**
   * Releases an instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * - An instance cannot be recovered after it is deleted. Proceed with caution.
   * - This operation deletes pay-as-you-go instances. For subscription instances, automatic release occurs after the instance expires, and manual deletion is not required.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceResponse
   */
  async deleteInstanceWithOptions(instanceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstance",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceResponse({}));
  }

  /**
   * Releases an instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * - An instance cannot be recovered after it is deleted. Proceed with caution.
   * - This operation deletes pay-as-you-go instances. For subscription instances, automatic release occurs after the instance expires, and manual deletion is not required.
   * @returns DeleteInstanceResponse
   */
  async deleteInstance(instanceId: string): Promise<$_model.DeleteInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteInstanceWithOptions(instanceId, headers, runtime);
  }

  /**
   * Deletes the access account information for a specified instance.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceAccountResponse
   */
  async deleteInstanceAccountWithOptions(instanceId: string, username: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceAccountResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstanceAccount",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/accounts/${$dara.URL.percentEncode(username)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceAccountResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceAccountResponse({}));
  }

  /**
   * Deletes the access account information for a specified instance.
   * @returns DeleteInstanceAccountResponse
   */
  async deleteInstanceAccount(instanceId: string, username: string): Promise<$_model.DeleteInstanceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteInstanceAccountWithOptions(instanceId, username, headers, runtime);
  }

  /**
   * Revokes the permissions of a specified account for specified resources under a specified instance.
   * 
   * @param request - DeleteInstanceAclRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceAclResponse
   */
  async deleteInstanceAclWithOptions(instanceId: string, username: string, request: $_model.DeleteInstanceAclRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceAclResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceName)) {
      query["resourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstanceAcl",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/acl/account/${$dara.URL.percentEncode(username)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceAclResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceAclResponse({}));
  }

  /**
   * Revokes the permissions of a specified account for specified resources under a specified instance.
   * 
   * @param request - DeleteInstanceAclRequest
   * @returns DeleteInstanceAclResponse
   */
  async deleteInstanceAcl(instanceId: string, username: string, request: $_model.DeleteInstanceAclRequest): Promise<$_model.DeleteInstanceAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteInstanceAclWithOptions(instanceId, username, request, headers, runtime);
  }

  /**
   * Deletes a specified global IP whitelist for a specified instance.
   * 
   * @param tmpReq - DeleteInstanceIpWhitelistRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceIpWhitelistResponse
   */
  async deleteInstanceIpWhitelistWithOptions(instanceId: string, tmpReq: $_model.DeleteInstanceIpWhitelistRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceIpWhitelistResponse> {
    tmpReq.validate();
    let request = new $_model.DeleteInstanceIpWhitelistShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ipWhitelists)) {
      request.ipWhitelistsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ipWhitelists, "ipWhitelists", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ipWhitelist)) {
      query["ipWhitelist"] = request.ipWhitelist;
    }

    if (!$dara.isNull(request.ipWhitelistsShrink)) {
      query["ipWhitelists"] = request.ipWhitelistsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstanceIpWhitelist",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/ip/whitelist`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceIpWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceIpWhitelistResponse({}));
  }

  /**
   * Deletes a specified global IP whitelist for a specified instance.
   * 
   * @param request - DeleteInstanceIpWhitelistRequest
   * @returns DeleteInstanceIpWhitelistResponse
   */
  async deleteInstanceIpWhitelist(instanceId: string, request: $_model.DeleteInstanceIpWhitelistRequest): Promise<$_model.DeleteInstanceIpWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteInstanceIpWhitelistWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Deletes a specified topic.
   * 
   * @remarks
   * Deleting a topic clears all publish-subscribe relationships under the topic. Call this operation with caution.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTopicResponse
   */
  async deleteTopicWithOptions(instanceId: string, topicName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTopicResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTopic",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTopicResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTopicResponse({}));
  }

  /**
   * Deletes a specified topic.
   * 
   * @remarks
   * Deleting a topic clears all publish-subscribe relationships under the topic. Call this operation with caution.
   * @returns DeleteTopicResponse
   */
  async deleteTopic(instanceId: string, topicName: string): Promise<$_model.DeleteTopicResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.deleteTopicWithOptions(instanceId, topicName, headers, runtime);
  }

  /**
   * Executes a specified operation on a specified migration task.
   * 
   * @remarks
   * Executes a specified migration operation on a specified migration task.
   * ## Before you begin
   * - The migration task corresponding to migrationId must exist, and its migrationStatus must be MIGRATING. If the task is completed, canceled, or in an invalid state, MigrationStatus.Error is returned.
   * - The current migration stage must not be completed (currentStage.stageStatus cannot be DONE). Otherwise, MigrationStage.Completed is returned.
   * - stageType must match the migration stage to which operationId belongs. Otherwise, MigrationStageType.Error is returned. You can call ListMigrations to view currentStage.stageType.
   * - operationId must be a migration operation ID generated based on the migrationId and stageType. You can call ListMigrationOperations to query it. If the operation does not exist, MigrationOperation.NotFound is returned.
   * - Operations such as message migration must be executed in the corresponding stage. You cannot obtain operations for subsequent stages if preceding stages (such as network connection and metadata migration) are not completed.
   * - instanceId is a required query parameter. You must specify a valid instance ID that exists in your account and matches the migration task. If the parameter does not match the actual migration task or the instance does not exist, Instance.NotFound may be returned.
   * 
   * @param request - ExecuteMigrationOperationRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExecuteMigrationOperationResponse
   */
  async executeMigrationOperationWithOptions(migrationId: string, stageType: string, operationId: string, request: $_model.ExecuteMigrationOperationRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ExecuteMigrationOperationResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.operationParam)) {
      body["operationParam"] = request.operationParam;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExecuteMigrationOperation",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/migrations/${$dara.URL.percentEncode(migrationId)}/stages/${$dara.URL.percentEncode(stageType)}/operations/${$dara.URL.percentEncode(operationId)}/execute`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExecuteMigrationOperationResponse>(await this.callApi(params, req, runtime), new $_model.ExecuteMigrationOperationResponse({}));
  }

  /**
   * Executes a specified operation on a specified migration task.
   * 
   * @remarks
   * Executes a specified migration operation on a specified migration task.
   * ## Before you begin
   * - The migration task corresponding to migrationId must exist, and its migrationStatus must be MIGRATING. If the task is completed, canceled, or in an invalid state, MigrationStatus.Error is returned.
   * - The current migration stage must not be completed (currentStage.stageStatus cannot be DONE). Otherwise, MigrationStage.Completed is returned.
   * - stageType must match the migration stage to which operationId belongs. Otherwise, MigrationStageType.Error is returned. You can call ListMigrations to view currentStage.stageType.
   * - operationId must be a migration operation ID generated based on the migrationId and stageType. You can call ListMigrationOperations to query it. If the operation does not exist, MigrationOperation.NotFound is returned.
   * - Operations such as message migration must be executed in the corresponding stage. You cannot obtain operations for subsequent stages if preceding stages (such as network connection and metadata migration) are not completed.
   * - instanceId is a required query parameter. You must specify a valid instance ID that exists in your account and matches the migration task. If the parameter does not match the actual migration task or the instance does not exist, Instance.NotFound may be returned.
   * 
   * @param request - ExecuteMigrationOperationRequest
   * @returns ExecuteMigrationOperationResponse
   */
  async executeMigrationOperation(migrationId: string, stageType: string, operationId: string, request: $_model.ExecuteMigrationOperationRequest): Promise<$_model.ExecuteMigrationOperationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.executeMigrationOperationWithOptions(migrationId, stageType, operationId, request, headers, runtime);
  }

  /**
   * Completes the current migration stage for a specified migration task.
   * 
   * @param request - FinishMigrationStageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FinishMigrationStageResponse
   */
  async finishMigrationStageWithOptions(migrationId: string, stageType: string, request: $_model.FinishMigrationStageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.FinishMigrationStageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "FinishMigrationStage",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/migrations/${$dara.URL.percentEncode(migrationId)}/stages/${$dara.URL.percentEncode(stageType)}/finish`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FinishMigrationStageResponse>(await this.callApi(params, req, runtime), new $_model.FinishMigrationStageResponse({}));
  }

  /**
   * Completes the current migration stage for a specified migration task.
   * 
   * @param request - FinishMigrationStageRequest
   * @returns FinishMigrationStageResponse
   */
  async finishMigrationStage(migrationId: string, stageType: string, request: $_model.FinishMigrationStageRequest): Promise<$_model.FinishMigrationStageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.finishMigrationStageWithOptions(migrationId, stageType, request, headers, runtime);
  }

  /**
   * Queries the resettable time range for a topic.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumeTimespanResponse
   */
  async getConsumeTimespanWithOptions(instanceId: string, consumerGroupId: string, topicName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumeTimespanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumeTimespan",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/consumeTimespan/${$dara.URL.percentEncode(topicName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumeTimespanResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumeTimespanResponse({}));
  }

  /**
   * Queries the resettable time range for a topic.
   * @returns GetConsumeTimespanResponse
   */
  async getConsumeTimespan(instanceId: string, consumerGroupId: string, topicName: string): Promise<$_model.GetConsumeTimespanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumeTimespanWithOptions(instanceId, consumerGroupId, topicName, headers, runtime);
  }

  /**
   * Retrieves the details of a specified consumer group.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management and control links. Do not use OpenAPI operations in the core data link for message sending and receiving, because this may introduce risks to the link.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerGroupResponse
   */
  async getConsumerGroupWithOptions(instanceId: string, consumerGroupId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerGroupResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerGroup",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerGroupResponse({}));
  }

  /**
   * Retrieves the details of a specified consumer group.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management and control links. Do not use OpenAPI operations in the core data link for message sending and receiving, because this may introduce risks to the link.
   * @returns GetConsumerGroupResponse
   */
  async getConsumerGroup(instanceId: string, consumerGroupId: string): Promise<$_model.GetConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerGroupWithOptions(instanceId, consumerGroupId, headers, runtime);
  }

  /**
   * Queries the message accumulation of a consumer group.
   * 
   * @param request - GetConsumerGroupLagRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerGroupLagResponse
   */
  async getConsumerGroupLagWithOptions(instanceId: string, consumerGroupId: string, request: $_model.GetConsumerGroupLagRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerGroupLagResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.liteTopicName)) {
      query["liteTopicName"] = request.liteTopicName;
    }

    if (!$dara.isNull(request.topicName)) {
      query["topicName"] = request.topicName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerGroupLag",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/lag`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerGroupLagResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerGroupLagResponse({}));
  }

  /**
   * Queries the message accumulation of a consumer group.
   * 
   * @param request - GetConsumerGroupLagRequest
   * @returns GetConsumerGroupLagResponse
   */
  async getConsumerGroupLag(instanceId: string, consumerGroupId: string, request: $_model.GetConsumerGroupLagRequest): Promise<$_model.GetConsumerGroupLagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerGroupLagWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Queries the details of the subscription relationship for a consumer group, including information such as client distribution.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerGroupSubscriptionResponse
   */
  async getConsumerGroupSubscriptionWithOptions(instanceId: string, consumerGroupId: string, topicName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerGroupSubscriptionResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerGroupSubscription",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/subscriptions/${$dara.URL.percentEncode(topicName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerGroupSubscriptionResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerGroupSubscriptionResponse({}));
  }

  /**
   * Queries the details of the subscription relationship for a consumer group, including information such as client distribution.
   * @returns GetConsumerGroupSubscriptionResponse
   */
  async getConsumerGroupSubscription(instanceId: string, consumerGroupId: string, topicName: string): Promise<$_model.GetConsumerGroupSubscriptionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerGroupSubscriptionWithOptions(instanceId, consumerGroupId, topicName, headers, runtime);
  }

  /**
   * Queries the stack information about a consumer.
   * 
   * @param request - GetConsumerStackRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetConsumerStackResponse
   */
  async getConsumerStackWithOptions(instanceId: string, consumerGroupId: string, request: $_model.GetConsumerStackRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetConsumerStackResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientId)) {
      query["clientId"] = request.clientId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetConsumerStack",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/stack`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetConsumerStackResponse>(await this.callApi(params, req, runtime), new $_model.GetConsumerStackResponse({}));
  }

  /**
   * Queries the stack information about a consumer.
   * 
   * @param request - GetConsumerStackRequest
   * @returns GetConsumerStackResponse
   */
  async getConsumerStack(instanceId: string, consumerGroupId: string, request: $_model.GetConsumerStackRequest): Promise<$_model.GetConsumerStackResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getConsumerStackWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Queries the details of a backup plan mapping.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDisasterRecoveryItemResponse
   */
  async getDisasterRecoveryItemWithOptions(planId: string, itemId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDisasterRecoveryItemResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDisasterRecoveryItem",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDisasterRecoveryItemResponse>(await this.callApi(params, req, runtime), new $_model.GetDisasterRecoveryItemResponse({}));
  }

  /**
   * Queries the details of a backup plan mapping.
   * @returns GetDisasterRecoveryItemResponse
   */
  async getDisasterRecoveryItem(planId: string, itemId: string): Promise<$_model.GetDisasterRecoveryItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDisasterRecoveryItemWithOptions(planId, itemId, headers, runtime);
  }

  /**
   * Queries the details of a backup plan.
   * 
   * @remarks
   * Before querying, ensure that a Global Replicator backup plan is created. Before using Global Replicator, your account must be associated with the AliyunServiceRoleForRMQDisasterRecovery service-linked role. This role is used for the authorization of the ApsaraMQ for RocketMQ message queue (MSMQ) to access the EventBridge event bus. The system typically creates this role automatically when you use the related feature for the first time. If automatic creation has failed, create the role manually.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetDisasterRecoveryPlanResponse
   */
  async getDisasterRecoveryPlanWithOptions(planId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetDisasterRecoveryPlanResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetDisasterRecoveryPlan",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetDisasterRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.GetDisasterRecoveryPlanResponse({}));
  }

  /**
   * Queries the details of a backup plan.
   * 
   * @remarks
   * Before querying, ensure that a Global Replicator backup plan is created. Before using Global Replicator, your account must be associated with the AliyunServiceRoleForRMQDisasterRecovery service-linked role. This role is used for the authorization of the ApsaraMQ for RocketMQ message queue (MSMQ) to access the EventBridge event bus. The system typically creates this role automatically when you use the related feature for the first time. If automatic creation has failed, create the role manually.
   * @returns GetDisasterRecoveryPlanResponse
   */
  async getDisasterRecoveryPlan(planId: string): Promise<$_model.GetDisasterRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getDisasterRecoveryPlanWithOptions(planId, headers, runtime);
  }

  /**
   * Queries the details of a specified instance.
   * 
   * @remarks
   * >Notice: OpenAPIs provided by Alibaba Cloud are management and control APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into management and control workflows. Do not rely on OpenAPIs in the core data link for message sending and receiving, because this may introduce risks to the link.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceResponse
   */
  async getInstanceWithOptions(instanceId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstance",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceResponse({}));
  }

  /**
   * Queries the details of a specified instance.
   * 
   * @remarks
   * >Notice: OpenAPIs provided by Alibaba Cloud are management and control APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into management and control workflows. Do not rely on OpenAPIs in the core data link for message sending and receiving, because this may introduce risks to the link.
   * @returns GetInstanceResponse
   */
  async getInstance(instanceId: string): Promise<$_model.GetInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInstanceWithOptions(instanceId, headers, runtime);
  }

  /**
   * Retrieves the account details for a specified instance.
   * 
   * @param request - GetInstanceAccountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceAccountResponse
   */
  async getInstanceAccountWithOptions(instanceId: string, request: $_model.GetInstanceAccountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceAccountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.username)) {
      query["username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstanceAccount",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/account`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceAccountResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceAccountResponse({}));
  }

  /**
   * Retrieves the account details for a specified instance.
   * 
   * @param request - GetInstanceAccountRequest
   * @returns GetInstanceAccountResponse
   */
  async getInstanceAccount(instanceId: string, request: $_model.GetInstanceAccountRequest): Promise<$_model.GetInstanceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInstanceAccountWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Queries information about the access control list (ACL) of an instance.
   * 
   * @param request - GetInstanceAclRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceAclResponse
   */
  async getInstanceAclWithOptions(instanceId: string, username: string, request: $_model.GetInstanceAclRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceAclResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resourceName)) {
      query["resourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstanceAcl",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/acl/account/${$dara.URL.percentEncode(username)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceAclResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceAclResponse({}));
  }

  /**
   * Queries information about the access control list (ACL) of an instance.
   * 
   * @param request - GetInstanceAclRequest
   * @returns GetInstanceAclResponse
   */
  async getInstanceAcl(instanceId: string, username: string, request: $_model.GetInstanceAclRequest): Promise<$_model.GetInstanceAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInstanceAclWithOptions(instanceId, username, request, headers, runtime);
  }

  /**
   * Queries the information about the IP address whitelist of an instance.
   * 
   * @param tmpReq - GetInstanceIpWhitelistRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetInstanceIpWhitelistResponse
   */
  async getInstanceIpWhitelistWithOptions(instanceId: string, tmpReq: $_model.GetInstanceIpWhitelistRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetInstanceIpWhitelistResponse> {
    tmpReq.validate();
    let request = new $_model.GetInstanceIpWhitelistShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.ipWhitelists)) {
      request.ipWhitelistsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.ipWhitelists, "ipWhitelists", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ipWhitelistsShrink)) {
      query["ipWhitelists"] = request.ipWhitelistsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetInstanceIpWhitelist",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/ip/whitelists`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetInstanceIpWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.GetInstanceIpWhitelistResponse({}));
  }

  /**
   * Queries the information about the IP address whitelist of an instance.
   * 
   * @param request - GetInstanceIpWhitelistRequest
   * @returns GetInstanceIpWhitelistResponse
   */
  async getInstanceIpWhitelist(instanceId: string, request: $_model.GetInstanceIpWhitelistRequest): Promise<$_model.GetInstanceIpWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getInstanceIpWhitelistWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Retrieves the details of a specified message.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetMessageDetailResponse
   */
  async getMessageDetailWithOptions(instanceId: string, topicName: string, messageId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetMessageDetailResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetMessageDetail",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/messages/${$dara.URL.percentEncode(messageId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetMessageDetailResponse>(await this.callApi(params, req, runtime), new $_model.GetMessageDetailResponse({}));
  }

  /**
   * Retrieves the details of a specified message.
   * @returns GetMessageDetailResponse
   */
  async getMessageDetail(instanceId: string, topicName: string, messageId: string): Promise<$_model.GetMessageDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getMessageDetailWithOptions(instanceId, topicName, messageId, headers, runtime);
  }

  /**
   * Retrieves the details of a specified topic.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTopicResponse
   */
  async getTopicWithOptions(instanceId: string, topicName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTopicResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTopic",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTopicResponse>(await this.callApi(params, req, runtime), new $_model.GetTopicResponse({}));
  }

  /**
   * Retrieves the details of a specified topic.
   * @returns GetTopicResponse
   */
  async getTopic(instanceId: string, topicName: string): Promise<$_model.GetTopicResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTopicWithOptions(instanceId, topicName, headers, runtime);
  }

  /**
   * Retrieves a specified message trace in a specified topic.
   * 
   * @param request - GetTraceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetTraceResponse
   */
  async getTraceWithOptions(instanceId: string, topicName: string, messageId: string, request: $_model.GetTraceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetTraceResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetTrace",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/traces/${$dara.URL.percentEncode(messageId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetTraceResponse>(await this.callApi(params, req, runtime), new $_model.GetTraceResponse({}));
  }

  /**
   * Retrieves a specified message trace in a specified topic.
   * 
   * @param request - GetTraceRequest
   * @returns GetTraceResponse
   */
  async getTrace(instanceId: string, topicName: string, messageId: string, request: $_model.GetTraceRequest): Promise<$_model.GetTraceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getTraceWithOptions(instanceId, topicName, messageId, request, headers, runtime);
  }

  /**
   * Queries the supported zones.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAvailableZonesResponse
   */
  async listAvailableZonesWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAvailableZonesResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAvailableZones",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/zones`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAvailableZonesResponse>(await this.callApi(params, req, runtime), new $_model.ListAvailableZonesResponse({}));
  }

  /**
   * Queries the supported zones.
   * @returns ListAvailableZonesResponse
   */
  async listAvailableZones(): Promise<$_model.ListAvailableZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAvailableZonesWithOptions(headers, runtime);
  }

  /**
   * Retrieves the connection information for clients in a specified consumer group.
   * 
   * @param request - ListConsumerConnectionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerConnectionsResponse
   */
  async listConsumerConnectionsWithOptions(instanceId: string, consumerGroupId: string, request: $_model.ListConsumerConnectionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerConnectionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.liteTopicName)) {
      query["liteTopicName"] = request.liteTopicName;
    }

    if (!$dara.isNull(request.topicName)) {
      query["topicName"] = request.topicName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerConnections",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/connections`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerConnectionsResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerConnectionsResponse({}));
  }

  /**
   * Retrieves the connection information for clients in a specified consumer group.
   * 
   * @param request - ListConsumerConnectionsRequest
   * @returns ListConsumerConnectionsResponse
   */
  async listConsumerConnections(instanceId: string, consumerGroupId: string, request: $_model.ListConsumerConnectionsRequest): Promise<$_model.ListConsumerConnectionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerConnectionsWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Lists the subscription relationships for a consumer group.
   * 
   * @param request - ListConsumerGroupSubscriptionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerGroupSubscriptionsResponse
   */
  async listConsumerGroupSubscriptionsWithOptions(instanceId: string, consumerGroupId: string, request: $_model.ListConsumerGroupSubscriptionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerGroupSubscriptionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.topicName)) {
      query["topicName"] = request.topicName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListConsumerGroupSubscriptions",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/subscriptions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerGroupSubscriptionsResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerGroupSubscriptionsResponse({}));
  }

  /**
   * Lists the subscription relationships for a consumer group.
   * 
   * @param request - ListConsumerGroupSubscriptionsRequest
   * @returns ListConsumerGroupSubscriptionsResponse
   */
  async listConsumerGroupSubscriptions(instanceId: string, consumerGroupId: string, request: $_model.ListConsumerGroupSubscriptionsRequest): Promise<$_model.ListConsumerGroupSubscriptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerGroupSubscriptionsWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Queries a list of consumer groups for a specified instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into the management link. Do not rely on OpenAPI operations in the core data link for message sending and receiving, because this may introduce risks to the link.</notice>
   * 
   * @param request - ListConsumerGroupsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListConsumerGroupsResponse
   */
  async listConsumerGroupsWithOptions(instanceId: string, request: $_model.ListConsumerGroupsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListConsumerGroupsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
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
      action: "ListConsumerGroups",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListConsumerGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListConsumerGroupsResponse({}));
  }

  /**
   * Queries a list of consumer groups for a specified instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into the management link. Do not rely on OpenAPI operations in the core data link for message sending and receiving, because this may introduce risks to the link.</notice>
   * 
   * @param request - ListConsumerGroupsRequest
   * @returns ListConsumerGroupsResponse
   */
  async listConsumerGroups(instanceId: string, request: $_model.ListConsumerGroupsRequest): Promise<$_model.ListConsumerGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listConsumerGroupsWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Queries the consumer offset synchronization list.
   * 
   * @remarks
   * Before querying, create a global message backup plan and add a topic mapping item to the plan. Then, use the corresponding planId, itemId, and source instance ID to query the consumer offset synchronization checkpoints. To use Global Replicator, ensure that your account is associated with the AliyunServiceRoleForRMQDisasterRecovery service-linked role. The system usually performs automatic creation of this role when you use the related feature for the first time.
   * The complete invoke chain is: Activate EventBridge → CreateDisasterRecoveryPlan (create a backup plan) → AddDisasterRecoveryItem (add a topic mapping item) → ListDisasterRecoveryCheckpoints (query consumer offset synchronization checkpoints). The planId and itemId are obtained from the responses of the first two steps.
   * 
   * @param request - ListDisasterRecoveryCheckpointsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveryCheckpointsResponse
   */
  async listDisasterRecoveryCheckpointsWithOptions(planId: string, itemId: string, request: $_model.ListDisasterRecoveryCheckpointsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveryCheckpointsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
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
      action: "ListDisasterRecoveryCheckpoints",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}/checkpoints`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveryCheckpointsResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveryCheckpointsResponse({}));
  }

  /**
   * Queries the consumer offset synchronization list.
   * 
   * @remarks
   * Before querying, create a global message backup plan and add a topic mapping item to the plan. Then, use the corresponding planId, itemId, and source instance ID to query the consumer offset synchronization checkpoints. To use Global Replicator, ensure that your account is associated with the AliyunServiceRoleForRMQDisasterRecovery service-linked role. The system usually performs automatic creation of this role when you use the related feature for the first time.
   * The complete invoke chain is: Activate EventBridge → CreateDisasterRecoveryPlan (create a backup plan) → AddDisasterRecoveryItem (add a topic mapping item) → ListDisasterRecoveryCheckpoints (query consumer offset synchronization checkpoints). The planId and itemId are obtained from the responses of the first two steps.
   * 
   * @param request - ListDisasterRecoveryCheckpointsRequest
   * @returns ListDisasterRecoveryCheckpointsResponse
   */
  async listDisasterRecoveryCheckpoints(planId: string, itemId: string, request: $_model.ListDisasterRecoveryCheckpointsRequest): Promise<$_model.ListDisasterRecoveryCheckpointsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveryCheckpointsWithOptions(planId, itemId, request, headers, runtime);
  }

  /**
   * Queries the list of backup mapping tasks.
   * 
   * @param request - ListDisasterRecoveryItemsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveryItemsResponse
   */
  async listDisasterRecoveryItemsWithOptions(planId: string, request: $_model.ListDisasterRecoveryItemsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveryItemsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.topicName)) {
      query["topicName"] = request.topicName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDisasterRecoveryItems",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveryItemsResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveryItemsResponse({}));
  }

  /**
   * Queries the list of backup mapping tasks.
   * 
   * @param request - ListDisasterRecoveryItemsRequest
   * @returns ListDisasterRecoveryItemsResponse
   */
  async listDisasterRecoveryItems(planId: string, request: $_model.ListDisasterRecoveryItemsRequest): Promise<$_model.ListDisasterRecoveryItemsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveryItemsWithOptions(planId, request, headers, runtime);
  }

  /**
   * Queries a list of backup plans.
   * 
   * @param request - ListDisasterRecoveryPlansRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDisasterRecoveryPlansResponse
   */
  async listDisasterRecoveryPlansWithOptions(request: $_model.ListDisasterRecoveryPlansRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListDisasterRecoveryPlansResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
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
      action: "ListDisasterRecoveryPlans",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDisasterRecoveryPlansResponse>(await this.callApi(params, req, runtime), new $_model.ListDisasterRecoveryPlansResponse({}));
  }

  /**
   * Queries a list of backup plans.
   * 
   * @param request - ListDisasterRecoveryPlansRequest
   * @returns ListDisasterRecoveryPlansResponse
   */
  async listDisasterRecoveryPlans(request: $_model.ListDisasterRecoveryPlansRequest): Promise<$_model.ListDisasterRecoveryPlansResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listDisasterRecoveryPlansWithOptions(request, headers, runtime);
  }

  /**
   * Retrieves the access accounts for a specified instance.
   * 
   * @param request - ListInstanceAccountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceAccountResponse
   */
  async listInstanceAccountWithOptions(instanceId: string, request: $_model.ListInstanceAccountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceAccountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountStatus)) {
      query["accountStatus"] = request.accountStatus;
    }

    if (!$dara.isNull(request.accountType)) {
      query["accountType"] = request.accountType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.username)) {
      query["username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstanceAccount",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/accounts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceAccountResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceAccountResponse({}));
  }

  /**
   * Retrieves the access accounts for a specified instance.
   * 
   * @param request - ListInstanceAccountRequest
   * @returns ListInstanceAccountResponse
   */
  async listInstanceAccount(instanceId: string, request: $_model.ListInstanceAccountRequest): Promise<$_model.ListInstanceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceAccountWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Queries the access control lists (ACLs) of an instance.
   * 
   * @param request - ListInstanceAclRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceAclResponse
   */
  async listInstanceAclWithOptions(instanceId: string, request: $_model.ListInstanceAclRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceAclResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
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
      action: "ListInstanceAcl",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/acl`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceAclResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceAclResponse({}));
  }

  /**
   * Queries the access control lists (ACLs) of an instance.
   * 
   * @param request - ListInstanceAclRequest
   * @returns ListInstanceAclResponse
   */
  async listInstanceAcl(instanceId: string, request: $_model.ListInstanceAclRequest): Promise<$_model.ListInstanceAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceAclWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Queries the IP address whitelists of an instance.
   * 
   * @param request - ListInstanceIpWhitelistRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstanceIpWhitelistResponse
   */
  async listInstanceIpWhitelistWithOptions(instanceId: string, request: $_model.ListInstanceIpWhitelistRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstanceIpWhitelistResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ipWhitelist)) {
      query["ipWhitelist"] = request.ipWhitelist;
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
      action: "ListInstanceIpWhitelist",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/ip/whitelist`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstanceIpWhitelistResponse>(await this.callApi(params, req, runtime), new $_model.ListInstanceIpWhitelistResponse({}));
  }

  /**
   * Queries the IP address whitelists of an instance.
   * 
   * @param request - ListInstanceIpWhitelistRequest
   * @returns ListInstanceIpWhitelistResponse
   */
  async listInstanceIpWhitelist(instanceId: string, request: $_model.ListInstanceIpWhitelistRequest): Promise<$_model.ListInstanceIpWhitelistResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstanceIpWhitelistWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Queries the list of all ApsaraMQ for RocketMQ message queue (MSMQ) instances in a specified region.
   * 
   * @remarks
   * >Notice: The OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the data link.
   * 
   * @param tmpReq - ListInstancesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListInstancesResponse
   */
  async listInstancesWithOptions(tmpReq: $_model.ListInstancesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.ListInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.seriesCodes)) {
      request.seriesCodesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.seriesCodes, "seriesCodes", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.seriesCodesShrink)) {
      query["seriesCodes"] = request.seriesCodesShrink;
    }

    if (!$dara.isNull(request.storageSecretKey)) {
      query["storageSecretKey"] = request.storageSecretKey;
    }

    if (!$dara.isNull(request.tags)) {
      query["tags"] = request.tags;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListInstances",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListInstancesResponse>(await this.callApi(params, req, runtime), new $_model.ListInstancesResponse({}));
  }

  /**
   * Queries the list of all ApsaraMQ for RocketMQ message queue (MSMQ) instances in a specified region.
   * 
   * @remarks
   * >Notice: The OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the data link.
   * 
   * @param request - ListInstancesRequest
   * @returns ListInstancesResponse
   */
  async listInstances(request: $_model.ListInstancesRequest): Promise<$_model.ListInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listInstancesWithOptions(request, headers, runtime);
  }

  /**
   * Queries a list of messages.
   * 
   * @param request - ListMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMessagesResponse
   */
  async listMessagesWithOptions(instanceId: string, topicName: string, request: $_model.ListMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.liteTopicName)) {
      query["liteTopicName"] = request.liteTopicName;
    }

    if (!$dara.isNull(request.messageId)) {
      query["messageId"] = request.messageId;
    }

    if (!$dara.isNull(request.messageKey)) {
      query["messageKey"] = request.messageKey;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.scrollId)) {
      query["scrollId"] = request.scrollId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMessages",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/messages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListMessagesResponse({}));
  }

  /**
   * Queries a list of messages.
   * 
   * @param request - ListMessagesRequest
   * @returns ListMessagesResponse
   */
  async listMessages(instanceId: string, topicName: string, request: $_model.ListMessagesRequest): Promise<$_model.ListMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMessagesWithOptions(instanceId, topicName, request, headers, runtime);
  }

  /**
   * Queries monitoring metrics.
   * 
   * @param request - ListMetricMetaRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMetricMetaResponse
   */
  async listMetricMetaWithOptions(request: $_model.ListMetricMetaRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMetricMetaResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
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
      action: "ListMetricMeta",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/monitor/metrics/meta`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMetricMetaResponse>(await this.callApi(params, req, runtime), new $_model.ListMetricMetaResponse({}));
  }

  /**
   * Queries monitoring metrics.
   * 
   * @param request - ListMetricMetaRequest
   * @returns ListMetricMetaResponse
   */
  async listMetricMeta(request: $_model.ListMetricMetaRequest): Promise<$_model.ListMetricMetaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMetricMetaWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of migration operations.
   * 
   * @param tmpReq - ListMigrationOperationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMigrationOperationsResponse
   */
  async listMigrationOperationsWithOptions(migrationId: string, stageType: string, tmpReq: $_model.ListMigrationOperationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMigrationOperationsResponse> {
    tmpReq.validate();
    let request = new $_model.ListMigrationOperationsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.businessStatus)) {
      request.businessStatusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.businessStatus, "businessStatus", "simple");
    }

    if (!$dara.isNull(tmpReq.operationStatus)) {
      request.operationStatusShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.operationStatus, "operationStatus", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.businessStatusShrink)) {
      query["businessStatus"] = request.businessStatusShrink;
    }

    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["instanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.operationStatusShrink)) {
      query["operationStatus"] = request.operationStatusShrink;
    }

    if (!$dara.isNull(request.operationType)) {
      query["operationType"] = request.operationType;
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
      action: "ListMigrationOperations",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/migrations/${$dara.URL.percentEncode(migrationId)}/stages/${$dara.URL.percentEncode(stageType)}/operations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMigrationOperationsResponse>(await this.callApi(params, req, runtime), new $_model.ListMigrationOperationsResponse({}));
  }

  /**
   * Queries the list of migration operations.
   * 
   * @param request - ListMigrationOperationsRequest
   * @returns ListMigrationOperationsResponse
   */
  async listMigrationOperations(migrationId: string, stageType: string, request: $_model.ListMigrationOperationsRequest): Promise<$_model.ListMigrationOperationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMigrationOperationsWithOptions(migrationId, stageType, request, headers, runtime);
  }

  /**
   * Queries migration tasks.
   * 
   * @param request - ListMigrationsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMigrationsResponse
   */
  async listMigrationsWithOptions(request: $_model.ListMigrationsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMigrationsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.migrationType)) {
      query["migrationType"] = request.migrationType;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMigrations",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/migrations`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMigrationsResponse>(await this.callApi(params, req, runtime), new $_model.ListMigrationsResponse({}));
  }

  /**
   * Queries migration tasks.
   * 
   * @param request - ListMigrationsRequest
   * @returns ListMigrationsResponse
   */
  async listMigrations(request: $_model.ListMigrationsRequest): Promise<$_model.ListMigrationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMigrationsWithOptions(request, headers, runtime);
  }

  /**
   * Queries the list of regions.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListRegionsResponse
   */
  async listRegionsWithOptions(headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListRegions",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/regions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListRegionsResponse>(await this.callApi(params, req, runtime), new $_model.ListRegionsResponse({}));
  }

  /**
   * Queries the list of regions.
   * @returns ListRegionsResponse
   */
  async listRegions(): Promise<$_model.ListRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listRegionsWithOptions(headers, runtime);
  }

  /**
   * Queries the tags that are added to resources.
   * 
   * @param request - ListTagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      query["resourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/resourceTag/list`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.ListTagResourcesResponse({}));
  }

  /**
   * Queries the tags that are added to resources.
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
   * Queries the subscriptions of a specific topic.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTopicSubscriptionsResponse
   */
  async listTopicSubscriptionsWithOptions(instanceId: string, topicName: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTopicSubscriptionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTopicSubscriptions",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/subscriptions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTopicSubscriptionsResponse>(await this.callApi(params, req, runtime), new $_model.ListTopicSubscriptionsResponse({}));
  }

  /**
   * Queries the subscriptions of a specific topic.
   * @returns ListTopicSubscriptionsResponse
   */
  async listTopicSubscriptions(instanceId: string, topicName: string): Promise<$_model.ListTopicSubscriptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTopicSubscriptionsWithOptions(instanceId, topicName, headers, runtime);
  }

  /**
   * Queries the topics of a specified instance.
   * 
   * @param tmpReq - ListTopicsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTopicsResponse
   */
  async listTopicsWithOptions(instanceId: string, tmpReq: $_model.ListTopicsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTopicsResponse> {
    tmpReq.validate();
    let request = new $_model.ListTopicsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.messageTypes)) {
      request.messageTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.messageTypes, "messageTypes", "simple");
    }

    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.filter)) {
      query["filter"] = request.filter;
    }

    if (!$dara.isNull(request.messageTypesShrink)) {
      query["messageTypes"] = request.messageTypesShrink;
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
      action: "ListTopics",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTopicsResponse>(await this.callApi(params, req, runtime), new $_model.ListTopicsResponse({}));
  }

  /**
   * Queries the topics of a specified instance.
   * 
   * @param request - ListTopicsRequest
   * @returns ListTopicsResponse
   */
  async listTopics(instanceId: string, request: $_model.ListTopicsRequest): Promise<$_model.ListTopicsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTopicsWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Queries a list of message traces for a specified topic.
   * 
   * @param request - ListTracesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTracesResponse
   */
  async listTracesWithOptions(instanceId: string, topicName: string, request: $_model.ListTracesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListTracesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.endTime)) {
      query["endTime"] = request.endTime;
    }

    if (!$dara.isNull(request.liteTopicName)) {
      query["liteTopicName"] = request.liteTopicName;
    }

    if (!$dara.isNull(request.messageId)) {
      query["messageId"] = request.messageId;
    }

    if (!$dara.isNull(request.messageKey)) {
      query["messageKey"] = request.messageKey;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["pageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["pageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.queryType)) {
      query["queryType"] = request.queryType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["startTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTraces",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/traces`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTracesResponse>(await this.callApi(params, req, runtime), new $_model.ListTracesResponse({}));
  }

  /**
   * Queries a list of message traces for a specified topic.
   * 
   * @param request - ListTracesRequest
   * @returns ListTracesResponse
   */
  async listTraces(instanceId: string, topicName: string, request: $_model.ListTracesRequest): Promise<$_model.ListTracesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listTracesWithOptions(instanceId, topicName, request, headers, runtime);
  }

  /**
   * Resets the consumer offset of a consumer group. If you reset a consumer offset, the offset from which a consumer starts to consume messages is changed. If faults occur or wrong messages are consumed during message consumption, you can reset the consumer offset to roll back the consumption to a specific offset for reconsumption. You can also reset the consumer offset to the latest offset and temporarily leave the accumulated messages unhandled.
   * 
   * @param request - ResetConsumeOffsetRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ResetConsumeOffsetResponse
   */
  async resetConsumeOffsetWithOptions(instanceId: string, consumerGroupId: string, topicName: string, request: $_model.ResetConsumeOffsetRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ResetConsumeOffsetResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.resetTime)) {
      body["resetTime"] = request.resetTime;
    }

    if (!$dara.isNull(request.resetType)) {
      body["resetType"] = request.resetType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ResetConsumeOffset",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}/consumeOffsets/${$dara.URL.percentEncode(topicName)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ResetConsumeOffsetResponse>(await this.callApi(params, req, runtime), new $_model.ResetConsumeOffsetResponse({}));
  }

  /**
   * Resets the consumer offset of a consumer group. If you reset a consumer offset, the offset from which a consumer starts to consume messages is changed. If faults occur or wrong messages are consumed during message consumption, you can reset the consumer offset to roll back the consumption to a specific offset for reconsumption. You can also reset the consumer offset to the latest offset and temporarily leave the accumulated messages unhandled.
   * 
   * @param request - ResetConsumeOffsetRequest
   * @returns ResetConsumeOffsetResponse
   */
  async resetConsumeOffset(instanceId: string, consumerGroupId: string, topicName: string, request: $_model.ResetConsumeOffsetRequest): Promise<$_model.ResetConsumeOffsetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.resetConsumeOffsetWithOptions(instanceId, consumerGroupId, topicName, request, headers, runtime);
  }

  /**
   * Starts a topic mapping of a Global Replicator task.
   * 
   * @remarks
   * 启用备份计划中的备份映射任务，开始将源实例的消费进度同步到目标实例。
   * ## 调用前准备
   * 调用前需完成以下步骤，并保证资源状态可用：
   * 1. 开通事件总线 EventBridge。全球消息备份功能依赖 EventBridge，未开通时创建备份计划会返回 EventBridge.NotOpen。
   * 2. 调用 CreateDisasterRecoveryPlan 创建备份计划，从响应中获取 planId。
   * 3. 调用 AddDisasterRecoveryItem 为备份计划添加主题映射任务，从响应中获取 itemId。
   * 4. 备份计划状态不能为 DELETING，映射任务不能为 DELETING；计划不存在返回 DisasterRecoveryPlan.NotFound，映射任务不存在返回 DisasterRecoveryItem.NotFound。
   * 如需确认 planId、itemId，可分别调用 ListDisasterRecoveryPlans、ListDisasterRecoveryItems 查询。
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StartDisasterRecoveryItemResponse
   */
  async startDisasterRecoveryItemWithOptions(planId: string, itemId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StartDisasterRecoveryItemResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StartDisasterRecoveryItem",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}/start`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StartDisasterRecoveryItemResponse>(await this.callApi(params, req, runtime), new $_model.StartDisasterRecoveryItemResponse({}));
  }

  /**
   * Starts a topic mapping of a Global Replicator task.
   * 
   * @remarks
   * 启用备份计划中的备份映射任务，开始将源实例的消费进度同步到目标实例。
   * ## 调用前准备
   * 调用前需完成以下步骤，并保证资源状态可用：
   * 1. 开通事件总线 EventBridge。全球消息备份功能依赖 EventBridge，未开通时创建备份计划会返回 EventBridge.NotOpen。
   * 2. 调用 CreateDisasterRecoveryPlan 创建备份计划，从响应中获取 planId。
   * 3. 调用 AddDisasterRecoveryItem 为备份计划添加主题映射任务，从响应中获取 itemId。
   * 4. 备份计划状态不能为 DELETING，映射任务不能为 DELETING；计划不存在返回 DisasterRecoveryPlan.NotFound，映射任务不存在返回 DisasterRecoveryItem.NotFound。
   * 如需确认 planId、itemId，可分别调用 ListDisasterRecoveryPlans、ListDisasterRecoveryItems 查询。
   * @returns StartDisasterRecoveryItemResponse
   */
  async startDisasterRecoveryItem(planId: string, itemId: string): Promise<$_model.StartDisasterRecoveryItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.startDisasterRecoveryItemWithOptions(planId, itemId, headers, runtime);
  }

  /**
   * Stops a topic mapping of a Global Replicator task.
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns StopDisasterRecoveryItemResponse
   */
  async stopDisasterRecoveryItemWithOptions(planId: string, itemId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.StopDisasterRecoveryItemResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "StopDisasterRecoveryItem",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}/stop`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.StopDisasterRecoveryItemResponse>(await this.callApi(params, req, runtime), new $_model.StopDisasterRecoveryItemResponse({}));
  }

  /**
   * Stops a topic mapping of a Global Replicator task.
   * @returns StopDisasterRecoveryItemResponse
   */
  async stopDisasterRecoveryItem(planId: string, itemId: string): Promise<$_model.StopDisasterRecoveryItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.stopDisasterRecoveryItemWithOptions(planId, itemId, headers, runtime);
  }

  /**
   * Synchronize Disaster Recovery Plan Consumption Progress
   * 
   * @remarks
   * 将指定消费进度检查点同步到目标实例。
   * ## 调用前准备
   * 调用前需完成以下链路，并保证相关资源未被删除：
   * 1. 开通事件总线 EventBridge。全球消息备份功能依赖 EventBridge，未开通时创建备份计划会返回 EventBridge.NotOpen。
   * 2. 调用 CreateDisasterRecoveryPlan 创建备份计划，获取 planId。
   * 3. 调用 AddDisasterRecoveryItem 添加主题映射项，获取 itemId。
   * 4. 调用 ListDisasterRecoveryCheckpoints 查询消费进度，获取 checkpointId。
   * 备份计划不存在返回 DisasterRecoveryPlan.NotFound，计划处于删除中返回 DisasterRecoveryPlanStatus.Error，映射任务不存在返回 DisasterRecoveryItem.NotFound，消费进度不存在返回 DisasterRecoveryCheckpoint.NotFound。同步依赖备份计划关联的 EventBridge 事件流，事件流尚未创建完成时返回 DisasterRecoveryEventBridge.Creating。
   * 
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SyncDisasterRecoveryCheckpointResponse
   */
  async syncDisasterRecoveryCheckpointWithOptions(planId: string, itemId: string, checkpointId: string, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.SyncDisasterRecoveryCheckpointResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "SyncDisasterRecoveryCheckpoint",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}/checkpoints/${$dara.URL.percentEncode(checkpointId)}`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.SyncDisasterRecoveryCheckpointResponse>(await this.callApi(params, req, runtime), new $_model.SyncDisasterRecoveryCheckpointResponse({}));
  }

  /**
   * Synchronize Disaster Recovery Plan Consumption Progress
   * 
   * @remarks
   * 将指定消费进度检查点同步到目标实例。
   * ## 调用前准备
   * 调用前需完成以下链路，并保证相关资源未被删除：
   * 1. 开通事件总线 EventBridge。全球消息备份功能依赖 EventBridge，未开通时创建备份计划会返回 EventBridge.NotOpen。
   * 2. 调用 CreateDisasterRecoveryPlan 创建备份计划，获取 planId。
   * 3. 调用 AddDisasterRecoveryItem 添加主题映射项，获取 itemId。
   * 4. 调用 ListDisasterRecoveryCheckpoints 查询消费进度，获取 checkpointId。
   * 备份计划不存在返回 DisasterRecoveryPlan.NotFound，计划处于删除中返回 DisasterRecoveryPlanStatus.Error，映射任务不存在返回 DisasterRecoveryItem.NotFound，消费进度不存在返回 DisasterRecoveryCheckpoint.NotFound。同步依赖备份计划关联的 EventBridge 事件流，事件流尚未创建完成时返回 DisasterRecoveryEventBridge.Creating。
   * @returns SyncDisasterRecoveryCheckpointResponse
   */
  async syncDisasterRecoveryCheckpoint(planId: string, itemId: string, checkpointId: string): Promise<$_model.SyncDisasterRecoveryCheckpointResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.syncDisasterRecoveryCheckpointWithOptions(planId, itemId, checkpointId, headers, runtime);
  }

  /**
   * Creates resource tags.
   * 
   * @param request - TagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tag)) {
      query["tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/resourceTag/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagResourcesResponse>(await this.callApi(params, req, runtime), new $_model.TagResourcesResponse({}));
  }

  /**
   * Creates resource tags.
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
   * Removes tags from resources.
   * 
   * @param request - UntagResourcesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UntagResourcesResponse
   */
  async untagResourcesWithOptions(request: $_model.UntagResourcesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UntagResourcesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.all)) {
      query["all"] = request.all;
    }

    if (!$dara.isNull(request.regionId)) {
      query["regionId"] = request.regionId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["resourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["resourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["tagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/resourceTag/delete`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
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
    let headers : {[key: string ]: string} = { };
    return await this.untagResourcesWithOptions(request, headers, runtime);
  }

  /**
   * Updates the basic information and consumption retry policy of a consumer group.
   * 
   * @remarks
   * >Notice: The OpenAPI provided by Alibaba Cloud is a management and control API used to manage and query resources of Alibaba Cloud services. It is recommended only for integration in management and control links. Do not use OpenAPI in the core data link for sending and receiving messages. Otherwise, risks may occur on the data link.
   * 
   * @param request - UpdateConsumerGroupRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateConsumerGroupResponse
   */
  async updateConsumerGroupWithOptions(instanceId: string, consumerGroupId: string, request: $_model.UpdateConsumerGroupRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateConsumerGroupResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.consumeRetryPolicy)) {
      body["consumeRetryPolicy"] = request.consumeRetryPolicy;
    }

    if (!$dara.isNull(request.deliveryOrderType)) {
      body["deliveryOrderType"] = request.deliveryOrderType;
    }

    if (!$dara.isNull(request.maxReceiveTps)) {
      body["maxReceiveTps"] = request.maxReceiveTps;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateConsumerGroup",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/consumerGroups/${$dara.URL.percentEncode(consumerGroupId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateConsumerGroupResponse>(await this.callApi(params, req, runtime), new $_model.UpdateConsumerGroupResponse({}));
  }

  /**
   * Updates the basic information and consumption retry policy of a consumer group.
   * 
   * @remarks
   * >Notice: The OpenAPI provided by Alibaba Cloud is a management and control API used to manage and query resources of Alibaba Cloud services. It is recommended only for integration in management and control links. Do not use OpenAPI in the core data link for sending and receiving messages. Otherwise, risks may occur on the data link.
   * 
   * @param request - UpdateConsumerGroupRequest
   * @returns UpdateConsumerGroupResponse
   */
  async updateConsumerGroup(instanceId: string, consumerGroupId: string, request: $_model.UpdateConsumerGroupRequest): Promise<$_model.UpdateConsumerGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateConsumerGroupWithOptions(instanceId, consumerGroupId, request, headers, runtime);
  }

  /**
   * Updates a topic mapping in a global message backup plan.
   * 
   * @remarks
   * 更新备份计划中的备份映射任务（例如主题映射列表）。
   * 
   * @param request - UpdateDisasterRecoveryItemRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDisasterRecoveryItemResponse
   */
  async updateDisasterRecoveryItemWithOptions(planId: string, itemId: string, request: $_model.UpdateDisasterRecoveryItemRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDisasterRecoveryItemResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.topics)) {
      body["topics"] = request.topics;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDisasterRecoveryItem",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}/items/${$dara.URL.percentEncode(itemId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDisasterRecoveryItemResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDisasterRecoveryItemResponse({}));
  }

  /**
   * Updates a topic mapping in a global message backup plan.
   * 
   * @remarks
   * 更新备份计划中的备份映射任务（例如主题映射列表）。
   * 
   * @param request - UpdateDisasterRecoveryItemRequest
   * @returns UpdateDisasterRecoveryItemResponse
   */
  async updateDisasterRecoveryItem(planId: string, itemId: string, request: $_model.UpdateDisasterRecoveryItemRequest): Promise<$_model.UpdateDisasterRecoveryItemResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDisasterRecoveryItemWithOptions(planId, itemId, request, headers, runtime);
  }

  /**
   * Modifies a global message backup plan.
   * 
   * @param request - UpdateDisasterRecoveryPlanRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateDisasterRecoveryPlanResponse
   */
  async updateDisasterRecoveryPlanWithOptions(planId: string, request: $_model.UpdateDisasterRecoveryPlanRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateDisasterRecoveryPlanResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoSyncCheckpoint)) {
      body["autoSyncCheckpoint"] = request.autoSyncCheckpoint;
    }

    if (!$dara.isNull(request.instances)) {
      body["instances"] = request.instances;
    }

    if (!$dara.isNull(request.planDesc)) {
      body["planDesc"] = request.planDesc;
    }

    if (!$dara.isNull(request.planName)) {
      body["planName"] = request.planName;
    }

    if (!$dara.isNull(request.planType)) {
      body["planType"] = request.planType;
    }

    if (!$dara.isNull(request.syncCheckpointEnabled)) {
      body["syncCheckpointEnabled"] = request.syncCheckpointEnabled;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateDisasterRecoveryPlan",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/disaster_recovery/${$dara.URL.percentEncode(planId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateDisasterRecoveryPlanResponse>(await this.callApi(params, req, runtime), new $_model.UpdateDisasterRecoveryPlanResponse({}));
  }

  /**
   * Modifies a global message backup plan.
   * 
   * @param request - UpdateDisasterRecoveryPlanRequest
   * @returns UpdateDisasterRecoveryPlanResponse
   */
  async updateDisasterRecoveryPlan(planId: string, request: $_model.UpdateDisasterRecoveryPlanRequest): Promise<$_model.UpdateDisasterRecoveryPlanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateDisasterRecoveryPlanWithOptions(planId, request, headers, runtime);
  }

  /**
   * Updates the basic information and specification configurations of an ApsaraMQ for RocketMQ instance.
   * 
   * @remarks
   * >Notice: The OpenAPI provided by Alibaba Cloud is a management and control API used to manage and query resources of Alibaba Cloud services. It is recommended only for integration in management and control paths. Do not use OpenAPI in the core data link for sending and receiving messages. Otherwise, risks may occur on the link.
   * 
   * @param request - UpdateInstanceRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateInstanceResponse
   */
  async updateInstanceWithOptions(instanceId: string, request: $_model.UpdateInstanceRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.aclInfo)) {
      body["aclInfo"] = request.aclInfo;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["instanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.networkInfo)) {
      body["networkInfo"] = request.networkInfo;
    }

    if (!$dara.isNull(request.productInfo)) {
      body["productInfo"] = request.productInfo;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateInstance",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.UpdateInstanceResponse({}));
  }

  /**
   * Updates the basic information and specification configurations of an ApsaraMQ for RocketMQ instance.
   * 
   * @remarks
   * >Notice: The OpenAPI provided by Alibaba Cloud is a management and control API used to manage and query resources of Alibaba Cloud services. It is recommended only for integration in management and control paths. Do not use OpenAPI in the core data link for sending and receiving messages. Otherwise, risks may occur on the link.
   * 
   * @param request - UpdateInstanceRequest
   * @returns UpdateInstanceResponse
   */
  async updateInstance(instanceId: string, request: $_model.UpdateInstanceRequest): Promise<$_model.UpdateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateInstanceWithOptions(instanceId, request, headers, runtime);
  }

  /**
   * Updates the information of a specified account under a specified instance.
   * 
   * @param request - UpdateInstanceAccountRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateInstanceAccountResponse
   */
  async updateInstanceAccountWithOptions(instanceId: string, username: string, request: $_model.UpdateInstanceAccountRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateInstanceAccountResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.accountStatus)) {
      query["accountStatus"] = request.accountStatus;
    }

    if (!$dara.isNull(request.password)) {
      query["password"] = request.password;
    }

    if (!$dara.isNull(request.remark)) {
      query["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateInstanceAccount",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/accounts/${$dara.URL.percentEncode(username)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateInstanceAccountResponse>(await this.callApi(params, req, runtime), new $_model.UpdateInstanceAccountResponse({}));
  }

  /**
   * Updates the information of a specified account under a specified instance.
   * 
   * @param request - UpdateInstanceAccountRequest
   * @returns UpdateInstanceAccountResponse
   */
  async updateInstanceAccount(instanceId: string, username: string, request: $_model.UpdateInstanceAccountRequest): Promise<$_model.UpdateInstanceAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateInstanceAccountWithOptions(instanceId, username, request, headers, runtime);
  }

  /**
   * Updates the permissions on the resources of a specific instance for a specific user.
   * 
   * @param request - UpdateInstanceAclRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateInstanceAclResponse
   */
  async updateInstanceAclWithOptions(instanceId: string, username: string, request: $_model.UpdateInstanceAclRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateInstanceAclResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.actions)) {
      body["actions"] = request.actions;
    }

    if (!$dara.isNull(request.decision)) {
      body["decision"] = request.decision;
    }

    if (!$dara.isNull(request.ipWhitelists)) {
      body["ipWhitelists"] = request.ipWhitelists;
    }

    if (!$dara.isNull(request.resourceName)) {
      body["resourceName"] = request.resourceName;
    }

    if (!$dara.isNull(request.resourceType)) {
      body["resourceType"] = request.resourceType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateInstanceAcl",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/acl/account/${$dara.URL.percentEncode(username)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateInstanceAclResponse>(await this.callApi(params, req, runtime), new $_model.UpdateInstanceAclResponse({}));
  }

  /**
   * Updates the permissions on the resources of a specific instance for a specific user.
   * 
   * @param request - UpdateInstanceAclRequest
   * @returns UpdateInstanceAclResponse
   */
  async updateInstanceAcl(instanceId: string, username: string, request: $_model.UpdateInstanceAclRequest): Promise<$_model.UpdateInstanceAclResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateInstanceAclWithOptions(instanceId, username, request, headers, runtime);
  }

  /**
   * Updates the remarks for a topic.
   * 
   * @param request - UpdateTopicRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTopicResponse
   */
  async updateTopicWithOptions(instanceId: string, topicName: string, request: $_model.UpdateTopicRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTopicResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.liteTopicExpiration)) {
      body["liteTopicExpiration"] = request.liteTopicExpiration;
    }

    if (!$dara.isNull(request.maxSendTps)) {
      body["maxSendTps"] = request.maxSendTps;
    }

    if (!$dara.isNull(request.remark)) {
      body["remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTopic",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTopicResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTopicResponse({}));
  }

  /**
   * Updates the remarks for a topic.
   * 
   * @param request - UpdateTopicRequest
   * @returns UpdateTopicResponse
   */
  async updateTopic(instanceId: string, topicName: string, request: $_model.UpdateTopicRequest): Promise<$_model.UpdateTopicResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateTopicWithOptions(instanceId, topicName, request, headers, runtime);
  }

  /**
   * Verifies the consumption status of a message in a specific topic on a specific instance.
   * 
   * @remarks
   * 验证指定实例下、指定主题中的一条消息是否已被指定的消费者分组消费。
   * ## 调用前准备
   * 本接口是运行时消费验证接口，依赖实际在线的消费者客户端，不能脱离客户端单独查询。调用前通常需要确认：
   * - 消费者分组 consumerGroupId 下存在在线消费者客户端：可调用 ListConsumerConnections 查询，通常要求返回的 connections 列表不为空。
   * - messageId 对应的消息通常已由该消费者分组消费；消息未被消费或与消费者分组不匹配时，验证可能无法成功。
   * - clientId 建议取自接收验证结果的在线客户端，可通过 ListConsumerConnections 返回的 connections[].clientId 查询。
   * 消费者不在线或消息未被消费时，本接口可能无法返回预期的消费验证结果。
   * 
   * @param request - VerifyConsumeMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifyConsumeMessageResponse
   */
  async verifyConsumeMessageWithOptions(instanceId: string, topicName: string, messageId: string, request: $_model.VerifyConsumeMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifyConsumeMessageResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clientId)) {
      query["clientId"] = request.clientId;
    }

    if (!$dara.isNull(request.consumerGroupId)) {
      query["consumerGroupId"] = request.consumerGroupId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifyConsumeMessage",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/messages/${$dara.URL.percentEncode(messageId)}/action/verifyConsume`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifyConsumeMessageResponse>(await this.callApi(params, req, runtime), new $_model.VerifyConsumeMessageResponse({}));
  }

  /**
   * Verifies the consumption status of a message in a specific topic on a specific instance.
   * 
   * @remarks
   * 验证指定实例下、指定主题中的一条消息是否已被指定的消费者分组消费。
   * ## 调用前准备
   * 本接口是运行时消费验证接口，依赖实际在线的消费者客户端，不能脱离客户端单独查询。调用前通常需要确认：
   * - 消费者分组 consumerGroupId 下存在在线消费者客户端：可调用 ListConsumerConnections 查询，通常要求返回的 connections 列表不为空。
   * - messageId 对应的消息通常已由该消费者分组消费；消息未被消费或与消费者分组不匹配时，验证可能无法成功。
   * - clientId 建议取自接收验证结果的在线客户端，可通过 ListConsumerConnections 返回的 connections[].clientId 查询。
   * 消费者不在线或消息未被消费时，本接口可能无法返回预期的消费验证结果。
   * 
   * @param request - VerifyConsumeMessageRequest
   * @returns VerifyConsumeMessageResponse
   */
  async verifyConsumeMessage(instanceId: string, topicName: string, messageId: string, request: $_model.VerifyConsumeMessageRequest): Promise<$_model.VerifyConsumeMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifyConsumeMessageWithOptions(instanceId, topicName, messageId, request, headers, runtime);
  }

  /**
   * Tests whether messages can be sent to a specified topic in an instance.
   * 
   * @param request - VerifySendMessageRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns VerifySendMessageResponse
   */
  async verifySendMessageWithOptions(instanceId: string, topicName: string, request: $_model.VerifySendMessageRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.VerifySendMessageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deliveryTimeStamp)) {
      body["deliveryTimeStamp"] = request.deliveryTimeStamp;
    }

    if (!$dara.isNull(request.liteTopicName)) {
      body["liteTopicName"] = request.liteTopicName;
    }

    if (!$dara.isNull(request.message)) {
      body["message"] = request.message;
    }

    if (!$dara.isNull(request.messageGroup)) {
      body["messageGroup"] = request.messageGroup;
    }

    if (!$dara.isNull(request.messageKey)) {
      body["messageKey"] = request.messageKey;
    }

    if (!$dara.isNull(request.messageTag)) {
      body["messageTag"] = request.messageTag;
    }

    if (!$dara.isNull(request.userProperties)) {
      body["userProperties"] = request.userProperties;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "VerifySendMessage",
      version: "2022-08-01",
      protocol: "HTTPS",
      pathname: `/instances/${$dara.URL.percentEncode(instanceId)}/topics/${$dara.URL.percentEncode(topicName)}/messages`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.VerifySendMessageResponse>(await this.callApi(params, req, runtime), new $_model.VerifySendMessageResponse({}));
  }

  /**
   * Tests whether messages can be sent to a specified topic in an instance.
   * 
   * @param request - VerifySendMessageRequest
   * @returns VerifySendMessageResponse
   */
  async verifySendMessage(instanceId: string, topicName: string, request: $_model.VerifySendMessageRequest): Promise<$_model.VerifySendMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.verifySendMessageWithOptions(instanceId, topicName, request, headers, runtime);
  }

}
