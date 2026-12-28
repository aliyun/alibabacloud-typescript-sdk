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
    this._productId = "SfmMultiModalApp";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("sfmmultimodalapp", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 创建端到端应用
   * 
   * @param tmpReq - CreateAudioAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAudioAppResponse
   */
  async createAudioAppWithOptions(tmpReq: $_model.CreateAudioAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAudioAppResponse> {
    tmpReq.validate();
    let request = new $_model.CreateAudioAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.modelConfig)) {
      request.modelConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelConfig, "ModelConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.modelConfigShrink)) {
      query["ModelConfig"] = request.modelConfigShrink;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAudioApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAudioAppResponse>(await this.callApi(params, req, runtime), new $_model.CreateAudioAppResponse({}));
  }

  /**
   * 创建端到端应用
   * 
   * @param request - CreateAudioAppRequest
   * @returns CreateAudioAppResponse
   */
  async createAudioApp(request: $_model.CreateAudioAppRequest): Promise<$_model.CreateAudioAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createAudioAppWithOptions(request, runtime);
  }

  /**
   * 指令创建
   * 
   * @param tmpReq - CreateCommandRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCommandResponse
   */
  async createCommandWithOptions(tmpReq: $_model.CreateCommandRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCommandResponse> {
    tmpReq.validate();
    let request = new $_model.CreateCommandShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.toolExamples)) {
      request.toolExamplesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.toolExamples, "ToolExamples", "json");
    }

    if (!$dara.isNull(tmpReq.toolParams)) {
      request.toolParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.toolParams, "ToolParams", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.domainCode)) {
      query["DomainCode"] = request.domainCode;
    }

    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.replyMode)) {
      query["ReplyMode"] = request.replyMode;
    }

    if (!$dara.isNull(request.toolDescription)) {
      query["ToolDescription"] = request.toolDescription;
    }

    if (!$dara.isNull(request.toolExamplesShrink)) {
      query["ToolExamples"] = request.toolExamplesShrink;
    }

    if (!$dara.isNull(request.toolName)) {
      query["ToolName"] = request.toolName;
    }

    if (!$dara.isNull(request.toolParamsShrink)) {
      query["ToolParams"] = request.toolParamsShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCommand",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCommandResponse>(await this.callApi(params, req, runtime), new $_model.CreateCommandResponse({}));
  }

  /**
   * 指令创建
   * 
   * @param request - CreateCommandRequest
   * @returns CreateCommandResponse
   */
  async createCommand(request: $_model.CreateCommandRequest): Promise<$_model.CreateCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCommandWithOptions(request, runtime);
  }

  /**
   * 新增用户记忆
   * 
   * @param tmpReq - CreateMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMemoryResponse
   */
  async createMemoryWithOptions(tmpReq: $_model.CreateMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMemoryResponse> {
    tmpReq.validate();
    let request = new $_model.CreateMemoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.metaData)) {
      request.metaDataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.metaData, "MetaData", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.autoUpdate)) {
      query["AutoUpdate"] = request.autoUpdate;
    }

    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.expirationTime)) {
      query["ExpirationTime"] = request.expirationTime;
    }

    if (!$dara.isNull(request.messagesJson)) {
      query["MessagesJson"] = request.messagesJson;
    }

    if (!$dara.isNull(request.metaDataShrink)) {
      query["MetaData"] = request.metaDataShrink;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMemory",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMemoryResponse>(await this.callApi(params, req, runtime), new $_model.CreateMemoryResponse({}));
  }

  /**
   * 新增用户记忆
   * 
   * @param request - CreateMemoryRequest
   * @returns CreateMemoryResponse
   */
  async createMemory(request: $_model.CreateMemoryRequest): Promise<$_model.CreateMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMemoryWithOptions(request, runtime);
  }

  /**
   * 创建多模态应用
   * 
   * @param tmpReq - CreateMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateMmAppResponse
   */
  async createMmAppWithOptions(tmpReq: $_model.CreateMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateMmAppResponse> {
    tmpReq.validate();
    let request = new $_model.CreateMmAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.bindingConfig)) {
      request.bindingConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.bindingConfig, "BindingConfig", "json");
    }

    if (!$dara.isNull(tmpReq.conversationConfig)) {
      request.conversationConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.conversationConfig, "ConversationConfig", "json");
    }

    if (!$dara.isNull(tmpReq.modelConfig)) {
      request.modelConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelConfig, "ModelConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.bindingConfigShrink)) {
      query["BindingConfig"] = request.bindingConfigShrink;
    }

    if (!$dara.isNull(request.conversationConfigShrink)) {
      query["ConversationConfig"] = request.conversationConfigShrink;
    }

    if (!$dara.isNull(request.modelConfigShrink)) {
      query["ModelConfig"] = request.modelConfigShrink;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateMmAppResponse>(await this.callApi(params, req, runtime), new $_model.CreateMmAppResponse({}));
  }

  /**
   * 创建多模态应用
   * 
   * @param request - CreateMmAppRequest
   * @returns CreateMmAppResponse
   */
  async createMmApp(request: $_model.CreateMmAppRequest): Promise<$_model.CreateMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createMmAppWithOptions(request, runtime);
  }

  /**
   * 创建用户画像配置
   * 
   * @param tmpReq - CreateProfileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateProfileResponse
   */
  async createProfileWithOptions(tmpReq: $_model.CreateProfileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateProfileResponse> {
    tmpReq.validate();
    let request = new $_model.CreateProfileShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.attributes)) {
      request.attributesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.attributes, "Attributes", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.attributesShrink)) {
      query["Attributes"] = request.attributesShrink;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateProfile",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateProfileResponse>(await this.callApi(params, req, runtime), new $_model.CreateProfileResponse({}));
  }

  /**
   * 创建用户画像配置
   * 
   * @param request - CreateProfileRequest
   * @returns CreateProfileResponse
   */
  async createProfile(request: $_model.CreateProfileRequest): Promise<$_model.CreateProfileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createProfileWithOptions(request, runtime);
  }

  /**
   * 删除指令
   * 
   * @param request - DeleteCommandRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCommandResponse
   */
  async deleteCommandWithOptions(request: $_model.DeleteCommandRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCommandResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.domainCode)) {
      query["DomainCode"] = request.domainCode;
    }

    if (!$dara.isNull(request.toolId)) {
      query["ToolId"] = request.toolId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCommand",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCommandResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCommandResponse({}));
  }

  /**
   * 删除指令
   * 
   * @param request - DeleteCommandRequest
   * @returns DeleteCommandResponse
   */
  async deleteCommand(request: $_model.DeleteCommandRequest): Promise<$_model.DeleteCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCommandWithOptions(request, runtime);
  }

  /**
   * 删除用户记忆
   * 
   * @param request - DeleteMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMemoryResponse
   */
  async deleteMemoryWithOptions(request: $_model.DeleteMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.memoryNodeId)) {
      query["MemoryNodeId"] = request.memoryNodeId;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMemory",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMemoryResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMemoryResponse({}));
  }

  /**
   * 删除用户记忆
   * 
   * @param request - DeleteMemoryRequest
   * @returns DeleteMemoryResponse
   */
  async deleteMemory(request: $_model.DeleteMemoryRequest): Promise<$_model.DeleteMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMemoryWithOptions(request, runtime);
  }

  /**
   * 删除多模态应用
   * 
   * @param request - DeleteMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMmAppResponse
   */
  async deleteMmAppWithOptions(request: $_model.DeleteMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMmAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMmAppResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMmAppResponse({}));
  }

  /**
   * 删除多模态应用
   * 
   * @param request - DeleteMmAppRequest
   * @returns DeleteMmAppResponse
   */
  async deleteMmApp(request: $_model.DeleteMmAppRequest): Promise<$_model.DeleteMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMmAppWithOptions(request, runtime);
  }

  /**
   * 删除用户画像配置
   * 
   * @param request - DeleteProfileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteProfileResponse
   */
  async deleteProfileWithOptions(request: $_model.DeleteProfileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteProfileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteProfile",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteProfileResponse>(await this.callApi(params, req, runtime), new $_model.DeleteProfileResponse({}));
  }

  /**
   * 删除用户画像配置
   * 
   * @param request - DeleteProfileRequest
   * @returns DeleteProfileResponse
   */
  async deleteProfile(request: $_model.DeleteProfileRequest): Promise<$_model.DeleteProfileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteProfileWithOptions(request, runtime);
  }

  /**
   * 指令详情
   * 
   * @param request - DescribeCommandRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCommandResponse
   */
  async describeCommandWithOptions(request: $_model.DescribeCommandRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCommandResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.domainCode)) {
      query["DomainCode"] = request.domainCode;
    }

    if (!$dara.isNull(request.toolId)) {
      query["ToolId"] = request.toolId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCommand",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCommandResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCommandResponse({}));
  }

  /**
   * 指令详情
   * 
   * @param request - DescribeCommandRequest
   * @returns DescribeCommandResponse
   */
  async describeCommand(request: $_model.DescribeCommandRequest): Promise<$_model.DescribeCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCommandWithOptions(request, runtime);
  }

  /**
   * 多模态应用详情
   * 
   * @param request - DescribeMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeMmAppResponse
   */
  async describeMmAppWithOptions(request: $_model.DescribeMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeMmAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeMmAppResponse>(await this.callApi(params, req, runtime), new $_model.DescribeMmAppResponse({}));
  }

  /**
   * 多模态应用详情
   * 
   * @param request - DescribeMmAppRequest
   * @returns DescribeMmAppResponse
   */
  async describeMmApp(request: $_model.DescribeMmAppRequest): Promise<$_model.DescribeMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeMmAppWithOptions(request, runtime);
  }

  /**
   * 设备信息查询
   * 
   * @param request - DevicePageRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DevicePageResponse
   */
  async devicePageWithOptions(request: $_model.DevicePageRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DevicePageResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.deviceName)) {
      query["DeviceName"] = request.deviceName;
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
      action: "DevicePage",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DevicePageResponse>(await this.callApi(params, req, runtime), new $_model.DevicePageResponse({}));
  }

  /**
   * 设备信息查询
   * 
   * @param request - DevicePageRequest
   * @returns DevicePageResponse
   */
  async devicePage(request: $_model.DevicePageRequest): Promise<$_model.DevicePageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.devicePageWithOptions(request, runtime);
  }

  /**
   * 修改设备状态
   * 
   * @param request - DeviceUpdateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeviceUpdateResponse
   */
  async deviceUpdateWithOptions(request: $_model.DeviceUpdateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeviceUpdateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.deviceName)) {
      query["DeviceName"] = request.deviceName;
    }

    if (!$dara.isNull(request.remark)) {
      query["Remark"] = request.remark;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeviceUpdate",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeviceUpdateResponse>(await this.callApi(params, req, runtime), new $_model.DeviceUpdateResponse({}));
  }

  /**
   * 修改设备状态
   * 
   * @param request - DeviceUpdateRequest
   * @returns DeviceUpdateResponse
   */
  async deviceUpdate(request: $_model.DeviceUpdateRequest): Promise<$_model.DeviceUpdateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deviceUpdateWithOptions(request, runtime);
  }

  /**
   * 并行仲裁的仲裁结果上传
   * 
   * @param tmpReq - InterruptForArbitrationRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns InterruptForArbitrationResponse
   */
  async interruptForArbitrationWithOptions(tmpReq: $_model.InterruptForArbitrationRequest, runtime: $dara.RuntimeOptions): Promise<$_model.InterruptForArbitrationResponse> {
    tmpReq.validate();
    let request = new $_model.InterruptForArbitrationShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.interrupt)) {
      request.interruptShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.interrupt, "Interrupt", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.chatId)) {
      query["ChatId"] = request.chatId;
    }

    if (!$dara.isNull(request.hubRequestId)) {
      query["HubRequestId"] = request.hubRequestId;
    }

    if (!$dara.isNull(request.interruptShrink)) {
      query["Interrupt"] = request.interruptShrink;
    }

    if (!$dara.isNull(request.sessionId)) {
      query["SessionId"] = request.sessionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "InterruptForArbitration",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.InterruptForArbitrationResponse>(await this.callApi(params, req, runtime), new $_model.InterruptForArbitrationResponse({}));
  }

  /**
   * 并行仲裁的仲裁结果上传
   * 
   * @param request - InterruptForArbitrationRequest
   * @returns InterruptForArbitrationResponse
   */
  async interruptForArbitration(request: $_model.InterruptForArbitrationRequest): Promise<$_model.InterruptForArbitrationResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.interruptForArbitrationWithOptions(request, runtime);
  }

  /**
   * 指令列表
   * 
   * @param request - ListCommandRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCommandResponse
   */
  async listCommandWithOptions(request: $_model.ListCommandRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCommandResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.domainCode)) {
      query["DomainCode"] = request.domainCode;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.toolName)) {
      query["ToolName"] = request.toolName;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCommand",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCommandResponse>(await this.callApi(params, req, runtime), new $_model.ListCommandResponse({}));
  }

  /**
   * 指令列表
   * 
   * @param request - ListCommandRequest
   * @returns ListCommandResponse
   */
  async listCommand(request: $_model.ListCommandRequest): Promise<$_model.ListCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCommandWithOptions(request, runtime);
  }

  /**
   * 指令类型列表查询
   * 
   * @param request - ListDomainRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListDomainResponse
   */
  async listDomainWithOptions(request: $_model.ListDomainRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListDomainResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListDomain",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListDomainResponse>(await this.callApi(params, req, runtime), new $_model.ListDomainResponse({}));
  }

  /**
   * 指令类型列表查询
   * 
   * @param request - ListDomainRequest
   * @returns ListDomainResponse
   */
  async listDomain(request: $_model.ListDomainRequest): Promise<$_model.ListDomainResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listDomainWithOptions(request, runtime);
  }

  /**
   * 获取多模态应用列表
   * 
   * @param request - ListMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMmAppResponse
   */
  async listMmAppWithOptions(request: $_model.ListMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListMmAppResponse> {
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
      action: "ListMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMmAppResponse>(await this.callApi(params, req, runtime), new $_model.ListMmAppResponse({}));
  }

  /**
   * 获取多模态应用列表
   * 
   * @param request - ListMmAppRequest
   * @returns ListMmAppResponse
   */
  async listMmApp(request: $_model.ListMmAppRequest): Promise<$_model.ListMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listMmAppWithOptions(request, runtime);
  }

  /**
   * 应用发布列表
   * 
   * @param request - ListPublishedMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListPublishedMmAppResponse
   */
  async listPublishedMmAppWithOptions(request: $_model.ListPublishedMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListPublishedMmAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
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
      action: "ListPublishedMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListPublishedMmAppResponse>(await this.callApi(params, req, runtime), new $_model.ListPublishedMmAppResponse({}));
  }

  /**
   * 应用发布列表
   * 
   * @param request - ListPublishedMmAppRequest
   * @returns ListPublishedMmAppResponse
   */
  async listPublishedMmApp(request: $_model.ListPublishedMmAppRequest): Promise<$_model.ListPublishedMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listPublishedMmAppWithOptions(request, runtime);
  }

  /**
   * 查询音色列表
   * 
   * @param request - ListVoiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListVoiceResponse
   */
  async listVoiceWithOptions(request: $_model.ListVoiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListVoiceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListVoice",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListVoiceResponse>(await this.callApi(params, req, runtime), new $_model.ListVoiceResponse({}));
  }

  /**
   * 查询音色列表
   * 
   * @param request - ListVoiceRequest
   * @returns ListVoiceResponse
   */
  async listVoice(request: $_model.ListVoiceRequest): Promise<$_model.ListVoiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listVoiceWithOptions(request, runtime);
  }

  /**
   * 多模态应用绑定MCP
   * 
   * @param tmpReq - MmAppBindingMcpRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MmAppBindingMcpResponse
   */
  async mmAppBindingMcpWithOptions(tmpReq: $_model.MmAppBindingMcpRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MmAppBindingMcpResponse> {
    tmpReq.validate();
    let request = new $_model.MmAppBindingMcpShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.mcps)) {
      request.mcpsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.mcps, "Mcps", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.mcpsShrink)) {
      query["Mcps"] = request.mcpsShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MmAppBindingMcp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MmAppBindingMcpResponse>(await this.callApi(params, req, runtime), new $_model.MmAppBindingMcpResponse({}));
  }

  /**
   * 多模态应用绑定MCP
   * 
   * @param request - MmAppBindingMcpRequest
   * @returns MmAppBindingMcpResponse
   */
  async mmAppBindingMcp(request: $_model.MmAppBindingMcpRequest): Promise<$_model.MmAppBindingMcpResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.mmAppBindingMcpWithOptions(request, runtime);
  }

  /**
   * 多模态应用绑定知识库
   * 
   * @param tmpReq - MmAppBindingRagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MmAppBindingRagResponse
   */
  async mmAppBindingRagWithOptions(tmpReq: $_model.MmAppBindingRagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.MmAppBindingRagResponse> {
    tmpReq.validate();
    let request = new $_model.MmAppBindingRagShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.knowledgeBaseCodeList)) {
      request.knowledgeBaseCodeListShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.knowledgeBaseCodeList, "KnowledgeBaseCodeList", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.knowledgeBaseCodeListShrink)) {
      query["KnowledgeBaseCodeList"] = request.knowledgeBaseCodeListShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MmAppBindingRag",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MmAppBindingRagResponse>(await this.callApi(params, req, runtime), new $_model.MmAppBindingRagResponse({}));
  }

  /**
   * 多模态应用绑定知识库
   * 
   * @param request - MmAppBindingRagRequest
   * @returns MmAppBindingRagResponse
   */
  async mmAppBindingRag(request: $_model.MmAppBindingRagRequest): Promise<$_model.MmAppBindingRagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.mmAppBindingRagWithOptions(request, runtime);
  }

  /**
   * 变更用户记忆配置
   * 
   * @param request - PatchMemoryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PatchMemoryConfigResponse
   */
  async patchMemoryConfigWithOptions(request: $_model.PatchMemoryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PatchMemoryConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.autoUpdate)) {
      query["AutoUpdate"] = request.autoUpdate;
    }

    if (!$dara.isNull(request.expirationTime)) {
      query["ExpirationTime"] = request.expirationTime;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.threshold)) {
      query["Threshold"] = request.threshold;
    }

    if (!$dara.isNull(request.topK)) {
      query["TopK"] = request.topK;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PatchMemoryConfig",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PatchMemoryConfigResponse>(await this.callApi(params, req, runtime), new $_model.PatchMemoryConfigResponse({}));
  }

  /**
   * 变更用户记忆配置
   * 
   * @param request - PatchMemoryConfigRequest
   * @returns PatchMemoryConfigResponse
   */
  async patchMemoryConfig(request: $_model.PatchMemoryConfigRequest): Promise<$_model.PatchMemoryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.patchMemoryConfigWithOptions(request, runtime);
  }

  /**
   * 多模态应用发布
   * 
   * @param request - PublishMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PublishMmAppResponse
   */
  async publishMmAppWithOptions(request: $_model.PublishMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.PublishMmAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PublishMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PublishMmAppResponse>(await this.callApi(params, req, runtime), new $_model.PublishMmAppResponse({}));
  }

  /**
   * 多模态应用发布
   * 
   * @param request - PublishMmAppRequest
   * @returns PublishMmAppResponse
   */
  async publishMmApp(request: $_model.PublishMmAppRequest): Promise<$_model.PublishMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.publishMmAppWithOptions(request, runtime);
  }

  /**
   * 额度使用量查询
   * 
   * @param request - QueryAppQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryAppQuotaResponse
   */
  async queryAppQuotaWithOptions(request: $_model.QueryAppQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryAppQuotaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryAppQuota",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryAppQuotaResponse>(await this.callApi(params, req, runtime), new $_model.QueryAppQuotaResponse({}));
  }

  /**
   * 额度使用量查询
   * 
   * @param request - QueryAppQuotaRequest
   * @returns QueryAppQuotaResponse
   */
  async queryAppQuota(request: $_model.QueryAppQuotaRequest): Promise<$_model.QueryAppQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryAppQuotaWithOptions(request, runtime);
  }

  /**
   * 查询用户记忆配置
   * 
   * @param request - QueryMemoryConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMemoryConfigResponse
   */
  async queryMemoryConfigWithOptions(request: $_model.QueryMemoryConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMemoryConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMemoryConfig",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMemoryConfigResponse>(await this.callApi(params, req, runtime), new $_model.QueryMemoryConfigResponse({}));
  }

  /**
   * 查询用户记忆配置
   * 
   * @param request - QueryMemoryConfigRequest
   * @returns QueryMemoryConfigResponse
   */
  async queryMemoryConfig(request: $_model.QueryMemoryConfigRequest): Promise<$_model.QueryMemoryConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMemoryConfigWithOptions(request, runtime);
  }

  /**
   * 查询用户记忆列表
   * 
   * @param request - QueryMemoryListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMemoryListResponse
   */
  async queryMemoryListWithOptions(request: $_model.QueryMemoryListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMemoryListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.projectId)) {
      query["ProjectId"] = request.projectId;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMemoryList",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMemoryListResponse>(await this.callApi(params, req, runtime), new $_model.QueryMemoryListResponse({}));
  }

  /**
   * 查询用户记忆列表
   * 
   * @param request - QueryMemoryListRequest
   * @returns QueryMemoryListResponse
   */
  async queryMemoryList(request: $_model.QueryMemoryListRequest): Promise<$_model.QueryMemoryListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMemoryListWithOptions(request, runtime);
  }

  /**
   * 查询用户画像配置
   * 
   * @param request - QueryProfileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryProfileResponse
   */
  async queryProfileWithOptions(request: $_model.QueryProfileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryProfileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryProfile",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryProfileResponse>(await this.callApi(params, req, runtime), new $_model.QueryProfileResponse({}));
  }

  /**
   * 查询用户画像配置
   * 
   * @param request - QueryProfileRequest
   * @returns QueryProfileResponse
   */
  async queryProfile(request: $_model.QueryProfileRequest): Promise<$_model.QueryProfileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryProfileWithOptions(request, runtime);
  }

  /**
   * 查询选项
   * 
   * @param request - QuerySelectOptionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySelectOptionsResponse
   */
  async querySelectOptionsWithOptions(request: $_model.QuerySelectOptionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySelectOptionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySelectOptions",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySelectOptionsResponse>(await this.callApi(params, req, runtime), new $_model.QuerySelectOptionsResponse({}));
  }

  /**
   * 查询选项
   * 
   * @param request - QuerySelectOptionsRequest
   * @returns QuerySelectOptionsResponse
   */
  async querySelectOptions(request: $_model.QuerySelectOptionsRequest): Promise<$_model.QuerySelectOptionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySelectOptionsWithOptions(request, runtime);
  }

  /**
   * 查询用户画像
   * 
   * @param request - QueryUserProfileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryUserProfileResponse
   */
  async queryUserProfileWithOptions(request: $_model.QueryUserProfileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryUserProfileResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryUserProfile",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryUserProfileResponse>(await this.callApi(params, req, runtime), new $_model.QueryUserProfileResponse({}));
  }

  /**
   * 查询用户画像
   * 
   * @param request - QueryUserProfileRequest
   * @returns QueryUserProfileResponse
   */
  async queryUserProfile(request: $_model.QueryUserProfileRequest): Promise<$_model.QueryUserProfileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryUserProfileWithOptions(request, runtime);
  }

  /**
   * 更新端到端应用和绑定信息
   * 
   * @param tmpReq - UpdateAudioAppAndBindingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateAudioAppAndBindingResponse
   */
  async updateAudioAppAndBindingWithOptions(tmpReq: $_model.UpdateAudioAppAndBindingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateAudioAppAndBindingResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateAudioAppAndBindingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.modelConfig)) {
      request.modelConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelConfig, "ModelConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.modelConfigShrink)) {
      query["ModelConfig"] = request.modelConfigShrink;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateAudioAppAndBinding",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateAudioAppAndBindingResponse>(await this.callApi(params, req, runtime), new $_model.UpdateAudioAppAndBindingResponse({}));
  }

  /**
   * 更新端到端应用和绑定信息
   * 
   * @param request - UpdateAudioAppAndBindingRequest
   * @returns UpdateAudioAppAndBindingResponse
   */
  async updateAudioAppAndBinding(request: $_model.UpdateAudioAppAndBindingRequest): Promise<$_model.UpdateAudioAppAndBindingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateAudioAppAndBindingWithOptions(request, runtime);
  }

  /**
   * 指令更新
   * 
   * @param tmpReq - UpdateCommandRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateCommandResponse
   */
  async updateCommandWithOptions(tmpReq: $_model.UpdateCommandRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateCommandResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateCommandShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.toolExamples)) {
      request.toolExamplesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.toolExamples, "ToolExamples", "json");
    }

    if (!$dara.isNull(tmpReq.toolParams)) {
      request.toolParamsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.toolParams, "ToolParams", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.domainCode)) {
      query["DomainCode"] = request.domainCode;
    }

    if (!$dara.isNull(request.domainName)) {
      query["DomainName"] = request.domainName;
    }

    if (!$dara.isNull(request.replyMode)) {
      query["ReplyMode"] = request.replyMode;
    }

    if (!$dara.isNull(request.toolDescription)) {
      query["ToolDescription"] = request.toolDescription;
    }

    if (!$dara.isNull(request.toolExamplesShrink)) {
      query["ToolExamples"] = request.toolExamplesShrink;
    }

    if (!$dara.isNull(request.toolId)) {
      query["ToolId"] = request.toolId;
    }

    if (!$dara.isNull(request.toolName)) {
      query["ToolName"] = request.toolName;
    }

    if (!$dara.isNull(request.toolParamsShrink)) {
      query["ToolParams"] = request.toolParamsShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateCommand",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateCommandResponse>(await this.callApi(params, req, runtime), new $_model.UpdateCommandResponse({}));
  }

  /**
   * 指令更新
   * 
   * @param request - UpdateCommandRequest
   * @returns UpdateCommandResponse
   */
  async updateCommand(request: $_model.UpdateCommandRequest): Promise<$_model.UpdateCommandResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateCommandWithOptions(request, runtime);
  }

  /**
   * 更新用户记忆
   * 
   * @param tmpReq - UpdateMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMemoryResponse
   */
  async updateMemoryWithOptions(tmpReq: $_model.UpdateMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMemoryResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMemoryShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.metaData)) {
      request.metaDataShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.metaData, "MetaData", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.memoryNodeId)) {
      query["MemoryNodeId"] = request.memoryNodeId;
    }

    if (!$dara.isNull(request.metaDataShrink)) {
      query["MetaData"] = request.metaDataShrink;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMemory",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMemoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMemoryResponse({}));
  }

  /**
   * 更新用户记忆
   * 
   * @param request - UpdateMemoryRequest
   * @returns UpdateMemoryResponse
   */
  async updateMemory(request: $_model.UpdateMemoryRequest): Promise<$_model.UpdateMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMemoryWithOptions(request, runtime);
  }

  /**
   * 多模态应用更新
   * 
   * @param tmpReq - UpdateMmAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppResponse
   */
  async updateMmAppWithOptions(tmpReq: $_model.UpdateMmAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMmAppShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.bindingConfig)) {
      request.bindingConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.bindingConfig, "BindingConfig", "json");
    }

    if (!$dara.isNull(tmpReq.conversationConfig)) {
      request.conversationConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.conversationConfig, "ConversationConfig", "json");
    }

    if (!$dara.isNull(tmpReq.modelConfig)) {
      request.modelConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelConfig, "ModelConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.bindingConfigShrink)) {
      query["BindingConfig"] = request.bindingConfigShrink;
    }

    if (!$dara.isNull(request.conversationConfigShrink)) {
      query["ConversationConfig"] = request.conversationConfigShrink;
    }

    if (!$dara.isNull(request.modelConfigShrink)) {
      query["ModelConfig"] = request.modelConfigShrink;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmApp",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppResponse({}));
  }

  /**
   * 多模态应用更新
   * 
   * @param request - UpdateMmAppRequest
   * @returns UpdateMmAppResponse
   */
  async updateMmApp(request: $_model.UpdateMmAppRequest): Promise<$_model.UpdateMmAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppWithOptions(request, runtime);
  }

  /**
   * 更新应用和绑定信息
   * 
   * @param tmpReq - UpdateMmAppAndBindingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppAndBindingResponse
   */
  async updateMmAppAndBindingWithOptions(tmpReq: $_model.UpdateMmAppAndBindingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppAndBindingResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMmAppAndBindingShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.bindingConfig)) {
      request.bindingConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.bindingConfig, "BindingConfig", "json");
    }

    if (!$dara.isNull(tmpReq.conversationConfig)) {
      request.conversationConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.conversationConfig, "ConversationConfig", "json");
    }

    if (!$dara.isNull(tmpReq.memoryConfig)) {
      request.memoryConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.memoryConfig, "MemoryConfig", "json");
    }

    if (!$dara.isNull(tmpReq.modelConfig)) {
      request.modelConfigShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.modelConfig, "ModelConfig", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.appName)) {
      query["AppName"] = request.appName;
    }

    if (!$dara.isNull(request.bindingConfigShrink)) {
      query["BindingConfig"] = request.bindingConfigShrink;
    }

    if (!$dara.isNull(request.conversationConfigShrink)) {
      query["ConversationConfig"] = request.conversationConfigShrink;
    }

    if (!$dara.isNull(request.memoryConfigShrink)) {
      query["MemoryConfig"] = request.memoryConfigShrink;
    }

    if (!$dara.isNull(request.modelConfigShrink)) {
      query["ModelConfig"] = request.modelConfigShrink;
    }

    if (!$dara.isNull(request.prompt)) {
      query["Prompt"] = request.prompt;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmAppAndBinding",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppAndBindingResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppAndBindingResponse({}));
  }

  /**
   * 更新应用和绑定信息
   * 
   * @param request - UpdateMmAppAndBindingRequest
   * @returns UpdateMmAppAndBindingResponse
   */
  async updateMmAppAndBinding(request: $_model.UpdateMmAppAndBindingRequest): Promise<$_model.UpdateMmAppAndBindingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppAndBindingWithOptions(request, runtime);
  }

  /**
   * 修改多模态应用长期记忆开关
   * 
   * @param request - UpdateMmAppMemoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppMemoryResponse
   */
  async updateMmAppMemoryWithOptions(request: $_model.UpdateMmAppMemoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppMemoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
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
      action: "UpdateMmAppMemory",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppMemoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppMemoryResponse({}));
  }

  /**
   * 修改多模态应用长期记忆开关
   * 
   * @param request - UpdateMmAppMemoryRequest
   * @returns UpdateMmAppMemoryResponse
   */
  async updateMmAppMemory(request: $_model.UpdateMmAppMemoryRequest): Promise<$_model.UpdateMmAppMemoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppMemoryWithOptions(request, runtime);
  }

  /**
   * 修改知识库开关
   * 
   * @param request - UpdateMmAppRagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppRagResponse
   */
  async updateMmAppRagWithOptions(request: $_model.UpdateMmAppRagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppRagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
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
      action: "UpdateMmAppRag",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppRagResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppRagResponse({}));
  }

  /**
   * 修改知识库开关
   * 
   * @param request - UpdateMmAppRagRequest
   * @returns UpdateMmAppRagResponse
   */
  async updateMmAppRag(request: $_model.UpdateMmAppRagRequest): Promise<$_model.UpdateMmAppRagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppRagWithOptions(request, runtime);
  }

  /**
   * 修改知识库配置
   * 
   * @param request - UpdateMmAppRagConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppRagConfigResponse
   */
  async updateMmAppRagConfigWithOptions(request: $_model.UpdateMmAppRagConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppRagConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.promptStrategy)) {
      query["PromptStrategy"] = request.promptStrategy;
    }

    if (!$dara.isNull(request.retrieveMaxLength)) {
      query["RetrieveMaxLength"] = request.retrieveMaxLength;
    }

    if (!$dara.isNull(request.topK)) {
      query["TopK"] = request.topK;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmAppRagConfig",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppRagConfigResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppRagConfigResponse({}));
  }

  /**
   * 修改知识库配置
   * 
   * @param request - UpdateMmAppRagConfigRequest
   * @returns UpdateMmAppRagConfigResponse
   */
  async updateMmAppRagConfig(request: $_model.UpdateMmAppRagConfigRequest): Promise<$_model.UpdateMmAppRagConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppRagConfigWithOptions(request, runtime);
  }

  /**
   * 修改知识库权重
   * 
   * @param tmpReq - UpdateMmAppRagWeightRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppRagWeightResponse
   */
  async updateMmAppRagWeightWithOptions(tmpReq: $_model.UpdateMmAppRagWeightRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppRagWeightResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateMmAppRagWeightShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.rankWeights)) {
      request.rankWeightsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.rankWeights, "RankWeights", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.rankWeightsShrink)) {
      query["RankWeights"] = request.rankWeightsShrink;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMmAppRagWeight",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppRagWeightResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppRagWeightResponse({}));
  }

  /**
   * 修改知识库权重
   * 
   * @param request - UpdateMmAppRagWeightRequest
   * @returns UpdateMmAppRagWeightResponse
   */
  async updateMmAppRagWeight(request: $_model.UpdateMmAppRagWeightRequest): Promise<$_model.UpdateMmAppRagWeightResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppRagWeightWithOptions(request, runtime);
  }

  /**
   * 修改应用承接语开关
   * 
   * @param request - UpdateMmAppTransitionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMmAppTransitionResponse
   */
  async updateMmAppTransitionWithOptions(request: $_model.UpdateMmAppTransitionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMmAppTransitionResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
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
      action: "UpdateMmAppTransition",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMmAppTransitionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMmAppTransitionResponse({}));
  }

  /**
   * 修改应用承接语开关
   * 
   * @param request - UpdateMmAppTransitionRequest
   * @returns UpdateMmAppTransitionResponse
   */
  async updateMmAppTransition(request: $_model.UpdateMmAppTransitionRequest): Promise<$_model.UpdateMmAppTransitionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMmAppTransitionWithOptions(request, runtime);
  }

  /**
   * 变更用户画像配置
   * 
   * @param tmpReq - UpdateProfileRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateProfileResponse
   */
  async updateProfileWithOptions(tmpReq: $_model.UpdateProfileRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateProfileResponse> {
    tmpReq.validate();
    let request = new $_model.UpdateProfileShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.attributesOperations)) {
      request.attributesOperationsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.attributesOperations, "AttributesOperations", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appId)) {
      query["AppId"] = request.appId;
    }

    if (!$dara.isNull(request.attributesOperationsShrink)) {
      query["AttributesOperations"] = request.attributesOperationsShrink;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.userDefinedId)) {
      query["UserDefinedId"] = request.userDefinedId;
    }

    if (!$dara.isNull(request.workspaceId)) {
      query["WorkspaceId"] = request.workspaceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateProfile",
      version: "2025-09-09",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateProfileResponse>(await this.callApi(params, req, runtime), new $_model.UpdateProfileResponse({}));
  }

  /**
   * 变更用户画像配置
   * 
   * @param request - UpdateProfileRequest
   * @returns UpdateProfileResponse
   */
  async updateProfile(request: $_model.UpdateProfileRequest): Promise<$_model.UpdateProfileResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateProfileWithOptions(request, runtime);
  }

}
