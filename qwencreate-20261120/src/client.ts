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
    this._productId = "QwenCreate";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("qwencreate", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Activates the Qwen Creation API service.
   * 
   * @remarks
   * Activates the pay-as-you-go Qwen Creation API service for the current Alibaba Cloud account or queries the activation status of the current request. Authorized RAM users activate the service for their parent Alibaba Cloud accounts. The service becomes available after ACTIVE is returned.
   * 
   * @param request - ActivateQwenCreateApiRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ActivateQwenCreateApiResponse
   */
  async activateQwenCreateApiWithOptions(request: $_model.ActivateQwenCreateApiRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ActivateQwenCreateApiResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "ActivateQwenCreateApi",
      version: "2026-11-20",
      protocol: "HTTPS",
      pathname: `/qwensuitecre/v1/service/activate`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ActivateQwenCreateApiResponse>(await this.callApi(params, req, runtime), new $_model.ActivateQwenCreateApiResponse({}));
  }

  /**
   * Activates the Qwen Creation API service.
   * 
   * @remarks
   * Activates the pay-as-you-go Qwen Creation API service for the current Alibaba Cloud account or queries the activation status of the current request. Authorized RAM users activate the service for their parent Alibaba Cloud accounts. The service becomes available after ACTIVE is returned.
   * 
   * @param request - ActivateQwenCreateApiRequest
   * @returns ActivateQwenCreateApiResponse
   */
  async activateQwenCreateApi(request: $_model.ActivateQwenCreateApiRequest): Promise<$_model.ActivateQwenCreateApiResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.activateQwenCreateApiWithOptions(request, headers, runtime);
  }

  /**
   * Creates a video generation task.
   * 
   * @remarks
   * Creates a video generation task by submitting a JSON body through a POST request. This operation supports calls from Alibaba Cloud accounts and RAM users. The task ownership is determined by the verified x-acs-account-id. Before creation, the system verifies the activated instances of the account. Use the returned taskId to query the progress and results. For accepted tasks that fail during preparation, refer to data.code and data.message for the cause of failure.
   * 
   * @param request - CreateVideoTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateVideoTaskResponse
   */
  async createVideoTaskWithOptions(request: $_model.CreateVideoTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateVideoTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.input)) {
      body["input"] = request.input;
    }

    if (!$dara.isNull(request.model)) {
      body["model"] = request.model;
    }

    if (!$dara.isNull(request.parameters)) {
      body["parameters"] = request.parameters;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateVideoTask",
      version: "2026-11-20",
      protocol: "HTTPS",
      pathname: `/qwensuitecre/v1/video/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateVideoTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateVideoTaskResponse({}));
  }

  /**
   * Creates a video generation task.
   * 
   * @remarks
   * Creates a video generation task by submitting a JSON body through a POST request. This operation supports calls from Alibaba Cloud accounts and RAM users. The task ownership is determined by the verified x-acs-account-id. Before creation, the system verifies the activated instances of the account. Use the returned taskId to query the progress and results. For accepted tasks that fail during preparation, refer to data.code and data.message for the cause of failure.
   * 
   * @param request - CreateVideoTaskRequest
   * @returns CreateVideoTaskResponse
   */
  async createVideoTask(request: $_model.CreateVideoTaskRequest): Promise<$_model.CreateVideoTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createVideoTaskWithOptions(request, headers, runtime);
  }

  /**
   * Creates a viral video replication task.
   * 
   * @remarks
   * Creates a viral video replication task by submitting a JSON payload in a POST request. This operation supports calls from Alibaba Cloud accounts and RAM users. The task ownership is determined by the verified x-acs-account-id. Before creation, the system verifies the activated instance of the Alibaba Cloud account. After the task is created, use the taskId to call GetGenerationTask. If task preparation fails, the response may still return HTTP 200 and a top-level OK status. Check data.taskStatus, data.code, and data.message for details. Each submission generates a unique task ID.
   * 
   * @param request - CreateViralReplicaTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateViralReplicaTaskResponse
   */
  async createViralReplicaTaskWithOptions(request: $_model.CreateViralReplicaTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateViralReplicaTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.input)) {
      body["input"] = request.input;
    }

    if (!$dara.isNull(request.parameters)) {
      body["parameters"] = request.parameters;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateViralReplicaTask",
      version: "2026-11-20",
      protocol: "HTTPS",
      pathname: `/qwensuitecre/v1/replica/create`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateViralReplicaTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateViralReplicaTaskResponse({}));
  }

  /**
   * Creates a viral video replication task.
   * 
   * @remarks
   * Creates a viral video replication task by submitting a JSON payload in a POST request. This operation supports calls from Alibaba Cloud accounts and RAM users. The task ownership is determined by the verified x-acs-account-id. Before creation, the system verifies the activated instance of the Alibaba Cloud account. After the task is created, use the taskId to call GetGenerationTask. If task preparation fails, the response may still return HTTP 200 and a top-level OK status. Check data.taskStatus, data.code, and data.message for details. Each submission generates a unique task ID.
   * 
   * @param request - CreateViralReplicaTaskRequest
   * @returns CreateViralReplicaTaskResponse
   */
  async createViralReplicaTask(request: $_model.CreateViralReplicaTaskRequest): Promise<$_model.CreateViralReplicaTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createViralReplicaTaskWithOptions(request, headers, runtime);
  }

  /**
   * Queries the details of a production task.
   * 
   * @remarks
   * Queries video generation or viral video replica tasks under the current Alibaba Cloud account by using the taskId returned by the create operation. This operation supports both the Alibaba Cloud account and RAM users. It uses a GET request without a body, and the taskId is passed once as a query parameter. If the task is not found, HTTP 404 and TaskNotFound are returned.
   * 
   * @param request - GetGenerationTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetGenerationTaskResponse
   */
  async getGenerationTaskWithOptions(request: $_model.GetGenerationTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetGenerationTaskResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.taskId)) {
      query["taskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetGenerationTask",
      version: "2026-11-20",
      protocol: "HTTPS",
      pathname: `/qwensuitecre/v1/task/query`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetGenerationTaskResponse>(await this.callApi(params, req, runtime), new $_model.GetGenerationTaskResponse({}));
  }

  /**
   * Queries the details of a production task.
   * 
   * @remarks
   * Queries video generation or viral video replica tasks under the current Alibaba Cloud account by using the taskId returned by the create operation. This operation supports both the Alibaba Cloud account and RAM users. It uses a GET request without a body, and the taskId is passed once as a query parameter. If the task is not found, HTTP 404 and TaskNotFound are returned.
   * 
   * @param request - GetGenerationTaskRequest
   * @returns GetGenerationTaskResponse
   */
  async getGenerationTask(request: $_model.GetGenerationTaskRequest): Promise<$_model.GetGenerationTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getGenerationTaskWithOptions(request, headers, runtime);
  }

}
