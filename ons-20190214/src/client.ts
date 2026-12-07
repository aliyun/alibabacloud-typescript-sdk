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
    this._productId = "Ons";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'ap-northeast-2-pop': "ons.ap-northeast-1.aliyuncs.com",
      'cn-beijing-finance-1': "ons.aliyuncs.com",
      'cn-beijing-finance-pop': "ons.aliyuncs.com",
      'cn-beijing-gov-1': "ons.aliyuncs.com",
      'cn-beijing-nu16-b01': "ons.aliyuncs.com",
      'cn-edge-1': "ons.aliyuncs.com",
      'cn-fujian': "ons.aliyuncs.com",
      'cn-haidian-cm12-c01': "ons.aliyuncs.com",
      'cn-hangzhou-bj-b01': "ons.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "ons.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "ons.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "ons.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "ons.aliyuncs.com",
      'cn-hangzhou-test-306': "ons.aliyuncs.com",
      'cn-hongkong-finance-pop': "ons.aliyuncs.com",
      'cn-qingdao-nebula': "ons.aliyuncs.com",
      'cn-shanghai-et15-b01': "ons.aliyuncs.com",
      'cn-shanghai-et2-b01': "ons.aliyuncs.com",
      'cn-shanghai-inner': "ons.aliyuncs.com",
      'cn-shanghai-internal-test-1': "ons.aliyuncs.com",
      'cn-shenzhen-inner': "ons.aliyuncs.com",
      'cn-shenzhen-st4-d01': "ons.aliyuncs.com",
      'cn-shenzhen-su18-b01': "ons.aliyuncs.com",
      'cn-wuhan': "ons.aliyuncs.com",
      'cn-yushanfang': "ons.aliyuncs.com",
      'cn-zhangbei-na61-b01': "ons.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "ons.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "ons.aliyuncs.com",
      'eu-west-1-oxs': "ons.ap-northeast-1.aliyuncs.com",
      'rus-west-1-pop': "ons.ap-northeast-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("ons", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Queries the tags bound to resources.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management and control links. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur in the links.</notice>
   * When you call the **ListTagResources** operation, you must specify at least one of the tag key **Tag.N.Key** and the resource ID **ResourceId.N**. You can query all tags of a resource, or query tag values and the resources bound to the tags based on a specified tag key.
   * - If you specify the tag key **Tag.N.Key**, you can query the tag value **Tag.N.Value** and the resource ID **ResourceId.N** bound to the tag.
   * - If you specify the resource ID **ResourceId.N**, you can query all tag information of the specified resource, including the tag key **Tag.N.Key** and the tag value **Tag.N.Value**.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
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
      version: "2019-02-14",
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
   * Queries the tags bound to resources.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management and control links. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur in the links.</notice>
   * When you call the **ListTagResources** operation, you must specify at least one of the tag key **Tag.N.Key** and the resource ID **ResourceId.N**. You can query all tags of a resource, or query tag values and the resources bound to the tags based on a specified tag key.
   * - If you specify the tag key **Tag.N.Key**, you can query the tag value **Tag.N.Value** and the resource ID **ResourceId.N** bound to the tag.
   * - If you specify the resource ID **ResourceId.N**, you can query all tag information of the specified resource, including the tag key **Tag.N.Key** and the tag value **Tag.N.Value**.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Queries the message consumption backlog of a specified group ID, including the current number of backlogged messages and the consumption delay time.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management and control links. Do not rely on OpenAPI operations in the core data links for message sending and receiving. Otherwise, risks may occur in the links. You can query the message consumption backlog when you need to monitor the consumption progress of a group ID in a production environment. This helps you roughly estimate the message consumption and delay. You can query the message consumption backlog of all topics to which the group ID subscribes, as well as the message consumption backlog of each topic.
   * 
   * @param request - OnsConsumerAccumulateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsConsumerAccumulateResponse
   */
  async onsConsumerAccumulateWithOptions(request: $_model.OnsConsumerAccumulateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsConsumerAccumulateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.detail)) {
      query["Detail"] = request.detail;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsConsumerAccumulate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsConsumerAccumulateResponse>(await this.callApi(params, req, runtime), new $_model.OnsConsumerAccumulateResponse({}));
  }

  /**
   * Queries the message consumption backlog of a specified group ID, including the current number of backlogged messages and the consumption delay time.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management and control links. Do not rely on OpenAPI operations in the core data links for message sending and receiving. Otherwise, risks may occur in the links. You can query the message consumption backlog when you need to monitor the consumption progress of a group ID in a production environment. This helps you roughly estimate the message consumption and delay. You can query the message consumption backlog of all topics to which the group ID subscribes, as well as the message consumption backlog of each topic.
   * 
   * @param request - OnsConsumerAccumulateRequest
   * @returns OnsConsumerAccumulateResponse
   */
  async onsConsumerAccumulate(request: $_model.OnsConsumerAccumulateRequest): Promise<$_model.OnsConsumerAccumulateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsConsumerAccumulateWithOptions(request, runtime);
  }

  /**
   * Queries the connection status of current clients under a specified group ID.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI operations are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management links. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.
   * This operation is typically used to obtain the connection information of clients under a specified group ID when consumption exceptions occur. You can view the consumer status to preliminarily diagnose the cause.
   * 
   * @param request - OnsConsumerGetConnectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsConsumerGetConnectionResponse
   */
  async onsConsumerGetConnectionWithOptions(request: $_model.OnsConsumerGetConnectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsConsumerGetConnectionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsConsumerGetConnection",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsConsumerGetConnectionResponse>(await this.callApi(params, req, runtime), new $_model.OnsConsumerGetConnectionResponse({}));
  }

  /**
   * Queries the connection status of current clients under a specified group ID.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI operations are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management links. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.
   * This operation is typically used to obtain the connection information of clients under a specified group ID when consumption exceptions occur. You can view the consumer status to preliminarily diagnose the cause.
   * 
   * @param request - OnsConsumerGetConnectionRequest
   * @returns OnsConsumerGetConnectionResponse
   */
  async onsConsumerGetConnection(request: $_model.OnsConsumerGetConnectionRequest): Promise<$_model.OnsConsumerGetConnectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsConsumerGetConnectionWithOptions(request, runtime);
  }

  /**
   * Resets the consumption offset of a specified group ID to a specified timestamp.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI operations are management APIs used to manage and query resources of Alibaba Cloud services. We recommend that you integrate them only into management workflows. Do not rely on OpenAPI operations in core data workflows for message sending and receiving. Otherwise, risks may occur in the workflows.</notice>
   * This operation is typically used to clear accumulated messages or trace back consumption. The following two clearing methods are available:
   * - Clear all messages.
   * - Reset the consumption offset to a specified time.
   * 
   * @param request - OnsConsumerResetOffsetRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsConsumerResetOffsetResponse
   */
  async onsConsumerResetOffsetWithOptions(request: $_model.OnsConsumerResetOffsetRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsConsumerResetOffsetResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.resetTimestamp)) {
      query["ResetTimestamp"] = request.resetTimestamp;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsConsumerResetOffset",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsConsumerResetOffsetResponse>(await this.callApi(params, req, runtime), new $_model.OnsConsumerResetOffsetResponse({}));
  }

  /**
   * Resets the consumption offset of a specified group ID to a specified timestamp.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI operations are management APIs used to manage and query resources of Alibaba Cloud services. We recommend that you integrate them only into management workflows. Do not rely on OpenAPI operations in core data workflows for message sending and receiving. Otherwise, risks may occur in the workflows.</notice>
   * This operation is typically used to clear accumulated messages or trace back consumption. The following two clearing methods are available:
   * - Clear all messages.
   * - Reset the consumption offset to a specified time.
   * 
   * @param request - OnsConsumerResetOffsetRequest
   * @returns OnsConsumerResetOffsetResponse
   */
  async onsConsumerResetOffset(request: $_model.OnsConsumerResetOffsetRequest): Promise<$_model.OnsConsumerResetOffsetResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsConsumerResetOffsetWithOptions(request, runtime);
  }

  /**
   * Queries the detailed status data of a specified group ID, including subscription consistency check, consumption TPS statistics, load balancing status, and consumer connections.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management and control links. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur in the links.</notice>
   * - This operation is typically used to troubleshoot consumption exceptions after a rough check of message accumulation and client online status. You can use the returned results to check whether the subscription relationships of the specified group ID are consistent, whether load balancing is normal, and obtain the Jstack information of online clients.
   * - This operation calls a large number of backend API operations to aggregate data. Therefore, the query speed is slow. Do not call this operation frequently.
   * 
   * @param request - OnsConsumerStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsConsumerStatusResponse
   */
  async onsConsumerStatusWithOptions(request: $_model.OnsConsumerStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsConsumerStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.detail)) {
      query["Detail"] = request.detail;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.needJstack)) {
      query["NeedJstack"] = request.needJstack;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsConsumerStatus",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsConsumerStatusResponse>(await this.callApi(params, req, runtime), new $_model.OnsConsumerStatusResponse({}));
  }

  /**
   * Queries the detailed status data of a specified group ID, including subscription consistency check, consumption TPS statistics, load balancing status, and consumer connections.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management and control links. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur in the links.</notice>
   * - This operation is typically used to troubleshoot consumption exceptions after a rough check of message accumulation and client online status. You can use the returned results to check whether the subscription relationships of the specified group ID are consistent, whether load balancing is normal, and obtain the Jstack information of online clients.
   * - This operation calls a large number of backend API operations to aggregate data. Therefore, the query speed is slow. Do not call this operation frequently.
   * 
   * @param request - OnsConsumerStatusRequest
   * @returns OnsConsumerStatusResponse
   */
  async onsConsumerStatus(request: $_model.OnsConsumerStatusRequest): Promise<$_model.OnsConsumerStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsConsumerStatusWithOptions(request, runtime);
  }

  /**
   * Queries the resettable time range of a topic, which is the production time of the earliest and latest messages stored in the topic.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI operations are management and control APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into management and control workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * You can call this operation to query the time when the earliest and latest messages of a topic are stored on the current server, and the time when the consumer last consumed messages. This operation is generally used to display an overview of the consumption progress and is used together with the **OnsConsumerAccumulate** operation.
   * 
   * @param request - OnsConsumerTimeSpanRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsConsumerTimeSpanResponse
   */
  async onsConsumerTimeSpanWithOptions(request: $_model.OnsConsumerTimeSpanRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsConsumerTimeSpanResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsConsumerTimeSpan",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsConsumerTimeSpanResponse>(await this.callApi(params, req, runtime), new $_model.OnsConsumerTimeSpanResponse({}));
  }

  /**
   * Queries the resettable time range of a topic, which is the production time of the earliest and latest messages stored in the topic.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI operations are management and control APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into management and control workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * You can call this operation to query the time when the earliest and latest messages of a topic are stored on the current server, and the time when the consumer last consumed messages. This operation is generally used to display an overview of the consumption progress and is used together with the **OnsConsumerAccumulate** operation.
   * 
   * @param request - OnsConsumerTimeSpanRequest
   * @returns OnsConsumerTimeSpanResponse
   */
  async onsConsumerTimeSpan(request: $_model.OnsConsumerTimeSpanRequest): Promise<$_model.OnsConsumerTimeSpanResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsConsumerTimeSpanWithOptions(request, runtime);
  }

  /**
   * Queries a specified dead-letter message by message ID, including the storage time, message body, key, and tag.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into the management link. Do not rely on OpenAPI operations in the core data link for sending and receiving messages. Otherwise, risks may occur in the link.
   * Querying a dead-letter message by message ID is an exact query. You can obtain the message ID required for the query from the SendResult returned after a message is successfully sent, or from a batch query operation. The queried information includes property fields of the dead-letter message, such as the storage time, message body, key, and tag.
   * 
   * @param request - OnsDLQMessageGetByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsDLQMessageGetByIdResponse
   */
  async onsDLQMessageGetByIdWithOptions(request: $_model.OnsDLQMessageGetByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsDLQMessageGetByIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgId)) {
      query["MsgId"] = request.msgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsDLQMessageGetById",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsDLQMessageGetByIdResponse>(await this.callApi(params, req, runtime), new $_model.OnsDLQMessageGetByIdResponse({}));
  }

  /**
   * Queries a specified dead-letter message by message ID, including the storage time, message body, key, and tag.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into the management link. Do not rely on OpenAPI operations in the core data link for sending and receiving messages. Otherwise, risks may occur in the link.
   * Querying a dead-letter message by message ID is an exact query. You can obtain the message ID required for the query from the SendResult returned after a message is successfully sent, or from a batch query operation. The queried information includes property fields of the dead-letter message, such as the storage time, message body, key, and tag.
   * 
   * @param request - OnsDLQMessageGetByIdRequest
   * @returns OnsDLQMessageGetByIdResponse
   */
  async onsDLQMessageGetById(request: $_model.OnsDLQMessageGetByIdRequest): Promise<$_model.OnsDLQMessageGetByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsDLQMessageGetByIdWithOptions(request, runtime);
  }

  /**
   * Queries all dead-letter messages that exist in memory within a specified consumer group during a specified time period by using paging.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * - Querying dead-letter messages by consumer group ID is a range query. Paged query results are displayed to the caller in a paginated manner. This method is applicable only to scenarios where no message ID is specified as a search condition.
   * - When you query dead-letter messages by consumer group ID, minimize paged query time range. Otherwise, too many messages may be matched, which makes troubleshooting difficult. The call procedure is as follows:
   *     1. Specify the consumer group ID, start time, end time, and number of messages per page to perform a paginated query. If messages exist, the messages on the first page, total number of pages, and query task ID are returned by default.
   *     2. Use paged query task ID returned in the result to retrieve subsequent messages. When you retrieve subsequent messages, specify paged query task ID and the current page number. The start time, end time, and number of messages per page that you specify do not take effect. The parameter values specified in the first query are used by default.
   * 
   * @param request - OnsDLQMessagePageQueryByGroupIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsDLQMessagePageQueryByGroupIdResponse
   */
  async onsDLQMessagePageQueryByGroupIdWithOptions(request: $_model.OnsDLQMessagePageQueryByGroupIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsDLQMessagePageQueryByGroupIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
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
      action: "OnsDLQMessagePageQueryByGroupId",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsDLQMessagePageQueryByGroupIdResponse>(await this.callApi(params, req, runtime), new $_model.OnsDLQMessagePageQueryByGroupIdResponse({}));
  }

  /**
   * Queries all dead-letter messages that exist in memory within a specified consumer group during a specified time period by using paging.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.
   * - Querying dead-letter messages by consumer group ID is a range query. Paged query results are displayed to the caller in a paginated manner. This method is applicable only to scenarios where no message ID is specified as a search condition.
   * - When you query dead-letter messages by consumer group ID, minimize paged query time range. Otherwise, too many messages may be matched, which makes troubleshooting difficult. The call procedure is as follows:
   *     1. Specify the consumer group ID, start time, end time, and number of messages per page to perform a paginated query. If messages exist, the messages on the first page, total number of pages, and query task ID are returned by default.
   *     2. Use paged query task ID returned in the result to retrieve subsequent messages. When you retrieve subsequent messages, specify paged query task ID and the current page number. The start time, end time, and number of messages per page that you specify do not take effect. The parameter values specified in the first query are used by default.
   * 
   * @param request - OnsDLQMessagePageQueryByGroupIdRequest
   * @returns OnsDLQMessagePageQueryByGroupIdResponse
   */
  async onsDLQMessagePageQueryByGroupId(request: $_model.OnsDLQMessagePageQueryByGroupIdRequest): Promise<$_model.OnsDLQMessagePageQueryByGroupIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsDLQMessagePageQueryByGroupIdWithOptions(request, runtime);
  }

  /**
   * Resends a dead-letter message with a specified message ID so that the message can be consumed again by a consumer.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management workflows. Do not rely on OpenAPI operations in core data flows for message sending and receiving. Otherwise, risks may occur in the flows.
   * - A dead-letter message has reached the maximum retry limit. If the message fails to be consumed again after it is resent, the number of messages with the same message ID in the dead-letter queue will increase by one. You can view the result on the query page of the dead-letter queue in the console or through a management API operation. You can determine the number of consecutive consumption failures after resending based on the number of occurrences of messages with the same message ID.
   * - A dead-letter message is a message that still fails to be consumed even after retries. This usually indicates that an issue may exist in the consumption logic. Therefore, identify the cause of multiple consumption failures before you invoke this operation to resend the message.
   * - Currently, ApsaraMQ for RocketMQ does not manage the status of dead-letter message resending. Messages that are successfully consumed after being resent are not removed from the dead-letter queue. You must manage and determine whether a message needs to be resent. Avoid unnecessary resending to prevent duplicate consumption.
   * 
   * @param request - OnsDLQMessageResendByIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsDLQMessageResendByIdResponse
   */
  async onsDLQMessageResendByIdWithOptions(request: $_model.OnsDLQMessageResendByIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsDLQMessageResendByIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgId)) {
      query["MsgId"] = request.msgId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsDLQMessageResendById",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsDLQMessageResendByIdResponse>(await this.callApi(params, req, runtime), new $_model.OnsDLQMessageResendByIdResponse({}));
  }

  /**
   * Resends a dead-letter message with a specified message ID so that the message can be consumed again by a consumer.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management workflows. Do not rely on OpenAPI operations in core data flows for message sending and receiving. Otherwise, risks may occur in the flows.
   * - A dead-letter message has reached the maximum retry limit. If the message fails to be consumed again after it is resent, the number of messages with the same message ID in the dead-letter queue will increase by one. You can view the result on the query page of the dead-letter queue in the console or through a management API operation. You can determine the number of consecutive consumption failures after resending based on the number of occurrences of messages with the same message ID.
   * - A dead-letter message is a message that still fails to be consumed even after retries. This usually indicates that an issue may exist in the consumption logic. Therefore, identify the cause of multiple consumption failures before you invoke this operation to resend the message.
   * - Currently, ApsaraMQ for RocketMQ does not manage the status of dead-letter message resending. Messages that are successfully consumed after being resent are not removed from the dead-letter queue. You must manage and determine whether a message needs to be resent. Avoid unnecessary resending to prevent duplicate consumption.
   * 
   * @param request - OnsDLQMessageResendByIdRequest
   * @returns OnsDLQMessageResendByIdResponse
   */
  async onsDLQMessageResendById(request: $_model.OnsDLQMessageResendByIdRequest): Promise<$_model.OnsDLQMessageResendByIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsDLQMessageResendByIdWithOptions(request, runtime);
  }

  /**
   * Configures the message read permissions for the consumer cluster associated with a specified group ID. This operation is typically used to prohibit a specific group ID from reading messages.
   * 
   * @remarks
   * <notice>The OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management and control links. Do not rely on OpenAPI operations in the core data link for sending and receiving messages. Otherwise, risks may occur in the link.</notice>
   * 
   * @param request - OnsGroupConsumerUpdateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsGroupConsumerUpdateResponse
   */
  async onsGroupConsumerUpdateWithOptions(request: $_model.OnsGroupConsumerUpdateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsGroupConsumerUpdateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.readEnable)) {
      query["ReadEnable"] = request.readEnable;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsGroupConsumerUpdate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsGroupConsumerUpdateResponse>(await this.callApi(params, req, runtime), new $_model.OnsGroupConsumerUpdateResponse({}));
  }

  /**
   * Configures the message read permissions for the consumer cluster associated with a specified group ID. This operation is typically used to prohibit a specific group ID from reading messages.
   * 
   * @remarks
   * <notice>The OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management and control links. Do not rely on OpenAPI operations in the core data link for sending and receiving messages. Otherwise, risks may occur in the link.</notice>
   * 
   * @param request - OnsGroupConsumerUpdateRequest
   * @returns OnsGroupConsumerUpdateResponse
   */
  async onsGroupConsumerUpdate(request: $_model.OnsGroupConsumerUpdateRequest): Promise<$_model.OnsGroupConsumerUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsGroupConsumerUpdateWithOptions(request, runtime);
  }

  /**
   * Creates a client group ID.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a management API. You can use it to manage and query Alibaba Cloud service resources. Integrate this API for management purposes only. Do not use this API for core data links to send and receive messages because this can introduce security threats.This operation is typically used to create a new group for deploying new applications or implementing business logic.
   * 
   * @param request - OnsGroupCreateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsGroupCreateResponse
   */
  async onsGroupCreateWithOptions(request: $_model.OnsGroupCreateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsGroupCreateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupType)) {
      query["GroupType"] = request.groupType;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsGroupCreate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsGroupCreateResponse>(await this.callApi(params, req, runtime), new $_model.OnsGroupCreateResponse({}));
  }

  /**
   * Creates a client group ID.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a management API. You can use it to manage and query Alibaba Cloud service resources. Integrate this API for management purposes only. Do not use this API for core data links to send and receive messages because this can introduce security threats.This operation is typically used to create a new group for deploying new applications or implementing business logic.
   * 
   * @param request - OnsGroupCreateRequest
   * @returns OnsGroupCreateResponse
   */
  async onsGroupCreate(request: $_model.OnsGroupCreateRequest): Promise<$_model.OnsGroupCreateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsGroupCreateWithOptions(request, runtime);
  }

  /**
   * Deletes a group.
   * 
   * @remarks
   * >Notice: 
   * - Alibaba Cloud OpenAPI operations are management APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into management and control workflows. Do not use OpenAPI operations in the core data link for message sending and receiving. Otherwise, the data link may be exposed to risks.
   * - After a group is deleted, consumer instances identified by the group ID immediately stop accepting messages. Invoke this operation with caution.
   * This operation is typically used in resource revocation scenarios such as taking applications offline. When a group is deleted, the system performs resource revocation in the background, which is a slow process. Therefore, do not recreate the group immediately after deletion. If the deletion fails, handle the fault based on the error code.
   * 
   * @param request - OnsGroupDeleteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsGroupDeleteResponse
   */
  async onsGroupDeleteWithOptions(request: $_model.OnsGroupDeleteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsGroupDeleteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsGroupDelete",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsGroupDeleteResponse>(await this.callApi(params, req, runtime), new $_model.OnsGroupDeleteResponse({}));
  }

  /**
   * Deletes a group.
   * 
   * @remarks
   * >Notice: 
   * - Alibaba Cloud OpenAPI operations are management APIs used to manage and query resources of Alibaba Cloud services. Integrate them only into management and control workflows. Do not use OpenAPI operations in the core data link for message sending and receiving. Otherwise, the data link may be exposed to risks.
   * - After a group is deleted, consumer instances identified by the group ID immediately stop accepting messages. Invoke this operation with caution.
   * This operation is typically used in resource revocation scenarios such as taking applications offline. When a group is deleted, the system performs resource revocation in the background, which is a slow process. Therefore, do not recreate the group immediately after deletion. If the deletion fails, handle the fault based on the error code.
   * 
   * @param request - OnsGroupDeleteRequest
   * @returns OnsGroupDeleteResponse
   */
  async onsGroupDelete(request: $_model.OnsGroupDeleteRequest): Promise<$_model.OnsGroupDeleteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsGroupDeleteWithOptions(request, runtime);
  }

  /**
   * Queries the information of all group IDs in a specified instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these operations only into management workflows. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur in the workflows.
   * 
   * @param request - OnsGroupListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsGroupListResponse
   */
  async onsGroupListWithOptions(request: $_model.OnsGroupListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsGroupListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.groupType)) {
      query["GroupType"] = request.groupType;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsGroupList",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsGroupListResponse>(await this.callApi(params, req, runtime), new $_model.OnsGroupListResponse({}));
  }

  /**
   * Queries the information of all group IDs in a specified instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these operations only into management workflows. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur in the workflows.
   * 
   * @param request - OnsGroupListRequest
   * @returns OnsGroupListResponse
   */
  async onsGroupList(request: $_model.OnsGroupListRequest): Promise<$_model.OnsGroupListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsGroupListWithOptions(request, runtime);
  }

  /**
   * Queries the topics subscribed to by a group. If the consumer instances corresponding to the group ID are offline, no data is returned.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management and control workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may be introduced to the workflows.
   * 
   * @param request - OnsGroupSubDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsGroupSubDetailResponse
   */
  async onsGroupSubDetailWithOptions(request: $_model.OnsGroupSubDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsGroupSubDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsGroupSubDetail",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsGroupSubDetailResponse>(await this.callApi(params, req, runtime), new $_model.OnsGroupSubDetailResponse({}));
  }

  /**
   * Queries the topics subscribed to by a group. If the consumer instances corresponding to the group ID are offline, no data is returned.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management and control APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management and control workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may be introduced to the workflows.
   * 
   * @param request - OnsGroupSubDetailRequest
   * @returns OnsGroupSubDetailResponse
   */
  async onsGroupSubDetail(request: $_model.OnsGroupSubDetailRequest): Promise<$_model.OnsGroupSubDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsGroupSubDetailWithOptions(request, runtime);
  }

  /**
   * Queries the basic information and endpoints for sending and receiving messages of an instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for sending and receiving messages. Otherwise, risks may occur in the workflows.</notice>
   * Clients must connect to ApsaraMQ for RocketMQ through endpoints to send and receive messages. You can invoke this operation to query the endpoints of an instance.
   * 
   * @param request - OnsInstanceBaseInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsInstanceBaseInfoResponse
   */
  async onsInstanceBaseInfoWithOptions(request: $_model.OnsInstanceBaseInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsInstanceBaseInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsInstanceBaseInfo",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsInstanceBaseInfoResponse>(await this.callApi(params, req, runtime), new $_model.OnsInstanceBaseInfoResponse({}));
  }

  /**
   * Queries the basic information and endpoints for sending and receiving messages of an instance.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for sending and receiving messages. Otherwise, risks may occur in the workflows.</notice>
   * Clients must connect to ApsaraMQ for RocketMQ through endpoints to send and receive messages. You can invoke this operation to query the endpoints of an instance.
   * 
   * @param request - OnsInstanceBaseInfoRequest
   * @returns OnsInstanceBaseInfoResponse
   */
  async onsInstanceBaseInfo(request: $_model.OnsInstanceBaseInfoRequest): Promise<$_model.OnsInstanceBaseInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsInstanceBaseInfoWithOptions(request, runtime);
  }

  /**
   * Call the OnsInstanceCreate operation to create an instance.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a management API. You can use it to manage and query Alibaba Cloud service resources. Integrate OpenAPI for management purposes only. Do not use OpenAPI for core data links that send and receive messages because this can introduce security threats to your data links. An instance is a virtual machine resource for ApsaraMQ for RocketMQ that stores topic and group information. This operation is typically used to create a service resource when you publish a new service.
   * This operation supports only the creation of standard instances. It does not support Platinum instances. The ApsaraMQ for RocketMQ console supports the creation of both standard and Platinum instances. For more information, see [Instance management](https://help.aliyun.com/document_detail/200153.html).
   * 
   * @param request - OnsInstanceCreateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsInstanceCreateResponse
   */
  async onsInstanceCreateWithOptions(request: $_model.OnsInstanceCreateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsInstanceCreateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsInstanceCreate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsInstanceCreateResponse>(await this.callApi(params, req, runtime), new $_model.OnsInstanceCreateResponse({}));
  }

  /**
   * Call the OnsInstanceCreate operation to create an instance.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a management API. You can use it to manage and query Alibaba Cloud service resources. Integrate OpenAPI for management purposes only. Do not use OpenAPI for core data links that send and receive messages because this can introduce security threats to your data links. An instance is a virtual machine resource for ApsaraMQ for RocketMQ that stores topic and group information. This operation is typically used to create a service resource when you publish a new service.
   * This operation supports only the creation of standard instances. It does not support Platinum instances. The ApsaraMQ for RocketMQ console supports the creation of both standard and Platinum instances. For more information, see [Instance management](https://help.aliyun.com/document_detail/200153.html).
   * 
   * @param request - OnsInstanceCreateRequest
   * @returns OnsInstanceCreateResponse
   */
  async onsInstanceCreate(request: $_model.OnsInstanceCreateRequest): Promise<$_model.OnsInstanceCreateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsInstanceCreateWithOptions(request, runtime);
  }

  /**
   * Call the OnsInstanceDelete operation to delete an ApsaraMQ for RocketMQ instance.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a management API. Use this API only to manage and query resources of Alibaba Cloud services. Do not use OpenAPI for core data links that send and receive messages because this can pose a threat to your data links.
   * - This operation is typically used to revoke resources when you unpublish an application. You can delete an instance only if it does not contain any topics or groups.
   * - After an instance is deleted, it cannot be recovered. Call this operation with caution.
   * 
   * @param request - OnsInstanceDeleteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsInstanceDeleteResponse
   */
  async onsInstanceDeleteWithOptions(request: $_model.OnsInstanceDeleteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsInstanceDeleteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsInstanceDelete",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsInstanceDeleteResponse>(await this.callApi(params, req, runtime), new $_model.OnsInstanceDeleteResponse({}));
  }

  /**
   * Call the OnsInstanceDelete operation to delete an ApsaraMQ for RocketMQ instance.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a management API. Use this API only to manage and query resources of Alibaba Cloud services. Do not use OpenAPI for core data links that send and receive messages because this can pose a threat to your data links.
   * - This operation is typically used to revoke resources when you unpublish an application. You can delete an instance only if it does not contain any topics or groups.
   * - After an instance is deleted, it cannot be recovered. Call this operation with caution.
   * 
   * @param request - OnsInstanceDeleteRequest
   * @returns OnsInstanceDeleteResponse
   */
  async onsInstanceDelete(request: $_model.OnsInstanceDeleteRequest): Promise<$_model.OnsInstanceDeleteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsInstanceDeleteWithOptions(request, runtime);
  }

  /**
   * Queries the information about all ApsaraMQ for RocketMQ 4.x instances in a specified region for the current account.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.
   * 
   * @param request - OnsInstanceInServiceListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsInstanceInServiceListResponse
   */
  async onsInstanceInServiceListWithOptions(request: $_model.OnsInstanceInServiceListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsInstanceInServiceListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.needResourceInfo)) {
      query["NeedResourceInfo"] = request.needResourceInfo;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsInstanceInServiceList",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsInstanceInServiceListResponse>(await this.callApi(params, req, runtime), new $_model.OnsInstanceInServiceListResponse({}));
  }

  /**
   * Queries the information about all ApsaraMQ for RocketMQ 4.x instances in a specified region for the current account.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query resources of Alibaba Cloud services. Integrate these APIs only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.
   * 
   * @param request - OnsInstanceInServiceListRequest
   * @returns OnsInstanceInServiceListResponse
   */
  async onsInstanceInServiceList(request: $_model.OnsInstanceInServiceListRequest): Promise<$_model.OnsInstanceInServiceListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsInstanceInServiceListWithOptions(request, runtime);
  }

  /**
   * You can call the OnsInstanceUpdate operation to update the name and description of an instance.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a management API. You can use this API to manage and query resources for Alibaba Cloud services. Integrate OpenAPI for management purposes only. Do not use OpenAPI for core data links that send or receive messages. This helps prevent potential threats to your data links.
   * 
   * @param request - OnsInstanceUpdateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsInstanceUpdateResponse
   */
  async onsInstanceUpdateWithOptions(request: $_model.OnsInstanceUpdateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsInstanceUpdateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      query["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsInstanceUpdate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsInstanceUpdateResponse>(await this.callApi(params, req, runtime), new $_model.OnsInstanceUpdateResponse({}));
  }

  /**
   * You can call the OnsInstanceUpdate operation to update the name and description of an instance.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a management API. You can use this API to manage and query resources for Alibaba Cloud services. Integrate OpenAPI for management purposes only. Do not use OpenAPI for core data links that send or receive messages. This helps prevent potential threats to your data links.
   * 
   * @param request - OnsInstanceUpdateRequest
   * @returns OnsInstanceUpdateResponse
   */
  async onsInstanceUpdate(request: $_model.OnsInstanceUpdateRequest): Promise<$_model.OnsInstanceUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsInstanceUpdateWithOptions(request, runtime);
  }

  /**
   * You can call OnsMessageDetail to query the details of a specific message.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a control-plane API. You can use it to manage and query Alibaba Cloud service resources. Do not use OpenAPI for core data links that send and receive messages because this can create threats to your data links.
   * 
   * @param request - OnsMessageDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsMessageDetailResponse
   */
  async onsMessageDetailWithOptions(request: $_model.OnsMessageDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsMessageDetailResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsMessageDetail",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsMessageDetailResponse>(await this.callApi(params, req, runtime), new $_model.OnsMessageDetailResponse({}));
  }

  /**
   * You can call OnsMessageDetail to query the details of a specific message.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a control-plane API. You can use it to manage and query Alibaba Cloud service resources. Do not use OpenAPI for core data links that send and receive messages because this can create threats to your data links.
   * 
   * @param request - OnsMessageDetailRequest
   * @returns OnsMessageDetailResponse
   */
  async onsMessageDetail(request: $_model.OnsMessageDetailRequest): Promise<$_model.OnsMessageDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsMessageDetailWithOptions(request, runtime);
  }

  /**
   * Performs a fuzzy query for a list of messages based on a topic and a message key.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a management API. You can use it to manage and query resources of Alibaba Cloud services. We recommend that you integrate this API only into management data links. Do not use this API for core data links that send and receive messages. This can introduce security threats to your data links.
   * - This operation performs a fuzzy query for messages based on a message key. Because a message key is not always unique, the query may return multiple messages.
   * - You can use this operation when you cannot obtain a message ID. In this scenario, follow these steps:
   *   1. Call this operation to perform a fuzzy query and obtain a list of message IDs.
   *   2. Call the **OnsMessageGetByMsgId** operation to perform a term query. For more information about the **OnsMessageGetByMsgId** operation, see [OnsMessageGetByMsgId](https://help.aliyun.com/document_detail/29607.html).
   * 
   * @param request - OnsMessageGetByKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsMessageGetByKeyResponse
   */
  async onsMessageGetByKeyWithOptions(request: $_model.OnsMessageGetByKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsMessageGetByKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.key)) {
      query["Key"] = request.key;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsMessageGetByKey",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsMessageGetByKeyResponse>(await this.callApi(params, req, runtime), new $_model.OnsMessageGetByKeyResponse({}));
  }

  /**
   * Performs a fuzzy query for a list of messages based on a topic and a message key.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a management API. You can use it to manage and query resources of Alibaba Cloud services. We recommend that you integrate this API only into management data links. Do not use this API for core data links that send and receive messages. This can introduce security threats to your data links.
   * - This operation performs a fuzzy query for messages based on a message key. Because a message key is not always unique, the query may return multiple messages.
   * - You can use this operation when you cannot obtain a message ID. In this scenario, follow these steps:
   *   1. Call this operation to perform a fuzzy query and obtain a list of message IDs.
   *   2. Call the **OnsMessageGetByMsgId** operation to perform a term query. For more information about the **OnsMessageGetByMsgId** operation, see [OnsMessageGetByMsgId](https://help.aliyun.com/document_detail/29607.html).
   * 
   * @param request - OnsMessageGetByKeyRequest
   * @returns OnsMessageGetByKeyResponse
   */
  async onsMessageGetByKey(request: $_model.OnsMessageGetByKeyRequest): Promise<$_model.OnsMessageGetByKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsMessageGetByKeyWithOptions(request, runtime);
  }

  /**
   * Queries the information about a message by specifying the message ID and determines whether the message has been consumed.
   * 
   * @remarks
   * > API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * *   If a message is not consumed as expected, you can call this operation to query the information about the message for troubleshooting.
   * *   This operation uses the exact match method to query a message based on the message ID. You can obtain the message ID from the SendResult parameter that is returned after the message is sent. You must store the returned information after each message is sent. The queried information about a message includes the point in time when the message was sent, the broker on which the message is stored, and the attributes of the message such as the message key and tag.
   * 
   * @param request - OnsMessageGetByMsgIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsMessageGetByMsgIdResponse
   */
  async onsMessageGetByMsgIdWithOptions(request: $_model.OnsMessageGetByMsgIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsMessageGetByMsgIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgId)) {
      query["MsgId"] = request.msgId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsMessageGetByMsgId",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsMessageGetByMsgIdResponse>(await this.callApi(params, req, runtime), new $_model.OnsMessageGetByMsgIdResponse({}));
  }

  /**
   * Queries the information about a message by specifying the message ID and determines whether the message has been consumed.
   * 
   * @remarks
   * > API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * *   If a message is not consumed as expected, you can call this operation to query the information about the message for troubleshooting.
   * *   This operation uses the exact match method to query a message based on the message ID. You can obtain the message ID from the SendResult parameter that is returned after the message is sent. You must store the returned information after each message is sent. The queried information about a message includes the point in time when the message was sent, the broker on which the message is stored, and the attributes of the message such as the message key and tag.
   * 
   * @param request - OnsMessageGetByMsgIdRequest
   * @returns OnsMessageGetByMsgIdResponse
   */
  async onsMessageGetByMsgId(request: $_model.OnsMessageGetByMsgIdRequest): Promise<$_model.OnsMessageGetByMsgIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsMessageGetByMsgIdWithOptions(request, runtime);
  }

  /**
   * Queries all messages that are stored in a specified topic within a specified time range by page.
   * 
   * @remarks
   * > API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * *   If you do not know the ID or key of a message that you want to query, you can call this operation to query all messages that are stored in the topic within a specified time range. The results are displayed by page.
   * *   We recommend that you specify a short time range to query messages. If you specify a long time range, a large number of messages are returned. In this case, you cannot find the message that you want to query in an efficient manner. You can perform the following steps to query messages:
   *     1.  Perform a paged query by specifying the topic, start time, end time, and number of entries to return on each page. If the topic contains messages, the information about the messages on the first page, total number of pages, and task ID are returned by default.
   *     2.  Specify the task ID and a page number to call this operation again to query the messages on the specified page. The BeginTime, EndTime, and PageSize parameters do not take effect. By default, the system uses the values of these parameters that you specified in the request when you created the specified query task.
   * 
   * @param request - OnsMessagePageQueryByTopicRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsMessagePageQueryByTopicResponse
   */
  async onsMessagePageQueryByTopicWithOptions(request: $_model.OnsMessagePageQueryByTopicRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsMessagePageQueryByTopicResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.currentPage)) {
      query["CurrentPage"] = request.currentPage;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsMessagePageQueryByTopic",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsMessagePageQueryByTopicResponse>(await this.callApi(params, req, runtime), new $_model.OnsMessagePageQueryByTopicResponse({}));
  }

  /**
   * Queries all messages that are stored in a specified topic within a specified time range by page.
   * 
   * @remarks
   * > API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * *   If you do not know the ID or key of a message that you want to query, you can call this operation to query all messages that are stored in the topic within a specified time range. The results are displayed by page.
   * *   We recommend that you specify a short time range to query messages. If you specify a long time range, a large number of messages are returned. In this case, you cannot find the message that you want to query in an efficient manner. You can perform the following steps to query messages:
   *     1.  Perform a paged query by specifying the topic, start time, end time, and number of entries to return on each page. If the topic contains messages, the information about the messages on the first page, total number of pages, and task ID are returned by default.
   *     2.  Specify the task ID and a page number to call this operation again to query the messages on the specified page. The BeginTime, EndTime, and PageSize parameters do not take effect. By default, the system uses the values of these parameters that you specified in the request when you created the specified query task.
   * 
   * @param request - OnsMessagePageQueryByTopicRequest
   * @returns OnsMessagePageQueryByTopicResponse
   */
  async onsMessagePageQueryByTopic(request: $_model.OnsMessagePageQueryByTopicRequest): Promise<$_model.OnsMessagePageQueryByTopicResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsMessagePageQueryByTopicWithOptions(request, runtime);
  }

  /**
   * The OnsMessagePush operation pushes a message to a specified consumer.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a control plane API that you can use to manage and query resources of Alibaba Cloud services. Integrate OpenAPI only on the control plane. Do not use OpenAPI for the core data link for sending and receiving messages. This practice introduces security threats to your data link.
   * This operation is primarily used for testing message consumption. The operation retrieves the body of a specified message based on its message ID, re-encapsulates the message body, and then pushes the message to a consumer. The resent message has the same content as the original message, but it is a new message with a different message ID.
   * 
   * @param request - OnsMessagePushRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsMessagePushResponse
   */
  async onsMessagePushWithOptions(request: $_model.OnsMessagePushRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsMessagePushResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.clientId)) {
      query["ClientId"] = request.clientId;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgId)) {
      query["MsgId"] = request.msgId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsMessagePush",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsMessagePushResponse>(await this.callApi(params, req, runtime), new $_model.OnsMessagePushResponse({}));
  }

  /**
   * The OnsMessagePush operation pushes a message to a specified consumer.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a control plane API that you can use to manage and query resources of Alibaba Cloud services. Integrate OpenAPI only on the control plane. Do not use OpenAPI for the core data link for sending and receiving messages. This practice introduces security threats to your data link.
   * This operation is primarily used for testing message consumption. The operation retrieves the body of a specified message based on its message ID, re-encapsulates the message body, and then pushes the message to a consumer. The resent message has the same content as the original message, but it is a new message with a different message ID.
   * 
   * @param request - OnsMessagePushRequest
   * @returns OnsMessagePushResponse
   */
  async onsMessagePush(request: $_model.OnsMessagePushRequest): Promise<$_model.OnsMessagePushResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsMessagePushWithOptions(request, runtime);
  }

  /**
   * You can call the OnsMessageTrace operation to determine whether a message has been consumed based on its message ID.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a management API used to manage and query the resources of Alibaba Cloud services. Integrate this API for management purposes only. Do not use this API for core data links that send and receive messages. This can introduce threats to your data links.
   * - You can use this operation to check the consumption status of a message for preliminary troubleshooting when a consumption exception occurs.
   * - This operation is based on the internal offset mechanism of ApsaraMQ for RocketMQ. The results are reliable in most scenarios. However, if you reset offsets or purge messages, the results may be inaccurate.
   * 
   * @param request - OnsMessageTraceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsMessageTraceResponse
   */
  async onsMessageTraceWithOptions(request: $_model.OnsMessageTraceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsMessageTraceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgId)) {
      query["MsgId"] = request.msgId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsMessageTrace",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsMessageTraceResponse>(await this.callApi(params, req, runtime), new $_model.OnsMessageTraceResponse({}));
  }

  /**
   * You can call the OnsMessageTrace operation to determine whether a message has been consumed based on its message ID.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a management API used to manage and query the resources of Alibaba Cloud services. Integrate this API for management purposes only. Do not use this API for core data links that send and receive messages. This can introduce threats to your data links.
   * - You can use this operation to check the consumption status of a message for preliminary troubleshooting when a consumption exception occurs.
   * - This operation is based on the internal offset mechanism of ApsaraMQ for RocketMQ. The results are reliable in most scenarios. However, if you reset offsets or purge messages, the results may be inaccurate.
   * 
   * @param request - OnsMessageTraceRequest
   * @returns OnsMessageTraceResponse
   */
  async onsMessageTrace(request: $_model.OnsMessageTraceRequest): Promise<$_model.OnsMessageTraceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsMessageTraceWithOptions(request, runtime);
  }

  /**
   * Call the OnsRegionList operation to obtain a list of regions where ApsaraMQ for RocketMQ is available.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a control plane API that is used to manage and query resources for Alibaba Cloud services. Integrate this API only on the control plane. Do not use OpenAPI for core data links that send and receive messages. This can introduce security threats to your data links.
   * When you use a software development kit (SDK) to connect to ApsaraMQ for RocketMQ and perform control operations, you must specify information for two regions. The information for the second region is obtained by calling the OnsRegionList operation. The scenarios are as follows:
   * - Connect your application to the ApsaraMQ for RocketMQ service: Select the nearest API Gateway endpoint based on the deployment region of your application and enter the corresponding **regionId**. This **regionId** is used only to connect to the Alibaba Cloud OpenAPI gateway. ApsaraMQ for RocketMQ provides API services through the Alibaba Cloud OpenAPI platform (POP).
   * - Connect to the region for control operations: Specify the region where you want to manage ApsaraMQ for RocketMQ resources and enter the ID for that region. You can obtain this region ID by calling the **OnsRegionList** operation.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsRegionListResponse
   */
  async onsRegionListWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.OnsRegionListResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "OnsRegionList",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsRegionListResponse>(await this.callApi(params, req, runtime), new $_model.OnsRegionListResponse({}));
  }

  /**
   * Call the OnsRegionList operation to obtain a list of regions where ApsaraMQ for RocketMQ is available.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a control plane API that is used to manage and query resources for Alibaba Cloud services. Integrate this API only on the control plane. Do not use OpenAPI for core data links that send and receive messages. This can introduce security threats to your data links.
   * When you use a software development kit (SDK) to connect to ApsaraMQ for RocketMQ and perform control operations, you must specify information for two regions. The information for the second region is obtained by calling the OnsRegionList operation. The scenarios are as follows:
   * - Connect your application to the ApsaraMQ for RocketMQ service: Select the nearest API Gateway endpoint based on the deployment region of your application and enter the corresponding **regionId**. This **regionId** is used only to connect to the Alibaba Cloud OpenAPI gateway. ApsaraMQ for RocketMQ provides API services through the Alibaba Cloud OpenAPI platform (POP).
   * - Connect to the region for control operations: Specify the region where you want to manage ApsaraMQ for RocketMQ resources and enter the ID for that region. You can obtain this region ID by calling the **OnsRegionList** operation.
   * @returns OnsRegionListResponse
   */
  async onsRegionList(): Promise<$_model.OnsRegionListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsRegionListWithOptions(runtime);
  }

  /**
   * You can call the OnsTopicCreate operation to create a topic.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a management API. You can use it to manage and query Alibaba Cloud resources. Integrate OpenAPI for management purposes only. Do not use it for core data links that send and receive messages because this can threaten the security of your data links.
   * You can call this operation to create a topic for a new application or business extension.
   * 
   * @param request - OnsTopicCreateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTopicCreateResponse
   */
  async onsTopicCreateWithOptions(request: $_model.OnsTopicCreateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTopicCreateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.messageType)) {
      query["MessageType"] = request.messageType;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTopicCreate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTopicCreateResponse>(await this.callApi(params, req, runtime), new $_model.OnsTopicCreateResponse({}));
  }

  /**
   * You can call the OnsTopicCreate operation to create a topic.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a management API. You can use it to manage and query Alibaba Cloud resources. Integrate OpenAPI for management purposes only. Do not use it for core data links that send and receive messages because this can threaten the security of your data links.
   * You can call this operation to create a topic for a new application or business extension.
   * 
   * @param request - OnsTopicCreateRequest
   * @returns OnsTopicCreateResponse
   */
  async onsTopicCreate(request: $_model.OnsTopicCreateRequest): Promise<$_model.OnsTopicCreateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTopicCreateWithOptions(request, runtime);
  }

  /**
   * Deletes a specified topic.
   * 
   * @remarks
   * >Notice: 
   * \\- Alibaba Cloud OpenAPI is a control plane API used to manage and query resources of Alibaba Cloud services. Integrate this API only on the control plane. Do not use OpenAPI in the core data link for sending and receiving messages. This can create threats to your data link.
   * \\- Deleting a topic also deletes all of its subscription relationships. Call this operation with caution.
   * This operation is typically used for resource revocation, such as when an application is unpublished.
   * When a topic is deleted, its resources are revoked in the background. This process is slow. Do not immediately recreate a topic after deleting it. If the deletion fails, handle the error based on the error code.
   * 
   * @param request - OnsTopicDeleteRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTopicDeleteResponse
   */
  async onsTopicDeleteWithOptions(request: $_model.OnsTopicDeleteRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTopicDeleteResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTopicDelete",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTopicDeleteResponse>(await this.callApi(params, req, runtime), new $_model.OnsTopicDeleteResponse({}));
  }

  /**
   * Deletes a specified topic.
   * 
   * @remarks
   * >Notice: 
   * \\- Alibaba Cloud OpenAPI is a control plane API used to manage and query resources of Alibaba Cloud services. Integrate this API only on the control plane. Do not use OpenAPI in the core data link for sending and receiving messages. This can create threats to your data link.
   * \\- Deleting a topic also deletes all of its subscription relationships. Call this operation with caution.
   * This operation is typically used for resource revocation, such as when an application is unpublished.
   * When a topic is deleted, its resources are revoked in the background. This process is slow. Do not immediately recreate a topic after deleting it. If the deletion fails, handle the error based on the error code.
   * 
   * @param request - OnsTopicDeleteRequest
   * @returns OnsTopicDeleteResponse
   */
  async onsTopicDelete(request: $_model.OnsTopicDeleteRequest): Promise<$_model.OnsTopicDeleteResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTopicDeleteWithOptions(request, runtime);
  }

  /**
   * Queries a list of all topics within the account.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.This operation is generally used to generate a resource list and does not query specific information.
   * 
   * @param request - OnsTopicListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTopicListResponse
   */
  async onsTopicListWithOptions(request: $_model.OnsTopicListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTopicListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTopicList",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTopicListResponse>(await this.callApi(params, req, runtime), new $_model.OnsTopicListResponse({}));
  }

  /**
   * Queries a list of all topics within the account.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.This operation is generally used to generate a resource list and does not query specific information.
   * 
   * @param request - OnsTopicListRequest
   * @returns OnsTopicListResponse
   */
  async onsTopicList(request: $_model.OnsTopicListRequest): Promise<$_model.OnsTopicListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTopicListWithOptions(request, runtime);
  }

  /**
   * Queries the total number of messages and the status of the current topic.
   * 
   * @remarks
   * >Notice: The OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.This operation is generally used to determine the usage of topic resources. The response returned after you invoke this operation includes the total number of messages for the topic on the current server and the time when the last message was written.
   * 
   * @param request - OnsTopicStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTopicStatusResponse
   */
  async onsTopicStatusWithOptions(request: $_model.OnsTopicStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTopicStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTopicStatus",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTopicStatusResponse>(await this.callApi(params, req, runtime), new $_model.OnsTopicStatusResponse({}));
  }

  /**
   * Queries the total number of messages and the status of the current topic.
   * 
   * @remarks
   * >Notice: The OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the link.This operation is generally used to determine the usage of topic resources. The response returned after you invoke this operation includes the total number of messages for the topic on the current server and the time when the last message was written.
   * 
   * @param request - OnsTopicStatusRequest
   * @returns OnsTopicStatusResponse
   */
  async onsTopicStatus(request: $_model.OnsTopicStatusRequest): Promise<$_model.OnsTopicStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTopicStatusWithOptions(request, runtime);
  }

  /**
   * Queries the online consumer groups that subscribe to a topic.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.</notice> This operation queries the subscription relationship between a group and a topic. If the consumer instance corresponding to the group ID is offline, no data is returned.
   * 
   * @param request - OnsTopicSubDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTopicSubDetailResponse
   */
  async onsTopicSubDetailWithOptions(request: $_model.OnsTopicSubDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTopicSubDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTopicSubDetail",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTopicSubDetailResponse>(await this.callApi(params, req, runtime), new $_model.OnsTopicSubDetailResponse({}));
  }

  /**
   * Queries the online consumer groups that subscribe to a topic.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management API operations used to manage and query resources of Alibaba Cloud services. Integrate these API operations only into management workflows. Do not rely on OpenAPI operations in the core data link for message sending and receiving. Otherwise, risks may occur in the workflows.</notice> This operation queries the subscription relationship between a group and a topic. If the consumer instance corresponding to the group ID is offline, no data is returned.
   * 
   * @param request - OnsTopicSubDetailRequest
   * @returns OnsTopicSubDetailResponse
   */
  async onsTopicSubDetail(request: $_model.OnsTopicSubDetailRequest): Promise<$_model.OnsTopicSubDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTopicSubDetailWithOptions(request, runtime);
  }

  /**
   * Calls the OnsTopicUpdate operation to configure the read and write mode of a topic.
   * 
   * @remarks
   * >Notice: The OpenAPI provided by Alibaba Cloud is a management API used to manage and query resources of Alibaba Cloud services. It is only recommended for integration in management scenarios. Do not rely on OpenAPI in the core data path of message sending and receiving. Otherwise, risks may be introduced to the link.This operation is generally used in scenarios where read or write operations are prohibited.
   * 
   * @deprecated OpenAPI OnsTopicUpdate is deprecated
   * 
   * @param request - OnsTopicUpdateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTopicUpdateResponse
   */
  async onsTopicUpdateWithOptions(request: $_model.OnsTopicUpdateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTopicUpdateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.perm)) {
      query["Perm"] = request.perm;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTopicUpdate",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTopicUpdateResponse>(await this.callApi(params, req, runtime), new $_model.OnsTopicUpdateResponse({}));
  }

  /**
   * Calls the OnsTopicUpdate operation to configure the read and write mode of a topic.
   * 
   * @remarks
   * >Notice: The OpenAPI provided by Alibaba Cloud is a management API used to manage and query resources of Alibaba Cloud services. It is only recommended for integration in management scenarios. Do not rely on OpenAPI in the core data path of message sending and receiving. Otherwise, risks may be introduced to the link.This operation is generally used in scenarios where read or write operations are prohibited.
   * 
   * @deprecated OpenAPI OnsTopicUpdate is deprecated
   * 
   * @param request - OnsTopicUpdateRequest
   * @returns OnsTopicUpdateResponse
   */
  // Deprecated
  async onsTopicUpdate(request: $_model.OnsTopicUpdateRequest): Promise<$_model.OnsTopicUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTopicUpdateWithOptions(request, runtime);
  }

  /**
   * Fetches the results of a message trace query task using its task ID.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a management API. Use it to manage and query resources for Alibaba Cloud services. Integrate this API for management purposes only. Do not use this API on the core data link for sending and receiving messages because this can create threats to your data link.
   * - After you create a message trace query task by calling the [OnsTraceQueryByMsgId](https://help.aliyun.com/document_detail/445322.html) or [OnsTraceQueryByMsgKey](https://help.aliyun.com/document_detail/445324.html) operation, you receive a task ID. You can then call this operation to retrieve the details of the message trace. The task ID is the **QueryId** that is returned by the creation operation.
   * - Message trace query tasks are time-consuming. If you call this operation immediately after creating a task, the query may return an empty result. If this occurs, wait for a short period and then retry the call.
   * 
   * @param request - OnsTraceGetResultRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTraceGetResultResponse
   */
  async onsTraceGetResultWithOptions(request: $_model.OnsTraceGetResultRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTraceGetResultResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.queryId)) {
      query["QueryId"] = request.queryId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTraceGetResult",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTraceGetResultResponse>(await this.callApi(params, req, runtime), new $_model.OnsTraceGetResultResponse({}));
  }

  /**
   * Fetches the results of a message trace query task using its task ID.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a management API. Use it to manage and query resources for Alibaba Cloud services. Integrate this API for management purposes only. Do not use this API on the core data link for sending and receiving messages because this can create threats to your data link.
   * - After you create a message trace query task by calling the [OnsTraceQueryByMsgId](https://help.aliyun.com/document_detail/445322.html) or [OnsTraceQueryByMsgKey](https://help.aliyun.com/document_detail/445324.html) operation, you receive a task ID. You can then call this operation to retrieve the details of the message trace. The task ID is the **QueryId** that is returned by the creation operation.
   * - Message trace query tasks are time-consuming. If you call this operation immediately after creating a task, the query may return an empty result. If this occurs, wait for a short period and then retry the call.
   * 
   * @param request - OnsTraceGetResultRequest
   * @returns OnsTraceGetResultResponse
   */
  async onsTraceGetResult(request: $_model.OnsTraceGetResultRequest): Promise<$_model.OnsTraceGetResultResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTraceGetResultWithOptions(request, runtime);
  }

  /**
   * Creates a trace query task based on a topic and a message ID, and returns the task ID. You can then call the OnsTraceGetResult operation with the returned task ID to retrieve the detailed message trace.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI are control-plane APIs for managing and querying Alibaba Cloud service resources. Integrate these APIs only on the control plane. Do not use OpenAPI in the core data link for sending and receiving messages because this can introduce threats to your data link.
   * 
   * @param request - OnsTraceQueryByMsgIdRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTraceQueryByMsgIdResponse
   */
  async onsTraceQueryByMsgIdWithOptions(request: $_model.OnsTraceQueryByMsgIdRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTraceQueryByMsgIdResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgId)) {
      query["MsgId"] = request.msgId;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTraceQueryByMsgId",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTraceQueryByMsgIdResponse>(await this.callApi(params, req, runtime), new $_model.OnsTraceQueryByMsgIdResponse({}));
  }

  /**
   * Creates a trace query task based on a topic and a message ID, and returns the task ID. You can then call the OnsTraceGetResult operation with the returned task ID to retrieve the detailed message trace.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI are control-plane APIs for managing and querying Alibaba Cloud service resources. Integrate these APIs only on the control plane. Do not use OpenAPI in the core data link for sending and receiving messages because this can introduce threats to your data link.
   * 
   * @param request - OnsTraceQueryByMsgIdRequest
   * @returns OnsTraceQueryByMsgIdResponse
   */
  async onsTraceQueryByMsgId(request: $_model.OnsTraceQueryByMsgIdRequest): Promise<$_model.OnsTraceQueryByMsgIdResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTraceQueryByMsgIdWithOptions(request, runtime);
  }

  /**
   * Creates a trace query task based on a topic name and a message key and returns the ID of the query task. You must then call the OnsTraceGetResult operation and pass the returned query task ID to retrieve the detailed results of the message trace.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a control plane API used to manage and query resources for Alibaba Cloud services. Use this API for control plane integration only. Do not use OpenAPI in the core data link to send or receive messages. Otherwise, this may introduce threats to the data link.
   * 
   * @param request - OnsTraceQueryByMsgKeyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTraceQueryByMsgKeyResponse
   */
  async onsTraceQueryByMsgKeyWithOptions(request: $_model.OnsTraceQueryByMsgKeyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTraceQueryByMsgKeyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.msgKey)) {
      query["MsgKey"] = request.msgKey;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTraceQueryByMsgKey",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTraceQueryByMsgKeyResponse>(await this.callApi(params, req, runtime), new $_model.OnsTraceQueryByMsgKeyResponse({}));
  }

  /**
   * Creates a trace query task based on a topic name and a message key and returns the ID of the query task. You must then call the OnsTraceGetResult operation and pass the returned query task ID to retrieve the detailed results of the message trace.
   * 
   * @remarks
   * >Notice: 
   * The OpenAPI provided by Alibaba Cloud is a control plane API used to manage and query resources for Alibaba Cloud services. Use this API for control plane integration only. Do not use OpenAPI in the core data link to send or receive messages. Otherwise, this may introduce threats to the data link.
   * 
   * @param request - OnsTraceQueryByMsgKeyRequest
   * @returns OnsTraceQueryByMsgKeyResponse
   */
  async onsTraceQueryByMsgKey(request: $_model.OnsTraceQueryByMsgKeyRequest): Promise<$_model.OnsTraceQueryByMsgKeyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTraceQueryByMsgKeyWithOptions(request, runtime);
  }

  /**
   * Queries the message consumption statistics for a specified group ID over a period of time.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a control plane API used to manage and query resources of Alibaba Cloud services. You can integrate OpenAPI only on the control plane. Do not use OpenAPI for the core data link of message sending and receiving because this can pose a threat to the link.When you generate consumption data reports in a production environment, you can use this operation to query the following statistics for a specified group ID over a period of time:
   * - A statistical curve of the total number of consumed messages
   * - A statistical curve of the Transaction Per Second (TPS) for message consumption
   * If your application has a small and uneven volume of messages, querying by TPS may not return meaningful data. In this case, you can query the total number of consumed messages.
   * 
   * @param request - OnsTrendGroupOutputTpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTrendGroupOutputTpsResponse
   */
  async onsTrendGroupOutputTpsWithOptions(request: $_model.OnsTrendGroupOutputTpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTrendGroupOutputTpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.groupId)) {
      query["GroupId"] = request.groupId;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTrendGroupOutputTps",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTrendGroupOutputTpsResponse>(await this.callApi(params, req, runtime), new $_model.OnsTrendGroupOutputTpsResponse({}));
  }

  /**
   * Queries the message consumption statistics for a specified group ID over a period of time.
   * 
   * @remarks
   * >Notice: Alibaba Cloud OpenAPI is a control plane API used to manage and query resources of Alibaba Cloud services. You can integrate OpenAPI only on the control plane. Do not use OpenAPI for the core data link of message sending and receiving because this can pose a threat to the link.When you generate consumption data reports in a production environment, you can use this operation to query the following statistics for a specified group ID over a period of time:
   * - A statistical curve of the total number of consumed messages
   * - A statistical curve of the Transaction Per Second (TPS) for message consumption
   * If your application has a small and uneven volume of messages, querying by TPS may not return meaningful data. In this case, you can query the total number of consumed messages.
   * 
   * @param request - OnsTrendGroupOutputTpsRequest
   * @returns OnsTrendGroupOutputTpsResponse
   */
  async onsTrendGroupOutputTps(request: $_model.OnsTrendGroupOutputTpsRequest): Promise<$_model.OnsTrendGroupOutputTpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTrendGroupOutputTpsWithOptions(request, runtime);
  }

  /**
   * Queries the statistics about messages that are published to a topic within a period of time.
   * 
   * @remarks
   * >  API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * You can call this operation to query the statistics of messages that are published to a specific topic in a production environment. You can query the number of messages that are published to the topic or the transactions per second (TPS) for message publishing within a specified time range based on your business requirements.
   * If your application publishes a small number of messages and does not publish messages at specific intervals, we recommend that you query the number of messages that are published to the topic during each sampling period because the statistics of TPS may not show a clear change trend.
   * 
   * @param request - OnsTrendTopicInputTpsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OnsTrendTopicInputTpsResponse
   */
  async onsTrendTopicInputTpsWithOptions(request: $_model.OnsTrendTopicInputTpsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OnsTrendTopicInputTpsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.beginTime)) {
      query["BeginTime"] = request.beginTime;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.period)) {
      query["Period"] = request.period;
    }

    if (!$dara.isNull(request.topic)) {
      query["Topic"] = request.topic;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "OnsTrendTopicInputTps",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OnsTrendTopicInputTpsResponse>(await this.callApi(params, req, runtime), new $_model.OnsTrendTopicInputTpsResponse({}));
  }

  /**
   * Queries the statistics about messages that are published to a topic within a period of time.
   * 
   * @remarks
   * >  API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * You can call this operation to query the statistics of messages that are published to a specific topic in a production environment. You can query the number of messages that are published to the topic or the transactions per second (TPS) for message publishing within a specified time range based on your business requirements.
   * If your application publishes a small number of messages and does not publish messages at specific intervals, we recommend that you query the number of messages that are published to the topic during each sampling period because the statistics of TPS may not show a clear change trend.
   * 
   * @param request - OnsTrendTopicInputTpsRequest
   * @returns OnsTrendTopicInputTpsResponse
   */
  async onsTrendTopicInputTps(request: $_model.OnsTrendTopicInputTpsRequest): Promise<$_model.OnsTrendTopicInputTpsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.onsTrendTopicInputTpsWithOptions(request, runtime);
  }

  /**
   * Invokes the OpenOnsService operation to activate the ApsaraMQ for RocketMQ service.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query Alibaba Cloud service resources. Integrate them only in management systems. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur.
   * This operation is used when you use ApsaraMQ for RocketMQ for the first time. You can use ApsaraMQ for RocketMQ only after you activate the service.
   * Currently, you can activate the ApsaraMQ for RocketMQ service only in the China (Hangzhou) region. No billing fees are incurred for activating the service.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenOnsServiceResponse
   */
  async openOnsServiceWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.OpenOnsServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "OpenOnsService",
      version: "2019-02-14",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenOnsServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenOnsServiceResponse({}));
  }

  /**
   * Invokes the OpenOnsService operation to activate the ApsaraMQ for RocketMQ service.
   * 
   * @remarks
   * >Notice: OpenAPI operations provided by Alibaba Cloud are management APIs used to manage and query Alibaba Cloud service resources. Integrate them only in management systems. Do not rely on OpenAPI operations in core data links for message sending and receiving. Otherwise, risks may occur.
   * This operation is used when you use ApsaraMQ for RocketMQ for the first time. You can use ApsaraMQ for RocketMQ only after you activate the service.
   * Currently, you can activate the ApsaraMQ for RocketMQ service only in the China (Hangzhou) region. No billing fees are incurred for activating the service.
   * @returns OpenOnsServiceResponse
   */
  async openOnsService(): Promise<$_model.OpenOnsServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.openOnsServiceWithOptions(runtime);
  }

  /**
   * Adds tags to a resource.
   * 
   * @remarks
   * > API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * You can call this operation to attach tags to a source. You can use tags to classify resources in ApsaraMQ for RocketMQ. This can help you aggregate and search resources in an efficient manner.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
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
      version: "2019-02-14",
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
   * Adds tags to a resource.
   * 
   * @remarks
   * > API operations provided by Alibaba Cloud are used to manage and query resources of Alibaba Cloud services. We recommend that you integrate these API operations only in management systems. Do not use these API operations in the core system of messaging services. Otherwise, system risks may occur.
   * You can call this operation to attach tags to a source. You can use tags to classify resources in ApsaraMQ for RocketMQ. This can help you aggregate and search resources in an efficient manner.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * You can call UntagResources to detach and delete tags from resources.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a control-plane API. You can use it to manage and query Alibaba Cloud service resources. Integrate OpenAPI on the control plane only. Do not use OpenAPI for core data links that send and receive messages because this can introduce threats to your data links.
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

    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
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
      version: "2019-02-14",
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
   * You can call UntagResources to detach and delete tags from resources.
   * 
   * @remarks
   * >Notice: 
   * Alibaba Cloud OpenAPI is a control-plane API. You can use it to manage and query Alibaba Cloud service resources. Integrate OpenAPI on the control plane only. Do not use OpenAPI for core data links that send and receive messages because this can introduce threats to your data links.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

}
