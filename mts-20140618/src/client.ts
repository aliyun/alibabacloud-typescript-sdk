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
    this._productId = "Mts";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'ap-northeast-2-pop': "mts.aliyuncs.com",
      'ap-southeast-2': "mts.aliyuncs.com",
      'ap-southeast-3': "mts.aliyuncs.com",
      'cn-beijing-finance-1': "mts.aliyuncs.com",
      'cn-beijing-finance-pop': "mts.aliyuncs.com",
      'cn-beijing-gov-1': "mts.aliyuncs.com",
      'cn-beijing-nu16-b01': "mts.aliyuncs.com",
      'cn-chengdu': "mts.aliyuncs.com",
      'cn-edge-1': "mts.aliyuncs.com",
      'cn-fujian': "mts.aliyuncs.com",
      'cn-haidian-cm12-c01': "mts.aliyuncs.com",
      'cn-hangzhou-bj-b01': "mts.aliyuncs.com",
      'cn-hangzhou-finance': "mts.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "mts.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "mts.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "mts.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "mts.aliyuncs.com",
      'cn-hangzhou-test-306': "mts.aliyuncs.com",
      'cn-hongkong-finance-pop': "mts.aliyuncs.com",
      'cn-huhehaote-nebula-1': "mts.aliyuncs.com",
      'cn-north-2-gov-1': "mts.aliyuncs.com",
      'cn-qingdao-nebula': "mts.aliyuncs.com",
      'cn-shanghai-et15-b01': "mts.aliyuncs.com",
      'cn-shanghai-et2-b01': "mts.aliyuncs.com",
      'cn-shanghai-finance-1': "mts.aliyuncs.com",
      'cn-shanghai-inner': "mts.aliyuncs.com",
      'cn-shanghai-internal-test-1': "mts.aliyuncs.com",
      'cn-shenzhen-finance-1': "mts.aliyuncs.com",
      'cn-shenzhen-inner': "mts.aliyuncs.com",
      'cn-shenzhen-st4-d01': "mts.aliyuncs.com",
      'cn-shenzhen-su18-b01': "mts.aliyuncs.com",
      'cn-wuhan': "mts.aliyuncs.com",
      'cn-wulanchabu': "mts.aliyuncs.com",
      'cn-yushanfang': "mts.aliyuncs.com",
      'cn-zhangbei': "mts.aliyuncs.com",
      'cn-zhangbei-na61-b01': "mts.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "mts.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "mts.aliyuncs.com",
      'eu-west-1-oxs': "mts.aliyuncs.com",
      'me-east-1': "mts.aliyuncs.com",
      'rus-west-1-pop': "mts.aliyuncs.com",
      'us-east-1': "mts.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("mts", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Activates a media workflow.
   * 
   * @remarks
   * Activates a media workflow that is in the inactive state. When a media workflow is in the active state, you cannot modify the workflow information, such as the name, topology, and trigger mode. A newly created workflow is in the Active state by default and does not require manual activation.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ActivateMediaWorkflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ActivateMediaWorkflowResponse
   */
  async activateMediaWorkflowWithOptions(request: $_model.ActivateMediaWorkflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ActivateMediaWorkflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ActivateMediaWorkflow",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ActivateMediaWorkflowResponse>(await this.callApi(params, req, runtime), new $_model.ActivateMediaWorkflowResponse({}));
  }

  /**
   * Activates a media workflow.
   * 
   * @remarks
   * Activates a media workflow that is in the inactive state. When a media workflow is in the active state, you cannot modify the workflow information, such as the name, topology, and trigger mode. A newly created workflow is in the Active state by default and does not require manual activation.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ActivateMediaWorkflowRequest
   * @returns ActivateMediaWorkflowResponse
   */
  async activateMediaWorkflow(request: $_model.ActivateMediaWorkflowRequest): Promise<$_model.ActivateMediaWorkflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.activateMediaWorkflowWithOptions(request, runtime);
  }

  /**
   * Submits a job to add media.
   * 
   * @remarks
   * - If you have existing videos in OSS, you can use this operation to process them without re-uploading the videos to OSS. If a workflow is configured, OSS automatically notifies ApsaraVideo Media Processing (MPS) after a media file is uploaded to OSS. Based on the configured OSS bucket, the object automatically matches and triggers an active workflow. Therefore, you usually do not need to manually call the AddMedia operation to process files.
   * - Media information is automatically retrieved only when an active workflow is specified to process the media file. If no workflow is specified or a workflow in another state is specified, media information is not retrieved.
   * ## QPS limit
   * The QPS limit for a single user for this operation is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddMediaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddMediaResponse
   */
  async addMediaWithOptions(request: $_model.AddMediaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddMediaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cateId)) {
      query["CateId"] = request.cateId;
    }

    if (!$dara.isNull(request.coverURL)) {
      query["CoverURL"] = request.coverURL;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.fileURL)) {
      query["FileURL"] = request.fileURL;
    }

    if (!$dara.isNull(request.inputUnbind)) {
      query["InputUnbind"] = request.inputUnbind;
    }

    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.mediaWorkflowUserData)) {
      query["MediaWorkflowUserData"] = request.mediaWorkflowUserData;
    }

    if (!$dara.isNull(request.overrideParams)) {
      query["OverrideParams"] = request.overrideParams;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddMedia",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddMediaResponse>(await this.callApi(params, req, runtime), new $_model.AddMediaResponse({}));
  }

  /**
   * Submits a job to add media.
   * 
   * @remarks
   * - If you have existing videos in OSS, you can use this operation to process them without re-uploading the videos to OSS. If a workflow is configured, OSS automatically notifies ApsaraVideo Media Processing (MPS) after a media file is uploaded to OSS. Based on the configured OSS bucket, the object automatically matches and triggers an active workflow. Therefore, you usually do not need to manually call the AddMedia operation to process files.
   * - Media information is automatically retrieved only when an active workflow is specified to process the media file. If no workflow is specified or a workflow in another state is specified, media information is not retrieved.
   * ## QPS limit
   * The QPS limit for a single user for this operation is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddMediaRequest
   * @returns AddMediaResponse
   */
  async addMedia(request: $_model.AddMediaRequest): Promise<$_model.AddMediaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addMediaWithOptions(request, runtime);
  }

  /**
   * Adds a tag to a media file.
   * 
   * @remarks
   * You can call this operation to add only one tag. To add multiple tags at a time, you can call the [UpdateMedia](https://help.aliyun.com/document_detail/44464.html) operation.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddMediaTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddMediaTagResponse
   */
  async addMediaTagWithOptions(request: $_model.AddMediaTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddMediaTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddMediaTag",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddMediaTagResponse>(await this.callApi(params, req, runtime), new $_model.AddMediaTagResponse({}));
  }

  /**
   * Adds a tag to a media file.
   * 
   * @remarks
   * You can call this operation to add only one tag. To add multiple tags at a time, you can call the [UpdateMedia](https://help.aliyun.com/document_detail/44464.html) operation.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddMediaTagRequest
   * @returns AddMediaTagResponse
   */
  async addMediaTag(request: $_model.AddMediaTagRequest): Promise<$_model.AddMediaTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addMediaTagWithOptions(request, runtime);
  }

  /**
   * Creates a media workflow.
   * 
   * @remarks
   * - This operation defines the topology (DAG), activities, and dependencies of a media workflow. For more information about activities, see [Introduction to media workflow activities](https://help.aliyun.com/document_detail/68494.html). Workflows created by using this operation can be viewed and called in the ApsaraVideo Media Processing console.
   * - ApsaraVideo Media Processing media workflows can only be automatically triggered by prefixes (file paths). They cannot be triggered by file name extensions. For detailed trigger rules, see [File trigger matching rules for media workflows](https://help.aliyun.com/document_detail/68574.html).
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API operation at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddMediaWorkflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddMediaWorkflowResponse
   */
  async addMediaWorkflowWithOptions(request: $_model.AddMediaWorkflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddMediaWorkflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.topology)) {
      query["Topology"] = request.topology;
    }

    if (!$dara.isNull(request.triggerMode)) {
      query["TriggerMode"] = request.triggerMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddMediaWorkflow",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddMediaWorkflowResponse>(await this.callApi(params, req, runtime), new $_model.AddMediaWorkflowResponse({}));
  }

  /**
   * Creates a media workflow.
   * 
   * @remarks
   * - This operation defines the topology (DAG), activities, and dependencies of a media workflow. For more information about activities, see [Introduction to media workflow activities](https://help.aliyun.com/document_detail/68494.html). Workflows created by using this operation can be viewed and called in the ApsaraVideo Media Processing console.
   * - ApsaraVideo Media Processing media workflows can only be automatically triggered by prefixes (file paths). They cannot be triggered by file name extensions. For detailed trigger rules, see [File trigger matching rules for media workflows](https://help.aliyun.com/document_detail/68574.html).
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API operation at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddMediaWorkflowRequest
   * @returns AddMediaWorkflowResponse
   */
  async addMediaWorkflow(request: $_model.AddMediaWorkflowRequest): Promise<$_model.AddMediaWorkflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addMediaWorkflowWithOptions(request, runtime);
  }

  /**
   * Creates an MPS queue.
   * 
   * @param request - AddPipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddPipelineResponse
   */
  async addPipelineWithOptions(request: $_model.AddPipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddPipelineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.notifyConfig)) {
      query["NotifyConfig"] = request.notifyConfig;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.role)) {
      query["Role"] = request.role;
    }

    if (!$dara.isNull(request.speed)) {
      query["Speed"] = request.speed;
    }

    if (!$dara.isNull(request.speedLevel)) {
      query["SpeedLevel"] = request.speedLevel;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddPipeline",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddPipelineResponse>(await this.callApi(params, req, runtime), new $_model.AddPipelineResponse({}));
  }

  /**
   * Creates an MPS queue.
   * 
   * @param request - AddPipelineRequest
   * @returns AddPipelineResponse
   */
  async addPipeline(request: $_model.AddPipelineRequest): Promise<$_model.AddPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addPipelineWithOptions(request, runtime);
  }

  /**
   * Adds an analysis template for a smart tagging job.
   * 
   * @remarks
   * The template added by this operation specifies the analysis algorithms used in a smart tagging job. You can combine different parameters based on your actual business requirements.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddSmarttagTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddSmarttagTemplateResponse
   */
  async addSmarttagTemplateWithOptions(request: $_model.AddSmarttagTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddSmarttagTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyseTypes)) {
      query["AnalyseTypes"] = request.analyseTypes;
    }

    if (!$dara.isNull(request.faceCategoryIds)) {
      query["FaceCategoryIds"] = request.faceCategoryIds;
    }

    if (!$dara.isNull(request.faceCustomParamsConfig)) {
      query["FaceCustomParamsConfig"] = request.faceCustomParamsConfig;
    }

    if (!$dara.isNull(request.industry)) {
      query["Industry"] = request.industry;
    }

    if (!$dara.isNull(request.isDefault)) {
      query["IsDefault"] = request.isDefault;
    }

    if (!$dara.isNull(request.keywordConfig)) {
      query["KeywordConfig"] = request.keywordConfig;
    }

    if (!$dara.isNull(request.knowledgeConfig)) {
      query["KnowledgeConfig"] = request.knowledgeConfig;
    }

    if (!$dara.isNull(request.labelCustomCategoryIds)) {
      query["LabelCustomCategoryIds"] = request.labelCustomCategoryIds;
    }

    if (!$dara.isNull(request.labelCustomParamsConfig)) {
      query["LabelCustomParamsConfig"] = request.labelCustomParamsConfig;
    }

    if (!$dara.isNull(request.labelType)) {
      query["LabelType"] = request.labelType;
    }

    if (!$dara.isNull(request.labelVersion)) {
      query["LabelVersion"] = request.labelVersion;
    }

    if (!$dara.isNull(request.landmarkGroupIds)) {
      query["LandmarkGroupIds"] = request.landmarkGroupIds;
    }

    if (!$dara.isNull(request.objectGroupIds)) {
      query["ObjectGroupIds"] = request.objectGroupIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.scene)) {
      query["Scene"] = request.scene;
    }

    if (!$dara.isNull(request.templateConfig)) {
      query["TemplateConfig"] = request.templateConfig;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddSmarttagTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddSmarttagTemplateResponse>(await this.callApi(params, req, runtime), new $_model.AddSmarttagTemplateResponse({}));
  }

  /**
   * Adds an analysis template for a smart tagging job.
   * 
   * @remarks
   * The template added by this operation specifies the analysis algorithms used in a smart tagging job. You can combine different parameters based on your actual business requirements.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddSmarttagTemplateRequest
   * @returns AddSmarttagTemplateResponse
   */
  async addSmarttagTemplate(request: $_model.AddSmarttagTemplateRequest): Promise<$_model.AddSmarttagTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addSmarttagTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a custom template that includes container information, video stream settings, and audio stream settings.
   * 
   * @remarks
   * The request parameters of this operation include container information, video stream settings, and audio stream settings. If you do not configure a specific part, the corresponding information is not included in the output stream transcoded by using the template.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddTemplateResponse
   */
  async addTemplateWithOptions(request: $_model.AddTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.audio)) {
      query["Audio"] = request.audio;
    }

    if (!$dara.isNull(request.container)) {
      query["Container"] = request.container;
    }

    if (!$dara.isNull(request.muxConfig)) {
      query["MuxConfig"] = request.muxConfig;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.transConfig)) {
      query["TransConfig"] = request.transConfig;
    }

    if (!$dara.isNull(request.video)) {
      query["Video"] = request.video;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddTemplateResponse>(await this.callApi(params, req, runtime), new $_model.AddTemplateResponse({}));
  }

  /**
   * Creates a custom template that includes container information, video stream settings, and audio stream settings.
   * 
   * @remarks
   * The request parameters of this operation include container information, video stream settings, and audio stream settings. If you do not configure a specific part, the corresponding information is not included in the output stream transcoded by using the template.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddTemplateRequest
   * @returns AddTemplateResponse
   */
  async addTemplate(request: $_model.AddTemplateRequest): Promise<$_model.AddTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addTemplateWithOptions(request, runtime);
  }

  /**
   * Creates a watermark template.
   * 
   * @remarks
   * After you create a watermark template by calling this operation, you can specify the watermark template and watermark asset when you [submit a transcoding job](https://help.aliyun.com/document_detail/29226.html). This allows you to add watermark information to the output video.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddWaterMarkTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddWaterMarkTemplateResponse
   */
  async addWaterMarkTemplateWithOptions(request: $_model.AddWaterMarkTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddWaterMarkTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddWaterMarkTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddWaterMarkTemplateResponse>(await this.callApi(params, req, runtime), new $_model.AddWaterMarkTemplateResponse({}));
  }

  /**
   * Creates a watermark template.
   * 
   * @remarks
   * After you create a watermark template by calling this operation, you can specify the watermark template and watermark asset when you [submit a transcoding job](https://help.aliyun.com/document_detail/29226.html). This allows you to add watermark information to the output video.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - AddWaterMarkTemplateRequest
   * @returns AddWaterMarkTemplateResponse
   */
  async addWaterMarkTemplate(request: $_model.AddWaterMarkTemplateRequest): Promise<$_model.AddWaterMarkTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addWaterMarkTemplateWithOptions(request, runtime);
  }

  /**
   * Binds an input media bucket.
   * 
   * @remarks
   * Before you call this operation to bind an input media bucket, you must create a media bucket. For more information, see [Add media buckets](https://help.aliyun.com/document_detail/42430.html).
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - BindInputBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindInputBucketResponse
   */
  async bindInputBucketWithOptions(request: $_model.BindInputBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindInputBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucket)) {
      query["Bucket"] = request.bucket;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.referer)) {
      query["Referer"] = request.referer;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindInputBucket",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindInputBucketResponse>(await this.callApi(params, req, runtime), new $_model.BindInputBucketResponse({}));
  }

  /**
   * Binds an input media bucket.
   * 
   * @remarks
   * Before you call this operation to bind an input media bucket, you must create a media bucket. For more information, see [Add media buckets](https://help.aliyun.com/document_detail/42430.html).
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - BindInputBucketRequest
   * @returns BindInputBucketResponse
   */
  async bindInputBucket(request: $_model.BindInputBucketRequest): Promise<$_model.BindInputBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindInputBucketWithOptions(request, runtime);
  }

  /**
   * Binds an output media bucket. Media buckets are Object Storage Service (OSS) buckets that are used by ApsaraVideo Media Processing (MPS) to store media resources. After you bind an OSS bucket to MPS as an input media bucket or output media bucket, MPS has the permissions to listen to the messages of the bucket, which indicate that files are uploaded to the bucket. This way, MPS can trigger workflows and return files that are processed. You can all this operation to bind an output media bucket to the media library.
   * 
   * @remarks
   * Before you call this operation to bind an output media bucket to the media library, you must create a media bucket. For more information, see [Add media buckets](https://help.aliyun.com/document_detail/42430.html).
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - BindOutputBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindOutputBucketResponse
   */
  async bindOutputBucketWithOptions(request: $_model.BindOutputBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindOutputBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucket)) {
      query["Bucket"] = request.bucket;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindOutputBucket",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindOutputBucketResponse>(await this.callApi(params, req, runtime), new $_model.BindOutputBucketResponse({}));
  }

  /**
   * Binds an output media bucket. Media buckets are Object Storage Service (OSS) buckets that are used by ApsaraVideo Media Processing (MPS) to store media resources. After you bind an OSS bucket to MPS as an input media bucket or output media bucket, MPS has the permissions to listen to the messages of the bucket, which indicate that files are uploaded to the bucket. This way, MPS can trigger workflows and return files that are processed. You can all this operation to bind an output media bucket to the media library.
   * 
   * @remarks
   * Before you call this operation to bind an output media bucket to the media library, you must create a media bucket. For more information, see [Add media buckets](https://help.aliyun.com/document_detail/42430.html).
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - BindOutputBucketRequest
   * @returns BindOutputBucketResponse
   */
  async bindOutputBucket(request: $_model.BindOutputBucketRequest): Promise<$_model.BindOutputBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindOutputBucketWithOptions(request, runtime);
  }

  /**
   * Cancels a transcoding job.
   * 
   * @remarks
   *   You can cancel a transcoding job only if the job is in the Submitted state.
   * *   We recommend that you call the **UpdatePipeline** operation to set the status of the ApsaraVideo Media Processing (MPS) queue to Paused before you cancel a job. This suspends job scheduling in the MPS queue. After the job is canceled, you must set the status of the MPS queue back to Active so that the other jobs in the MPS queue can be scheduled.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CancelJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelJobResponse
   */
  async cancelJobWithOptions(request: $_model.CancelJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelJobResponse>(await this.callApi(params, req, runtime), new $_model.CancelJobResponse({}));
  }

  /**
   * Cancels a transcoding job.
   * 
   * @remarks
   *   You can cancel a transcoding job only if the job is in the Submitted state.
   * *   We recommend that you call the **UpdatePipeline** operation to set the status of the ApsaraVideo Media Processing (MPS) queue to Paused before you cancel a job. This suspends job scheduling in the MPS queue. After the job is canceled, you must set the status of the MPS queue back to Active so that the other jobs in the MPS queue can be scheduled.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CancelJobRequest
   * @returns CancelJobResponse
   */
  async cancelJob(request: $_model.CancelJobRequest): Promise<$_model.CancelJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelJobWithOptions(request, runtime);
  }

  /**
   * Creates a custom entity in the specified custom library.
   * 
   * @remarks
   * This operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limit
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CreateCustomEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomEntityResponse
   */
  async createCustomEntityWithOptions(request: $_model.CreateCustomEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomEntityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customEntityInfo)) {
      query["CustomEntityInfo"] = request.customEntityInfo;
    }

    if (!$dara.isNull(request.customEntityName)) {
      query["CustomEntityName"] = request.customEntityName;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomEntity",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomEntityResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomEntityResponse({}));
  }

  /**
   * Creates a custom entity in the specified custom library.
   * 
   * @remarks
   * This operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limit
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CreateCustomEntityRequest
   * @returns CreateCustomEntityResponse
   */
  async createCustomEntity(request: $_model.CreateCustomEntityRequest): Promise<$_model.CreateCustomEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCustomEntityWithOptions(request, runtime);
  }

  /**
   * Creates a custom library.
   * 
   * @remarks
   * - This operation is currently supported only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * - To use self-registered objects or landmarks (taking objects as an example): create a custom object library and a custom object entity. After creation, register images for the custom object entity. After registration, create Template A that includes the self-registered object library, submit an analysis job by using Template A, and then query the results.
   * ## QPS limits
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CreateCustomGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateCustomGroupResponse
   */
  async createCustomGroupWithOptions(request: $_model.CreateCustomGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateCustomGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customGroupDescription)) {
      query["CustomGroupDescription"] = request.customGroupDescription;
    }

    if (!$dara.isNull(request.customGroupName)) {
      query["CustomGroupName"] = request.customGroupName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateCustomGroup",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateCustomGroupResponse>(await this.callApi(params, req, runtime), new $_model.CreateCustomGroupResponse({}));
  }

  /**
   * Creates a custom library.
   * 
   * @remarks
   * - This operation is currently supported only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * - To use self-registered objects or landmarks (taking objects as an example): create a custom object library and a custom object entity. After creation, register images for the custom object entity. After registration, create Template A that includes the self-registered object library, submit an analysis job by using Template A, and then query the results.
   * ## QPS limits
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CreateCustomGroupRequest
   * @returns CreateCustomGroupResponse
   */
  async createCustomGroup(request: $_model.CreateCustomGroupRequest): Promise<$_model.CreateCustomGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createCustomGroupWithOptions(request, runtime);
  }

  /**
   * Submits a job to create a DNA library.
   * 
   * @remarks
   * - This operation creates video, audio, image, and text DNA libraries.
   * - Text DNA-related operations are currently supported only in the China (Shanghai) region.
   * - By default, each user can create up to 5 fingerprint libraries. To increase the quota, submit a ticket. You can call the SubmitFpDBDeleteJob operation to delete unused fingerprint libraries.
   * ## QPS limit
   * The QPS limit for this operation is 100 requests per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CreateFpShotDBRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateFpShotDBResponse
   */
  async createFpShotDBWithOptions(request: $_model.CreateFpShotDBRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateFpShotDBResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateFpShotDB",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateFpShotDBResponse>(await this.callApi(params, req, runtime), new $_model.CreateFpShotDBResponse({}));
  }

  /**
   * Submits a job to create a DNA library.
   * 
   * @remarks
   * - This operation creates video, audio, image, and text DNA libraries.
   * - Text DNA-related operations are currently supported only in the China (Shanghai) region.
   * - By default, each user can create up to 5 fingerprint libraries. To increase the quota, submit a ticket. You can call the SubmitFpDBDeleteJob operation to delete unused fingerprint libraries.
   * ## QPS limit
   * The QPS limit for this operation is 100 requests per second per user. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - CreateFpShotDBRequest
   * @returns CreateFpShotDBResponse
   */
  async createFpShotDB(request: $_model.CreateFpShotDBRequest): Promise<$_model.CreateFpShotDBResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createFpShotDBWithOptions(request, runtime);
  }

  /**
   * Deactivates a media workflow.
   * 
   * @remarks
   * - You can modify the information about a media workflow when it is deactivated.
   * - After a media workflow is deleted or deactivated, it becomes unavailable. If you upload a file to the bucket path specified for the workflow, the workflow is not automatically triggered.
   * <props="china">
   * >Notice: Deleting or deactivating a media workflow does not affect submitted jobs. If you delete or deactivate a workflow after submitting a job, the job that is already queued for processing cannot be canceled. The job will be executed as usual and you will be charged for it.
   * ## QPS limits
   * The Queries Per Second (QPS) limit per user for this API operation is 100. If the number of calls per second exceeds the limit, throttling is triggered, which may affect your business. Call this API operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeactivateMediaWorkflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeactivateMediaWorkflowResponse
   */
  async deactivateMediaWorkflowWithOptions(request: $_model.DeactivateMediaWorkflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeactivateMediaWorkflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeactivateMediaWorkflow",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeactivateMediaWorkflowResponse>(await this.callApi(params, req, runtime), new $_model.DeactivateMediaWorkflowResponse({}));
  }

  /**
   * Deactivates a media workflow.
   * 
   * @remarks
   * - You can modify the information about a media workflow when it is deactivated.
   * - After a media workflow is deleted or deactivated, it becomes unavailable. If you upload a file to the bucket path specified for the workflow, the workflow is not automatically triggered.
   * <props="china">
   * >Notice: Deleting or deactivating a media workflow does not affect submitted jobs. If you delete or deactivate a workflow after submitting a job, the job that is already queued for processing cannot be canceled. The job will be executed as usual and you will be charged for it.
   * ## QPS limits
   * The Queries Per Second (QPS) limit per user for this API operation is 100. If the number of calls per second exceeds the limit, throttling is triggered, which may affect your business. Call this API operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeactivateMediaWorkflowRequest
   * @returns DeactivateMediaWorkflowResponse
   */
  async deactivateMediaWorkflow(request: $_model.DeactivateMediaWorkflowRequest): Promise<$_model.DeactivateMediaWorkflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deactivateMediaWorkflowWithOptions(request, runtime);
  }

  /**
   * Deletes a custom library entity.
   * 
   * @remarks
   * This operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteCustomEntityRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomEntityResponse
   */
  async deleteCustomEntityWithOptions(request: $_model.DeleteCustomEntityRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomEntityResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customEntityId)) {
      query["CustomEntityId"] = request.customEntityId;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomEntity",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomEntityResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomEntityResponse({}));
  }

  /**
   * Deletes a custom library entity.
   * 
   * @remarks
   * This operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteCustomEntityRequest
   * @returns DeleteCustomEntityResponse
   */
  async deleteCustomEntity(request: $_model.DeleteCustomEntityRequest): Promise<$_model.DeleteCustomEntityResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomEntityWithOptions(request, runtime);
  }

  /**
   * Deletes a custom library.
   * 
   * @remarks
   * This operation is currently supported only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteCustomGroupRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomGroupResponse
   */
  async deleteCustomGroupWithOptions(request: $_model.DeleteCustomGroupRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomGroupResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomGroup",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomGroupResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomGroupResponse({}));
  }

  /**
   * Deletes a custom library.
   * 
   * @remarks
   * This operation is currently supported only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteCustomGroupRequest
   * @returns DeleteCustomGroupResponse
   */
  async deleteCustomGroup(request: $_model.DeleteCustomGroupRequest): Promise<$_model.DeleteCustomGroupResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomGroupWithOptions(request, runtime);
  }

  /**
   * Deletes custom entity photos.
   * 
   * @remarks
   * This operation is currently supported only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * ## QPS limit
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteCustomViewRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteCustomViewResponse
   */
  async deleteCustomViewWithOptions(request: $_model.DeleteCustomViewRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteCustomViewResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customEntityId)) {
      query["CustomEntityId"] = request.customEntityId;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.customViewId)) {
      query["CustomViewId"] = request.customViewId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteCustomView",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteCustomViewResponse>(await this.callApi(params, req, runtime), new $_model.DeleteCustomViewResponse({}));
  }

  /**
   * Deletes custom entity photos.
   * 
   * @remarks
   * This operation is currently supported only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * ## QPS limit
   * The QPS limit per user for this operation is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteCustomViewRequest
   * @returns DeleteCustomViewResponse
   */
  async deleteCustomView(request: $_model.DeleteCustomViewRequest): Promise<$_model.DeleteCustomViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteCustomViewWithOptions(request, runtime);
  }

  /**
   * Deletes media files from ApsaraVideo Media Processing (MPS).
   * 
   * @remarks
   * This operation allows you to logically delete a media file. The media file can no longer be processed, but the corresponding objects in the input and output Object Storage Service (OSS) buckets are retained.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteMediaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMediaResponse
   */
  async deleteMediaWithOptions(request: $_model.DeleteMediaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMediaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaIds)) {
      query["MediaIds"] = request.mediaIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMedia",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMediaResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMediaResponse({}));
  }

  /**
   * Deletes media files from ApsaraVideo Media Processing (MPS).
   * 
   * @remarks
   * This operation allows you to logically delete a media file. The media file can no longer be processed, but the corresponding objects in the input and output Object Storage Service (OSS) buckets are retained.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteMediaRequest
   * @returns DeleteMediaResponse
   */
  async deleteMedia(request: $_model.DeleteMediaRequest): Promise<$_model.DeleteMediaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMediaWithOptions(request, runtime);
  }

  /**
   * Removes a tag for a media file.
   * 
   * @remarks
   * You can call this operation to remove only one tag at a time.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteMediaTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMediaTagResponse
   */
  async deleteMediaTagWithOptions(request: $_model.DeleteMediaTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMediaTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMediaTag",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMediaTagResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMediaTagResponse({}));
  }

  /**
   * Removes a tag for a media file.
   * 
   * @remarks
   * You can call this operation to remove only one tag at a time.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteMediaTagRequest
   * @returns DeleteMediaTagResponse
   */
  async deleteMediaTag(request: $_model.DeleteMediaTagRequest): Promise<$_model.DeleteMediaTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMediaTagWithOptions(request, runtime);
  }

  /**
   * Deletes a media workflow.
   * 
   * @remarks
   * After a workflow is deleted or disabled, it becomes unavailable. In this case, if you upload a file to the bucket path specified by the workflow, the workflow is not automatically triggered.
   * <props="china">
   * >Notice: Deleting or disabling a workflow does not affect submitted jobs. If you delete or disable a workflow after submitting a job, jobs that have entered the processing queue cannot be canceled. They are executed normally and you are charged accordingly.
   * ## QPS limit
   * The QPS limit for a single user calling this API operation is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteMediaWorkflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteMediaWorkflowResponse
   */
  async deleteMediaWorkflowWithOptions(request: $_model.DeleteMediaWorkflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteMediaWorkflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteMediaWorkflow",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteMediaWorkflowResponse>(await this.callApi(params, req, runtime), new $_model.DeleteMediaWorkflowResponse({}));
  }

  /**
   * Deletes a media workflow.
   * 
   * @remarks
   * After a workflow is deleted or disabled, it becomes unavailable. In this case, if you upload a file to the bucket path specified by the workflow, the workflow is not automatically triggered.
   * <props="china">
   * >Notice: Deleting or disabling a workflow does not affect submitted jobs. If you delete or disable a workflow after submitting a job, jobs that have entered the processing queue cannot be canceled. They are executed normally and you are charged accordingly.
   * ## QPS limit
   * The QPS limit for a single user calling this API operation is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteMediaWorkflowRequest
   * @returns DeleteMediaWorkflowResponse
   */
  async deleteMediaWorkflow(request: $_model.DeleteMediaWorkflowRequest): Promise<$_model.DeleteMediaWorkflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteMediaWorkflowWithOptions(request, runtime);
  }

  /**
   * Deletes an ApsaraVideo Media Processing (MPS) queue.
   * 
   * @remarks
   * You can call this operation to delete only one MPS queue at a time.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeletePipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeletePipelineResponse
   */
  async deletePipelineWithOptions(request: $_model.DeletePipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeletePipelineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeletePipeline",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeletePipelineResponse>(await this.callApi(params, req, runtime), new $_model.DeletePipelineResponse({}));
  }

  /**
   * Deletes an ApsaraVideo Media Processing (MPS) queue.
   * 
   * @remarks
   * You can call this operation to delete only one MPS queue at a time.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeletePipelineRequest
   * @returns DeletePipelineResponse
   */
  async deletePipeline(request: $_model.DeletePipelineRequest): Promise<$_model.DeletePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deletePipelineWithOptions(request, runtime);
  }

  /**
   * Deletes an analysis template for an intelligent tag job.
   * 
   * @remarks
   * You can delete only one template at a time by calling this operation.
   * ## QPS limits
   * The QPS limit per user is 100 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteSmarttagTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSmarttagTemplateResponse
   */
  async deleteSmarttagTemplateWithOptions(request: $_model.DeleteSmarttagTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSmarttagTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSmarttagTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSmarttagTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSmarttagTemplateResponse({}));
  }

  /**
   * Deletes an analysis template for an intelligent tag job.
   * 
   * @remarks
   * You can delete only one template at a time by calling this operation.
   * ## QPS limits
   * The QPS limit per user is 100 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call this operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteSmarttagTemplateRequest
   * @returns DeleteSmarttagTemplateResponse
   */
  async deleteSmarttagTemplate(request: $_model.DeleteSmarttagTemplateRequest): Promise<$_model.DeleteSmarttagTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteSmarttagTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a custom transcoding template.
   * 
   * @remarks
   * A custom transcoding template cannot be deleted if it is being used by a job that has been submitted.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteTemplateResponse
   */
  async deleteTemplateWithOptions(request: $_model.DeleteTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteTemplateResponse({}));
  }

  /**
   * Deletes a custom transcoding template.
   * 
   * @remarks
   * A custom transcoding template cannot be deleted if it is being used by a job that has been submitted.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteTemplateRequest
   * @returns DeleteTemplateResponse
   */
  async deleteTemplate(request: $_model.DeleteTemplateRequest): Promise<$_model.DeleteTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteTemplateWithOptions(request, runtime);
  }

  /**
   * Deletes a watermark template.
   * 
   * @remarks
   * A watermark template cannot be deleted if it is being used by a submitted job.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteWaterMarkTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteWaterMarkTemplateResponse
   */
  async deleteWaterMarkTemplateWithOptions(request: $_model.DeleteWaterMarkTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteWaterMarkTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.waterMarkTemplateId)) {
      query["WaterMarkTemplateId"] = request.waterMarkTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteWaterMarkTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteWaterMarkTemplateResponse>(await this.callApi(params, req, runtime), new $_model.DeleteWaterMarkTemplateResponse({}));
  }

  /**
   * Deletes a watermark template.
   * 
   * @remarks
   * A watermark template cannot be deleted if it is being used by a submitted job.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - DeleteWaterMarkTemplateRequest
   * @returns DeleteWaterMarkTemplateResponse
   */
  async deleteWaterMarkTemplate(request: $_model.DeleteWaterMarkTemplateRequest): Promise<$_model.DeleteWaterMarkTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteWaterMarkTemplateWithOptions(request, runtime);
  }

  /**
   * Moderates image and text content and synchronously returns the moderation results.
   * 
   * @remarks
   * - The moderation results are synchronously returned after the moderation is completed.
   * - The image and text moderation feature is currently available in the China (Beijing), China (Shanghai), and Singapore regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit per user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ImAuditRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImAuditResponse
   */
  async imAuditWithOptions(request: $_model.ImAuditRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImAuditResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bizType)) {
      query["BizType"] = request.bizType;
    }

    if (!$dara.isNull(request.contents)) {
      query["Contents"] = request.contents;
    }

    if (!$dara.isNull(request.images)) {
      query["Images"] = request.images;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.scenes)) {
      query["Scenes"] = request.scenes;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImAudit",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImAuditResponse>(await this.callApi(params, req, runtime), new $_model.ImAuditResponse({}));
  }

  /**
   * Moderates image and text content and synchronously returns the moderation results.
   * 
   * @remarks
   * - The moderation results are synchronously returned after the moderation is completed.
   * - The image and text moderation feature is currently available in the China (Beijing), China (Shanghai), and Singapore regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit per user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ImAuditRequest
   * @returns ImAuditResponse
   */
  async imAudit(request: $_model.ImAuditRequest): Promise<$_model.ImAuditResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.imAuditWithOptions(request, runtime);
  }

  /**
   * Submits a text library import job.
   * 
   * @remarks
   * - This operation imports text in batches into a text DNA library by extracting and saving text features.
   * - Text DNA features are currently supported only in the China (Shanghai) region.
   * ## QPS limits
   * The QPS limit per user for this operation is 100 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ImportFpShotJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ImportFpShotJobResponse
   */
  async importFpShotJobWithOptions(request: $_model.ImportFpShotJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ImportFpShotJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fpDBId)) {
      query["FpDBId"] = request.fpDBId;
    }

    if (!$dara.isNull(request.fpImportConfig)) {
      query["FpImportConfig"] = request.fpImportConfig;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ImportFpShotJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ImportFpShotJobResponse>(await this.callApi(params, req, runtime), new $_model.ImportFpShotJobResponse({}));
  }

  /**
   * Submits a text library import job.
   * 
   * @remarks
   * - This operation imports text in batches into a text DNA library by extracting and saving text features.
   * - Text DNA features are currently supported only in the China (Shanghai) region.
   * ## QPS limits
   * The QPS limit per user for this operation is 100 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ImportFpShotJobRequest
   * @returns ImportFpShotJobResponse
   */
  async importFpShotJob(request: $_model.ImportFpShotJobRequest): Promise<$_model.ImportFpShotJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.importFpShotJobWithOptions(request, runtime);
  }

  /**
   * Queries all media buckets bound to the media library.
   * 
   * @remarks
   * A maximum of 100 media buckets can be returned.
   * ### QPS limit
   * You can call this operation up to 10 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListAllMediaBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAllMediaBucketResponse
   */
  async listAllMediaBucketWithOptions(request: $_model.ListAllMediaBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAllMediaBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAllMediaBucket",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAllMediaBucketResponse>(await this.callApi(params, req, runtime), new $_model.ListAllMediaBucketResponse({}));
  }

  /**
   * Queries all media buckets bound to the media library.
   * 
   * @remarks
   * A maximum of 100 media buckets can be returned.
   * ### QPS limit
   * You can call this operation up to 10 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListAllMediaBucketRequest
   * @returns ListAllMediaBucketResponse
   */
  async listAllMediaBucket(request: $_model.ListAllMediaBucketRequest): Promise<$_model.ListAllMediaBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAllMediaBucketWithOptions(request, runtime);
  }

  /**
   * Queries the list of entities in a custom library.
   * 
   * @remarks
   * This API operation is currently available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * ## QPS limits
   * The QPS limit per user for this API operation is 50 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API operation at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomEntitiesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomEntitiesResponse
   */
  async listCustomEntitiesWithOptions(request: $_model.ListCustomEntitiesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomEntitiesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomEntities",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomEntitiesResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomEntitiesResponse({}));
  }

  /**
   * Queries the list of entities in a custom library.
   * 
   * @remarks
   * This API operation is currently available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * ## QPS limits
   * The QPS limit per user for this API operation is 50 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API operation at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomEntitiesRequest
   * @returns ListCustomEntitiesResponse
   */
  async listCustomEntities(request: $_model.ListCustomEntitiesRequest): Promise<$_model.ListCustomEntitiesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCustomEntitiesWithOptions(request, runtime);
  }

  /**
   * Queries the list of custom libraries.
   * 
   * @remarks
   * This API operation is currently available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * ## QPS limits
   * The QPS limit per user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomGroupsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomGroupsResponse
   */
  async listCustomGroupsWithOptions(request: $_model.ListCustomGroupsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomGroupsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomGroups",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomGroupsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomGroupsResponse({}));
  }

  /**
   * Queries the list of custom libraries.
   * 
   * @remarks
   * This API operation is currently available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * ## QPS limits
   * The QPS limit per user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomGroupsRequest
   * @returns ListCustomGroupsResponse
   */
  async listCustomGroups(request: $_model.ListCustomGroupsRequest): Promise<$_model.ListCustomGroupsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCustomGroupsWithOptions(request, runtime);
  }

  /**
   * Lists all persons and face information in a specified person library.
   * 
   * @remarks
   * This operation queries by person ID and person library ID. If neither is specified, all person libraries and face information of the current Resource Access Management (RAM) user are listed by default.
   * ## QPS limit
   * The single-user QPS limit for this operation is 100 calls per second. If this limit is exceeded, the API invocation is throttled, which may affect your business. Invoke this operation appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomPersonsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomPersonsResponse
   */
  async listCustomPersonsWithOptions(request: $_model.ListCustomPersonsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomPersonsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.personId)) {
      query["PersonId"] = request.personId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomPersons",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomPersonsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomPersonsResponse({}));
  }

  /**
   * Lists all persons and face information in a specified person library.
   * 
   * @remarks
   * This operation queries by person ID and person library ID. If neither is specified, all person libraries and face information of the current Resource Access Management (RAM) user are listed by default.
   * ## QPS limit
   * The single-user QPS limit for this operation is 100 calls per second. If this limit is exceeded, the API invocation is throttled, which may affect your business. Invoke this operation appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomPersonsRequest
   * @returns ListCustomPersonsResponse
   */
  async listCustomPersons(request: $_model.ListCustomPersonsRequest): Promise<$_model.ListCustomPersonsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCustomPersonsWithOptions(request, runtime);
  }

  /**
   * Queries the list of images from different views for an entity in a custom library.
   * 
   * @remarks
   * This operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomViewsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListCustomViewsResponse
   */
  async listCustomViewsWithOptions(request: $_model.ListCustomViewsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListCustomViewsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customEntityId)) {
      query["CustomEntityId"] = request.customEntityId;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListCustomViews",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListCustomViewsResponse>(await this.callApi(params, req, runtime), new $_model.ListCustomViewsResponse({}));
  }

  /**
   * Queries the list of images from different views for an entity in a custom library.
   * 
   * @remarks
   * This operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListCustomViewsRequest
   * @returns ListCustomViewsResponse
   */
  async listCustomViews(request: $_model.ListCustomViewsRequest): Promise<$_model.ListCustomViewsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listCustomViewsWithOptions(request, runtime);
  }

  /**
   * Queries DNA libraries.
   * 
   * @remarks
   * - This operation returns the status and information of DNA libraries based on their IDs.
   * - Text DNA-related features are currently supported only in the China (Shanghai) region.
   * - You can query up to 10 DNA libraries in a single call.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListFpShotDBRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFpShotDBResponse
   */
  async listFpShotDBWithOptions(request: $_model.ListFpShotDBRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFpShotDBResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fpDBIds)) {
      query["FpDBIds"] = request.fpDBIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFpShotDB",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFpShotDBResponse>(await this.callApi(params, req, runtime), new $_model.ListFpShotDBResponse({}));
  }

  /**
   * Queries DNA libraries.
   * 
   * @remarks
   * - This operation returns the status and information of DNA libraries based on their IDs.
   * - Text DNA-related features are currently supported only in the China (Shanghai) region.
   * - You can query up to 10 DNA libraries in a single call.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListFpShotDBRequest
   * @returns ListFpShotDBResponse
   */
  async listFpShotDB(request: $_model.ListFpShotDBRequest): Promise<$_model.ListFpShotDBResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFpShotDBWithOptions(request, runtime);
  }

  /**
   * Queries the list of files in a media fingerprint library.
   * 
   * @remarks
   * - This operation queries the file list by media fingerprint library ID and supports paging.
   * - This operation is currently available in the China (Beijing), China (Hangzhou), China (Shanghai), Asia-Pacific Southeast 1 (Singapore), and Saudi Arabia (Riyadh) regions.
   * ## QPS limit
   * A single user can invoke this operation up to 100 times per second. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. Manage your calls appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListFpShotFilesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFpShotFilesResponse
   */
  async listFpShotFilesWithOptions(request: $_model.ListFpShotFilesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFpShotFilesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.fpDBId)) {
      query["FpDBId"] = request.fpDBId;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFpShotFiles",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFpShotFilesResponse>(await this.callApi(params, req, runtime), new $_model.ListFpShotFilesResponse({}));
  }

  /**
   * Queries the list of files in a media fingerprint library.
   * 
   * @remarks
   * - This operation queries the file list by media fingerprint library ID and supports paging.
   * - This operation is currently available in the China (Beijing), China (Hangzhou), China (Shanghai), Asia-Pacific Southeast 1 (Singapore), and Saudi Arabia (Riyadh) regions.
   * ## QPS limit
   * A single user can invoke this operation up to 100 times per second. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. Manage your calls appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListFpShotFilesRequest
   * @returns ListFpShotFilesResponse
   */
  async listFpShotFiles(request: $_model.ListFpShotFilesRequest): Promise<$_model.ListFpShotFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFpShotFilesWithOptions(request, runtime);
  }

  /**
   * Queries text fingerprint import jobs.
   * 
   * @remarks
   * Text fingerprint-related API operations are currently supported only in the China (Shanghai) region.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListFpShotImportJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListFpShotImportJobResponse
   */
  async listFpShotImportJobWithOptions(request: $_model.ListFpShotImportJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListFpShotImportJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobIds)) {
      query["JobIds"] = request.jobIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListFpShotImportJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListFpShotImportJobResponse>(await this.callApi(params, req, runtime), new $_model.ListFpShotImportJobResponse({}));
  }

  /**
   * Queries text fingerprint import jobs.
   * 
   * @remarks
   * Text fingerprint-related API operations are currently supported only in the China (Shanghai) region.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListFpShotImportJobRequest
   * @returns ListFpShotImportJobResponse
   */
  async listFpShotImportJob(request: $_model.ListFpShotImportJobRequest): Promise<$_model.ListFpShotImportJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listFpShotImportJobWithOptions(request, runtime);
  }

  /**
   * Queries transcoding jobs.
   * 
   * @remarks
   * - By default, the response returned by this operation is sorted in descending order of CreationTime.
   * - This operation returns only the nodes created within the last 90 days. If the specified time range is less than 90 days, the nodes are returned based on the actual Settings time.
   * - You can perform a filtered query based on the Settings of request parameters such as the job status, creation time range, and MPS queue.
   * - By default, data in different regions within the same account is not interconnected in ApsaraVideo Media Processing. Before you invoke this operation, confirm that the region you specify is the same as the region where the files to be queried are stored. Otherwise, it may result in a failed API invocation or inconsistent information.
   * ## QPS limit
   * The QPS limit for a single user is 100 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your business. Make API invocations at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListJobResponse
   */
  async listJobWithOptions(request: $_model.ListJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endOfJobCreatedTimeRange)) {
      query["EndOfJobCreatedTimeRange"] = request.endOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startOfJobCreatedTimeRange)) {
      query["StartOfJobCreatedTimeRange"] = request.startOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListJobResponse>(await this.callApi(params, req, runtime), new $_model.ListJobResponse({}));
  }

  /**
   * Queries transcoding jobs.
   * 
   * @remarks
   * - By default, the response returned by this operation is sorted in descending order of CreationTime.
   * - This operation returns only the nodes created within the last 90 days. If the specified time range is less than 90 days, the nodes are returned based on the actual Settings time.
   * - You can perform a filtered query based on the Settings of request parameters such as the job status, creation time range, and MPS queue.
   * - By default, data in different regions within the same account is not interconnected in ApsaraVideo Media Processing. Before you invoke this operation, confirm that the region you specify is the same as the region where the files to be queried are stored. Otherwise, it may result in a failed API invocation or inconsistent information.
   * ## QPS limit
   * The QPS limit for a single user is 100 invocations per second. If the limit is exceeded, API invocations are throttled, which may affect your business. Make API invocations at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListJobRequest
   * @returns ListJobResponse
   */
  async listJob(request: $_model.ListJobRequest): Promise<$_model.ListJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listJobWithOptions(request, runtime);
  }

  /**
   * Lists media workflow execution instances.
   * 
   * @remarks
   * This operation returns only the execution instances from the last 90 days.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListMediaWorkflowExecutionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMediaWorkflowExecutionsResponse
   */
  async listMediaWorkflowExecutionsWithOptions(request: $_model.ListMediaWorkflowExecutionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListMediaWorkflowExecutionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.inputFileURL)) {
      query["InputFileURL"] = request.inputFileURL;
    }

    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.mediaWorkflowName)) {
      query["MediaWorkflowName"] = request.mediaWorkflowName;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMediaWorkflowExecutions",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMediaWorkflowExecutionsResponse>(await this.callApi(params, req, runtime), new $_model.ListMediaWorkflowExecutionsResponse({}));
  }

  /**
   * Lists media workflow execution instances.
   * 
   * @remarks
   * This operation returns only the execution instances from the last 90 days.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - ListMediaWorkflowExecutionsRequest
   * @returns ListMediaWorkflowExecutionsResponse
   */
  async listMediaWorkflowExecutions(request: $_model.ListMediaWorkflowExecutionsRequest): Promise<$_model.ListMediaWorkflowExecutionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listMediaWorkflowExecutionsWithOptions(request, runtime);
  }

  /**
   * Queries template analysis jobs and returns a list of available preset templates after the template analysis jobs are completed.
   * 
   * @remarks
   * This operation queries up to 10 template analysis jobs at a time.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryAnalysisJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryAnalysisJobListResponse
   */
  async queryAnalysisJobListWithOptions(request: $_model.QueryAnalysisJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryAnalysisJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analysisJobIds)) {
      query["AnalysisJobIds"] = request.analysisJobIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryAnalysisJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryAnalysisJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryAnalysisJobListResponse({}));
  }

  /**
   * Queries template analysis jobs and returns a list of available preset templates after the template analysis jobs are completed.
   * 
   * @remarks
   * This operation queries up to 10 template analysis jobs at a time.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryAnalysisJobListRequest
   * @returns QueryAnalysisJobListResponse
   */
  async queryAnalysisJobList(request: $_model.QueryAnalysisJobListRequest): Promise<$_model.QueryAnalysisJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryAnalysisJobListWithOptions(request, runtime);
  }

  /**
   * Queries a copyright watermark extraction job.
   * 
   * @remarks
   * Currently, digital watermarking API operations are supported only in the China (Shanghai) and China (Beijing) regions.
   * 
   * @param request - QueryCopyrightExtractJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryCopyrightExtractJobResponse
   */
  async queryCopyrightExtractJobWithOptions(request: $_model.QueryCopyrightExtractJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryCopyrightExtractJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryCopyrightExtractJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryCopyrightExtractJobResponse>(await this.callApi(params, req, runtime), new $_model.QueryCopyrightExtractJobResponse({}));
  }

  /**
   * Queries a copyright watermark extraction job.
   * 
   * @remarks
   * Currently, digital watermarking API operations are supported only in the China (Shanghai) and China (Beijing) regions.
   * 
   * @param request - QueryCopyrightExtractJobRequest
   * @returns QueryCopyrightExtractJobResponse
   */
  async queryCopyrightExtractJob(request: $_model.QueryCopyrightExtractJobRequest): Promise<$_model.QueryCopyrightExtractJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryCopyrightExtractJobWithOptions(request, runtime);
  }

  /**
   * Queries video copyright watermark jobs.
   * 
   * @remarks
   * - Currently, digital watermarking API operations are supported only in the China (Shanghai) and China (Beijing) regions. 
   * - The maximum time range for querying historical data (job information) is six months.
   * 
   * @param request - QueryCopyrightJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryCopyrightJobResponse
   */
  async queryCopyrightJobWithOptions(request: $_model.QueryCopyrightJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryCopyrightJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.createTimeEnd)) {
      query["CreateTimeEnd"] = request.createTimeEnd;
    }

    if (!$dara.isNull(request.createTimeStart)) {
      query["CreateTimeStart"] = request.createTimeStart;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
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
      action: "QueryCopyrightJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryCopyrightJobResponse>(await this.callApi(params, req, runtime), new $_model.QueryCopyrightJobResponse({}));
  }

  /**
   * Queries video copyright watermark jobs.
   * 
   * @remarks
   * - Currently, digital watermarking API operations are supported only in the China (Shanghai) and China (Beijing) regions. 
   * - The maximum time range for querying historical data (job information) is six months.
   * 
   * @param request - QueryCopyrightJobRequest
   * @returns QueryCopyrightJobResponse
   */
  async queryCopyrightJob(request: $_model.QueryCopyrightJobRequest): Promise<$_model.QueryCopyrightJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryCopyrightJobWithOptions(request, runtime);
  }

  /**
   * Queries DNA library deletion jobs.
   * 
   * @remarks
   * This operation queries jobs based on the IDs of jobs that clear or delete DNA libraries. If no IDs are specified, a list of the latest 20 jobs is returned by default.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryFpDBDeleteJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryFpDBDeleteJobListResponse
   */
  async queryFpDBDeleteJobListWithOptions(request: $_model.QueryFpDBDeleteJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryFpDBDeleteJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobIds)) {
      query["JobIds"] = request.jobIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryFpDBDeleteJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryFpDBDeleteJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryFpDBDeleteJobListResponse({}));
  }

  /**
   * Queries DNA library deletion jobs.
   * 
   * @remarks
   * This operation queries jobs based on the IDs of jobs that clear or delete DNA libraries. If no IDs are specified, a list of the latest 20 jobs is returned by default.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call this operation properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryFpDBDeleteJobListRequest
   * @returns QueryFpDBDeleteJobListResponse
   */
  async queryFpDBDeleteJobList(request: $_model.QueryFpDBDeleteJobListRequest): Promise<$_model.QueryFpDBDeleteJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryFpDBDeleteJobListWithOptions(request, runtime);
  }

  /**
   * Queries DNA file deletion jobs.
   * 
   * @remarks
   * This operation queries the details of DNA file deletion jobs by job ID. If no job ID is specified, it returns a list of the 20 most recent jobs.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryFpFileDeleteJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryFpFileDeleteJobListResponse
   */
  async queryFpFileDeleteJobListWithOptions(request: $_model.QueryFpFileDeleteJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryFpFileDeleteJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobIds)) {
      query["JobIds"] = request.jobIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryFpFileDeleteJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryFpFileDeleteJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryFpFileDeleteJobListResponse({}));
  }

  /**
   * Queries DNA file deletion jobs.
   * 
   * @remarks
   * This operation queries the details of DNA file deletion jobs by job ID. If no job ID is specified, it returns a list of the 20 most recent jobs.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryFpFileDeleteJobListRequest
   * @returns QueryFpFileDeleteJobListResponse
   */
  async queryFpFileDeleteJobList(request: $_model.QueryFpFileDeleteJobListRequest): Promise<$_model.QueryFpFileDeleteJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryFpFileDeleteJobListWithOptions(request, runtime);
  }

  /**
   * Queries the results of DNA jobs. This operation supports querying the results of all types of DNA jobs.
   * 
   * @remarks
   * - After you submit a DNA job, the DNA service performs DNA comparison. You can call this operation to query the job results.
   * - Querying text DNA jobs is currently supported only in the China (Shanghai) region.
   * - This operation supports querying DNA job information only within the last six months.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryFpShotJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryFpShotJobListResponse
   */
  async queryFpShotJobListWithOptions(request: $_model.QueryFpShotJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryFpShotJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endOfJobCreatedTimeRange)) {
      query["EndOfJobCreatedTimeRange"] = request.endOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.jobIds)) {
      query["JobIds"] = request.jobIds;
    }

    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startOfJobCreatedTimeRange)) {
      query["StartOfJobCreatedTimeRange"] = request.startOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryFpShotJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryFpShotJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryFpShotJobListResponse({}));
  }

  /**
   * Queries the results of DNA jobs. This operation supports querying the results of all types of DNA jobs.
   * 
   * @remarks
   * - After you submit a DNA job, the DNA service performs DNA comparison. You can call this operation to query the job results.
   * - Querying text DNA jobs is currently supported only in the China (Shanghai) region.
   * - This operation supports querying DNA job information only within the last six months.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryFpShotJobListRequest
   * @returns QueryFpShotJobListResponse
   */
  async queryFpShotJobList(request: $_model.QueryFpShotJobListRequest): Promise<$_model.QueryFpShotJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryFpShotJobListWithOptions(request, runtime);
  }

  /**
   * Queries an intelligent production job.
   * 
   * @remarks
   * - The query results of this operation contain the processing results of the corresponding request algorithm.
   * - If the response contains only RequestId and JobId, confirm whether the job is an intelligent production job.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user of this operation is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryIProductionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryIProductionJobResponse
   */
  async queryIProductionJobWithOptions(request: $_model.QueryIProductionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryIProductionJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryIProductionJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryIProductionJobResponse>(await this.callApi(params, req, runtime), new $_model.QueryIProductionJobResponse({}));
  }

  /**
   * Queries an intelligent production job.
   * 
   * @remarks
   * - The query results of this operation contain the processing results of the corresponding request algorithm.
   * - If the response contains only RequestId and JobId, confirm whether the job is an intelligent production job.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user of this operation is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryIProductionJobRequest
   * @returns QueryIProductionJobResponse
   */
  async queryIProductionJob(request: $_model.QueryIProductionJobRequest): Promise<$_model.QueryIProductionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryIProductionJobWithOptions(request, runtime);
  }

  /**
   * Queries transcoding jobs in batches by job ID.
   * 
   * @remarks
   * - This operation queries up to 10 transcoding jobs at a time.
   * - If you do not specify JobIds, the `InvalidParameter` error code is returned.
   * ## QPS limit
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryJobListResponse
   */
  async queryJobListWithOptions(request: $_model.QueryJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobIds)) {
      query["JobIds"] = request.jobIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryJobListResponse({}));
  }

  /**
   * Queries transcoding jobs in batches by job ID.
   * 
   * @remarks
   * - This operation queries up to 10 transcoding jobs at a time.
   * - If you do not specify JobIds, the `InvalidParameter` error code is returned.
   * ## QPS limit
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryJobListRequest
   * @returns QueryJobListResponse
   */
  async queryJobList(request: $_model.QueryJobListRequest): Promise<$_model.QueryJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryJobListWithOptions(request, runtime);
  }

  /**
   * Queries the details of a content moderation job.
   * 
   * @remarks
   * In the content moderation results, the video section is organized into a timeline sorted by timestamp in ascending order. If the video is very long, the query returns only the first page of results. To query the full results of the video section, call this operation separately.
   * ## QPS limit
   * The QPS limit for a single user for this operation is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaCensorJobDetailRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaCensorJobDetailResponse
   */
  async queryMediaCensorJobDetailWithOptions(request: $_model.QueryMediaCensorJobDetailRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaCensorJobDetailResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaCensorJobDetail",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaCensorJobDetailResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaCensorJobDetailResponse({}));
  }

  /**
   * Queries the details of a content moderation job.
   * 
   * @remarks
   * In the content moderation results, the video section is organized into a timeline sorted by timestamp in ascending order. If the video is very long, the query returns only the first page of results. To query the full results of the video section, call this operation separately.
   * ## QPS limit
   * The QPS limit for a single user for this operation is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaCensorJobDetailRequest
   * @returns QueryMediaCensorJobDetailResponse
   */
  async queryMediaCensorJobDetail(request: $_model.QueryMediaCensorJobDetailRequest): Promise<$_model.QueryMediaCensorJobDetailResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaCensorJobDetailWithOptions(request, runtime);
  }

  /**
   * Queries a list of content moderation jobs.
   * 
   * @remarks
   * This operation only supports querying content moderation jobs from the past three months.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaCensorJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaCensorJobListResponse
   */
  async queryMediaCensorJobListWithOptions(request: $_model.QueryMediaCensorJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaCensorJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endOfJobCreatedTimeRange)) {
      query["EndOfJobCreatedTimeRange"] = request.endOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.jobIds)) {
      query["JobIds"] = request.jobIds;
    }

    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.startOfJobCreatedTimeRange)) {
      query["StartOfJobCreatedTimeRange"] = request.startOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaCensorJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaCensorJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaCensorJobListResponse({}));
  }

  /**
   * Queries a list of content moderation jobs.
   * 
   * @remarks
   * This operation only supports querying content moderation jobs from the past three months.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaCensorJobListRequest
   * @returns QueryMediaCensorJobListResponse
   */
  async queryMediaCensorJobList(request: $_model.QueryMediaCensorJobListRequest): Promise<$_model.QueryMediaCensorJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaCensorJobListWithOptions(request, runtime);
  }

  /**
   * Queries media information analysis jobs.
   * 
   * @remarks
   * - In asynchronous mode, media information can be queried only after the Message Service (MNS) callback for the **[Submit a media information analysis job](https://help.aliyun.com/document_detail/602827.html)** operation succeeds. If you cannot query the media information after a long period of time, the media information analysis job may have failed.
   * - You can query up to 10 media information analysis jobs at a time by calling this operation.
   * - By default, the response elements are sorted in descending order of CreationTime.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaInfoJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaInfoJobListResponse
   */
  async queryMediaInfoJobListWithOptions(request: $_model.QueryMediaInfoJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaInfoJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaInfoJobIds)) {
      query["MediaInfoJobIds"] = request.mediaInfoJobIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaInfoJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaInfoJobListResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaInfoJobListResponse({}));
  }

  /**
   * Queries media information analysis jobs.
   * 
   * @remarks
   * - In asynchronous mode, media information can be queried only after the Message Service (MNS) callback for the **[Submit a media information analysis job](https://help.aliyun.com/document_detail/602827.html)** operation succeeds. If you cannot query the media information after a long period of time, the media information analysis job may have failed.
   * - You can query up to 10 media information analysis jobs at a time by calling this operation.
   * - By default, the response elements are sorted in descending order of CreationTime.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaInfoJobListRequest
   * @returns QueryMediaInfoJobListResponse
   */
  async queryMediaInfoJobList(request: $_model.QueryMediaInfoJobListRequest): Promise<$_model.QueryMediaInfoJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaInfoJobListWithOptions(request, runtime);
  }

  /**
   * Queries media files by media ID.
   * 
   * @remarks
   * This operation queries up to 10 media files at a time.
   * ## QPS limit
   * The QPS limit for this operation is 100 requests per second per user. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaListResponse
   */
  async queryMediaListWithOptions(request: $_model.QueryMediaListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.includeMediaInfo)) {
      query["IncludeMediaInfo"] = request.includeMediaInfo;
    }

    if (!$dara.isNull(request.includePlayList)) {
      query["IncludePlayList"] = request.includePlayList;
    }

    if (!$dara.isNull(request.includeSnapshotList)) {
      query["IncludeSnapshotList"] = request.includeSnapshotList;
    }

    if (!$dara.isNull(request.includeSummaryList)) {
      query["IncludeSummaryList"] = request.includeSummaryList;
    }

    if (!$dara.isNull(request.mediaIds)) {
      query["MediaIds"] = request.mediaIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaListResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaListResponse({}));
  }

  /**
   * Queries media files by media ID.
   * 
   * @remarks
   * This operation queries up to 10 media files at a time.
   * ## QPS limit
   * The QPS limit for this operation is 100 requests per second per user. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaListRequest
   * @returns QueryMediaListResponse
   */
  async queryMediaList(request: $_model.QueryMediaListRequest): Promise<$_model.QueryMediaListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaListWithOptions(request, runtime);
  }

  /**
   * Queries media by using OSS file URLs.
   * 
   * @remarks
   * - This operation queries up to 10 media files at a time.
   * - Before you call this operation, call the [Add media](https://help.aliyun.com/document_detail/44458.html) operation to add media files, and then call this operation to query media information.
   * - This operation only supports querying file information processed by workflows. For newly uploaded media files, the file information obtained by using this operation is complete only after the workflow execution is completed. To obtain video data information for non-workflow processing tasks, you must call the [SubmitMediaInfoJob](https://help.aliyun.com/document_detail/29220.html) operation to submit a media information analysis job before you can view the information.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaListByURLRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaListByURLResponse
   */
  async queryMediaListByURLWithOptions(request: $_model.QueryMediaListByURLRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaListByURLResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileURLs)) {
      query["FileURLs"] = request.fileURLs;
    }

    if (!$dara.isNull(request.includeMediaInfo)) {
      query["IncludeMediaInfo"] = request.includeMediaInfo;
    }

    if (!$dara.isNull(request.includePlayList)) {
      query["IncludePlayList"] = request.includePlayList;
    }

    if (!$dara.isNull(request.includeSnapshotList)) {
      query["IncludeSnapshotList"] = request.includeSnapshotList;
    }

    if (!$dara.isNull(request.includeSummaryList)) {
      query["IncludeSummaryList"] = request.includeSummaryList;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaListByURL",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaListByURLResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaListByURLResponse({}));
  }

  /**
   * Queries media by using OSS file URLs.
   * 
   * @remarks
   * - This operation queries up to 10 media files at a time.
   * - Before you call this operation, call the [Add media](https://help.aliyun.com/document_detail/44458.html) operation to add media files, and then call this operation to query media information.
   * - This operation only supports querying file information processed by workflows. For newly uploaded media files, the file information obtained by using this operation is complete only after the workflow execution is completed. To obtain video data information for non-workflow processing tasks, you must call the [SubmitMediaInfoJob](https://help.aliyun.com/document_detail/29220.html) operation to submit a media information analysis job before you can view the information.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaListByURLRequest
   * @returns QueryMediaListByURLResponse
   */
  async queryMediaListByURL(request: $_model.QueryMediaListByURLRequest): Promise<$_model.QueryMediaListByURLResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaListByURLWithOptions(request, runtime);
  }

  /**
   * Queries media workflow execution instances.
   * 
   * @remarks
   * - This operation queries up to 10 media workflow execute instances at a time.
   * - Make sure that the MPS queue used in the workflow is in the enabling status. Otherwise, the workflow may not operate in a Normal state. For example, the workflow streaming node may be displayed as invalid, or the workflow status may remain stuck in the commit state.
   * ## QPS limit
   * The QPS limit for a single user is 100 times per second. If the limit is exceeded, API invoke requests are throttled, which may affect your business. Invoke APIs at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaWorkflowExecutionListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaWorkflowExecutionListResponse
   */
  async queryMediaWorkflowExecutionListWithOptions(request: $_model.QueryMediaWorkflowExecutionListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaWorkflowExecutionListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.runIds)) {
      query["RunIds"] = request.runIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaWorkflowExecutionList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaWorkflowExecutionListResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaWorkflowExecutionListResponse({}));
  }

  /**
   * Queries media workflow execution instances.
   * 
   * @remarks
   * - This operation queries up to 10 media workflow execute instances at a time.
   * - Make sure that the MPS queue used in the workflow is in the enabling status. Otherwise, the workflow may not operate in a Normal state. For example, the workflow streaming node may be displayed as invalid, or the workflow status may remain stuck in the commit state.
   * ## QPS limit
   * The QPS limit for a single user is 100 times per second. If the limit is exceeded, API invoke requests are throttled, which may affect your business. Invoke APIs at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaWorkflowExecutionListRequest
   * @returns QueryMediaWorkflowExecutionListResponse
   */
  async queryMediaWorkflowExecutionList(request: $_model.QueryMediaWorkflowExecutionListRequest): Promise<$_model.QueryMediaWorkflowExecutionListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaWorkflowExecutionListWithOptions(request, runtime);
  }

  /**
   * Queries registered media workflows.
   * 
   * @remarks
   * This operation queries up to 10 media workflows at a time.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaWorkflowListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryMediaWorkflowListResponse
   */
  async queryMediaWorkflowListWithOptions(request: $_model.QueryMediaWorkflowListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryMediaWorkflowListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaWorkflowIds)) {
      query["MediaWorkflowIds"] = request.mediaWorkflowIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryMediaWorkflowList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryMediaWorkflowListResponse>(await this.callApi(params, req, runtime), new $_model.QueryMediaWorkflowListResponse({}));
  }

  /**
   * Queries registered media workflows.
   * 
   * @remarks
   * This operation queries up to 10 media workflows at a time.
   * ## QPS limits
   * The QPS limit for a single user is 100 queries per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryMediaWorkflowListRequest
   * @returns QueryMediaWorkflowListResponse
   */
  async queryMediaWorkflowList(request: $_model.QueryMediaWorkflowListRequest): Promise<$_model.QueryMediaWorkflowListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryMediaWorkflowListWithOptions(request, runtime);
  }

  /**
   * Queries MPS queues by MPS queue ID.
   * 
   * @remarks
   * - You can query up to 10 MPS queues at a time by calling this operation.
   * - If the response contains `"Code": "InvalidIdentity.ServiceDisabled","Message": "The request identity was not allowed operated.","Recommend"`, check whether you have the permissions on ApsaraVideo Media Processing (whether the AliyunMTSDefaultRole role is authorized) and whether your account has overdue payments.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryPipelineListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPipelineListResponse
   */
  async queryPipelineListWithOptions(request: $_model.QueryPipelineListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPipelineListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineIds)) {
      query["PipelineIds"] = request.pipelineIds;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPipelineList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPipelineListResponse>(await this.callApi(params, req, runtime), new $_model.QueryPipelineListResponse({}));
  }

  /**
   * Queries MPS queues by MPS queue ID.
   * 
   * @remarks
   * - You can query up to 10 MPS queues at a time by calling this operation.
   * - If the response contains `"Code": "InvalidIdentity.ServiceDisabled","Message": "The request identity was not allowed operated.","Recommend"`, check whether you have the permissions on ApsaraVideo Media Processing (whether the AliyunMTSDefaultRole role is authorized) and whether your account has overdue payments.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryPipelineListRequest
   * @returns QueryPipelineListResponse
   */
  async queryPipelineList(request: $_model.QueryPipelineListRequest): Promise<$_model.QueryPipelineListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryPipelineListWithOptions(request, runtime);
  }

  /**
   * Queries a smart tag job.
   * 
   * @remarks
   * - The response data of this operation includes data obtained through intelligent algorithm analysis, such as figures, scenes, and keywords in a video.
   * - The smart tag feature is currently available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ### QPS limit
   * The queries per second (QPS) limit on this API operation is 100 calls per second for a single user. If the limit is exceeded, API calls are throttled, which may affect your business. Plan your API calls accordingly. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QuerySmarttagJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmarttagJobResponse
   */
  async querySmarttagJobWithOptions(request: $_model.QuerySmarttagJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmarttagJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmarttagJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmarttagJobResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmarttagJobResponse({}));
  }

  /**
   * Queries a smart tag job.
   * 
   * @remarks
   * - The response data of this operation includes data obtained through intelligent algorithm analysis, such as figures, scenes, and keywords in a video.
   * - The smart tag feature is currently available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ### QPS limit
   * The queries per second (QPS) limit on this API operation is 100 calls per second for a single user. If the limit is exceeded, API calls are throttled, which may affect your business. Plan your API calls accordingly. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QuerySmarttagJobRequest
   * @returns QuerySmarttagJobResponse
   */
  async querySmarttagJob(request: $_model.QuerySmarttagJobRequest): Promise<$_model.QuerySmarttagJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmarttagJobWithOptions(request, runtime);
  }

  /**
   * Queries the analysis template of an intelligent tagging job.
   * 
   * @remarks
   * This operation queries a template by template ID. If no template ID is specified, all templates of the current Resource Access Management (RAM) user are queried by default.
   * ## QPS limit
   * The single-user QPS limit for this operation is 100 calls per second. If this limit is exceeded, the API invoke is throttled, which may affect your business. Invoke this operation appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QuerySmarttagTemplateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySmarttagTemplateListResponse
   */
  async querySmarttagTemplateListWithOptions(request: $_model.QuerySmarttagTemplateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySmarttagTemplateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySmarttagTemplateList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySmarttagTemplateListResponse>(await this.callApi(params, req, runtime), new $_model.QuerySmarttagTemplateListResponse({}));
  }

  /**
   * Queries the analysis template of an intelligent tagging job.
   * 
   * @remarks
   * This operation queries a template by template ID. If no template ID is specified, all templates of the current Resource Access Management (RAM) user are queried by default.
   * ## QPS limit
   * The single-user QPS limit for this operation is 100 calls per second. If this limit is exceeded, the API invoke is throttled, which may affect your business. Invoke this operation appropriately. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QuerySmarttagTemplateListRequest
   * @returns QuerySmarttagTemplateListResponse
   */
  async querySmarttagTemplateList(request: $_model.QuerySmarttagTemplateListRequest): Promise<$_model.QuerySmarttagTemplateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySmarttagTemplateListWithOptions(request, runtime);
  }

  /**
   * Queries snapshot jobs.
   * 
   * @remarks
   * - You can specify multiple snapshot job IDs (SnapshotJobIds) to query. Alternatively, you can perform a paging query by filtering conditions such as snapshot status, creation time, and MPS queue without specifying specific snapshot job IDs.
   * - This operation can query up to 10 snapshot jobs at a time.
   * - By default, the response of this operation is sorted in descending order of CreationTime.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QuerySnapshotJobListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QuerySnapshotJobListResponse
   */
  async querySnapshotJobListWithOptions(request: $_model.QuerySnapshotJobListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QuerySnapshotJobListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.endOfJobCreatedTimeRange)) {
      query["EndOfJobCreatedTimeRange"] = request.endOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.maximumPageSize)) {
      query["MaximumPageSize"] = request.maximumPageSize;
    }

    if (!$dara.isNull(request.nextPageToken)) {
      query["NextPageToken"] = request.nextPageToken;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.snapshotJobIds)) {
      query["SnapshotJobIds"] = request.snapshotJobIds;
    }

    if (!$dara.isNull(request.startOfJobCreatedTimeRange)) {
      query["StartOfJobCreatedTimeRange"] = request.startOfJobCreatedTimeRange;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QuerySnapshotJobList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QuerySnapshotJobListResponse>(await this.callApi(params, req, runtime), new $_model.QuerySnapshotJobListResponse({}));
  }

  /**
   * Queries snapshot jobs.
   * 
   * @remarks
   * - You can specify multiple snapshot job IDs (SnapshotJobIds) to query. Alternatively, you can perform a paging query by filtering conditions such as snapshot status, creation time, and MPS queue without specifying specific snapshot job IDs.
   * - This operation can query up to 10 snapshot jobs at a time.
   * - By default, the response of this operation is sorted in descending order of CreationTime.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Call the API properly. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QuerySnapshotJobListRequest
   * @returns QuerySnapshotJobListResponse
   */
  async querySnapshotJobList(request: $_model.QuerySnapshotJobListRequest): Promise<$_model.QuerySnapshotJobListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.querySnapshotJobListWithOptions(request, runtime);
  }

  /**
   * Queries the details of transcoding templates.
   * 
   * @remarks
   * You can query the information of up to 10 templates in a single request.
   * ## QPS limit
   * The QPS limit for a single user is 100 requests per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryTemplateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTemplateListResponse
   */
  async queryTemplateListWithOptions(request: $_model.QueryTemplateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTemplateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateIds)) {
      query["TemplateIds"] = request.templateIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTemplateList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTemplateListResponse>(await this.callApi(params, req, runtime), new $_model.QueryTemplateListResponse({}));
  }

  /**
   * Queries the details of transcoding templates.
   * 
   * @remarks
   * You can query the information of up to 10 templates in a single request.
   * ## QPS limit
   * The QPS limit for a single user is 100 requests per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryTemplateListRequest
   * @returns QueryTemplateListResponse
   */
  async queryTemplateList(request: $_model.QueryTemplateListRequest): Promise<$_model.QueryTemplateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTemplateListWithOptions(request, runtime);
  }

  /**
   * Queries video tracing watermark A/B stream jobs.
   * 
   * @remarks
   * Currently, API operations related to digital watermarking are supported only in the China (Shanghai) and China (Beijing) regions.
   * 
   * @param request - QueryTraceAbJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTraceAbJobResponse
   */
  async queryTraceAbJobWithOptions(request: $_model.QueryTraceAbJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTraceAbJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTraceAbJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTraceAbJobResponse>(await this.callApi(params, req, runtime), new $_model.QueryTraceAbJobResponse({}));
  }

  /**
   * Queries video tracing watermark A/B stream jobs.
   * 
   * @remarks
   * Currently, API operations related to digital watermarking are supported only in the China (Shanghai) and China (Beijing) regions.
   * 
   * @param request - QueryTraceAbJobRequest
   * @returns QueryTraceAbJobResponse
   */
  async queryTraceAbJob(request: $_model.QueryTraceAbJobRequest): Promise<$_model.QueryTraceAbJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTraceAbJobWithOptions(request, runtime);
  }

  /**
   * Queries the details of a tracing watermark extraction job.
   * 
   * @remarks
   * Digital watermarking API operations are currently supported only in the China (Shanghai) and China (Beijing) regions.
   * 
   * @param request - QueryTraceExtractJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTraceExtractJobResponse
   */
  async queryTraceExtractJobWithOptions(request: $_model.QueryTraceExtractJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTraceExtractJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTraceExtractJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTraceExtractJobResponse>(await this.callApi(params, req, runtime), new $_model.QueryTraceExtractJobResponse({}));
  }

  /**
   * Queries the details of a tracing watermark extraction job.
   * 
   * @remarks
   * Digital watermarking API operations are currently supported only in the China (Shanghai) and China (Beijing) regions.
   * 
   * @param request - QueryTraceExtractJobRequest
   * @returns QueryTraceExtractJobResponse
   */
  async queryTraceExtractJob(request: $_model.QueryTraceExtractJobRequest): Promise<$_model.QueryTraceExtractJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTraceExtractJobWithOptions(request, runtime);
  }

  /**
   * Queries video tracing watermark M3U8 jobs.
   * 
   * @remarks
   * - Currently, API operations related to digital watermarking are supported only in the China (Shanghai) and China (Beijing) regions.
   * - The signature authentication for the absolute path of the M3U8 file generated by a video tracing watermark M3U8 job is valid for 24 hours starting from the completion of the job. Query the result promptly. After the signature authentication expires, the watermark information of the job cannot be queried. To obtain the information after expiration, recommit the video tracing watermark M3U8 job.
   * - The maximum time range for querying historical data (job information) is six months.
   * 
   * @param request - QueryTraceM3u8JobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTraceM3u8JobResponse
   */
  async queryTraceM3u8JobWithOptions(request: $_model.QueryTraceM3u8JobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTraceM3u8JobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.createTimeEnd)) {
      query["CreateTimeEnd"] = request.createTimeEnd;
    }

    if (!$dara.isNull(request.createTimeStart)) {
      query["CreateTimeStart"] = request.createTimeStart;
    }

    if (!$dara.isNull(request.jobId)) {
      query["JobId"] = request.jobId;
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
      action: "QueryTraceM3u8Job",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTraceM3u8JobResponse>(await this.callApi(params, req, runtime), new $_model.QueryTraceM3u8JobResponse({}));
  }

  /**
   * Queries video tracing watermark M3U8 jobs.
   * 
   * @remarks
   * - Currently, API operations related to digital watermarking are supported only in the China (Shanghai) and China (Beijing) regions.
   * - The signature authentication for the absolute path of the M3U8 file generated by a video tracing watermark M3U8 job is valid for 24 hours starting from the completion of the job. Query the result promptly. After the signature authentication expires, the watermark information of the job cannot be queried. To obtain the information after expiration, recommit the video tracing watermark M3U8 job.
   * - The maximum time range for querying historical data (job information) is six months.
   * 
   * @param request - QueryTraceM3u8JobRequest
   * @returns QueryTraceM3u8JobResponse
   */
  async queryTraceM3u8Job(request: $_model.QueryTraceM3u8JobRequest): Promise<$_model.QueryTraceM3u8JobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTraceM3u8JobWithOptions(request, runtime);
  }

  /**
   * Queries watermark templates.
   * 
   * @remarks
   * You can call this operation to query up to 10 watermark templates at a time.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryWaterMarkTemplateListRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryWaterMarkTemplateListResponse
   */
  async queryWaterMarkTemplateListWithOptions(request: $_model.QueryWaterMarkTemplateListRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryWaterMarkTemplateListResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.waterMarkTemplateIds)) {
      query["WaterMarkTemplateIds"] = request.waterMarkTemplateIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryWaterMarkTemplateList",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryWaterMarkTemplateListResponse>(await this.callApi(params, req, runtime), new $_model.QueryWaterMarkTemplateListResponse({}));
  }

  /**
   * Queries watermark templates.
   * 
   * @remarks
   * You can call this operation to query up to 10 watermark templates at a time.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - QueryWaterMarkTemplateListRequest
   * @returns QueryWaterMarkTemplateListResponse
   */
  async queryWaterMarkTemplateList(request: $_model.QueryWaterMarkTemplateListRequest): Promise<$_model.QueryWaterMarkTemplateListResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryWaterMarkTemplateListWithOptions(request, runtime);
  }

  /**
   * Registers a custom face.
   * 
   * @remarks
   * - This operation can register only one custom face at a time.
   * - You can register up to 10 images for a single custom face.
   * ## Rate limit
   * The rate limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - RegisterCustomFaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RegisterCustomFaceResponse
   */
  async registerCustomFaceWithOptions(request: $_model.RegisterCustomFaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RegisterCustomFaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.personId)) {
      query["PersonId"] = request.personId;
    }

    if (!$dara.isNull(request.personName)) {
      query["PersonName"] = request.personName;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RegisterCustomFace",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RegisterCustomFaceResponse>(await this.callApi(params, req, runtime), new $_model.RegisterCustomFaceResponse({}));
  }

  /**
   * Registers a custom face.
   * 
   * @remarks
   * - This operation can register only one custom face at a time.
   * - You can register up to 10 images for a single custom face.
   * ## Rate limit
   * The rate limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - RegisterCustomFaceRequest
   * @returns RegisterCustomFaceResponse
   */
  async registerCustomFace(request: $_model.RegisterCustomFaceRequest): Promise<$_model.RegisterCustomFaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.registerCustomFaceWithOptions(request, runtime);
  }

  /**
   * Registers a custom entity photo.
   * 
   * @remarks
   * This API operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit per user for this API operation is 50 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - RegisterCustomViewRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RegisterCustomViewResponse
   */
  async registerCustomViewWithOptions(request: $_model.RegisterCustomViewRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RegisterCustomViewResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.algorithm)) {
      query["Algorithm"] = request.algorithm;
    }

    if (!$dara.isNull(request.customEntityId)) {
      query["CustomEntityId"] = request.customEntityId;
    }

    if (!$dara.isNull(request.customGroupId)) {
      query["CustomGroupId"] = request.customGroupId;
    }

    if (!$dara.isNull(request.imageUrl)) {
      query["ImageUrl"] = request.imageUrl;
    }

    if (!$dara.isNull(request.labelPrompt)) {
      query["LabelPrompt"] = request.labelPrompt;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RegisterCustomView",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RegisterCustomViewResponse>(await this.callApi(params, req, runtime), new $_model.RegisterCustomViewResponse({}));
  }

  /**
   * Registers a custom entity photo.
   * 
   * @remarks
   * This API operation is currently supported in the China (Beijing), China (Shanghai), and China (Hangzhou) regions. Other regions are not supported.
   * ## QPS limits
   * The QPS limit per user for this API operation is 50 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call this API operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - RegisterCustomViewRequest
   * @returns RegisterCustomViewResponse
   */
  async registerCustomView(request: $_model.RegisterCustomViewRequest): Promise<$_model.RegisterCustomViewResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.registerCustomViewWithOptions(request, runtime);
  }

  /**
   * Searches for media workflows.
   * 
   * @remarks
   * This operation searches for media workflows by workflow state. If no state is specified, workflows in all states are searched by default.
   * ## QPS limits
   * The queries per second (QPS) limit per user is 100. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchMediaWorkflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchMediaWorkflowResponse
   */
  async searchMediaWorkflowWithOptions(request: $_model.SearchMediaWorkflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchMediaWorkflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.stateList)) {
      query["StateList"] = request.stateList;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchMediaWorkflow",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchMediaWorkflowResponse>(await this.callApi(params, req, runtime), new $_model.SearchMediaWorkflowResponse({}));
  }

  /**
   * Searches for media workflows.
   * 
   * @remarks
   * This operation searches for media workflows by workflow state. If no state is specified, workflows in all states are searched by default.
   * ## QPS limits
   * The queries per second (QPS) limit per user is 100. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchMediaWorkflowRequest
   * @returns SearchMediaWorkflowResponse
   */
  async searchMediaWorkflow(request: $_model.SearchMediaWorkflowRequest): Promise<$_model.SearchMediaWorkflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchMediaWorkflowWithOptions(request, runtime);
  }

  /**
   * Searches for MPS queues by status.
   * 
   * @remarks
   * This operation searches for MPS queues by status. If no status is specified, all MPS queues are searched by default.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchPipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchPipelineResponse
   */
  async searchPipelineWithOptions(request: $_model.SearchPipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchPipelineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchPipeline",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchPipelineResponse>(await this.callApi(params, req, runtime), new $_model.SearchPipelineResponse({}));
  }

  /**
   * Searches for MPS queues by status.
   * 
   * @remarks
   * This operation searches for MPS queues by status. If no status is specified, all MPS queues are searched by default.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchPipelineRequest
   * @returns SearchPipelineResponse
   */
  async searchPipeline(request: $_model.SearchPipelineRequest): Promise<$_model.SearchPipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchPipelineWithOptions(request, runtime);
  }

  /**
   * You can call this operation to query custom transcoding templates in the specified state.
   * 
   * @remarks
   * You can call this operation up to 100 times per second. If the number of calls per second exceeds the limit, throttling is triggered. As a result, your business may be affected. We recommend that you take note of the limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchTemplateResponse
   */
  async searchTemplateWithOptions(request: $_model.SearchTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.namePrefix)) {
      query["NamePrefix"] = request.namePrefix;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchTemplateResponse>(await this.callApi(params, req, runtime), new $_model.SearchTemplateResponse({}));
  }

  /**
   * You can call this operation to query custom transcoding templates in the specified state.
   * 
   * @remarks
   * You can call this operation up to 100 times per second. If the number of calls per second exceeds the limit, throttling is triggered. As a result, your business may be affected. We recommend that you take note of the limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchTemplateRequest
   * @returns SearchTemplateResponse
   */
  async searchTemplate(request: $_model.SearchTemplateRequest): Promise<$_model.SearchTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchTemplateWithOptions(request, runtime);
  }

  /**
   * Searches for watermark templates.
   * 
   * @remarks
   * This operation searches for watermark templates by status. If no status is specified, all templates are searched by default.
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 100. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchWaterMarkTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SearchWaterMarkTemplateResponse
   */
  async searchWaterMarkTemplateWithOptions(request: $_model.SearchWaterMarkTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SearchWaterMarkTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SearchWaterMarkTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SearchWaterMarkTemplateResponse>(await this.callApi(params, req, runtime), new $_model.SearchWaterMarkTemplateResponse({}));
  }

  /**
   * Searches for watermark templates.
   * 
   * @remarks
   * This operation searches for watermark templates by status. If no status is specified, all templates are searched by default.
   * ## QPS limits
   * The queries per second (QPS) limit for a single user is 100. If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SearchWaterMarkTemplateRequest
   * @returns SearchWaterMarkTemplateResponse
   */
  async searchWaterMarkTemplate(request: $_model.SearchWaterMarkTemplateRequest): Promise<$_model.SearchWaterMarkTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.searchWaterMarkTemplateWithOptions(request, runtime);
  }

  /**
   * Submits a preset template analysis job.
   * 
   * @remarks
   * - After you submit a job by calling this operation, ApsaraVideo Media Processing intelligently analyzes the input file and recommends preset templates that are suitable for the input file. You can obtain the template analysis job result by calling the [Query template analysis jobs](https://help.aliyun.com/document_detail/29224.html) operation, or use the asynchronous notification mechanism.
   * - The preset template analysis results are retained for only half a month from the time the results are generated. After half a month, the results are deleted. If you use a recommended preset template to submit a job after half a month, the transcoding job fails and the `AnalysisResultNotFound` error code is returned.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitAnalysisJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitAnalysisJobResponse
   */
  async submitAnalysisJobWithOptions(request: $_model.SubmitAnalysisJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitAnalysisJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analysisConfig)) {
      query["AnalysisConfig"] = request.analysisConfig;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitAnalysisJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitAnalysisJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitAnalysisJobResponse({}));
  }

  /**
   * Submits a preset template analysis job.
   * 
   * @remarks
   * - After you submit a job by calling this operation, ApsaraVideo Media Processing intelligently analyzes the input file and recommends preset templates that are suitable for the input file. You can obtain the template analysis job result by calling the [Query template analysis jobs](https://help.aliyun.com/document_detail/29224.html) operation, or use the asynchronous notification mechanism.
   * - The preset template analysis results are retained for only half a month from the time the results are generated. After half a month, the results are deleted. If you use a recommended preset template to submit a job after half a month, the transcoding job fails and the `AnalysisResultNotFound` error code is returned.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitAnalysisJobRequest
   * @returns SubmitAnalysisJobResponse
   */
  async submitAnalysisJob(request: $_model.SubmitAnalysisJobRequest): Promise<$_model.SubmitAnalysisJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitAnalysisJobWithOptions(request, runtime);
  }

  /**
   * Submits a copyright watermark extraction job.
   * 
   * @remarks
   * - Currently, digital watermarking-related API operations are only supported in the China (Shanghai) and China (Beijing) regions.
   * - This is an [asynchronous API operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a node, a node ID is returned. The node is not completed at this time and is queued to execute asynchronously in the background. The final result is sent through a callback notification. You can also call the [Query copyright watermark extraction jobs](https://help.aliyun.com/document_detail/2834790.html) operation to query the node status.
   * 
   * @param request - SubmitCopyrightExtractJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitCopyrightExtractJobResponse
   */
  async submitCopyrightExtractJobWithOptions(request: $_model.SubmitCopyrightExtractJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitCopyrightExtractJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callBack)) {
      query["CallBack"] = request.callBack;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    if (!$dara.isNull(request.url)) {
      query["Url"] = request.url;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitCopyrightExtractJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitCopyrightExtractJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitCopyrightExtractJobResponse({}));
  }

  /**
   * Submits a copyright watermark extraction job.
   * 
   * @remarks
   * - Currently, digital watermarking-related API operations are only supported in the China (Shanghai) and China (Beijing) regions.
   * - This is an [asynchronous API operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a node, a node ID is returned. The node is not completed at this time and is queued to execute asynchronously in the background. The final result is sent through a callback notification. You can also call the [Query copyright watermark extraction jobs](https://help.aliyun.com/document_detail/2834790.html) operation to query the node status.
   * 
   * @param request - SubmitCopyrightExtractJobRequest
   * @returns SubmitCopyrightExtractJobResponse
   */
  async submitCopyrightExtractJob(request: $_model.SubmitCopyrightExtractJobRequest): Promise<$_model.SubmitCopyrightExtractJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitCopyrightExtractJobWithOptions(request, runtime);
  }

  /**
   * Submits a video copyright watermark job.
   * 
   * @remarks
   * - By default, submitting a video copyright watermark job supports only videos that are 3 minutes or longer. If the video is too short, the API call may fail or produce no output. To add a copyright watermark to a short video that is less than 3 minutes long, you can specify this by using the Params parameter. For more information, see the parameter description.
   * - Each API call for submitting a video copyright watermark job adds a watermark to a single video. Submitting multiple videos at the same time is not supported.
   * - Digital watermark-related API operations are currently supported only in the China (Shanghai) and China (Beijing) regions. For more information about limits, see [Digital watermarking](~~2527021#893034503fwvw~~).
   * - This API operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is not completed at this time and enters the background queue for asynchronous execution. The final result is notified by using a callback. You can also call the [Query a video copyright watermark job](https://help.aliyun.com/document_detail/2834792.html) operation to query the job status.
   * 
   * @param request - SubmitCopyrightJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitCopyrightJobResponse
   */
  async submitCopyrightJobWithOptions(request: $_model.SubmitCopyrightJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitCopyrightJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callBack)) {
      query["CallBack"] = request.callBack;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.message)) {
      query["Message"] = request.message;
    }

    if (!$dara.isNull(request.output)) {
      query["Output"] = request.output;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.totalTime)) {
      query["TotalTime"] = request.totalTime;
    }

    if (!$dara.isNull(request.url)) {
      query["Url"] = request.url;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitCopyrightJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitCopyrightJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitCopyrightJobResponse({}));
  }

  /**
   * Submits a video copyright watermark job.
   * 
   * @remarks
   * - By default, submitting a video copyright watermark job supports only videos that are 3 minutes or longer. If the video is too short, the API call may fail or produce no output. To add a copyright watermark to a short video that is less than 3 minutes long, you can specify this by using the Params parameter. For more information, see the parameter description.
   * - Each API call for submitting a video copyright watermark job adds a watermark to a single video. Submitting multiple videos at the same time is not supported.
   * - Digital watermark-related API operations are currently supported only in the China (Shanghai) and China (Beijing) regions. For more information about limits, see [Digital watermarking](~~2527021#893034503fwvw~~).
   * - This API operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is not completed at this time and enters the background queue for asynchronous execution. The final result is notified by using a callback. You can also call the [Query a video copyright watermark job](https://help.aliyun.com/document_detail/2834792.html) operation to query the job status.
   * 
   * @param request - SubmitCopyrightJobRequest
   * @returns SubmitCopyrightJobResponse
   */
  async submitCopyrightJob(request: $_model.SubmitCopyrightJobRequest): Promise<$_model.SubmitCopyrightJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitCopyrightJobWithOptions(request, runtime);
  }

  /**
   * Submits a DNA library deletion job.
   * 
   * @remarks
   * This operation clears or deletes a DNA library by specifying the DNA library ID. Clearing a DNA library removes all content in the library without deleting the library itself, whereas deleting a DNA library removes the library entirely. If the operation type is not specified, the DNA library is cleared by default. Note that new fingerprint libraries with a modelId in the range of [11, 14] only support the delete operation, which means DelType must be set to Delete.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitFpDBDeleteJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitFpDBDeleteJobResponse
   */
  async submitFpDBDeleteJobWithOptions(request: $_model.SubmitFpDBDeleteJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitFpDBDeleteJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.delType)) {
      query["DelType"] = request.delType;
    }

    if (!$dara.isNull(request.fpDBId)) {
      query["FpDBId"] = request.fpDBId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitFpDBDeleteJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitFpDBDeleteJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitFpDBDeleteJobResponse({}));
  }

  /**
   * Submits a DNA library deletion job.
   * 
   * @remarks
   * This operation clears or deletes a DNA library by specifying the DNA library ID. Clearing a DNA library removes all content in the library without deleting the library itself, whereas deleting a DNA library removes the library entirely. If the operation type is not specified, the DNA library is cleared by default. Note that new fingerprint libraries with a modelId in the range of [11, 14] only support the delete operation, which means DelType must be set to Delete.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitFpDBDeleteJobRequest
   * @returns SubmitFpDBDeleteJobResponse
   */
  async submitFpDBDeleteJob(request: $_model.SubmitFpDBDeleteJobRequest): Promise<$_model.SubmitFpDBDeleteJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitFpDBDeleteJobWithOptions(request, runtime);
  }

  /**
   * Submits a job to delete DNA files.
   * 
   * @remarks
   * - This operation deletes up to 200 DNA files at a time.
   * - This operation is currently supported in the China (Beijing), China (Hangzhou), China (Shanghai), Singapore, and Saudi Arabia (Riyadh) regions.
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitFpFileDeleteJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitFpFileDeleteJobResponse
   */
  async submitFpFileDeleteJobWithOptions(request: $_model.SubmitFpFileDeleteJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitFpFileDeleteJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fileIds)) {
      query["FileIds"] = request.fileIds;
    }

    if (!$dara.isNull(request.fpDBId)) {
      query["FpDBId"] = request.fpDBId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.primaryKeys)) {
      query["PrimaryKeys"] = request.primaryKeys;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitFpFileDeleteJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitFpFileDeleteJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitFpFileDeleteJobResponse({}));
  }

  /**
   * Submits a job to delete DNA files.
   * 
   * @remarks
   * - This operation deletes up to 200 DNA files at a time.
   * - This operation is currently supported in the China (Beijing), China (Hangzhou), China (Shanghai), Singapore, and Saudi Arabia (Riyadh) regions.
   * ## QPS limits
   * The QPS limit for a single user is 10 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitFpFileDeleteJobRequest
   * @returns SubmitFpFileDeleteJobResponse
   */
  async submitFpFileDeleteJob(request: $_model.SubmitFpFileDeleteJobRequest): Promise<$_model.SubmitFpFileDeleteJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitFpFileDeleteJobWithOptions(request, runtime);
  }

  /**
   * Queries whether identical or similar media fingerprint results exist in the media fingerprint library.
   * 
   * @remarks
   * - You can call this operation to submit video, audio, image, and text DNA jobs.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is not completed immediately but queued for asynchronous execution in the background. The final result is sent through a callback notification. You can also call the [Query DNA job results](https://help.aliyun.com/document_detail/602896.html) operation to actively query the job status.
   * - DNA-related operations are currently available in the China (Beijing), China (Shanghai), China (Hangzhou), Singapore, and Saudi Arabia (Riyadh) regions. The Saudi Arabia (Riyadh) region is operated by a partner. Other regions are not supported. Text DNA-related features are currently available only in the China (Shanghai) region.
   * - Input file format limits:
   *     - Image formats: JPEG, PNG, and BMP.
   *     - Video formats: MP4, AVI, MKV, MPG, TS, MOV, FLV, and MXF.
   *     - Video codecs: MPEG-2, MPEG-4, H.264, HEVC, and WMV.
   * - Text DNA scenarios: The library only supports importing long text strings with TextType=Text. For search, the input with TextType=ASR is the ASR recognition result, which is a JSON string array containing start, end, and text.
   * ## QPS limits
   * The queries per second (QPS) limit on this operation is 100 per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation within the limit. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitFpShotJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitFpShotJobResponse
   */
  async submitFpShotJobWithOptions(request: $_model.SubmitFpShotJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitFpShotJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.fpShotConfig)) {
      query["FpShotConfig"] = request.fpShotConfig;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitFpShotJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitFpShotJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitFpShotJobResponse({}));
  }

  /**
   * Queries whether identical or similar media fingerprint results exist in the media fingerprint library.
   * 
   * @remarks
   * - You can call this operation to submit video, audio, image, and text DNA jobs.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is not completed immediately but queued for asynchronous execution in the background. The final result is sent through a callback notification. You can also call the [Query DNA job results](https://help.aliyun.com/document_detail/602896.html) operation to actively query the job status.
   * - DNA-related operations are currently available in the China (Beijing), China (Shanghai), China (Hangzhou), Singapore, and Saudi Arabia (Riyadh) regions. The Saudi Arabia (Riyadh) region is operated by a partner. Other regions are not supported. Text DNA-related features are currently available only in the China (Shanghai) region.
   * - Input file format limits:
   *     - Image formats: JPEG, PNG, and BMP.
   *     - Video formats: MP4, AVI, MKV, MPG, TS, MOV, FLV, and MXF.
   *     - Video codecs: MPEG-2, MPEG-4, H.264, HEVC, and WMV.
   * - Text DNA scenarios: The library only supports importing long text strings with TextType=Text. For search, the input with TextType=ASR is the ASR recognition result, which is a JSON string array containing start, end, and text.
   * ## QPS limits
   * The queries per second (QPS) limit on this operation is 100 per user. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation within the limit. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitFpShotJobRequest
   * @returns SubmitFpShotJobResponse
   */
  async submitFpShotJob(request: $_model.SubmitFpShotJobRequest): Promise<$_model.SubmitFpShotJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitFpShotJobWithOptions(request, runtime);
  }

  /**
   * Submits an intelligent production job.
   * 
   * @remarks
   * Jobs committed by invoking this operation are executed in [asynchronous mode](https://help.aliyun.com/document_detail/3027615.html). The job is added to an MPS queue for scheduling and execution. You can invoke the [QueryIProductionJob](https://help.aliyun.com/document_detail/170217.html) operation to query the job execution result, or use the asynchronous message notification mechanism to obtain the result.
   * ## QPS limit
   * You can call this operation up to 100 times per second per account. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitIProductionJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitIProductionJobResponse
   */
  async submitIProductionJobWithOptions(request: $_model.SubmitIProductionJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitIProductionJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.functionName)) {
      query["FunctionName"] = request.functionName;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.jobParams)) {
      query["JobParams"] = request.jobParams;
    }

    if (!$dara.isNull(request.modelId)) {
      query["ModelId"] = request.modelId;
    }

    if (!$dara.isNull(request.notifyUrl)) {
      query["NotifyUrl"] = request.notifyUrl;
    }

    if (!$dara.isNull(request.output)) {
      query["Output"] = request.output;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.scheduleParams)) {
      query["ScheduleParams"] = request.scheduleParams;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitIProductionJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitIProductionJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitIProductionJobResponse({}));
  }

  /**
   * Submits an intelligent production job.
   * 
   * @remarks
   * Jobs committed by invoking this operation are executed in [asynchronous mode](https://help.aliyun.com/document_detail/3027615.html). The job is added to an MPS queue for scheduling and execution. You can invoke the [QueryIProductionJob](https://help.aliyun.com/document_detail/170217.html) operation to query the job execution result, or use the asynchronous message notification mechanism to obtain the result.
   * ## QPS limit
   * You can call this operation up to 100 times per second per account. If the number of calls per second exceeds the limit, throttling is triggered. This may affect your business. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitIProductionJobRequest
   * @returns SubmitIProductionJobResponse
   */
  async submitIProductionJob(request: $_model.SubmitIProductionJobRequest): Promise<$_model.SubmitIProductionJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitIProductionJobWithOptions(request, runtime);
  }

  /**
   * Submits a job to generate a transparent image watermark.
   * 
   * @remarks
   * - This operation currently supports transparent image watermarks. A transparent image watermark is a transparent image that contains invisible watermark information. You can place this image at the top layer of a web page to defend against attacks such as screenshot capturing. You must specify the Params, Output, and Message parameters.
   * - This operation is available only in the China (Shanghai) region.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, the system returns a job ID. The job is not completed immediately and is queued for asynchronous execution in the background. The final result is returned through a callback notification.
   * 
   * @param request - SubmitImageCopyrightRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitImageCopyrightResponse
   */
  async submitImageCopyrightWithOptions(request: $_model.SubmitImageCopyrightRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitImageCopyrightResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.message)) {
      query["Message"] = request.message;
    }

    if (!$dara.isNull(request.output)) {
      query["Output"] = request.output;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitImageCopyright",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitImageCopyrightResponse>(await this.callApi(params, req, runtime), new $_model.SubmitImageCopyrightResponse({}));
  }

  /**
   * Submits a job to generate a transparent image watermark.
   * 
   * @remarks
   * - This operation currently supports transparent image watermarks. A transparent image watermark is a transparent image that contains invisible watermark information. You can place this image at the top layer of a web page to defend against attacks such as screenshot capturing. You must specify the Params, Output, and Message parameters.
   * - This operation is available only in the China (Shanghai) region.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, the system returns a job ID. The job is not completed immediately and is queued for asynchronous execution in the background. The final result is returned through a callback notification.
   * 
   * @param request - SubmitImageCopyrightRequest
   * @returns SubmitImageCopyrightResponse
   */
  async submitImageCopyright(request: $_model.SubmitImageCopyrightRequest): Promise<$_model.SubmitImageCopyrightResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitImageCopyrightWithOptions(request, runtime);
  }

  /**
   * Submits a transcoding job. When the transcoding tasks and workflows created in the console cannot meet your business scenarios, you can call the SubmitJobs operation to perform transcoding as needed. Configure the required transcoding parameters based on your business logic.
   * 
   * @remarks
   * - A transcoding job is an [asynchronous job](https://help.aliyun.com/document_detail/3027615.html), and its completion time is not guaranteed. After you submit a transcoding job, the job is added to an ApsaraVideo Media Processing (MPS) queue for scheduling and execution. Therefore, when the operation returns, transcoding may not be complete. After the job completes, call the [Query transcoding jobs](https://help.aliyun.com/document_detail/602836.html) operation to poll the execution result, or attach a Message Service (MNS) message to the MPS queue to receive the execution result. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   * - The maximum size of a single input file is 100 GB. If the size exceeds 100 GB, the job may fail.
   * - To transcode an input file by using a **preset intelligent template**, you must first call the operation that submits a preset template analysis job ([SubmitAnalysisJob](https://help.aliyun.com/document_detail/29223.html)). After the analysis job succeeds, you can call the operation that queries template analysis jobs ([QueryAnalysisJobList](https://help.aliyun.com/document_detail/29224.html)) to obtain the list of available preset templates for the input file. When you submit a transcoding job, the TemplateId parameter Settings must be an available preset template ID. If the template specified in the submitted transcoding job is not in the list of available preset templates, the transcoding job fails.
   * - To transcode an input file by using a **preset static template**, you do not need to submit a template analysis job.
   * - If you need to use multiple accounts in MPS, you can create a Resource Access Management (RAM) user for your Alibaba Cloud account and grant permissions to the user. For more information, see [Create a RAM user and grant permissions](https://help.aliyun.com/document_detail/42841.html). If you use different Alibaba Cloud accounts to submit and query a transcoding job, the query returns no data.
   * <props="china">- If your account has an overdue payment, the service is paused within 24 hours after the payment becomes overdue. For more information, see [Overdue payments](https://help.aliyun.com/document_detail/29203.html).
   * - For more frequently asked questions about transcoding, see [ApsaraVideo Media Processing FAQ](https://help.aliyun.com/document_detail/38986.html).
   * ## QPS limit
   * The single-user queries per second (QPS) limit for this operation is 100 requests per second. If you exceed this limit, API calls are throttled. This may affect your business. Call this operation as needed. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitJobsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitJobsResponse
   */
  async submitJobsWithOptions(request: $_model.SubmitJobsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitJobsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.outputBucket)) {
      query["OutputBucket"] = request.outputBucket;
    }

    if (!$dara.isNull(request.outputLocation)) {
      query["OutputLocation"] = request.outputLocation;
    }

    if (!$dara.isNull(request.outputs)) {
      query["Outputs"] = request.outputs;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitJobs",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitJobsResponse>(await this.callApi(params, req, runtime), new $_model.SubmitJobsResponse({}));
  }

  /**
   * Submits a transcoding job. When the transcoding tasks and workflows created in the console cannot meet your business scenarios, you can call the SubmitJobs operation to perform transcoding as needed. Configure the required transcoding parameters based on your business logic.
   * 
   * @remarks
   * - A transcoding job is an [asynchronous job](https://help.aliyun.com/document_detail/3027615.html), and its completion time is not guaranteed. After you submit a transcoding job, the job is added to an ApsaraVideo Media Processing (MPS) queue for scheduling and execution. Therefore, when the operation returns, transcoding may not be complete. After the job completes, call the [Query transcoding jobs](https://help.aliyun.com/document_detail/602836.html) operation to poll the execution result, or attach a Message Service (MNS) message to the MPS queue to receive the execution result. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   * - The maximum size of a single input file is 100 GB. If the size exceeds 100 GB, the job may fail.
   * - To transcode an input file by using a **preset intelligent template**, you must first call the operation that submits a preset template analysis job ([SubmitAnalysisJob](https://help.aliyun.com/document_detail/29223.html)). After the analysis job succeeds, you can call the operation that queries template analysis jobs ([QueryAnalysisJobList](https://help.aliyun.com/document_detail/29224.html)) to obtain the list of available preset templates for the input file. When you submit a transcoding job, the TemplateId parameter Settings must be an available preset template ID. If the template specified in the submitted transcoding job is not in the list of available preset templates, the transcoding job fails.
   * - To transcode an input file by using a **preset static template**, you do not need to submit a template analysis job.
   * - If you need to use multiple accounts in MPS, you can create a Resource Access Management (RAM) user for your Alibaba Cloud account and grant permissions to the user. For more information, see [Create a RAM user and grant permissions](https://help.aliyun.com/document_detail/42841.html). If you use different Alibaba Cloud accounts to submit and query a transcoding job, the query returns no data.
   * <props="china">- If your account has an overdue payment, the service is paused within 24 hours after the payment becomes overdue. For more information, see [Overdue payments](https://help.aliyun.com/document_detail/29203.html).
   * - For more frequently asked questions about transcoding, see [ApsaraVideo Media Processing FAQ](https://help.aliyun.com/document_detail/38986.html).
   * ## QPS limit
   * The single-user queries per second (QPS) limit for this operation is 100 requests per second. If you exceed this limit, API calls are throttled. This may affect your business. Call this operation as needed. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitJobsRequest
   * @returns SubmitJobsResponse
   */
  async submitJobs(request: $_model.SubmitJobsRequest): Promise<$_model.SubmitJobsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitJobsWithOptions(request, runtime);
  }

  /**
   * Submits a content moderation job.
   * 
   * @remarks
   * - This is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a task, the task ID is returned. The task is not yet complete at this point and enters a backend queue for asynchronous execution. The final result is sent through a callback notification. You can also proactively query the task status by calling [QueryMediaCensorJobDetail](https://help.aliyun.com/document_detail/91779.html).
   * - The content moderation feature is currently available only in the China (Beijing), China (Shanghai), and Asia-Pacific Southeast 1 (Singapore) regions. Other regions are not supported.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user for this operation is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitMediaCensorJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitMediaCensorJobResponse
   */
  async submitMediaCensorJobWithOptions(request: $_model.SubmitMediaCensorJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitMediaCensorJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.barrages)) {
      query["Barrages"] = request.barrages;
    }

    if (!$dara.isNull(request.coverImages)) {
      query["CoverImages"] = request.coverImages;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.externalUrl)) {
      query["ExternalUrl"] = request.externalUrl;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    if (!$dara.isNull(request.videoCensorConfig)) {
      query["VideoCensorConfig"] = request.videoCensorConfig;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitMediaCensorJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitMediaCensorJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitMediaCensorJobResponse({}));
  }

  /**
   * Submits a content moderation job.
   * 
   * @remarks
   * - This is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a task, the task ID is returned. The task is not yet complete at this point and enters a backend queue for asynchronous execution. The final result is sent through a callback notification. You can also proactively query the task status by calling [QueryMediaCensorJobDetail](https://help.aliyun.com/document_detail/91779.html).
   * - The content moderation feature is currently available only in the China (Beijing), China (Shanghai), and Asia-Pacific Southeast 1 (Singapore) regions. Other regions are not supported.
   * ## QPS limit
   * The queries per second (QPS) limit for a single user for this operation is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call this operation as needed. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitMediaCensorJobRequest
   * @returns SubmitMediaCensorJobResponse
   */
  async submitMediaCensorJob(request: $_model.SubmitMediaCensorJobRequest): Promise<$_model.SubmitMediaCensorJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitMediaCensorJobWithOptions(request, runtime);
  }

  /**
   * Submits a media information analysis job. After this operation is called, ApsaraVideo Media Processing (MPS) analyzes the input file and returns its media information.
   * 
   * @remarks
   * - Make sure that the file is successfully uploaded to OSS before you submit a media information analysis job. Otherwise, the job fails. You can check the file upload status by **configuring OSS callback messages**.
   * - Media information analysis jobs support synchronous and asynchronous modes.
   * - The asynchronous mode does not guarantee timeliness. After you submit a media information analysis job, the task is added to the MPS queue for scheduling and execution. Therefore, the job may not be generated when the API response is returned. After the execution is complete, you must call the [Query media information analysis jobs](https://help.aliyun.com/document_detail/602828.html) operation to poll the execution result, or bind an MNS message to the MPS queue to receive the execution result. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/en/mps/receive-message-notifications/?spm=a2c63.p38356.0.0.b48576d2jxNSca).
   * ## QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitMediaInfoJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitMediaInfoJobResponse
   */
  async submitMediaInfoJobWithOptions(request: $_model.SubmitMediaInfoJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitMediaInfoJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.async)) {
      query["Async"] = request.async;
    }

    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitMediaInfoJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitMediaInfoJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitMediaInfoJobResponse({}));
  }

  /**
   * Submits a media information analysis job. After this operation is called, ApsaraVideo Media Processing (MPS) analyzes the input file and returns its media information.
   * 
   * @remarks
   * - Make sure that the file is successfully uploaded to OSS before you submit a media information analysis job. Otherwise, the job fails. You can check the file upload status by **configuring OSS callback messages**.
   * - Media information analysis jobs support synchronous and asynchronous modes.
   * - The asynchronous mode does not guarantee timeliness. After you submit a media information analysis job, the task is added to the MPS queue for scheduling and execution. Therefore, the job may not be generated when the API response is returned. After the execution is complete, you must call the [Query media information analysis jobs](https://help.aliyun.com/document_detail/602828.html) operation to poll the execution result, or bind an MNS message to the MPS queue to receive the execution result. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/en/mps/receive-message-notifications/?spm=a2c63.p38356.0.0.b48576d2jxNSca).
   * ## QPS limit
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitMediaInfoJobRequest
   * @returns SubmitMediaInfoJobResponse
   */
  async submitMediaInfoJob(request: $_model.SubmitMediaInfoJobRequest): Promise<$_model.SubmitMediaInfoJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitMediaInfoJobWithOptions(request, runtime);
  }

  /**
   * Submits a smart tagging job.
   * 
   * @remarks
   * - When you call this operation to submit a smart tagging job, you must first configure the analysis type by using a template. For more information, see [Add a template](https://help.aliyun.com/document_detail/187759.html).
   * - The smart tagging feature is available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is not completed at this time and is queued for asynchronous execution in the background. The final result is sent by using a callback notification. You can also call the [Query smart tagging jobs](https://help.aliyun.com/document_detail/602909.html) operation to query the job status.
   * - The default concurrency of a smart tagging MPS queue is 2. If you require a higher concurrency, <props="china">[submit a ticket](https://smartservice.console.aliyun.com/service/create-ticket?product=mts)<props="intl">[submit a ticket](https://workorder-intl.console.aliyun.com/?spm=5176.12246746.top-nav.dticket.68797bbcm8H408#/ticket/add/?productId=1232) to contact Alibaba Cloud technical support for evaluation and configuration.
   * - Smart tagging jobs and related results are retained for 180 days and are automatically cleared after this period.
   * ## QPS limits
   * The queries per second (QPS) limit for a single user calling this operation is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call the operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitSmarttagJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSmarttagJobResponse
   */
  async submitSmarttagJobWithOptions(request: $_model.SubmitSmarttagJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSmarttagJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.content)) {
      query["Content"] = request.content;
    }

    if (!$dara.isNull(request.contentAddr)) {
      query["ContentAddr"] = request.contentAddr;
    }

    if (!$dara.isNull(request.contentType)) {
      query["ContentType"] = request.contentType;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.notifyUrl)) {
      query["NotifyUrl"] = request.notifyUrl;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.priority)) {
      query["Priority"] = request.priority;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSmarttagJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSmarttagJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSmarttagJobResponse({}));
  }

  /**
   * Submits a smart tagging job.
   * 
   * @remarks
   * - When you call this operation to submit a smart tagging job, you must first configure the analysis type by using a template. For more information, see [Add a template](https://help.aliyun.com/document_detail/187759.html).
   * - The smart tagging feature is available only in the China (Beijing), China (Shanghai), and China (Hangzhou) regions.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is not completed at this time and is queued for asynchronous execution in the background. The final result is sent by using a callback notification. You can also call the [Query smart tagging jobs](https://help.aliyun.com/document_detail/602909.html) operation to query the job status.
   * - The default concurrency of a smart tagging MPS queue is 2. If you require a higher concurrency, <props="china">[submit a ticket](https://smartservice.console.aliyun.com/service/create-ticket?product=mts)<props="intl">[submit a ticket](https://workorder-intl.console.aliyun.com/?spm=5176.12246746.top-nav.dticket.68797bbcm8H408#/ticket/add/?productId=1232) to contact Alibaba Cloud technical support for evaluation and configuration.
   * - Smart tagging jobs and related results are retained for 180 days and are automatically cleared after this period.
   * ## QPS limits
   * The queries per second (QPS) limit for a single user calling this operation is 100. If the limit is exceeded, API calls are throttled, which may affect your business. Call the operation at a reasonable frequency. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitSmarttagJobRequest
   * @returns SubmitSmarttagJobResponse
   */
  async submitSmarttagJob(request: $_model.SubmitSmarttagJobRequest): Promise<$_model.SubmitSmarttagJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitSmarttagJobWithOptions(request, runtime);
  }

  /**
   * Submits a snapshot job. After you call this operation, ApsaraVideo Media Processing takes snapshots and generates image sprites for the input file.
   * 
   * @remarks
   * - The maximum size of a single input file is 100 GB. If the file size exceeds this limit, the job may fail.
   * - Make sure that the file is uploaded to Object Storage Service (OSS) before you submit the snapshot job. Otherwise, the job fails. You can configure OSS callback messages to check the file upload status.
   * - Snapshot jobs support synchronous and asynchronous modes.
   *     - The synchronous mode supports only single-frame snapshots. The snapshot is generated when the API response is returned.
   *     - The [asynchronous mode](https://help.aliyun.com/document_detail/3027615.html) does not guarantee real-time processing. After you submit a snapshot job, the task is added to an MPS queue for scheduling and execution. Therefore, the snapshot may not be generated when the API response is returned. After the job is completed, you must call the [query snapshot job result](https://help.aliyun.com/document_detail/602858.html) operation to poll the execution result, or bind an MNS message to the MPS queue to receive the execution result. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   *     - If you specify the **Interval** or **Num** parameter, the asynchronous mode is used.
   * - Only JPG images can be generated.
   * - For more information about snapshot FAQs, see [FAQ about snapshots](https://help.aliyun.com/document_detail/60805.html).
   * ## QPS limits
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitSnapshotJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitSnapshotJobResponse
   */
  async submitSnapshotJobWithOptions(request: $_model.SubmitSnapshotJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitSnapshotJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.snapshotConfig)) {
      query["SnapshotConfig"] = request.snapshotConfig;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitSnapshotJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitSnapshotJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitSnapshotJobResponse({}));
  }

  /**
   * Submits a snapshot job. After you call this operation, ApsaraVideo Media Processing takes snapshots and generates image sprites for the input file.
   * 
   * @remarks
   * - The maximum size of a single input file is 100 GB. If the file size exceeds this limit, the job may fail.
   * - Make sure that the file is uploaded to Object Storage Service (OSS) before you submit the snapshot job. Otherwise, the job fails. You can configure OSS callback messages to check the file upload status.
   * - Snapshot jobs support synchronous and asynchronous modes.
   *     - The synchronous mode supports only single-frame snapshots. The snapshot is generated when the API response is returned.
   *     - The [asynchronous mode](https://help.aliyun.com/document_detail/3027615.html) does not guarantee real-time processing. After you submit a snapshot job, the task is added to an MPS queue for scheduling and execution. Therefore, the snapshot may not be generated when the API response is returned. After the job is completed, you must call the [query snapshot job result](https://help.aliyun.com/document_detail/602858.html) operation to poll the execution result, or bind an MNS message to the MPS queue to receive the execution result. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   *     - If you specify the **Interval** or **Num** parameter, the asynchronous mode is used.
   * - Only JPG images can be generated.
   * - For more information about snapshot FAQs, see [FAQ about snapshots](https://help.aliyun.com/document_detail/60805.html).
   * ## QPS limits
   * The QPS limit for a single user is 50 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - SubmitSnapshotJobRequest
   * @returns SubmitSnapshotJobResponse
   */
  async submitSnapshotJob(request: $_model.SubmitSnapshotJobRequest): Promise<$_model.SubmitSnapshotJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitSnapshotJobWithOptions(request, runtime);
  }

  /**
   * The SubmitTraceAbJob operation submits a video tracing watermark A/B stream job.
   * 
   * @remarks
   * - You can submit a video tracing watermark A/B stream job only for videos that are 3 minutes or longer. Processing shorter videos may cause the operation to fail or produce no output.
   * - Digital watermark-related operations are currently available only in the China (Shanghai) and China (Beijing) regions.
   * - This is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After submission, the system returns a job ID and processes the job in the background. A callback notification delivers the final result. You can also call the [QueryTraceAbJob](https://help.aliyun.com/document_detail/2834788.html) operation to query the job status.
   * 
   * @param request - SubmitTraceAbJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitTraceAbJobResponse
   */
  async submitTraceAbJobWithOptions(request: $_model.SubmitTraceAbJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitTraceAbJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callBack)) {
      query["CallBack"] = request.callBack;
    }

    if (!$dara.isNull(request.cipherBase64ed)) {
      query["CipherBase64ed"] = request.cipherBase64ed;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.level)) {
      query["Level"] = request.level;
    }

    if (!$dara.isNull(request.output)) {
      query["Output"] = request.output;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.totalTime)) {
      query["TotalTime"] = request.totalTime;
    }

    if (!$dara.isNull(request.url)) {
      query["Url"] = request.url;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitTraceAbJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitTraceAbJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitTraceAbJobResponse({}));
  }

  /**
   * The SubmitTraceAbJob operation submits a video tracing watermark A/B stream job.
   * 
   * @remarks
   * - You can submit a video tracing watermark A/B stream job only for videos that are 3 minutes or longer. Processing shorter videos may cause the operation to fail or produce no output.
   * - Digital watermark-related operations are currently available only in the China (Shanghai) and China (Beijing) regions.
   * - This is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After submission, the system returns a job ID and processes the job in the background. A callback notification delivers the final result. You can also call the [QueryTraceAbJob](https://help.aliyun.com/document_detail/2834788.html) operation to query the job status.
   * 
   * @param request - SubmitTraceAbJobRequest
   * @returns SubmitTraceAbJobResponse
   */
  async submitTraceAbJob(request: $_model.SubmitTraceAbJobRequest): Promise<$_model.SubmitTraceAbJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitTraceAbJobWithOptions(request, runtime);
  }

  /**
   * Submits a trace watermark extraction job.
   * 
   * @remarks
   * - Digital watermark APIs are available only in the China (Shanghai) and China (Beijing) regions.
   * - This is an [asynchronous API](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is then queued for background processing. The final result is sent via a callback. You can also check the job status by calling the [Query Trace Extraction Job](https://help.aliyun.com/document_detail/2834787.html) operation.
   * 
   * @param request - SubmitTraceExtractJobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitTraceExtractJobResponse
   */
  async submitTraceExtractJobWithOptions(request: $_model.SubmitTraceExtractJobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitTraceExtractJobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.callBack)) {
      query["CallBack"] = request.callBack;
    }

    if (!$dara.isNull(request.input)) {
      query["Input"] = request.input;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    if (!$dara.isNull(request.url)) {
      query["Url"] = request.url;
    }

    if (!$dara.isNull(request.userData)) {
      query["UserData"] = request.userData;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitTraceExtractJob",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitTraceExtractJobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitTraceExtractJobResponse({}));
  }

  /**
   * Submits a trace watermark extraction job.
   * 
   * @remarks
   * - Digital watermark APIs are available only in the China (Shanghai) and China (Beijing) regions.
   * - This is an [asynchronous API](https://help.aliyun.com/document_detail/3027615.html). After you submit a job, a job ID is returned. The job is then queued for background processing. The final result is sent via a callback. You can also check the job status by calling the [Query Trace Extraction Job](https://help.aliyun.com/document_detail/2834787.html) operation.
   * 
   * @param request - SubmitTraceExtractJobRequest
   * @returns SubmitTraceExtractJobResponse
   */
  async submitTraceExtractJob(request: $_model.SubmitTraceExtractJobRequest): Promise<$_model.SubmitTraceExtractJobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitTraceExtractJobWithOptions(request, runtime);
  }

  /**
   * Submits a video tracing watermark M3U8 job.
   * 
   * @remarks
   * - Before invoking this operation, invoke the operation for committing a video tracing watermark AB stream to obtain the media ID of the processed AB stream, and then invoke this operation.
   * - Currently, operations related to digital watermarking are supported only in the China (Shanghai) and China (Beijing) regions.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After a node is committed, a node ID is returned. The node is not completed immediately but is queued and executed asynchronously in the background. The final result is notified through a callback. You can also invoke the [Query a video tracing watermark M3U8 job](https://help.aliyun.com/document_detail/2834784.html) operation to query the node status.
   * - The signature authentication for the M3U8 file generated by the video tracing watermark M3U8 job is valid for 24 hours starting from the completion of the job. Query the result promptly. After the signature authentication expires, the watermark information of the job cannot be queried. To obtain the watermark information after expiration, recommit the video tracing watermark M3U8 job.
   * 
   * @param request - SubmitTraceM3u8JobRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SubmitTraceM3u8JobResponse
   */
  async submitTraceM3u8JobWithOptions(request: $_model.SubmitTraceM3u8JobRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SubmitTraceM3u8JobResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.keyUri)) {
      query["KeyUri"] = request.keyUri;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.output)) {
      query["Output"] = request.output;
    }

    if (!$dara.isNull(request.params)) {
      query["Params"] = request.params;
    }

    if (!$dara.isNull(request.trace)) {
      query["Trace"] = request.trace;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SubmitTraceM3u8Job",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SubmitTraceM3u8JobResponse>(await this.callApi(params, req, runtime), new $_model.SubmitTraceM3u8JobResponse({}));
  }

  /**
   * Submits a video tracing watermark M3U8 job.
   * 
   * @remarks
   * - Before invoking this operation, invoke the operation for committing a video tracing watermark AB stream to obtain the media ID of the processed AB stream, and then invoke this operation.
   * - Currently, operations related to digital watermarking are supported only in the China (Shanghai) and China (Beijing) regions.
   * - This operation is an [asynchronous operation](https://help.aliyun.com/document_detail/3027615.html). After a node is committed, a node ID is returned. The node is not completed immediately but is queued and executed asynchronously in the background. The final result is notified through a callback. You can also invoke the [Query a video tracing watermark M3U8 job](https://help.aliyun.com/document_detail/2834784.html) operation to query the node status.
   * - The signature authentication for the M3U8 file generated by the video tracing watermark M3U8 job is valid for 24 hours starting from the completion of the job. Query the result promptly. After the signature authentication expires, the watermark information of the job cannot be queried. To obtain the watermark information after expiration, recommit the video tracing watermark M3U8 job.
   * 
   * @param request - SubmitTraceM3u8JobRequest
   * @returns SubmitTraceM3u8JobResponse
   */
  async submitTraceM3u8Job(request: $_model.SubmitTraceM3u8JobRequest): Promise<$_model.SubmitTraceM3u8JobResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.submitTraceM3u8JobWithOptions(request, runtime);
  }

  /**
   * Add labels to a custom person library or a person.
   * 
   * @remarks
   * You can add labels to a custom person library or a person in two ways:
   * - Specify CategoryId, and set CategoryName and CategoryDescription.
   * - Specify PersonId, and set PersonName and PersonDescription.
   * You can set both at the same time or set only one at a time.
   * ## Queries per second (QPS) limit
   * The queries per second (QPS) limit for this API is 100 requests per second per user. If you exceed this limit, your API calls will be subject to rate limiting, which may impact your business. Call the API appropriately. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - TagCustomPersonRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TagCustomPersonResponse
   */
  async tagCustomPersonWithOptions(request: $_model.TagCustomPersonRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TagCustomPersonResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryDescription)) {
      query["CategoryDescription"] = request.categoryDescription;
    }

    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.categoryName)) {
      query["CategoryName"] = request.categoryName;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.personDescription)) {
      query["PersonDescription"] = request.personDescription;
    }

    if (!$dara.isNull(request.personId)) {
      query["PersonId"] = request.personId;
    }

    if (!$dara.isNull(request.personName)) {
      query["PersonName"] = request.personName;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagCustomPerson",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TagCustomPersonResponse>(await this.callApi(params, req, runtime), new $_model.TagCustomPersonResponse({}));
  }

  /**
   * Add labels to a custom person library or a person.
   * 
   * @remarks
   * You can add labels to a custom person library or a person in two ways:
   * - Specify CategoryId, and set CategoryName and CategoryDescription.
   * - Specify PersonId, and set PersonName and PersonDescription.
   * You can set both at the same time or set only one at a time.
   * ## Queries per second (QPS) limit
   * The queries per second (QPS) limit for this API is 100 requests per second per user. If you exceed this limit, your API calls will be subject to rate limiting, which may impact your business. Call the API appropriately. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - TagCustomPersonRequest
   * @returns TagCustomPersonResponse
   */
  async tagCustomPerson(request: $_model.TagCustomPersonRequest): Promise<$_model.TagCustomPersonResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagCustomPersonWithOptions(request, runtime);
  }

  /**
   * Unbinds an input media bucket from the media library.
   * 
   * @remarks
   * # Usage notes
   * You can call this operation to unbind an input media bucket from the media library based on the name of the output media bucket.
   * # QPS limits
   * You can call this API operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UnbindInputBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindInputBucketResponse
   */
  async unbindInputBucketWithOptions(request: $_model.UnbindInputBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindInputBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucket)) {
      query["Bucket"] = request.bucket;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.roleArn)) {
      query["RoleArn"] = request.roleArn;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindInputBucket",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindInputBucketResponse>(await this.callApi(params, req, runtime), new $_model.UnbindInputBucketResponse({}));
  }

  /**
   * Unbinds an input media bucket from the media library.
   * 
   * @remarks
   * # Usage notes
   * You can call this operation to unbind an input media bucket from the media library based on the name of the output media bucket.
   * # QPS limits
   * You can call this API operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UnbindInputBucketRequest
   * @returns UnbindInputBucketResponse
   */
  async unbindInputBucket(request: $_model.UnbindInputBucketRequest): Promise<$_model.UnbindInputBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindInputBucketWithOptions(request, runtime);
  }

  /**
   * Detaches an output media bucket.
   * 
   * @remarks
   * This API operation detaches the specified output media bucket by its bucket name.
   * ## QPS limit
   * The queries per second (QPS) limit for this API operation is 100 per user. Exceeding this limit triggers rate limiting, which may affect your business. Call this operation only as needed. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UnbindOutputBucketRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindOutputBucketResponse
   */
  async unbindOutputBucketWithOptions(request: $_model.UnbindOutputBucketRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindOutputBucketResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucket)) {
      query["Bucket"] = request.bucket;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindOutputBucket",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindOutputBucketResponse>(await this.callApi(params, req, runtime), new $_model.UnbindOutputBucketResponse({}));
  }

  /**
   * Detaches an output media bucket.
   * 
   * @remarks
   * This API operation detaches the specified output media bucket by its bucket name.
   * ## QPS limit
   * The queries per second (QPS) limit for this API operation is 100 per user. Exceeding this limit triggers rate limiting, which may affect your business. Call this operation only as needed. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UnbindOutputBucketRequest
   * @returns UnbindOutputBucketResponse
   */
  async unbindOutputBucket(request: $_model.UnbindOutputBucketRequest): Promise<$_model.UnbindOutputBucketResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindOutputBucketWithOptions(request, runtime);
  }

  /**
   * Unregisters a custom face or all faces under a specific custom person.
   * 
   * @remarks
   * This operation unregisters a custom face, or all faces or the person library under a specific custom person library.
   * ## QPS limit
   * The QPS limit per user is 100 queries per second (QPS). If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UnregisterCustomFaceRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnregisterCustomFaceResponse
   */
  async unregisterCustomFaceWithOptions(request: $_model.UnregisterCustomFaceRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnregisterCustomFaceResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.categoryId)) {
      query["CategoryId"] = request.categoryId;
    }

    if (!$dara.isNull(request.faceId)) {
      query["FaceId"] = request.faceId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.personId)) {
      query["PersonId"] = request.personId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnregisterCustomFace",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnregisterCustomFaceResponse>(await this.callApi(params, req, runtime), new $_model.UnregisterCustomFaceResponse({}));
  }

  /**
   * Unregisters a custom face or all faces under a specific custom person.
   * 
   * @remarks
   * This operation unregisters a custom face, or all faces or the person library under a specific custom person library.
   * ## QPS limit
   * The QPS limit per user is 100 queries per second (QPS). If the limit is exceeded, API calls are throttled, which may affect your services. Call the operation at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UnregisterCustomFaceRequest
   * @returns UnregisterCustomFaceResponse
   */
  async unregisterCustomFace(request: $_model.UnregisterCustomFaceRequest): Promise<$_model.UnregisterCustomFaceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unregisterCustomFaceWithOptions(request, runtime);
  }

  /**
   * Updates the basic information of a media file.
   * 
   * @remarks
   * This operation updates the basic information of a media file, including the title, description, and category. Note that this is a full update. You must specify all properties. Unspecified properties will be overwritten with null values.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMediaResponse
   */
  async updateMediaWithOptions(request: $_model.UpdateMediaRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMediaResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cateId)) {
      query["CateId"] = request.cateId;
    }

    if (!$dara.isNull(request.coverURL)) {
      query["CoverURL"] = request.coverURL;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.tags)) {
      query["Tags"] = request.tags;
    }

    if (!$dara.isNull(request.title)) {
      query["Title"] = request.title;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMedia",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMediaResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMediaResponse({}));
  }

  /**
   * Updates the basic information of a media file.
   * 
   * @remarks
   * This operation updates the basic information of a media file, including the title, description, and category. Note that this is a full update. You must specify all properties. Unspecified properties will be overwritten with null values.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaRequest
   * @returns UpdateMediaResponse
   */
  async updateMedia(request: $_model.UpdateMediaRequest): Promise<$_model.UpdateMediaResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMediaWithOptions(request, runtime);
  }

  /**
   * Updates the category to which a media file belongs.
   * 
   * @remarks
   * You can call this operation to update only the category of a media file. For more information about how to update all the information about a media file, see [UpdateMedia](https://help.aliyun.com/document_detail/44464.html).
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaCategoryRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMediaCategoryResponse
   */
  async updateMediaCategoryWithOptions(request: $_model.UpdateMediaCategoryRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMediaCategoryResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cateId)) {
      query["CateId"] = request.cateId;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMediaCategory",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMediaCategoryResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMediaCategoryResponse({}));
  }

  /**
   * Updates the category to which a media file belongs.
   * 
   * @remarks
   * You can call this operation to update only the category of a media file. For more information about how to update all the information about a media file, see [UpdateMedia](https://help.aliyun.com/document_detail/44464.html).
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaCategoryRequest
   * @returns UpdateMediaCategoryResponse
   */
  async updateMediaCategory(request: $_model.UpdateMediaCategoryRequest): Promise<$_model.UpdateMediaCategoryResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMediaCategoryWithOptions(request, runtime);
  }

  /**
   * Updates the thumbnail of a media file.
   * 
   * @remarks
   * You can call this operation to update only the thumbnail of a media file. For more information about how to update all the information about a media file, see [UpdateMedia](https://help.aliyun.com/document_detail/44464.html).
   * ## Limits on QPS
   * You can call this operation up to 100 times per second. If the number of calls per second exceeds the limit, throttling is triggered. As a result, your business may be affected. We recommend that you take note of the limit when you call this operation. For more information, see [QPS limits](https://www.alibabacloud.com/help/en/apsaravideo-for-media-processing/latest/qps-limit).
   * 
   * @param request - UpdateMediaCoverRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMediaCoverResponse
   */
  async updateMediaCoverWithOptions(request: $_model.UpdateMediaCoverRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMediaCoverResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.coverURL)) {
      query["CoverURL"] = request.coverURL;
    }

    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMediaCover",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMediaCoverResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMediaCoverResponse({}));
  }

  /**
   * Updates the thumbnail of a media file.
   * 
   * @remarks
   * You can call this operation to update only the thumbnail of a media file. For more information about how to update all the information about a media file, see [UpdateMedia](https://help.aliyun.com/document_detail/44464.html).
   * ## Limits on QPS
   * You can call this operation up to 100 times per second. If the number of calls per second exceeds the limit, throttling is triggered. As a result, your business may be affected. We recommend that you take note of the limit when you call this operation. For more information, see [QPS limits](https://www.alibabacloud.com/help/en/apsaravideo-for-media-processing/latest/qps-limit).
   * 
   * @param request - UpdateMediaCoverRequest
   * @returns UpdateMediaCoverResponse
   */
  async updateMediaCover(request: $_model.UpdateMediaCoverRequest): Promise<$_model.UpdateMediaCoverResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMediaCoverWithOptions(request, runtime);
  }

  /**
   * Updates the publishing status of a media file.
   * 
   * @remarks
   * The published state indicates that the access control list (ACL) of media playback resources and snapshot files is set to inherit the ACL of the bucket to which they belong. The unpublished state indicates that the ACL of media playback resources and snapshot files is set to private.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaPublishStateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMediaPublishStateResponse
   */
  async updateMediaPublishStateWithOptions(request: $_model.UpdateMediaPublishStateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMediaPublishStateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaId)) {
      query["MediaId"] = request.mediaId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.publish)) {
      query["Publish"] = request.publish;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMediaPublishState",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMediaPublishStateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMediaPublishStateResponse({}));
  }

  /**
   * Updates the publishing status of a media file.
   * 
   * @remarks
   * The published state indicates that the access control list (ACL) of media playback resources and snapshot files is set to inherit the ACL of the bucket to which they belong. The unpublished state indicates that the ACL of media playback resources and snapshot files is set to private.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaPublishStateRequest
   * @returns UpdateMediaPublishStateResponse
   */
  async updateMediaPublishState(request: $_model.UpdateMediaPublishStateRequest): Promise<$_model.UpdateMediaPublishStateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMediaPublishStateWithOptions(request, runtime);
  }

  /**
   * Updates a media workflow.
   * 
   * @remarks
   * - This operation updates the topology of a media workflow. To update the trigger mode of a media workflow, see [Update the trigger mode of a media workflow](https://help.aliyun.com/document_detail/70372.html).
   * - After a workflow is deleted or disabled, the workflow becomes unavailable. In this case, if you upload a file to the Object Storage Service (OSS) bucket path specified by the workflow, the workflow is not automatically triggered.
   * <props="china">
   * >Notice: Deleting or disabling a workflow does not affect submitted jobs. If you delete or disable a workflow after submitting a job, jobs that have entered the processing queue cannot be canceled. These jobs are executed as usual and you are charged for the execution.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaWorkflowRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMediaWorkflowResponse
   */
  async updateMediaWorkflowWithOptions(request: $_model.UpdateMediaWorkflowRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMediaWorkflowResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.topology)) {
      query["Topology"] = request.topology;
    }

    if (!$dara.isNull(request.triggerMode)) {
      query["TriggerMode"] = request.triggerMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMediaWorkflow",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMediaWorkflowResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMediaWorkflowResponse({}));
  }

  /**
   * Updates a media workflow.
   * 
   * @remarks
   * - This operation updates the topology of a media workflow. To update the trigger mode of a media workflow, see [Update the trigger mode of a media workflow](https://help.aliyun.com/document_detail/70372.html).
   * - After a workflow is deleted or disabled, the workflow becomes unavailable. In this case, if you upload a file to the Object Storage Service (OSS) bucket path specified by the workflow, the workflow is not automatically triggered.
   * <props="china">
   * >Notice: Deleting or disabling a workflow does not affect submitted jobs. If you delete or disable a workflow after submitting a job, jobs that have entered the processing queue cannot be canceled. These jobs are executed as usual and you are charged for the execution.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your business. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaWorkflowRequest
   * @returns UpdateMediaWorkflowResponse
   */
  async updateMediaWorkflow(request: $_model.UpdateMediaWorkflowRequest): Promise<$_model.UpdateMediaWorkflowResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMediaWorkflowWithOptions(request, runtime);
  }

  /**
   * Updates the trigger mode of a media workflow.
   * 
   * @remarks
   * This operation only modifies the trigger mode of a workflow. To modify other information, refer to [Update a media workflow](https://help.aliyun.com/document_detail/44438.html).
   * ## QPS limit
   * The QPS limit per user is 100 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency. For more information, refer to [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaWorkflowTriggerModeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateMediaWorkflowTriggerModeResponse
   */
  async updateMediaWorkflowTriggerModeWithOptions(request: $_model.UpdateMediaWorkflowTriggerModeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateMediaWorkflowTriggerModeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.mediaWorkflowId)) {
      query["MediaWorkflowId"] = request.mediaWorkflowId;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.triggerMode)) {
      query["TriggerMode"] = request.triggerMode;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateMediaWorkflowTriggerMode",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateMediaWorkflowTriggerModeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateMediaWorkflowTriggerModeResponse({}));
  }

  /**
   * Updates the trigger mode of a media workflow.
   * 
   * @remarks
   * This operation only modifies the trigger mode of a workflow. To modify other information, refer to [Update a media workflow](https://help.aliyun.com/document_detail/44438.html).
   * ## QPS limit
   * The QPS limit per user is 100 calls per second. If this limit is exceeded, API calls are throttled, which may affect your services. Call the API at a reasonable frequency. For more information, refer to [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateMediaWorkflowTriggerModeRequest
   * @returns UpdateMediaWorkflowTriggerModeResponse
   */
  async updateMediaWorkflowTriggerMode(request: $_model.UpdateMediaWorkflowTriggerModeRequest): Promise<$_model.UpdateMediaWorkflowTriggerModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateMediaWorkflowTriggerModeWithOptions(request, runtime);
  }

  /**
   * Update an MPS queue.
   * 
   * @remarks
   * - This API allows you to modify the name, status, and notification settings of a specified MPS queue.  
   * - If an MPS queue is paused, any pipeline or individual job (such as automated review or media fingerprint) that uses this paused queue will fail and cannot proceed.
   * <props="china">
   * >Notice: Pausing an MPS queue does not affect jobs already submitted. If an MPS queue is shut down after a job is submitted, any job already queued for processing cannot be canceled and will execute normally, incurring the corresponding fee.
   * ## Queries per second (QPS) limit  
   * The QPS limit for this API is 100 requests per second per user. If this limit is exceeded, API calls will be rate-limited, which may impact your business operations. Please invoke the API appropriately. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdatePipelineRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdatePipelineResponse
   */
  async updatePipelineWithOptions(request: $_model.UpdatePipelineRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdatePipelineResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.extendConfig)) {
      query["ExtendConfig"] = request.extendConfig;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.notifyConfig)) {
      query["NotifyConfig"] = request.notifyConfig;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.pipelineId)) {
      query["PipelineId"] = request.pipelineId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.role)) {
      query["Role"] = request.role;
    }

    if (!$dara.isNull(request.state)) {
      query["State"] = request.state;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdatePipeline",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdatePipelineResponse>(await this.callApi(params, req, runtime), new $_model.UpdatePipelineResponse({}));
  }

  /**
   * Update an MPS queue.
   * 
   * @remarks
   * - This API allows you to modify the name, status, and notification settings of a specified MPS queue.  
   * - If an MPS queue is paused, any pipeline or individual job (such as automated review or media fingerprint) that uses this paused queue will fail and cannot proceed.
   * <props="china">
   * >Notice: Pausing an MPS queue does not affect jobs already submitted. If an MPS queue is shut down after a job is submitted, any job already queued for processing cannot be canceled and will execute normally, incurring the corresponding fee.
   * ## Queries per second (QPS) limit  
   * The QPS limit for this API is 100 requests per second per user. If this limit is exceeded, API calls will be rate-limited, which may impact your business operations. Please invoke the API appropriately. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdatePipelineRequest
   * @returns UpdatePipelineResponse
   */
  async updatePipeline(request: $_model.UpdatePipelineRequest): Promise<$_model.UpdatePipelineResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updatePipelineWithOptions(request, runtime);
  }

  /**
   * Updates the analysis template of a smart tag job.
   * 
   * @remarks
   * The template updated by this operation specifies the analysis algorithm for a smart tag job. You can combine different parameters based on your business requirements.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateSmarttagTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSmarttagTemplateResponse
   */
  async updateSmarttagTemplateWithOptions(request: $_model.UpdateSmarttagTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSmarttagTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.analyseTypes)) {
      query["AnalyseTypes"] = request.analyseTypes;
    }

    if (!$dara.isNull(request.faceCategoryIds)) {
      query["FaceCategoryIds"] = request.faceCategoryIds;
    }

    if (!$dara.isNull(request.faceCustomParamsConfig)) {
      query["FaceCustomParamsConfig"] = request.faceCustomParamsConfig;
    }

    if (!$dara.isNull(request.industry)) {
      query["Industry"] = request.industry;
    }

    if (!$dara.isNull(request.isDefault)) {
      query["IsDefault"] = request.isDefault;
    }

    if (!$dara.isNull(request.keywordConfig)) {
      query["KeywordConfig"] = request.keywordConfig;
    }

    if (!$dara.isNull(request.knowledgeConfig)) {
      query["KnowledgeConfig"] = request.knowledgeConfig;
    }

    if (!$dara.isNull(request.labelType)) {
      query["LabelType"] = request.labelType;
    }

    if (!$dara.isNull(request.labelVersion)) {
      query["LabelVersion"] = request.labelVersion;
    }

    if (!$dara.isNull(request.landmarkGroupIds)) {
      query["LandmarkGroupIds"] = request.landmarkGroupIds;
    }

    if (!$dara.isNull(request.objectGroupIds)) {
      query["ObjectGroupIds"] = request.objectGroupIds;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.scene)) {
      query["Scene"] = request.scene;
    }

    if (!$dara.isNull(request.templateConfig)) {
      query["TemplateConfig"] = request.templateConfig;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    if (!$dara.isNull(request.templateName)) {
      query["TemplateName"] = request.templateName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSmarttagTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSmarttagTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSmarttagTemplateResponse({}));
  }

  /**
   * Updates the analysis template of a smart tag job.
   * 
   * @remarks
   * The template updated by this operation specifies the analysis algorithm for a smart tag job. You can combine different parameters based on your business requirements.
   * ## QPS limit
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable frequency. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateSmarttagTemplateRequest
   * @returns UpdateSmarttagTemplateResponse
   */
  async updateSmarttagTemplate(request: $_model.UpdateSmarttagTemplateRequest): Promise<$_model.UpdateSmarttagTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateSmarttagTemplateWithOptions(request, runtime);
  }

  /**
   * Updates the settings of a custom transcoding template.
   * 
   * @remarks
   * If a job in the Submitted state is configured to use this custom template, the corresponding transcoding template information cannot be updated.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateTemplateResponse
   */
  async updateTemplateWithOptions(request: $_model.UpdateTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.audio)) {
      query["Audio"] = request.audio;
    }

    if (!$dara.isNull(request.container)) {
      query["Container"] = request.container;
    }

    if (!$dara.isNull(request.muxConfig)) {
      query["MuxConfig"] = request.muxConfig;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.templateId)) {
      query["TemplateId"] = request.templateId;
    }

    if (!$dara.isNull(request.transConfig)) {
      query["TransConfig"] = request.transConfig;
    }

    if (!$dara.isNull(request.video)) {
      query["Video"] = request.video;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateTemplateResponse({}));
  }

  /**
   * Updates the settings of a custom transcoding template.
   * 
   * @remarks
   * If a job in the Submitted state is configured to use this custom template, the corresponding transcoding template information cannot be updated.
   * ## QPS limits
   * The QPS limit for a single user is 100 calls per second. If the limit is exceeded, API calls are throttled, which may affect your services. Make API calls at a reasonable rate. For more information, see [QPS limits](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateTemplateRequest
   * @returns UpdateTemplateResponse
   */
  async updateTemplate(request: $_model.UpdateTemplateRequest): Promise<$_model.UpdateTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateTemplateWithOptions(request, runtime);
  }

  /**
   * Updates the name and configurations of the specified watermark template.
   * 
   * @remarks
   *   You can call this operation to update the information about a watermark template based on the ID of the watermark template. For example, you can update the name and configurations of a watermark template.
   * *   A watermark template cannot be updated if it is being used by a job that has been submitted.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateWaterMarkTemplateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateWaterMarkTemplateResponse
   */
  async updateWaterMarkTemplateWithOptions(request: $_model.UpdateWaterMarkTemplateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateWaterMarkTemplateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.config)) {
      query["Config"] = request.config;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ownerAccount)) {
      query["OwnerAccount"] = request.ownerAccount;
    }

    if (!$dara.isNull(request.ownerId)) {
      query["OwnerId"] = request.ownerId;
    }

    if (!$dara.isNull(request.resourceOwnerAccount)) {
      query["ResourceOwnerAccount"] = request.resourceOwnerAccount;
    }

    if (!$dara.isNull(request.resourceOwnerId)) {
      query["ResourceOwnerId"] = request.resourceOwnerId;
    }

    if (!$dara.isNull(request.waterMarkTemplateId)) {
      query["WaterMarkTemplateId"] = request.waterMarkTemplateId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateWaterMarkTemplate",
      version: "2014-06-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateWaterMarkTemplateResponse>(await this.callApi(params, req, runtime), new $_model.UpdateWaterMarkTemplateResponse({}));
  }

  /**
   * Updates the name and configurations of the specified watermark template.
   * 
   * @remarks
   *   You can call this operation to update the information about a watermark template based on the ID of the watermark template. For example, you can update the name and configurations of a watermark template.
   * *   A watermark template cannot be updated if it is being used by a job that has been submitted.
   * ### QPS limit
   * You can call this operation up to 100 times per second per account. Requests that exceed this limit are dropped and you will experience service interruptions. We recommend that you take note of this limit when you call this operation. For more information, see [QPS limit](https://help.aliyun.com/document_detail/342832.html).
   * 
   * @param request - UpdateWaterMarkTemplateRequest
   * @returns UpdateWaterMarkTemplateResponse
   */
  async updateWaterMarkTemplate(request: $_model.UpdateWaterMarkTemplateRequest): Promise<$_model.UpdateWaterMarkTemplateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateWaterMarkTemplateWithOptions(request, runtime);
  }

}
