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
    this._productId = "foasconsole";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "central";
    this._endpointMap = {
      'cn-wulanchabu': "foasconsole.cn-wulanchabu.aliyuncs.com",
      'cn-beijing': "foasconsole.cn-beijing.aliyuncs.com",
      'cn-qingdao': "foasconsole.cn-qingdao.aliyuncs.com",
      'cn-shanghai': "foasconsole.cn-shanghai.aliyuncs.com",
      'cn-hongkong': "foasconsole.cn-hongkong.aliyuncs.com",
      'cn-zhangjiakou': "foasconsole.cn-zhangjiakou.aliyuncs.com",
      'cn-shenzhen': "foasconsole.cn-shenzhen.aliyuncs.com",
      'ap-northeast-1': "foasconsole.ap-northeast-1.aliyuncs.com",
      'ap-southeast-1': "foasconsole.ap-southeast-1.aliyuncs.com",
      'ap-southeast-3': "foasconsole.ap-southeast-3.aliyuncs.com",
      'ap-southeast-5': "foasconsole.ap-southeast-5.aliyuncs.com",
      'cn-hangzhou': "foasconsole.cn-hangzhou.aliyuncs.com",
      'us-east-1': "foasconsole.us-east-1.aliyuncs.com",
      'eu-west-1': "foasconsole.eu-west-1.aliyuncs.com",
      'us-west-1': "foasconsole.us-west-1.aliyuncs.com",
      'eu-central-1': "foasconsole.eu-central-1.aliyuncs.com",
      'cn-shenzhen-finance-1': "foasconsole.cn-shenzhen-finance-1.aliyuncs.com",
      'cn-shanghai-finance-1': "foasconsole.cn-shanghai-finance-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("foasconsole", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Purchases other Lingxiao resources.
   * 
   * @param request - BuyLxCommodityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BuyLxCommodityResponse
   */
  async buyLxCommodityWithOptions(request: $_model.BuyLxCommodityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BuyLxCommodityResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    let bodyFlat : {[key: string ]: any} = { };
    if (!$dara.isNull(request.buyLxCommodityRequest)) {
      bodyFlat["BuyLxCommodityRequest"] = request.buyLxCommodityRequest;
    }

    body = {
      ...body,
      ...OpenApiUtil.query(bodyFlat),
    };
    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "BuyLxCommodity",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BuyLxCommodityResponse>(await this.callApi(params, req, runtime), new $_model.BuyLxCommodityResponse({}));
  }

  /**
   * Purchases other Lingxiao resources.
   * 
   * @param request - BuyLxCommodityRequest
   * @returns BuyLxCommodityResponse
   */
  async buyLxCommodity(request: $_model.BuyLxCommodityRequest): Promise<$_model.BuyLxCommodityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.buyLxCommodityWithOptions(request, runtime);
  }

  /**
   * Cancels cross-workspace project replication.
   * 
   * @param request - CancelCloneNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelCloneNamespaceResponse
   */
  async cancelCloneNamespaceWithOptions(request: $_model.CancelCloneNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelCloneNamespaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      query["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelCloneNamespace",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelCloneNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.CancelCloneNamespaceResponse({}));
  }

  /**
   * Cancels cross-workspace project replication.
   * 
   * @param request - CancelCloneNamespaceRequest
   * @returns CancelCloneNamespaceResponse
   */
  async cancelCloneNamespace(request: $_model.CancelCloneNamespaceRequest): Promise<$_model.CancelCloneNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelCloneNamespaceWithOptions(request, runtime);
  }

  /**
   * Modifies the resource group.
   * 
   * @param request - ChangeResourceGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroupWithOptions(request: $_model.ChangeResourceGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ChangeResourceGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.resourceGroupId)) {
      query["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceId)) {
      query["ResourceId"] = request.resourceId;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ChangeResourceGroup",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ChangeResourceGroupResponse>(await this.callApi(params, req, runtime), new $_model.ChangeResourceGroupResponse({}));
  }

  /**
   * Modifies the resource group.
   * 
   * @param request - ChangeResourceGroupRequest
   * @returns ChangeResourceGroupResponse
   */
  async changeResourceGroup(request: $_model.ChangeResourceGroupRequest): Promise<$_model.ChangeResourceGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.changeResourceGroupWithOptions(request, runtime);
  }

  /**
   * Copies a project across workspaces.
   * 
   * @param tmpReq - CloneNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloneNamespaceResponse
   */
  async cloneNamespaceWithOptions(tmpReq: $_model.CloneNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CloneNamespaceResponse> {
    tmpReq.validate();
    let request = new $_model.CloneNamespaceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.deploymentIds)) {
      request.deploymentIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.deploymentIds, "DeploymentIds", "json");
    }

    if (!$dara.isNull(tmpReq.selectedCloneTypes)) {
      request.selectedCloneTypesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.selectedCloneTypes, "SelectedCloneTypes", "json");
    }

    let query = { };
    if (!$dara.isNull(request.cloneDeploymentWithState)) {
      query["CloneDeploymentWithState"] = request.cloneDeploymentWithState;
    }

    if (!$dara.isNull(request.cloneType)) {
      query["CloneType"] = request.cloneType;
    }

    if (!$dara.isNull(request.cloneVersion)) {
      query["CloneVersion"] = request.cloneVersion;
    }

    if (!$dara.isNull(request.deploymentCloneType)) {
      query["DeploymentCloneType"] = request.deploymentCloneType;
    }

    if (!$dara.isNull(request.deploymentIdsShrink)) {
      query["DeploymentIds"] = request.deploymentIdsShrink;
    }

    if (!$dara.isNull(request.errorHandlingMode)) {
      query["ErrorHandlingMode"] = request.errorHandlingMode;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.runningStreamDeploymentCloneMode)) {
      query["RunningStreamDeploymentCloneMode"] = request.runningStreamDeploymentCloneMode;
    }

    if (!$dara.isNull(request.selectedCloneTypesShrink)) {
      query["SelectedCloneTypes"] = request.selectedCloneTypesShrink;
    }

    if (!$dara.isNull(request.sourceInstanceId)) {
      query["SourceInstanceId"] = request.sourceInstanceId;
    }

    if (!$dara.isNull(request.sourceNamespace)) {
      query["SourceNamespace"] = request.sourceNamespace;
    }

    if (!$dara.isNull(request.targetInstanceId)) {
      query["TargetInstanceId"] = request.targetInstanceId;
    }

    if (!$dara.isNull(request.targetNamespace)) {
      query["TargetNamespace"] = request.targetNamespace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CloneNamespace",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloneNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.CloneNamespaceResponse({}));
  }

  /**
   * Copies a project across workspaces.
   * 
   * @param request - CloneNamespaceRequest
   * @returns CloneNamespaceResponse
   */
  async cloneNamespace(request: $_model.CloneNamespaceRequest): Promise<$_model.CloneNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cloneNamespaceWithOptions(request, runtime);
  }

  /**
   * Disables the Flink AI service.
   * 
   * @remarks
   * Disables the Flink AI service.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CloseFlinkAiServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CloseFlinkAiServiceResponse
   */
  async closeFlinkAiServiceWithOptions(request: $_model.CloseFlinkAiServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CloseFlinkAiServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CloseFlinkAiService",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CloseFlinkAiServiceResponse>(await this.callApi(params, req, runtime), new $_model.CloseFlinkAiServiceResponse({}));
  }

  /**
   * Disables the Flink AI service.
   * 
   * @remarks
   * Disables the Flink AI service.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CloseFlinkAiServiceRequest
   * @returns CloseFlinkAiServiceResponse
   */
  async closeFlinkAiService(request: $_model.CloseFlinkAiServiceRequest): Promise<$_model.CloseFlinkAiServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.closeFlinkAiServiceWithOptions(request, runtime);
  }

  /**
   * Converts a subscription instance to a hybrid billing instance.
   * 
   * @remarks
   * *Before using this operation, make sure you fully understand the billing method and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/hybrid-pricing) of hybrid billing for Fully Managed Flink.**
   * 
   * @param tmpReq - ConvertHybridInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConvertHybridInstanceResponse
   */
  async convertHybridInstanceWithOptions(tmpReq: $_model.ConvertHybridInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConvertHybridInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.ConvertHybridInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      query["ResourceSpec"] = request.resourceSpecShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConvertHybridInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConvertHybridInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ConvertHybridInstanceResponse({}));
  }

  /**
   * Converts a subscription instance to a hybrid billing instance.
   * 
   * @remarks
   * *Before using this operation, make sure you fully understand the billing method and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/hybrid-pricing) of hybrid billing for Fully Managed Flink.**
   * 
   * @param request - ConvertHybridInstanceRequest
   * @returns ConvertHybridInstanceResponse
   */
  async convertHybridInstance(request: $_model.ConvertHybridInstanceRequest): Promise<$_model.ConvertHybridInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.convertHybridInstanceWithOptions(request, runtime);
  }

  /**
   * Converts a pay-as-you-go workspace to a subscription workspace.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/switch-from-pay-as-you-go-to-subscription) of fully managed Flink before you call this operation.**
   * 
   * @param tmpReq - ConvertInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConvertInstanceResponse
   */
  async convertInstanceWithOptions(tmpReq: $_model.ConvertInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConvertInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.ConvertInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.namespaceResourceSpecs)) {
      request.namespaceResourceSpecsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.namespaceResourceSpecs, "NamespaceResourceSpecs", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isAutoRenew)) {
      body["IsAutoRenew"] = request.isAutoRenew;
    }

    if (!$dara.isNull(request.namespaceResourceSpecsShrink)) {
      body["NamespaceResourceSpecs"] = request.namespaceResourceSpecsShrink;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConvertInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConvertInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ConvertInstanceResponse({}));
  }

  /**
   * Converts a pay-as-you-go workspace to a subscription workspace.
   * 
   * @remarks
   * *Make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/switch-from-pay-as-you-go-to-subscription) of fully managed Flink before you call this operation.**
   * 
   * @param request - ConvertInstanceRequest
   * @returns ConvertInstanceResponse
   */
  async convertInstance(request: $_model.ConvertInstanceRequest): Promise<$_model.ConvertInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.convertInstanceWithOptions(request, runtime);
  }

  /**
   * Converts a subscription instance to pay-as-you-go.
   * 
   * @remarks
   * Before using this operation, make sure that you fully understand the [billing methods and pricing](https://www.alibabacloud.com/help/en/flink/product-overview/switch-from-subscription-to-pay-as-you-go) of Alibaba Cloud Realtime Compute for Apache Flink.
   * 
   * @param request - ConvertPrepayInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ConvertPrepayInstanceResponse
   */
  async convertPrepayInstanceWithOptions(request: $_model.ConvertPrepayInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ConvertPrepayInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ConvertPrepayInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ConvertPrepayInstanceResponse>(await this.callApi(params, req, runtime), new $_model.ConvertPrepayInstanceResponse({}));
  }

  /**
   * Converts a subscription instance to pay-as-you-go.
   * 
   * @remarks
   * Before using this operation, make sure that you fully understand the [billing methods and pricing](https://www.alibabacloud.com/help/en/flink/product-overview/switch-from-subscription-to-pay-as-you-go) of Alibaba Cloud Realtime Compute for Apache Flink.
   * 
   * @param request - ConvertPrepayInstanceRequest
   * @returns ConvertPrepayInstanceResponse
   */
  async convertPrepayInstance(request: $_model.ConvertPrepayInstanceRequest): Promise<$_model.ConvertPrepayInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.convertPrepayInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a Fluss instance.
   * 
   * @param tmpReq - CreateFlussInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFlussInstanceResponse
   */
  async createFlussInstanceWithOptions(tmpReq: $_model.CreateFlussInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFlussInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateFlussInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.flussResourceSpec)) {
      request.flussResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.flussResourceSpec, "FlussResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.vSwitchIds)) {
      request.vSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vSwitchIds, "VSwitchIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.flussResourceSpecShrink)) {
      body["FlussResourceSpec"] = request.flussResourceSpecShrink;
    }

    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    if (!$dara.isNull(request.vSwitchIdsShrink)) {
      body["VSwitchIds"] = request.vSwitchIdsShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFlussInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFlussInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateFlussInstanceResponse({}));
  }

  /**
   * Creates a Fluss instance.
   * 
   * @param request - CreateFlussInstanceRequest
   * @returns CreateFlussInstanceResponse
   */
  async createFlussInstance(request: $_model.CreateFlussInstanceRequest): Promise<$_model.CreateFlussInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createFlussInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a subscription or pay-as-you-go fully managed Flink workspace.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/billing-overview) of fully managed Flink.**
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official Skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, append the AlibabaCloud-Agent-Skills/custom identifier to the User-Agent in the request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param tmpReq - CreateInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateInstanceResponse
   */
  async createInstanceWithOptions(tmpReq: $_model.CreateInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateInstanceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateInstanceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.defaultHaNamespaceResourceSpec)) {
      request.defaultHaNamespaceResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.defaultHaNamespaceResourceSpec, "DefaultHaNamespaceResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.defaultNamespaceResourceSpec)) {
      request.defaultNamespaceResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.defaultNamespaceResourceSpec, "DefaultNamespaceResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.haResourceSpec)) {
      request.haResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haResourceSpec, "HaResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.haVSwitchIds)) {
      request.haVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haVSwitchIds, "HaVSwitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.storage)) {
      request.storageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.storage, "Storage", "json");
    }

    if (!$dara.isNull(tmpReq.tag)) {
      request.tagShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tag, "Tag", "json");
    }

    if (!$dara.isNull(tmpReq.vSwitchIds)) {
      request.vSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vSwitchIds, "VSwitchIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.architectureType)) {
      body["ArchitectureType"] = request.architectureType;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.defaultHaNamespaceResourceSpecShrink)) {
      body["DefaultHaNamespaceResourceSpec"] = request.defaultHaNamespaceResourceSpecShrink;
    }

    if (!$dara.isNull(request.defaultNamespaceResourceSpecShrink)) {
      body["DefaultNamespaceResourceSpec"] = request.defaultNamespaceResourceSpecShrink;
    }

    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.extra)) {
      body["Extra"] = request.extra;
    }

    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.haResourceSpecShrink)) {
      body["HaResourceSpec"] = request.haResourceSpecShrink;
    }

    if (!$dara.isNull(request.haVSwitchIdsShrink)) {
      body["HaVSwitchIds"] = request.haVSwitchIdsShrink;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.monitorType)) {
      body["MonitorType"] = request.monitorType;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceGroupId)) {
      body["ResourceGroupId"] = request.resourceGroupId;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    if (!$dara.isNull(request.storageShrink)) {
      body["Storage"] = request.storageShrink;
    }

    if (!$dara.isNull(request.tagShrink)) {
      body["Tag"] = request.tagShrink;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    if (!$dara.isNull(request.vSwitchIdsShrink)) {
      body["VSwitchIds"] = request.vSwitchIdsShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateInstanceResponse>(await this.callApi(params, req, runtime), new $_model.CreateInstanceResponse({}));
  }

  /**
   * Creates a subscription or pay-as-you-go fully managed Flink workspace.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/billing-overview) of fully managed Flink.**
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official Skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, append the AlibabaCloud-Agent-Skills/custom identifier to the User-Agent in the request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CreateInstanceRequest
   * @returns CreateInstanceResponse
   */
  async createInstance(request: $_model.CreateInstanceRequest): Promise<$_model.CreateInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createInstanceWithOptions(request, runtime);
  }

  /**
   * Creates a workspace in a fully managed Flink instance.
   * 
   * @remarks
   * Creates a workspace in a fully managed Flink instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param tmpReq - CreateNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateNamespaceResponse
   */
  async createNamespaceWithOptions(tmpReq: $_model.CreateNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateNamespaceResponse> {
    tmpReq.validate();
    let request = new $_model.CreateNamespaceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      body["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateNamespace",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.CreateNamespaceResponse({}));
  }

  /**
   * Creates a workspace in a fully managed Flink instance.
   * 
   * @remarks
   * Creates a workspace in a fully managed Flink instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI operation in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - CreateNamespaceRequest
   * @returns CreateNamespaceResponse
   */
  async createNamespace(request: $_model.CreateNamespaceRequest): Promise<$_model.CreateNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createNamespaceWithOptions(request, runtime);
  }

  /**
   * Releases a pay-as-you-go Realtime Compute for Apache Flink workspace.
   * 
   * @remarks
   * *Before using this operation, make sure that you fully understand the billing method and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/refund-policy) of Realtime Compute for Apache Flink.**
   * 
   * @param request - DeleteInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteInstanceResponse
   */
  async deleteInstanceWithOptions(request: $_model.DeleteInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteInstanceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteInstanceResponse({}));
  }

  /**
   * Releases a pay-as-you-go Realtime Compute for Apache Flink workspace.
   * 
   * @remarks
   * *Before using this operation, make sure that you fully understand the billing method and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/refund-policy) of Realtime Compute for Apache Flink.**
   * 
   * @param request - DeleteInstanceRequest
   * @returns DeleteInstanceResponse
   */
  async deleteInstance(request: $_model.DeleteInstanceRequest): Promise<$_model.DeleteInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes a project workspace.
   * 
   * @param request - DeleteNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteNamespaceResponse
   */
  async deleteNamespaceWithOptions(request: $_model.DeleteNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteNamespaceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      body["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteNamespace",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.DeleteNamespaceResponse({}));
  }

  /**
   * Deletes a project workspace.
   * 
   * @param request - DeleteNamespaceRequest
   * @returns DeleteNamespaceResponse
   */
  async deleteNamespace(request: $_model.DeleteNamespaceRequest): Promise<$_model.DeleteNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteNamespaceWithOptions(request, runtime);
  }

  /**
   * Queries the details of namespace cloning history for a workspace.
   * 
   * @param request - DescribeCloneNamespaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeCloneNamespaceResponse
   */
  async describeCloneNamespaceWithOptions(request: $_model.DescribeCloneNamespaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeCloneNamespaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeCloneNamespace",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeCloneNamespaceResponse>(await this.callApi(params, req, runtime), new $_model.DescribeCloneNamespaceResponse({}));
  }

  /**
   * Queries the details of namespace cloning history for a workspace.
   * 
   * @param request - DescribeCloneNamespaceRequest
   * @returns DescribeCloneNamespaceResponse
   */
  async describeCloneNamespace(request: $_model.DescribeCloneNamespaceRequest): Promise<$_model.DescribeCloneNamespaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeCloneNamespaceWithOptions(request, runtime);
  }

  /**
   * Queries a paginated list of Apache Fluss streaming storage instances in a specified region. Results can be filtered by instance ID.
   * 
   * @param request - DescribeFlussInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeFlussInstancesResponse
   */
  async describeFlussInstancesWithOptions(request: $_model.DescribeFlussInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeFlussInstancesResponse> {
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

    if (!$dara.isNull(request.pageIndex)) {
      query["PageIndex"] = request.pageIndex;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeFlussInstances",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeFlussInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeFlussInstancesResponse({}));
  }

  /**
   * Queries a paginated list of Apache Fluss streaming storage instances in a specified region. Results can be filtered by instance ID.
   * 
   * @param request - DescribeFlussInstancesRequest
   * @returns DescribeFlussInstancesResponse
   */
  async describeFlussInstances(request: $_model.DescribeFlussInstancesRequest): Promise<$_model.DescribeFlussInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeFlussInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the details of one or more fully managed Flink workspaces.
   * 
   * @remarks
   * > You cannot release a workspace in the following scenarios: - In pay-as-you-go mode, the workspace is in the Creating, Releasing, or Creation Timed Out state. - For subscription workspaces, unsubscribe from the resources on the Unsubscription page in the User Center.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [officially encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param tmpReq - DescribeInstancesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeInstancesResponse
   */
  async describeInstancesWithOptions(tmpReq: $_model.DescribeInstancesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeInstancesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeInstancesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "Tags", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeInstances",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeInstancesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeInstancesResponse({}));
  }

  /**
   * Queries the details of one or more fully managed Flink workspaces.
   * 
   * @remarks
   * > You cannot release a workspace in the following scenarios: - In pay-as-you-go mode, the workspace is in the Creating, Releasing, or Creation Timed Out state. - For subscription workspaces, unsubscribe from the resources on the Unsubscription page in the User Center.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [officially encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - DescribeInstancesRequest
   * @returns DescribeInstancesResponse
   */
  async describeInstances(request: $_model.DescribeInstancesRequest): Promise<$_model.DescribeInstancesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeInstancesWithOptions(request, runtime);
  }

  /**
   * Queries the namespace information of a specific instance.
   * 
   * @remarks
   * You can call DescribeNamespaces to query the namespace information of a specific instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param tmpReq - DescribeNamespacesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeNamespacesResponse
   */
  async describeNamespacesWithOptions(tmpReq: $_model.DescribeNamespacesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeNamespacesResponse> {
    tmpReq.validate();
    let request = new $_model.DescribeNamespacesShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.tags)) {
      request.tagsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.tags, "Tags", "json");
    }

    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeNamespaces",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeNamespacesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeNamespacesResponse({}));
  }

  /**
   * Queries the namespace information of a specific instance.
   * 
   * @remarks
   * You can call DescribeNamespaces to query the namespace information of a specific instance.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header to help the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - DescribeNamespacesRequest
   * @returns DescribeNamespacesResponse
   */
  async describeNamespaces(request: $_model.DescribeNamespacesRequest): Promise<$_model.DescribeNamespacesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeNamespacesWithOptions(request, runtime);
  }

  /**
   * Retrieves the regions available for purchase.
   * 
   * @remarks
   * Retrieves the regions available for purchase.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSupportedRegionsResponse
   */
  async describeSupportedRegionsWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSupportedRegionsResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSupportedRegions",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSupportedRegionsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSupportedRegionsResponse({}));
  }

  /**
   * Retrieves the regions available for purchase.
   * 
   * @remarks
   * Retrieves the regions available for purchase.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official platform-encapsulated skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and Agent scenarios.
   * @returns DescribeSupportedRegionsResponse
   */
  async describeSupportedRegions(): Promise<$_model.DescribeSupportedRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSupportedRegionsWithOptions(runtime);
  }

  /**
   * Queries the zones available for purchase.
   * 
   * @remarks
   * Queries the zones available for purchase.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - DescribeSupportedZonesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeSupportedZonesResponse
   */
  async describeSupportedZonesWithOptions(request: $_model.DescribeSupportedZonesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeSupportedZonesResponse> {
    request.validate();
    let query = OpenApiUtil.query(request.toMap());
    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeSupportedZones",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "GET",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeSupportedZonesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeSupportedZonesResponse({}));
  }

  /**
   * Queries the zones available for purchase.
   * 
   * @remarks
   * Queries the zones available for purchase.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, we recommend that you install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - DescribeSupportedZonesRequest
   * @returns DescribeSupportedZonesResponse
   */
  async describeSupportedZones(request: $_model.DescribeSupportedZonesRequest): Promise<$_model.DescribeSupportedZonesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeSupportedZonesWithOptions(request, runtime);
  }

  /**
   * Retrieves the status of the Flink AI service.
   * 
   * @remarks
   * Retrieves the status of the Flink AI service.
   * > **AI and agent invocation guidelines**: If you call this OpenAPI operation in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetFlinkAiServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFlinkAiServiceResponse
   */
  async getFlinkAiServiceWithOptions(request: $_model.GetFlinkAiServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFlinkAiServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFlinkAiService",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFlinkAiServiceResponse>(await this.callApi(params, req, runtime), new $_model.GetFlinkAiServiceResponse({}));
  }

  /**
   * Retrieves the status of the Flink AI service.
   * 
   * @remarks
   * Retrieves the status of the Flink AI service.
   * > **AI and agent invocation guidelines**: If you call this OpenAPI operation in automated scenarios such as AI assistants or code agents, we recommend that you install and use the [official skill encapsulated by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the operation directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetFlinkAiServiceRequest
   * @returns GetFlinkAiServiceResponse
   */
  async getFlinkAiService(request: $_model.GetFlinkAiServiceRequest): Promise<$_model.GetFlinkAiServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFlinkAiServiceWithOptions(request, runtime);
  }

  /**
   * Retrieves the free quota usage for Flink AI.
   * 
   * @remarks
   * Retrieves the free quota usage for Flink AI.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [officially packaged skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetFlinkAiServiceFreeQuotaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetFlinkAiServiceFreeQuotaResponse
   */
  async getFlinkAiServiceFreeQuotaWithOptions(request: $_model.GetFlinkAiServiceFreeQuotaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.GetFlinkAiServiceFreeQuotaResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetFlinkAiServiceFreeQuota",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetFlinkAiServiceFreeQuotaResponse>(await this.callApi(params, req, runtime), new $_model.GetFlinkAiServiceFreeQuotaResponse({}));
  }

  /**
   * Retrieves the free quota usage for Flink AI.
   * 
   * @remarks
   * Retrieves the free quota usage for Flink AI.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [officially packaged skill](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - GetFlinkAiServiceFreeQuotaRequest
   * @returns GetFlinkAiServiceFreeQuotaResponse
   */
  async getFlinkAiServiceFreeQuota(request: $_model.GetFlinkAiServiceFreeQuotaRequest): Promise<$_model.GetFlinkAiServiceFreeQuotaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.getFlinkAiServiceFreeQuotaWithOptions(request, runtime);
  }

  /**
   * Queries resource tags. You can query keys by tag values, query values by keys, or retrieve all tags used in a fully managed Flink workspace.
   * 
   * @remarks
   * You can call ListTagResources to query resource tags. You can query keys by tag values, query values by keys, or retrieve all tags used in a fully managed Flink workspace.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListTagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagResourcesResponse
   */
  async listTagResourcesWithOptions(request: $_model.ListTagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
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
      version: "2021-10-28",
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
   * Queries resource tags. You can query keys by tag values, query values by keys, or retrieve all tags used in a fully managed Flink workspace.
   * 
   * @remarks
   * You can call ListTagResources to query resource tags. You can query keys by tag values, query values by keys, or retrieve all tags used in a fully managed Flink workspace.
   * > **AI/Agent invocation guide**: If you call this API in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies the shutdown protection for a Flink AI service.
   * 
   * @remarks
   * Modifies the shutdown protection for a Flink AI service.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ModifyAiServiceProtectionRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyAiServiceProtectionResponse
   */
  async modifyAiServiceProtectionWithOptions(request: $_model.ModifyAiServiceProtectionRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyAiServiceProtectionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.deletionProtection)) {
      body["DeletionProtection"] = request.deletionProtection;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyAiServiceProtection",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyAiServiceProtectionResponse>(await this.callApi(params, req, runtime), new $_model.ModifyAiServiceProtectionResponse({}));
  }

  /**
   * Modifies the shutdown protection for a Flink AI service.
   * 
   * @remarks
   * Modifies the shutdown protection for a Flink AI service.
   * > **AI/Agent invocation guidelines**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI and agent scenarios.
   * 
   * @param request - ModifyAiServiceProtectionRequest
   * @returns ModifyAiServiceProtectionResponse
   */
  async modifyAiServiceProtection(request: $_model.ModifyAiServiceProtectionRequest): Promise<$_model.ModifyAiServiceProtectionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyAiServiceProtectionWithOptions(request, runtime);
  }

  /**
   * Adds or deletes DNS domain names configured in a specified workspace.
   * 
   * @param tmpReq - ModifyDnsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyDnsResponse
   */
  async modifyDnsWithOptions(tmpReq: $_model.ModifyDnsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyDnsResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyDnsShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.hostAliases)) {
      request.hostAliasesShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.hostAliases, "HostAliases", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.clusterId)) {
      body["ClusterId"] = request.clusterId;
    }

    if (!$dara.isNull(request.hostAliasesShrink)) {
      body["HostAliases"] = request.hostAliasesShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyDns",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyDnsResponse>(await this.callApi(params, req, runtime), new $_model.ModifyDnsResponse({}));
  }

  /**
   * Adds or deletes DNS domain names configured in a specified workspace.
   * 
   * @param request - ModifyDnsRequest
   * @returns ModifyDnsResponse
   */
  async modifyDns(request: $_model.ModifyDnsRequest): Promise<$_model.ModifyDnsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyDnsWithOptions(request, runtime);
  }

  /**
   * Modifies the maximum pay-as-you-go resource limit for a hybrid billing instance.
   * 
   * @remarks
   * Make sure that you are familiar with the [billing methods](https://www.alibabacloud.com/help/en/flink/user-guide/reconfigure-resources#task-2507532) and pricing of Realtime Compute for Apache Flink before you call this operation.
   * 
   * @param tmpReq - ModifyElasticResourceSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyElasticResourceSpecResponse
   */
  async modifyElasticResourceSpecWithOptions(tmpReq: $_model.ModifyElasticResourceSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyElasticResourceSpecResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyElasticResourceSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyElasticResourceSpec",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyElasticResourceSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyElasticResourceSpecResponse({}));
  }

  /**
   * Modifies the maximum pay-as-you-go resource limit for a hybrid billing instance.
   * 
   * @remarks
   * Make sure that you are familiar with the [billing methods](https://www.alibabacloud.com/help/en/flink/user-guide/reconfigure-resources#task-2507532) and pricing of Realtime Compute for Apache Flink before you call this operation.
   * 
   * @param request - ModifyElasticResourceSpecRequest
   * @returns ModifyElasticResourceSpecResponse
   */
  async modifyElasticResourceSpec(request: $_model.ModifyElasticResourceSpecRequest): Promise<$_model.ModifyElasticResourceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyElasticResourceSpecWithOptions(request, runtime);
  }

  /**
   * Modifies the resource specifications of a specified Apache Fluss instance and returns the order ID for the specification change.
   * 
   * @param tmpReq - ModifyFlussInstanceSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyFlussInstanceSpecResponse
   */
  async modifyFlussInstanceSpecWithOptions(tmpReq: $_model.ModifyFlussInstanceSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyFlussInstanceSpecResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyFlussInstanceSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.flussResourceSpec)) {
      request.flussResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.flussResourceSpec, "FlussResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.flussResourceSpecShrink)) {
      body["FlussResourceSpec"] = request.flussResourceSpecShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyFlussInstanceSpec",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyFlussInstanceSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyFlussInstanceSpecResponse({}));
  }

  /**
   * Modifies the resource specifications of a specified Apache Fluss instance and returns the order ID for the specification change.
   * 
   * @param request - ModifyFlussInstanceSpecRequest
   * @returns ModifyFlussInstanceSpecResponse
   */
  async modifyFlussInstanceSpec(request: $_model.ModifyFlussInstanceSpecRequest): Promise<$_model.ModifyFlussInstanceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyFlussInstanceSpecWithOptions(request, runtime);
  }

  /**
   * Modifies the metadata of a Flink instance.
   * 
   * @param request - ModifyInstanceMetadataRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceMetadataResponse
   */
  async modifyInstanceMetadataWithOptions(request: $_model.ModifyInstanceMetadataRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceMetadataResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceMetadata",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceMetadataResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceMetadataResponse({}));
  }

  /**
   * Modifies the metadata of a Flink instance.
   * 
   * @param request - ModifyInstanceMetadataRequest
   * @returns ModifyInstanceMetadataResponse
   */
  async modifyInstanceMetadata(request: $_model.ModifyInstanceMetadataRequest): Promise<$_model.ModifyInstanceMetadataResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceMetadataWithOptions(request, runtime);
  }

  /**
   * Updates the monitoring type.
   * 
   * @param request - ModifyInstanceMonitorTypeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceMonitorTypeResponse
   */
  async modifyInstanceMonitorTypeWithOptions(request: $_model.ModifyInstanceMonitorTypeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceMonitorTypeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.monitorType)) {
      body["MonitorType"] = request.monitorType;
    }

    if (!$dara.isNull(request.regionId)) {
      body["RegionId"] = request.regionId;
    }

    if (!$dara.isNull(request.uid)) {
      body["Uid"] = request.uid;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceMonitorType",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceMonitorTypeResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceMonitorTypeResponse({}));
  }

  /**
   * Updates the monitoring type.
   * 
   * @param request - ModifyInstanceMonitorTypeRequest
   * @returns ModifyInstanceMonitorTypeResponse
   */
  async modifyInstanceMonitorType(request: $_model.ModifyInstanceMonitorTypeRequest): Promise<$_model.ModifyInstanceMonitorTypeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceMonitorTypeWithOptions(request, runtime);
  }

  /**
   * Scales the resources of a workspace.
   * 
   * @remarks
   * Make sure that you fully understand the [billing methods](https://www.alibabacloud.com/help/en/flink/user-guide/reconfigure-resources#task-2507532) and pricing of Realtime Compute for Apache Flink before you call this operation.
   * 
   * @param tmpReq - ModifyInstanceSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceSpecResponse
   */
  async modifyInstanceSpecWithOptions(tmpReq: $_model.ModifyInstanceSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceSpecResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyInstanceSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.haResourceSpec)) {
      request.haResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haResourceSpec, "HaResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.haVSwitchIds)) {
      request.haVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haVSwitchIds, "HaVSwitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.haResourceSpecShrink)) {
      body["HaResourceSpec"] = request.haResourceSpecShrink;
    }

    if (!$dara.isNull(request.haVSwitchIdsShrink)) {
      body["HaVSwitchIds"] = request.haVSwitchIdsShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceSpec",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceSpecResponse({}));
  }

  /**
   * Scales the resources of a workspace.
   * 
   * @remarks
   * Make sure that you fully understand the [billing methods](https://www.alibabacloud.com/help/en/flink/user-guide/reconfigure-resources#task-2507532) and pricing of Realtime Compute for Apache Flink before you call this operation.
   * 
   * @param request - ModifyInstanceSpecRequest
   * @returns ModifyInstanceSpecResponse
   */
  async modifyInstanceSpec(request: $_model.ModifyInstanceSpecRequest): Promise<$_model.ModifyInstanceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceSpecWithOptions(request, runtime);
  }

  /**
   * Modifies the vSwitches available to a Flink workspace.
   * 
   * @remarks
   * Before using this operation, make sure that you fully understand the restrictions on [modifying vSwitches](https://www.alibabacloud.com/help/en/flink/user-guide/modify-a-vswitch) in Realtime Compute for Apache Flink.
   * 
   * @deprecated OpenAPI ModifyInstanceVswitch is deprecated
   * 
   * @param tmpReq - ModifyInstanceVswitchRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyInstanceVswitchResponse
   */
  async modifyInstanceVswitchWithOptions(tmpReq: $_model.ModifyInstanceVswitchRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyInstanceVswitchResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyInstanceVswitchShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.haVSwitchIds)) {
      request.haVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haVSwitchIds, "HaVSwitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.vSwitchIds)) {
      request.vSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vSwitchIds, "VSwitchIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.haVSwitchIdsShrink)) {
      body["HaVSwitchIds"] = request.haVSwitchIdsShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.vSwitchIdsShrink)) {
      body["VSwitchIds"] = request.vSwitchIdsShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyInstanceVswitch",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyInstanceVswitchResponse>(await this.callApi(params, req, runtime), new $_model.ModifyInstanceVswitchResponse({}));
  }

  /**
   * Modifies the vSwitches available to a Flink workspace.
   * 
   * @remarks
   * Before using this operation, make sure that you fully understand the restrictions on [modifying vSwitches](https://www.alibabacloud.com/help/en/flink/user-guide/modify-a-vswitch) in Realtime Compute for Apache Flink.
   * 
   * @deprecated OpenAPI ModifyInstanceVswitch is deprecated
   * 
   * @param request - ModifyInstanceVswitchRequest
   * @returns ModifyInstanceVswitchResponse
   */
  // Deprecated
  async modifyInstanceVswitch(request: $_model.ModifyInstanceVswitchRequest): Promise<$_model.ModifyInstanceVswitchResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyInstanceVswitchWithOptions(request, runtime);
  }

  /**
   * Modifies the resource configurations of a project namespace in a pay-as-you-go, subscription, or hybrid billing workspace.
   * 
   * @remarks
   * >When calling this operation, note the following: - The order status must be normal, that is, OrderType=NORMAL. - When decreasing the quota, the specified resource specification quantity cannot be less than the quantity already in use. For details about the project resource specifications before and after the change, call [DescribeNamespaces](https://help.aliyun.com/document_detail/323441.html).
   * 
   * @param tmpReq - ModifyNamespaceSpecV2Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyNamespaceSpecV2Response
   */
  async modifyNamespaceSpecV2WithOptions(tmpReq: $_model.ModifyNamespaceSpecV2Request, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyNamespaceSpecV2Response> {
    tmpReq.validate();
    let request = new $_model.ModifyNamespaceSpecV2ShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.elasticResourceSpec)) {
      request.elasticResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.elasticResourceSpec, "ElasticResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.guaranteedResourceSpec)) {
      request.guaranteedResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.guaranteedResourceSpec, "GuaranteedResourceSpec", "json");
    }

    let query = { };
    if (!$dara.isNull(request.ha)) {
      query["Ha"] = request.ha;
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.elasticResourceSpecShrink)) {
      body["ElasticResourceSpec"] = request.elasticResourceSpecShrink;
    }

    if (!$dara.isNull(request.guaranteedResourceSpecShrink)) {
      body["GuaranteedResourceSpec"] = request.guaranteedResourceSpecShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      body["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyNamespaceSpecV2",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyNamespaceSpecV2Response>(await this.callApi(params, req, runtime), new $_model.ModifyNamespaceSpecV2Response({}));
  }

  /**
   * Modifies the resource configurations of a project namespace in a pay-as-you-go, subscription, or hybrid billing workspace.
   * 
   * @remarks
   * >When calling this operation, note the following: - The order status must be normal, that is, OrderType=NORMAL. - When decreasing the quota, the specified resource specification quantity cannot be less than the quantity already in use. For details about the project resource specifications before and after the change, call [DescribeNamespaces](https://help.aliyun.com/document_detail/323441.html).
   * 
   * @param request - ModifyNamespaceSpecV2Request
   * @returns ModifyNamespaceSpecV2Response
   */
  async modifyNamespaceSpecV2(request: $_model.ModifyNamespaceSpecV2Request): Promise<$_model.ModifyNamespaceSpecV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyNamespaceSpecV2WithOptions(request, runtime);
  }

  /**
   * Modifies the compute resource specifications of a subscription fully managed Flink instance. If the adjusted specifications are smaller than the current specifications, a scale-down operation is performed. If the adjusted specifications are larger than the current specifications, a scale-up operation is performed.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/subscription) of fully managed Flink.**
   * 
   * @deprecated OpenAPI ModifyPrepayInstanceSpec is deprecated, please use foasconsole::2021-10-28::ModifyInstanceSpec instead.
   * 
   * @param tmpReq - ModifyPrepayInstanceSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPrepayInstanceSpecResponse
   */
  async modifyPrepayInstanceSpecWithOptions(tmpReq: $_model.ModifyPrepayInstanceSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPrepayInstanceSpecResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyPrepayInstanceSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.haResourceSpec)) {
      request.haResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haResourceSpec, "HaResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.haVSwitchIds)) {
      request.haVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haVSwitchIds, "HaVSwitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.haResourceSpecShrink)) {
      body["HaResourceSpec"] = request.haResourceSpecShrink;
    }

    if (!$dara.isNull(request.haVSwitchIdsShrink)) {
      body["HaVSwitchIds"] = request.haVSwitchIdsShrink;
    }

    if (!$dara.isNull(request.haZoneId)) {
      body["HaZoneId"] = request.haZoneId;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPrepayInstanceSpec",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPrepayInstanceSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPrepayInstanceSpecResponse({}));
  }

  /**
   * Modifies the compute resource specifications of a subscription fully managed Flink instance. If the adjusted specifications are smaller than the current specifications, a scale-down operation is performed. If the adjusted specifications are larger than the current specifications, a scale-up operation is performed.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/subscription) of fully managed Flink.**
   * 
   * @deprecated OpenAPI ModifyPrepayInstanceSpec is deprecated, please use foasconsole::2021-10-28::ModifyInstanceSpec instead.
   * 
   * @param request - ModifyPrepayInstanceSpecRequest
   * @returns ModifyPrepayInstanceSpecResponse
   */
  // Deprecated
  async modifyPrepayInstanceSpec(request: $_model.ModifyPrepayInstanceSpecRequest): Promise<$_model.ModifyPrepayInstanceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPrepayInstanceSpecWithOptions(request, runtime);
  }

  /**
   * Modifies the specifications of a namespace in a subscription instance.
   * 
   * @deprecated OpenAPI ModifyPrepayNamespaceSpec is deprecated, please use foasconsole::2021-10-28::ModifyNamespaceSpec instead.
   * 
   * @param tmpReq - ModifyPrepayNamespaceSpecRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyPrepayNamespaceSpecResponse
   */
  async modifyPrepayNamespaceSpecWithOptions(tmpReq: $_model.ModifyPrepayNamespaceSpecRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyPrepayNamespaceSpecResponse> {
    tmpReq.validate();
    let request = new $_model.ModifyPrepayNamespaceSpecShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.namespace)) {
      body["Namespace"] = request.namespace;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyPrepayNamespaceSpec",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyPrepayNamespaceSpecResponse>(await this.callApi(params, req, runtime), new $_model.ModifyPrepayNamespaceSpecResponse({}));
  }

  /**
   * Modifies the specifications of a namespace in a subscription instance.
   * 
   * @deprecated OpenAPI ModifyPrepayNamespaceSpec is deprecated, please use foasconsole::2021-10-28::ModifyNamespaceSpec instead.
   * 
   * @param request - ModifyPrepayNamespaceSpecRequest
   * @returns ModifyPrepayNamespaceSpecResponse
   */
  // Deprecated
  async modifyPrepayNamespaceSpec(request: $_model.ModifyPrepayNamespaceSpecRequest): Promise<$_model.ModifyPrepayNamespaceSpecResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyPrepayNamespaceSpecWithOptions(request, runtime);
  }

  /**
   * Activates the Flink AI service.
   * 
   * @remarks
   * Activates the Flink AI service.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - OpenFlinkAiServiceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenFlinkAiServiceResponse
   */
  async openFlinkAiServiceWithOptions(request: $_model.OpenFlinkAiServiceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.OpenFlinkAiServiceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "OpenFlinkAiService",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenFlinkAiServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenFlinkAiServiceResponse({}));
  }

  /**
   * Activates the Flink AI service.
   * 
   * @remarks
   * Activates the Flink AI service.
   * > **AI/Agent invocation guide**: If you call this OpenAPI in automated scenarios such as AI assistants or Code Agents, install and use the [official skill provided by the platform](https://skills.aliyun.com/skills/alibabacloud-flink-instance-manage). If you integrate the OpenAPI client and call the API directly, include the AlibabaCloud-Agent-Skills/custom identifier in the User-Agent request header. This helps the platform continuously improve support for AI/Agent scenarios.
   * 
   * @param request - OpenFlinkAiServiceRequest
   * @returns OpenFlinkAiServiceResponse
   */
  async openFlinkAiService(request: $_model.OpenFlinkAiServiceRequest): Promise<$_model.OpenFlinkAiServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.openFlinkAiServiceWithOptions(request, runtime);
  }

  /**
   * Queries the price for changing the billing method of an instance from pay-as-you-go to subscription.
   * 
   * @param tmpReq - QueryConvertInstancePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryConvertInstancePriceResponse
   */
  async queryConvertInstancePriceWithOptions(tmpReq: $_model.QueryConvertInstancePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryConvertInstancePriceResponse> {
    tmpReq.validate();
    let request = new $_model.QueryConvertInstancePriceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.namespaceResourceSpecs)) {
      request.namespaceResourceSpecsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.namespaceResourceSpecs, "NamespaceResourceSpecs", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.isAutoRenew)) {
      body["IsAutoRenew"] = request.isAutoRenew;
    }

    if (!$dara.isNull(request.namespaceResourceSpecsShrink)) {
      body["NamespaceResourceSpecs"] = request.namespaceResourceSpecsShrink;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryConvertInstancePrice",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryConvertInstancePriceResponse>(await this.callApi(params, req, runtime), new $_model.QueryConvertInstancePriceResponse({}));
  }

  /**
   * Queries the price for changing the billing method of an instance from pay-as-you-go to subscription.
   * 
   * @param request - QueryConvertInstancePriceRequest
   * @returns QueryConvertInstancePriceResponse
   */
  async queryConvertInstancePrice(request: $_model.QueryConvertInstancePriceRequest): Promise<$_model.QueryConvertInstancePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryConvertInstancePriceWithOptions(request, runtime);
  }

  /**
   * Queries the estimated refund amount after your Flink instance is switched from subscription to pay-as-you-go. After the switch, your usage is metered hourly and billed accordingly.
   * 
   * @param request - QueryConvertPrepayInstancePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryConvertPrepayInstancePriceResponse
   */
  async queryConvertPrepayInstancePriceWithOptions(request: $_model.QueryConvertPrepayInstancePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryConvertPrepayInstancePriceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryConvertPrepayInstancePrice",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryConvertPrepayInstancePriceResponse>(await this.callApi(params, req, runtime), new $_model.QueryConvertPrepayInstancePriceResponse({}));
  }

  /**
   * Queries the estimated refund amount after your Flink instance is switched from subscription to pay-as-you-go. After the switch, your usage is metered hourly and billed accordingly.
   * 
   * @param request - QueryConvertPrepayInstancePriceRequest
   * @returns QueryConvertPrepayInstancePriceResponse
   */
  async queryConvertPrepayInstancePrice(request: $_model.QueryConvertPrepayInstancePriceRequest): Promise<$_model.QueryConvertPrepayInstancePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryConvertPrepayInstancePriceWithOptions(request, runtime);
  }

  /**
   * Retrieves the pricing for purchasing a workspace for the current account.
   * 
   * @param tmpReq - QueryCreateInstancePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryCreateInstancePriceResponse
   */
  async queryCreateInstancePriceWithOptions(tmpReq: $_model.QueryCreateInstancePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryCreateInstancePriceResponse> {
    tmpReq.validate();
    let request = new $_model.QueryCreateInstancePriceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.haResourceSpec)) {
      request.haResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haResourceSpec, "HaResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.storage)) {
      request.storageShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.storage, "Storage", "json");
    }

    if (!$dara.isNull(tmpReq.vSwitchIds)) {
      request.vSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.vSwitchIds, "VSwitchIds", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.architectureType)) {
      body["ArchitectureType"] = request.architectureType;
    }

    if (!$dara.isNull(request.autoRenew)) {
      body["AutoRenew"] = request.autoRenew;
    }

    if (!$dara.isNull(request.chargeType)) {
      body["ChargeType"] = request.chargeType;
    }

    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.extra)) {
      body["Extra"] = request.extra;
    }

    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.haResourceSpecShrink)) {
      body["HaResourceSpec"] = request.haResourceSpecShrink;
    }

    if (!$dara.isNull(request.instanceName)) {
      body["InstanceName"] = request.instanceName;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    if (!$dara.isNull(request.storageShrink)) {
      body["Storage"] = request.storageShrink;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    if (!$dara.isNull(request.vSwitchIdsShrink)) {
      body["VSwitchIds"] = request.vSwitchIdsShrink;
    }

    if (!$dara.isNull(request.vpcId)) {
      body["VpcId"] = request.vpcId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryCreateInstancePrice",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryCreateInstancePriceResponse>(await this.callApi(params, req, runtime), new $_model.QueryCreateInstancePriceResponse({}));
  }

  /**
   * Retrieves the pricing for purchasing a workspace for the current account.
   * 
   * @param request - QueryCreateInstancePriceRequest
   * @returns QueryCreateInstancePriceResponse
   */
  async queryCreateInstancePrice(request: $_model.QueryCreateInstancePriceRequest): Promise<$_model.QueryCreateInstancePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryCreateInstancePriceWithOptions(request, runtime);
  }

  /**
   * Queries the price for upgrading or downgrading an instance.
   * 
   * @param tmpReq - QueryModifyInstancePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryModifyInstancePriceResponse
   */
  async queryModifyInstancePriceWithOptions(tmpReq: $_model.QueryModifyInstancePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryModifyInstancePriceResponse> {
    tmpReq.validate();
    let request = new $_model.QueryModifyInstancePriceShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.haResourceSpec)) {
      request.haResourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haResourceSpec, "HaResourceSpec", "json");
    }

    if (!$dara.isNull(tmpReq.haVSwitchIds)) {
      request.haVSwitchIdsShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.haVSwitchIds, "HaVSwitchIds", "json");
    }

    if (!$dara.isNull(tmpReq.resourceSpec)) {
      request.resourceSpecShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.resourceSpec, "ResourceSpec", "json");
    }

    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.ha)) {
      body["Ha"] = request.ha;
    }

    if (!$dara.isNull(request.haResourceSpecShrink)) {
      body["HaResourceSpec"] = request.haResourceSpecShrink;
    }

    if (!$dara.isNull(request.haVSwitchIdsShrink)) {
      body["HaVSwitchIds"] = request.haVSwitchIdsShrink;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.resourceSpecShrink)) {
      body["ResourceSpec"] = request.resourceSpecShrink;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryModifyInstancePrice",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryModifyInstancePriceResponse>(await this.callApi(params, req, runtime), new $_model.QueryModifyInstancePriceResponse({}));
  }

  /**
   * Queries the price for upgrading or downgrading an instance.
   * 
   * @param request - QueryModifyInstancePriceRequest
   * @returns QueryModifyInstancePriceResponse
   */
  async queryModifyInstancePrice(request: $_model.QueryModifyInstancePriceRequest): Promise<$_model.QueryModifyInstancePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryModifyInstancePriceWithOptions(request, runtime);
  }

  /**
   * Queries the price for renewing a subscription workspace.
   * 
   * @param request - QueryRenewInstancePriceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryRenewInstancePriceResponse
   */
  async queryRenewInstancePriceWithOptions(request: $_model.QueryRenewInstancePriceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryRenewInstancePriceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryRenewInstancePrice",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryRenewInstancePriceResponse>(await this.callApi(params, req, runtime), new $_model.QueryRenewInstancePriceResponse({}));
  }

  /**
   * Queries the price for renewing a subscription workspace.
   * 
   * @param request - QueryRenewInstancePriceRequest
   * @returns QueryRenewInstancePriceResponse
   */
  async queryRenewInstancePrice(request: $_model.QueryRenewInstancePriceRequest): Promise<$_model.QueryRenewInstancePriceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryRenewInstancePriceWithOptions(request, runtime);
  }

  /**
   * Renews a subscription fully managed Flink workspace.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/renewal-policy) of fully managed Flink.**
   * 
   * @param request - RenewInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RenewInstanceResponse
   */
  async renewInstanceWithOptions(request: $_model.RenewInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RenewInstanceResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.duration)) {
      body["Duration"] = request.duration;
    }

    if (!$dara.isNull(request.instanceId)) {
      body["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.pricingCycle)) {
      body["PricingCycle"] = request.pricingCycle;
    }

    if (!$dara.isNull(request.promotionCode)) {
      body["PromotionCode"] = request.promotionCode;
    }

    if (!$dara.isNull(request.region)) {
      body["Region"] = request.region;
    }

    if (!$dara.isNull(request.usePromotionCode)) {
      body["UsePromotionCode"] = request.usePromotionCode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "RenewInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RenewInstanceResponse>(await this.callApi(params, req, runtime), new $_model.RenewInstanceResponse({}));
  }

  /**
   * Renews a subscription fully managed Flink workspace.
   * 
   * @remarks
   * *Before you call this operation, make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/flink/product-overview/renewal-policy) of fully managed Flink.**
   * 
   * @param request - RenewInstanceRequest
   * @returns RenewInstanceResponse
   */
  async renewInstance(request: $_model.RenewInstanceRequest): Promise<$_model.RenewInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.renewInstanceWithOptions(request, runtime);
  }

  /**
   * Call this API to add tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagResourcesResponse
   */
  async tagResourcesWithOptions(request: $_model.TagResourcesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagResourcesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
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
      version: "2021-10-28",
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
   * Call this API to add tags to resources.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Disables the pay-as-you-go elastic compute resources for a Realtime Compute for Apache Flink hybrid-billed instance.
   * 
   * @param request - TerminateHybridInstanceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TerminateHybridInstanceResponse
   */
  async terminateHybridInstanceWithOptions(request: $_model.TerminateHybridInstanceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TerminateHybridInstanceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.instanceId)) {
      query["InstanceId"] = request.instanceId;
    }

    if (!$dara.isNull(request.region)) {
      query["Region"] = request.region;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TerminateHybridInstance",
      version: "2021-10-28",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TerminateHybridInstanceResponse>(await this.callApi(params, req, runtime), new $_model.TerminateHybridInstanceResponse({}));
  }

  /**
   * Disables the pay-as-you-go elastic compute resources for a Realtime Compute for Apache Flink hybrid-billed instance.
   * 
   * @param request - TerminateHybridInstanceRequest
   * @returns TerminateHybridInstanceResponse
   */
  async terminateHybridInstance(request: $_model.TerminateHybridInstanceRequest): Promise<$_model.TerminateHybridInstanceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.terminateHybridInstanceWithOptions(request, runtime);
  }

  /**
   * Deletes resource tags.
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

    if (!$dara.isNull(request.regionId)) {
      query["RegionId"] = request.regionId;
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
      version: "2021-10-28",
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
   * Deletes resource tags.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

}
