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
    this._productId = "sgw";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'cn-qingdao': "sgw.cn-shanghai.aliyuncs.com",
      'cn-beijing': "sgw.cn-shanghai.aliyuncs.com",
      'cn-chengdu': "sgw.cn-shanghai.aliyuncs.com",
      'cn-zhangjiakou': "sgw.cn-shanghai.aliyuncs.com",
      'cn-huhehaote': "sgw.cn-shanghai.aliyuncs.com",
      'cn-hangzhou': "sgw.cn-shanghai.aliyuncs.com",
      'cn-shenzhen': "sgw.cn-shanghai.aliyuncs.com",
      'cn-hongkong': "sgw.cn-shanghai.aliyuncs.com",
      'us-east-1': "sgw.us-west-1.aliyuncs.com",
      'cn-guangzhou': "sgw.cn-shanghai.aliyuncs.com",
      'cn-heyuan': "sgw.cn-shanghai.aliyuncs.com",
      'cn-wulanchabu': "sgw.cn-shanghai.aliyuncs.com",
      'cn-shenzhen-finance-1': "sgw.cn-shanghai-finance-1.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("sgw", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * Adds one or more shares to an express synchronization group.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - Make sure that you have created an express synchronization group. If not, you can call CreateExpressSync to create an express synchronization group. The bucket of the synchronization group must be the same as the bucket of the share.
   * - If the share name you specify is empty, the request is ignored.
   * 
   * @param request - AddSharesToExpressSyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns AddSharesToExpressSyncResponse
   */
  async addSharesToExpressSyncWithOptions(request: $_model.AddSharesToExpressSyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.AddSharesToExpressSyncResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expressSyncId)) {
      query["ExpressSyncId"] = request.expressSyncId;
    }

    if (!$dara.isNull(request.gatewayShares)) {
      query["GatewayShares"] = request.gatewayShares;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "AddSharesToExpressSync",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.AddSharesToExpressSyncResponse>(await this.callApi(params, req, runtime), new $_model.AddSharesToExpressSyncResponse({}));
  }

  /**
   * Adds one or more shares to an express synchronization group.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - Make sure that you have created an express synchronization group. If not, you can call CreateExpressSync to create an express synchronization group. The bucket of the synchronization group must be the same as the bucket of the share.
   * - If the share name you specify is empty, the request is ignored.
   * 
   * @param request - AddSharesToExpressSyncRequest
   * @returns AddSharesToExpressSyncResponse
   */
  async addSharesToExpressSync(request: $_model.AddSharesToExpressSyncRequest): Promise<$_model.AddSharesToExpressSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.addSharesToExpressSyncWithOptions(request, runtime);
  }

  /**
   * Creates an express synchronization group.
   * 
   * @remarks
   * ### Operation description
   * When you invoke this operation, take note of the following items:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/mns/product-overview/pricing-1) of Simple Message Queue (formerly MNS) before you invoke this operation. The fees for Simple Message Queue (formerly MNS) consist of topic and queue fees, and are billed on a daily basis. Each express synchronization group is billed as one topic, and each share added to the synchronization group is billed as one queue.<props="intl">- Make sure that you fully understand the billing methods and pricing of Simple Message Queue (formerly MNS) before you invoke this operation. The fees for Simple Message Queue (formerly MNS) consist of topic and queue fees, and are billed on a daily basis. Each express synchronization group is billed as one topic, and each share added to the synchronization group is billed as one queue.
   * - The express synchronization feature relies on Simple Message Queue (formerly MNS). Therefore, using express synchronization incurs fees for the corresponding service.
   * - By using the express synchronization feature, you can add one or more shares connected to the same OSS bucket to a synchronization group. Any changes made to the data in the bucket are synchronized to the local clients of all shares in the synchronization group. This eliminates the need to perform reverse synchronization for each share individually, improving the efficiency and accuracy of data synchronization.
   * - Currently, only standard, enhanced, and compute-optimized instance cloud storage gateways support the express synchronization feature.
   * - Confirm that you have created a file gateway and added a cache. If not, create a file gateway and add a cache.
   * - Confirm that you have created an OSS bucket and configured an NFS or SMB share between the file gateway and the OSS bucket.
   * - You can invoke the DescribeSharesBucketInfoForExpressSync operation to query the information about buckets that can be added to an express synchronization group.
   * - Confirm that you have activated Simple Message Queue (formerly MNS) and completed the authorization.
   * 
   * @param request - CreateExpressSyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateExpressSyncResponse
   */
  async createExpressSyncWithOptions(request: $_model.CreateExpressSyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateExpressSyncResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketPrefix)) {
      query["BucketPrefix"] = request.bucketPrefix;
    }

    if (!$dara.isNull(request.bucketRegion)) {
      query["BucketRegion"] = request.bucketRegion;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateExpressSync",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateExpressSyncResponse>(await this.callApi(params, req, runtime), new $_model.CreateExpressSyncResponse({}));
  }

  /**
   * Creates an express synchronization group.
   * 
   * @remarks
   * ### Operation description
   * When you invoke this operation, take note of the following items:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.alibabacloud.com/help/en/mns/product-overview/pricing-1) of Simple Message Queue (formerly MNS) before you invoke this operation. The fees for Simple Message Queue (formerly MNS) consist of topic and queue fees, and are billed on a daily basis. Each express synchronization group is billed as one topic, and each share added to the synchronization group is billed as one queue.<props="intl">- Make sure that you fully understand the billing methods and pricing of Simple Message Queue (formerly MNS) before you invoke this operation. The fees for Simple Message Queue (formerly MNS) consist of topic and queue fees, and are billed on a daily basis. Each express synchronization group is billed as one topic, and each share added to the synchronization group is billed as one queue.
   * - The express synchronization feature relies on Simple Message Queue (formerly MNS). Therefore, using express synchronization incurs fees for the corresponding service.
   * - By using the express synchronization feature, you can add one or more shares connected to the same OSS bucket to a synchronization group. Any changes made to the data in the bucket are synchronized to the local clients of all shares in the synchronization group. This eliminates the need to perform reverse synchronization for each share individually, improving the efficiency and accuracy of data synchronization.
   * - Currently, only standard, enhanced, and compute-optimized instance cloud storage gateways support the express synchronization feature.
   * - Confirm that you have created a file gateway and added a cache. If not, create a file gateway and add a cache.
   * - Confirm that you have created an OSS bucket and configured an NFS or SMB share between the file gateway and the OSS bucket.
   * - You can invoke the DescribeSharesBucketInfoForExpressSync operation to query the information about buckets that can be added to an express synchronization group.
   * - Confirm that you have activated Simple Message Queue (formerly MNS) and completed the authorization.
   * 
   * @param request - CreateExpressSyncRequest
   * @returns CreateExpressSyncResponse
   */
  async createExpressSync(request: $_model.CreateExpressSyncRequest): Promise<$_model.CreateExpressSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createExpressSyncWithOptions(request, runtime);
  }

  /**
   * Creates a subscription or pay-as-you-go gateway.
   * 
   * @remarks
   * ### Operation description
   * When you invoke this operation, take note of the following items:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway before you invoke this operation.<props="intl">- Make sure that you fully understand the billing methods and pricing of Cloud Storage Gateway before you invoke this operation.
   * - You have registered an Alibaba Cloud account and completed real-name verification.
   * - You have activated Cloud Storage Gateway.
   * - You have an active VPC and vSwitch in the region where you want to create a cloud gateway.
   * - You have an active Elastic Computing Service in the region where you want to create a cloud gateway, and the server belongs to the VPC that you created.
   * - Before you create a gateway, make sure that you have created a gateway cluster. If you have not created a gateway cluster, you can invoke the [CreateStorageBundle](https://help.aliyun.com/document_detail/170260.html) operation to create one.
   * - If the billing method of your gateway is subscription, you must use the purchase URL returned in the response to purchase the gateway after you invoke this operation.
   * 
   * @param request - CreateGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayResponse
   */
  async createGatewayWithOptions(request: $_model.CreateGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.category)) {
      query["Category"] = request.category;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.gatewayClass)) {
      query["GatewayClass"] = request.gatewayClass;
    }

    if (!$dara.isNull(request.location)) {
      query["Location"] = request.location;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.postPaid)) {
      query["PostPaid"] = request.postPaid;
    }

    if (!$dara.isNull(request.publicNetworkBandwidth)) {
      query["PublicNetworkBandwidth"] = request.publicNetworkBandwidth;
    }

    if (!$dara.isNull(request.releaseAfterExpiration)) {
      query["ReleaseAfterExpiration"] = request.releaseAfterExpiration;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.secondaryVSwitchId)) {
      query["SecondaryVSwitchId"] = request.secondaryVSwitchId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.storageBundleId)) {
      query["StorageBundleId"] = request.storageBundleId;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    if (!$dara.isNull(request.untrustedEnvId)) {
      query["UntrustedEnvId"] = request.untrustedEnvId;
    }

    if (!$dara.isNull(request.untrustedEnvInstanceType)) {
      query["UntrustedEnvInstanceType"] = request.untrustedEnvInstanceType;
    }

    if (!$dara.isNull(request.vSwitchId)) {
      query["VSwitchId"] = request.vSwitchId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGateway",
      version: "2018-05-11",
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
   * Creates a subscription or pay-as-you-go gateway.
   * 
   * @remarks
   * ### Operation description
   * When you invoke this operation, take note of the following items:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway before you invoke this operation.<props="intl">- Make sure that you fully understand the billing methods and pricing of Cloud Storage Gateway before you invoke this operation.
   * - You have registered an Alibaba Cloud account and completed real-name verification.
   * - You have activated Cloud Storage Gateway.
   * - You have an active VPC and vSwitch in the region where you want to create a cloud gateway.
   * - You have an active Elastic Computing Service in the region where you want to create a cloud gateway, and the server belongs to the VPC that you created.
   * - Before you create a gateway, make sure that you have created a gateway cluster. If you have not created a gateway cluster, you can invoke the [CreateStorageBundle](https://help.aliyun.com/document_detail/170260.html) operation to create one.
   * - If the billing method of your gateway is subscription, you must use the purchase URL returned in the response to purchase the gateway after you invoke this operation.
   * 
   * @param request - CreateGatewayRequest
   * @returns CreateGatewayResponse
   */
  async createGateway(request: $_model.CreateGatewayRequest): Promise<$_model.CreateGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayWithOptions(request, runtime);
  }

  /**
   * Creates a block volume (iSCSI) under a block gateway.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - A block gateway is created and deployed. If you use the cache mode, the gateway must have an unused cache disk. If you use the write-through mode, a cache disk is not required.
   * - You have an Object Storage Service (OSS) bucket.
   * 
   * @param request - CreateGatewayBlockVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayBlockVolumeResponse
   */
  async createGatewayBlockVolumeWithOptions(request: $_model.CreateGatewayBlockVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayBlockVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cacheMode)) {
      query["CacheMode"] = request.cacheMode;
    }

    if (!$dara.isNull(request.chapEnabled)) {
      query["ChapEnabled"] = request.chapEnabled;
    }

    if (!$dara.isNull(request.chapInPassword)) {
      query["ChapInPassword"] = request.chapInPassword;
    }

    if (!$dara.isNull(request.chapInUser)) {
      query["ChapInUser"] = request.chapInUser;
    }

    if (!$dara.isNull(request.chunkSize)) {
      query["ChunkSize"] = request.chunkSize;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.localFilePath)) {
      query["LocalFilePath"] = request.localFilePath;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.ossBucketName)) {
      query["OssBucketName"] = request.ossBucketName;
    }

    if (!$dara.isNull(request.ossBucketRegionId)) {
      query["OssBucketRegionId"] = request.ossBucketRegionId;
    }

    if (!$dara.isNull(request.ossBucketSsl)) {
      query["OssBucketSsl"] = request.ossBucketSsl;
    }

    if (!$dara.isNull(request.ossEndpoint)) {
      query["OssEndpoint"] = request.ossEndpoint;
    }

    if (!$dara.isNull(request.recovery)) {
      query["Recovery"] = request.recovery;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    if (!$dara.isNull(request.volumeProtocol)) {
      query["VolumeProtocol"] = request.volumeProtocol;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayBlockVolume",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayBlockVolumeResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayBlockVolumeResponse({}));
  }

  /**
   * Creates a block volume (iSCSI) under a block gateway.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - A block gateway is created and deployed. If you use the cache mode, the gateway must have an unused cache disk. If you use the write-through mode, a cache disk is not required.
   * - You have an Object Storage Service (OSS) bucket.
   * 
   * @param request - CreateGatewayBlockVolumeRequest
   * @returns CreateGatewayBlockVolumeResponse
   */
  async createGatewayBlockVolume(request: $_model.CreateGatewayBlockVolumeRequest): Promise<$_model.CreateGatewayBlockVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayBlockVolumeWithOptions(request, runtime);
  }

  /**
   * Creates a cache disk for a gateway.
   * 
   * @remarks
   * ### Operation description
   * When you call this operation, note the following items:
   * - This operation is valid only for online gateways.
   * - If the gateway uses the subscription billing method, this operation returns a buyURL. The cache disk is automatically created after you complete the payment.
   * - If the gateway uses the pay-as-you-go billing method, this operation returns the ID of the task that creates the cache disk.
   * 
   * @param request - CreateGatewayCacheDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayCacheDiskResponse
   */
  async createGatewayCacheDiskWithOptions(request: $_model.CreateGatewayCacheDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayCacheDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cacheDiskCategory)) {
      query["CacheDiskCategory"] = request.cacheDiskCategory;
    }

    if (!$dara.isNull(request.cacheDiskSizeInGB)) {
      query["CacheDiskSizeInGB"] = request.cacheDiskSizeInGB;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.performanceLevel)) {
      query["PerformanceLevel"] = request.performanceLevel;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayCacheDisk",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayCacheDiskResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayCacheDiskResponse({}));
  }

  /**
   * Creates a cache disk for a gateway.
   * 
   * @remarks
   * ### Operation description
   * When you call this operation, note the following items:
   * - This operation is valid only for online gateways.
   * - If the gateway uses the subscription billing method, this operation returns a buyURL. The cache disk is automatically created after you complete the payment.
   * - If the gateway uses the pay-as-you-go billing method, this operation returns the ID of the task that creates the cache disk.
   * 
   * @param request - CreateGatewayCacheDiskRequest
   * @returns CreateGatewayCacheDiskResponse
   */
  async createGatewayCacheDisk(request: $_model.CreateGatewayCacheDiskRequest): Promise<$_model.CreateGatewayCacheDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayCacheDiskWithOptions(request, runtime);
  }

  /**
   * Creates a file share on a file gateway.
   * 
   * @remarks
   * When you call this operation, take note of the following items:
   * - A file gateway is deployed and has an unused cache disk.
   * - You have an Object Storage Service (OSS) bucket.
   * 
   * @param tmpReq - CreateGatewayFileShareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayFileShareResponse
   */
  async createGatewayFileShareWithOptions(tmpReq: $_model.CreateGatewayFileShareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayFileShareResponse> {
    tmpReq.validate();
    let request = new $_model.CreateGatewayFileShareShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.bucketInfos)) {
      request.bucketInfosShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.bucketInfos, "BucketInfos", "json");
    }

    let query = { };
    if (!$dara.isNull(request.accessBasedEnumeration)) {
      query["AccessBasedEnumeration"] = request.accessBasedEnumeration;
    }

    if (!$dara.isNull(request.backendLimit)) {
      query["BackendLimit"] = request.backendLimit;
    }

    if (!$dara.isNull(request.bindIPAddr)) {
      query["BindIPAddr"] = request.bindIPAddr;
    }

    if (!$dara.isNull(request.browsable)) {
      query["Browsable"] = request.browsable;
    }

    if (!$dara.isNull(request.bucketInfosShrink)) {
      query["BucketInfos"] = request.bucketInfosShrink;
    }

    if (!$dara.isNull(request.bucketStub)) {
      query["BucketStub"] = request.bucketStub;
    }

    if (!$dara.isNull(request.bypassCacheRead)) {
      query["BypassCacheRead"] = request.bypassCacheRead;
    }

    if (!$dara.isNull(request.cacheMode)) {
      query["CacheMode"] = request.cacheMode;
    }

    if (!$dara.isNull(request.clientSideCmk)) {
      query["ClientSideCmk"] = request.clientSideCmk;
    }

    if (!$dara.isNull(request.clientSideEncryption)) {
      query["ClientSideEncryption"] = request.clientSideEncryption;
    }

    if (!$dara.isNull(request.directIO)) {
      query["DirectIO"] = request.directIO;
    }

    if (!$dara.isNull(request.downloadLimit)) {
      query["DownloadLimit"] = request.downloadLimit;
    }

    if (!$dara.isNull(request.fastReclaim)) {
      query["FastReclaim"] = request.fastReclaim;
    }

    if (!$dara.isNull(request.frontendLimit)) {
      query["FrontendLimit"] = request.frontendLimit;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.ignoreDelete)) {
      query["IgnoreDelete"] = request.ignoreDelete;
    }

    if (!$dara.isNull(request.inPlace)) {
      query["InPlace"] = request.inPlace;
    }

    if (!$dara.isNull(request.kmsRotatePeriod)) {
      query["KmsRotatePeriod"] = request.kmsRotatePeriod;
    }

    if (!$dara.isNull(request.lagPeriod)) {
      query["LagPeriod"] = request.lagPeriod;
    }

    if (!$dara.isNull(request.localFilePath)) {
      query["LocalFilePath"] = request.localFilePath;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.nfsV4Optimization)) {
      query["NfsV4Optimization"] = request.nfsV4Optimization;
    }

    if (!$dara.isNull(request.ossBucketName)) {
      query["OssBucketName"] = request.ossBucketName;
    }

    if (!$dara.isNull(request.ossBucketRegionId)) {
      query["OssBucketRegionId"] = request.ossBucketRegionId;
    }

    if (!$dara.isNull(request.ossBucketSsl)) {
      query["OssBucketSsl"] = request.ossBucketSsl;
    }

    if (!$dara.isNull(request.ossEndpoint)) {
      query["OssEndpoint"] = request.ossEndpoint;
    }

    if (!$dara.isNull(request.partialSyncPaths)) {
      query["PartialSyncPaths"] = request.partialSyncPaths;
    }

    if (!$dara.isNull(request.pathPrefix)) {
      query["PathPrefix"] = request.pathPrefix;
    }

    if (!$dara.isNull(request.pollingInterval)) {
      query["PollingInterval"] = request.pollingInterval;
    }

    if (!$dara.isNull(request.readOnlyClientList)) {
      query["ReadOnlyClientList"] = request.readOnlyClientList;
    }

    if (!$dara.isNull(request.readOnlyUserList)) {
      query["ReadOnlyUserList"] = request.readOnlyUserList;
    }

    if (!$dara.isNull(request.readWriteClientList)) {
      query["ReadWriteClientList"] = request.readWriteClientList;
    }

    if (!$dara.isNull(request.readWriteUserList)) {
      query["ReadWriteUserList"] = request.readWriteUserList;
    }

    if (!$dara.isNull(request.remoteSync)) {
      query["RemoteSync"] = request.remoteSync;
    }

    if (!$dara.isNull(request.remoteSyncDownload)) {
      query["RemoteSyncDownload"] = request.remoteSyncDownload;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverSideAlgorithm)) {
      query["ServerSideAlgorithm"] = request.serverSideAlgorithm;
    }

    if (!$dara.isNull(request.serverSideCmk)) {
      query["ServerSideCmk"] = request.serverSideCmk;
    }

    if (!$dara.isNull(request.serverSideEncryption)) {
      query["ServerSideEncryption"] = request.serverSideEncryption;
    }

    if (!$dara.isNull(request.shareProtocol)) {
      query["ShareProtocol"] = request.shareProtocol;
    }

    if (!$dara.isNull(request.squash)) {
      query["Squash"] = request.squash;
    }

    if (!$dara.isNull(request.supportArchive)) {
      query["SupportArchive"] = request.supportArchive;
    }

    if (!$dara.isNull(request.transferAcceleration)) {
      query["TransferAcceleration"] = request.transferAcceleration;
    }

    if (!$dara.isNull(request.windowsAcl)) {
      query["WindowsAcl"] = request.windowsAcl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayFileShare",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayFileShareResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayFileShareResponse({}));
  }

  /**
   * Creates a file share on a file gateway.
   * 
   * @remarks
   * When you call this operation, take note of the following items:
   * - A file gateway is deployed and has an unused cache disk.
   * - You have an Object Storage Service (OSS) bucket.
   * 
   * @param request - CreateGatewayFileShareRequest
   * @returns CreateGatewayFileShareResponse
   */
  async createGatewayFileShare(request: $_model.CreateGatewayFileShareRequest): Promise<$_model.CreateGatewayFileShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayFileShareWithOptions(request, runtime);
  }

  /**
   * Creates gateway log monitoring.
   * 
   * @param request - CreateGatewayLoggingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewayLoggingResponse
   */
  async createGatewayLoggingWithOptions(request: $_model.CreateGatewayLoggingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewayLoggingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.slsLogstore)) {
      query["SlsLogstore"] = request.slsLogstore;
    }

    if (!$dara.isNull(request.slsProject)) {
      query["SlsProject"] = request.slsProject;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewayLogging",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewayLoggingResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewayLoggingResponse({}));
  }

  /**
   * Creates gateway log monitoring.
   * 
   * @param request - CreateGatewayLoggingRequest
   * @returns CreateGatewayLoggingResponse
   */
  async createGatewayLogging(request: $_model.CreateGatewayLoggingRequest): Promise<$_model.CreateGatewayLoggingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewayLoggingWithOptions(request, runtime);
  }

  /**
   * Adds an SMB user to a file gateway.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - If your Cloud Storage Gateway is connected to an AD server, this operation fails. In this case, you can create an SMB user on the AD server.
   * 
   * @param request - CreateGatewaySMBUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateGatewaySMBUserResponse
   */
  async createGatewaySMBUserWithOptions(request: $_model.CreateGatewaySMBUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateGatewaySMBUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateGatewaySMBUser",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateGatewaySMBUserResponse>(await this.callApi(params, req, runtime), new $_model.CreateGatewaySMBUserResponse({}));
  }

  /**
   * Adds an SMB user to a file gateway.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - If your Cloud Storage Gateway is connected to an AD server, this operation fails. In this case, you can create an SMB user on the AD server.
   * 
   * @param request - CreateGatewaySMBUserRequest
   * @returns CreateGatewaySMBUserResponse
   */
  async createGatewaySMBUser(request: $_model.CreateGatewaySMBUserRequest): Promise<$_model.CreateGatewaySMBUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createGatewaySMBUserWithOptions(request, runtime);
  }

  /**
   * Creates a gateway cluster.
   * 
   * @param request - CreateStorageBundleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateStorageBundleResponse
   */
  async createStorageBundleWithOptions(request: $_model.CreateStorageBundleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CreateStorageBundleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backendBucketRegionId)) {
      query["BackendBucketRegionId"] = request.backendBucketRegionId;
    }

    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateStorageBundle",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateStorageBundleResponse>(await this.callApi(params, req, runtime), new $_model.CreateStorageBundleResponse({}));
  }

  /**
   * Creates a gateway cluster.
   * 
   * @param request - CreateStorageBundleRequest
   * @returns CreateStorageBundleResponse
   */
  async createStorageBundle(request: $_model.CreateStorageBundleRequest): Promise<$_model.CreateStorageBundleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.createStorageBundleWithOptions(request, runtime);
  }

  /**
   * Deletes a specified express synchronization group.
   * 
   * @param request - DeleteExpressSyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteExpressSyncResponse
   */
  async deleteExpressSyncWithOptions(request: $_model.DeleteExpressSyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteExpressSyncResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expressSyncId)) {
      query["ExpressSyncId"] = request.expressSyncId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteExpressSync",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteExpressSyncResponse>(await this.callApi(params, req, runtime), new $_model.DeleteExpressSyncResponse({}));
  }

  /**
   * Deletes a specified express synchronization group.
   * 
   * @param request - DeleteExpressSyncRequest
   * @returns DeleteExpressSyncResponse
   */
  async deleteExpressSync(request: $_model.DeleteExpressSyncRequest): Promise<$_model.DeleteExpressSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteExpressSyncWithOptions(request, runtime);
  }

  /**
   * Deletes a pay-as-you-go gateway from its associated cluster.
   * 
   * @remarks
   * ### Operation description
   * Take note of the following when you invoke this operation:
   * - You can delete only pay-as-you-go gateways.
   * - You can delete only gateways that are in the initialization (Initialized), Activated, Running, Unknown, Failed, or Stopped state.
   * - If you have deleted the instance in the Cloud Storage Gateway console but the instance is still displayed in the Resource Management console, this may be caused by cached information or synchronization delays. Wait a moment for the system to automatically update the status. If the status is not updated after a long time, try refreshing the page or wait for automatic synchronization.
   * >Warning: Deleting a gateway causes a break in your business and data synchronization. Proceed with caution.
   * 
   * @param request - DeleteGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayResponse
   */
  async deleteGatewayWithOptions(request: $_model.DeleteGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.reasonDetail)) {
      query["ReasonDetail"] = request.reasonDetail;
    }

    if (!$dara.isNull(request.reasonType)) {
      query["ReasonType"] = request.reasonType;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGateway",
      version: "2018-05-11",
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
   * Deletes a pay-as-you-go gateway from its associated cluster.
   * 
   * @remarks
   * ### Operation description
   * Take note of the following when you invoke this operation:
   * - You can delete only pay-as-you-go gateways.
   * - You can delete only gateways that are in the initialization (Initialized), Activated, Running, Unknown, Failed, or Stopped state.
   * - If you have deleted the instance in the Cloud Storage Gateway console but the instance is still displayed in the Resource Management console, this may be caused by cached information or synchronization delays. Wait a moment for the system to automatically update the status. If the status is not updated after a long time, try refreshing the page or wait for automatic synchronization.
   * >Warning: Deleting a gateway causes a break in your business and data synchronization. Proceed with caution.
   * 
   * @param request - DeleteGatewayRequest
   * @returns DeleteGatewayResponse
   */
  async deleteGateway(request: $_model.DeleteGatewayRequest): Promise<$_model.DeleteGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayWithOptions(request, runtime);
  }

  /**
   * Deletes a specified block volume of a block gateway.
   * 
   * @param request - DeleteGatewayBlockVolumesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayBlockVolumesResponse
   */
  async deleteGatewayBlockVolumesWithOptions(request: $_model.DeleteGatewayBlockVolumesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayBlockVolumesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.isSourceDeletion)) {
      query["IsSourceDeletion"] = request.isSourceDeletion;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayBlockVolumes",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayBlockVolumesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayBlockVolumesResponse({}));
  }

  /**
   * Deletes a specified block volume of a block gateway.
   * 
   * @param request - DeleteGatewayBlockVolumesRequest
   * @returns DeleteGatewayBlockVolumesResponse
   */
  async deleteGatewayBlockVolumes(request: $_model.DeleteGatewayBlockVolumesRequest): Promise<$_model.DeleteGatewayBlockVolumesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayBlockVolumesWithOptions(request, runtime);
  }

  /**
   * Deletes a cache disk from a file gateway.
   * 
   * @remarks
   * When you call this operation, take note of the following items:
   * - This operation is valid only for online gateways.
   * - You can delete only pay-as-you-go cache disks.
   * 
   * @param request - DeleteGatewayCacheDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayCacheDiskResponse
   */
  async deleteGatewayCacheDiskWithOptions(request: $_model.DeleteGatewayCacheDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayCacheDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.cacheId)) {
      query["CacheId"] = request.cacheId;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.localFilePath)) {
      query["LocalFilePath"] = request.localFilePath;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayCacheDisk",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayCacheDiskResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayCacheDiskResponse({}));
  }

  /**
   * Deletes a cache disk from a file gateway.
   * 
   * @remarks
   * When you call this operation, take note of the following items:
   * - This operation is valid only for online gateways.
   * - You can delete only pay-as-you-go cache disks.
   * 
   * @param request - DeleteGatewayCacheDiskRequest
   * @returns DeleteGatewayCacheDiskResponse
   */
  async deleteGatewayCacheDisk(request: $_model.DeleteGatewayCacheDiskRequest): Promise<$_model.DeleteGatewayCacheDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayCacheDiskWithOptions(request, runtime);
  }

  /**
   * Deletes one or more file shares from a file gateway.
   * 
   * @remarks
   * ### Description
   * >Warning: 
   * - Deleting a file share interrupts services and data synchronization. Use this operation with caution.
   * - Before you delete a Network File System (NFS) share, unmount it from the client. If you delete the share or the gateway before you unmount it, the mount target cannot be unmounted. Subsequent operations on the mount directory will freeze or become unresponsive.
   * - Deleting a file share does not stop billing for the gateway. If you no longer need the gateway, call the [DeleteGateway](https://help.aliyun.com/zh/csg/developer-reference/api-sgw-2018-05-11-deletegateway?spm=a2c4g.11186623.help-menu-53923.d_5_1_3_1_3.15947491Vl7Ja9\\&scm=20140722.H_2874297._.OR_help-T_cn~zh-V_1) operation to delete the gateway and avoid further charges.
   * 
   * @param request - DeleteGatewayFileSharesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayFileSharesResponse
   */
  async deleteGatewayFileSharesWithOptions(request: $_model.DeleteGatewayFileSharesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayFileSharesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.force)) {
      query["Force"] = request.force;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayFileShares",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayFileSharesResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayFileSharesResponse({}));
  }

  /**
   * Deletes one or more file shares from a file gateway.
   * 
   * @remarks
   * ### Description
   * >Warning: 
   * - Deleting a file share interrupts services and data synchronization. Use this operation with caution.
   * - Before you delete a Network File System (NFS) share, unmount it from the client. If you delete the share or the gateway before you unmount it, the mount target cannot be unmounted. Subsequent operations on the mount directory will freeze or become unresponsive.
   * - Deleting a file share does not stop billing for the gateway. If you no longer need the gateway, call the [DeleteGateway](https://help.aliyun.com/zh/csg/developer-reference/api-sgw-2018-05-11-deletegateway?spm=a2c4g.11186623.help-menu-53923.d_5_1_3_1_3.15947491Vl7Ja9\\&scm=20140722.H_2874297._.OR_help-T_cn~zh-V_1) operation to delete the gateway and avoid further charges.
   * 
   * @param request - DeleteGatewayFileSharesRequest
   * @returns DeleteGatewayFileSharesResponse
   */
  async deleteGatewayFileShares(request: $_model.DeleteGatewayFileSharesRequest): Promise<$_model.DeleteGatewayFileSharesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayFileSharesWithOptions(request, runtime);
  }

  /**
   * Deletes gateway log monitoring.
   * 
   * @remarks
   * ### Operation description
   * Take note of the following items when you call this operation:
   * - If you no longer need the log monitoring feature, you can call this operation to delete the specified log monitoring.
   * - Make sure that you have created a Cloud Storage Gateway and created gateway log monitoring.
   *  - You can delete gateway log monitoring only when its status is Enabled or Disabled.
   *  <props="china">- You can call the [DescribeGatewayLogging](https://www.alibabacloud.com/help/en/csg/developer-reference/api-describegatewaylogging) operation to query the status of gateway log monitoring.<props="intl">- You can call the [DescribeGatewayLogging](https://www.alibabacloud.com/help/zh/csg/developer-reference/api-describegatewaylogging?spm=a2c63.p38356.0.0.19107582L1BU5t) operation to query the status of gateway log monitoring.
   * 
   * @param request - DeleteGatewayLoggingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewayLoggingResponse
   */
  async deleteGatewayLoggingWithOptions(request: $_model.DeleteGatewayLoggingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewayLoggingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewayLogging",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewayLoggingResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewayLoggingResponse({}));
  }

  /**
   * Deletes gateway log monitoring.
   * 
   * @remarks
   * ### Operation description
   * Take note of the following items when you call this operation:
   * - If you no longer need the log monitoring feature, you can call this operation to delete the specified log monitoring.
   * - Make sure that you have created a Cloud Storage Gateway and created gateway log monitoring.
   *  - You can delete gateway log monitoring only when its status is Enabled or Disabled.
   *  <props="china">- You can call the [DescribeGatewayLogging](https://www.alibabacloud.com/help/en/csg/developer-reference/api-describegatewaylogging) operation to query the status of gateway log monitoring.<props="intl">- You can call the [DescribeGatewayLogging](https://www.alibabacloud.com/help/zh/csg/developer-reference/api-describegatewaylogging?spm=a2c63.p38356.0.0.19107582L1BU5t) operation to query the status of gateway log monitoring.
   * 
   * @param request - DeleteGatewayLoggingRequest
   * @returns DeleteGatewayLoggingResponse
   */
  async deleteGatewayLogging(request: $_model.DeleteGatewayLoggingRequest): Promise<$_model.DeleteGatewayLoggingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewayLoggingWithOptions(request, runtime);
  }

  /**
   * Deletes a specified SMB user from a file gateway.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - Make sure that you have created a Cloud Storage Gateway. If you have not created one, you can call the CreateGateway operation to create a Cloud Storage Gateway.
   *  
   * - If your Cloud Storage Gateway is connected to an AD server, this operation will fail. In this case, you can delete the SMB user on the AD server.
   * 
   * @param request - DeleteGatewaySMBUserRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteGatewaySMBUserResponse
   */
  async deleteGatewaySMBUserWithOptions(request: $_model.DeleteGatewaySMBUserRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteGatewaySMBUserResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteGatewaySMBUser",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteGatewaySMBUserResponse>(await this.callApi(params, req, runtime), new $_model.DeleteGatewaySMBUserResponse({}));
  }

  /**
   * Deletes a specified SMB user from a file gateway.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - Make sure that you have created a Cloud Storage Gateway. If you have not created one, you can call the CreateGateway operation to create a Cloud Storage Gateway.
   *  
   * - If your Cloud Storage Gateway is connected to an AD server, this operation will fail. In this case, you can delete the SMB user on the AD server.
   * 
   * @param request - DeleteGatewaySMBUserRequest
   * @returns DeleteGatewaySMBUserResponse
   */
  async deleteGatewaySMBUser(request: $_model.DeleteGatewaySMBUserRequest): Promise<$_model.DeleteGatewaySMBUserResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteGatewaySMBUserWithOptions(request, runtime);
  }

  /**
   * Deletes a specified gateway cluster. If the gateway cluster contains online or offline cloud storage gateways, delete all gateways before deleting the gateway cluster.
   * 
   * @param request - DeleteStorageBundleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteStorageBundleResponse
   */
  async deleteStorageBundleWithOptions(request: $_model.DeleteStorageBundleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteStorageBundleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.storageBundleId)) {
      query["StorageBundleId"] = request.storageBundleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteStorageBundle",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteStorageBundleResponse>(await this.callApi(params, req, runtime), new $_model.DeleteStorageBundleResponse({}));
  }

  /**
   * Deletes a specified gateway cluster. If the gateway cluster contains online or offline cloud storage gateways, delete all gateways before deleting the gateway cluster.
   * 
   * @param request - DeleteStorageBundleRequest
   * @returns DeleteStorageBundleResponse
   */
  async deleteStorageBundle(request: $_model.DeleteStorageBundleRequest): Promise<$_model.DeleteStorageBundleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deleteStorageBundleWithOptions(request, runtime);
  }

  /**
   * You can call the DeployGateway operation to deploy a pay-as-you-go gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - This operation supports only pay-as-you-go cloud-based file gateways.
   * - You can deploy only cloud-based file gateways that are in the Initialized status.
   * - After the gateway is deployed, you can call the DescribeGateway operation to query the status of the gateway. The gateway is successfully deployed if its status is Running.
   * 
   * @param request - DeployGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeployGatewayResponse
   */
  async deployGatewayWithOptions(request: $_model.DeployGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DeployGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayClass)) {
      query["GatewayClass"] = request.gatewayClass;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DeployGateway",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeployGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DeployGatewayResponse({}));
  }

  /**
   * You can call the DeployGateway operation to deploy a pay-as-you-go gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - This operation supports only pay-as-you-go cloud-based file gateways.
   * - You can deploy only cloud-based file gateways that are in the Initialized status.
   * - After the gateway is deployed, you can call the DescribeGateway operation to query the status of the gateway. The gateway is successfully deployed if its status is Running.
   * 
   * @param request - DeployGatewayRequest
   * @returns DeployGatewayResponse
   */
  async deployGateway(request: $_model.DeployGatewayRequest): Promise<$_model.DeployGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.deployGatewayWithOptions(request, runtime);
  }

  /**
   * Queries the account configuration information.
   * 
   * @param request - DescribeAccountConfigRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeAccountConfigResponse
   */
  async describeAccountConfigWithOptions(request: $_model.DescribeAccountConfigRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeAccountConfigResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeAccountConfig",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeAccountConfigResponse>(await this.callApi(params, req, runtime), new $_model.DescribeAccountConfigResponse({}));
  }

  /**
   * Queries the account configuration information.
   * 
   * @param request - DescribeAccountConfigRequest
   * @returns DescribeAccountConfigResponse
   */
  async describeAccountConfig(request: $_model.DescribeAccountConfigRequest): Promise<$_model.DescribeAccountConfigResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeAccountConfigWithOptions(request, runtime);
  }

  /**
   * Queries for shares that are associated with an express synchronization group or can be added to the group. The returned information includes details such as the gateway name, cluster ID, and share name.
   * 
   * @param request - DescribeExpressSyncSharesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExpressSyncSharesResponse
   */
  async describeExpressSyncSharesWithOptions(request: $_model.DescribeExpressSyncSharesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExpressSyncSharesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expressSyncIds)) {
      query["ExpressSyncIds"] = request.expressSyncIds;
    }

    if (!$dara.isNull(request.isExternal)) {
      query["IsExternal"] = request.isExternal;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExpressSyncShares",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExpressSyncSharesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExpressSyncSharesResponse({}));
  }

  /**
   * Queries for shares that are associated with an express synchronization group or can be added to the group. The returned information includes details such as the gateway name, cluster ID, and share name.
   * 
   * @param request - DescribeExpressSyncSharesRequest
   * @returns DescribeExpressSyncSharesResponse
   */
  async describeExpressSyncShares(request: $_model.DescribeExpressSyncSharesRequest): Promise<$_model.DescribeExpressSyncSharesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExpressSyncSharesWithOptions(request, runtime);
  }

  /**
   * Queries the details of express synchronization groups, including the express synchronization group name, express synchronization group ID, and bucket name.
   * 
   * @param request - DescribeExpressSyncsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeExpressSyncsResponse
   */
  async describeExpressSyncsWithOptions(request: $_model.DescribeExpressSyncsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeExpressSyncsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.bucketName)) {
      query["BucketName"] = request.bucketName;
    }

    if (!$dara.isNull(request.bucketPrefix)) {
      query["BucketPrefix"] = request.bucketPrefix;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeExpressSyncs",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeExpressSyncsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeExpressSyncsResponse({}));
  }

  /**
   * Queries the details of express synchronization groups, including the express synchronization group name, express synchronization group ID, and bucket name.
   * 
   * @param request - DescribeExpressSyncsRequest
   * @returns DescribeExpressSyncsResponse
   */
  async describeExpressSyncs(request: $_model.DescribeExpressSyncsRequest): Promise<$_model.DescribeExpressSyncsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeExpressSyncsWithOptions(request, runtime);
  }

  /**
   * Queries the basic information of a specified gateway, including details such as the gateway status and type.
   * 
   * @remarks
   * ### Operation description
   * Take note of the following items when you call this operation:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway before calling this operation.
   * <props="intl">- Make sure that you fully understand the billing methods and pricing of Cloud Storage Gateway before calling this operation.
   * - If you need to purchase a gateway, you can use the purchase URL or renewal URL returned by this operation to purchase or renew the gateway.
   * 
   * @param request - DescribeGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayResponse
   */
  async describeGatewayWithOptions(request: $_model.DescribeGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGateway",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayResponse({}));
  }

  /**
   * Queries the basic information of a specified gateway, including details such as the gateway status and type.
   * 
   * @remarks
   * ### Operation description
   * Take note of the following items when you call this operation:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway before calling this operation.
   * <props="intl">- Make sure that you fully understand the billing methods and pricing of Cloud Storage Gateway before calling this operation.
   * - If you need to purchase a gateway, you can use the purchase URL or renewal URL returned by this operation to purchase or renew the gateway.
   * 
   * @param request - DescribeGatewayRequest
   * @returns DescribeGatewayResponse
   */
  async describeGateway(request: $_model.DescribeGatewayRequest): Promise<$_model.DescribeGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayWithOptions(request, runtime);
  }

  /**
   * Retrieves the AD server information configured on the gateway.
   * 
   * @param request - DescribeGatewayADInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayADInfoResponse
   */
  async describeGatewayADInfoWithOptions(request: $_model.DescribeGatewayADInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayADInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayADInfo",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayADInfoResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayADInfoResponse({}));
  }

  /**
   * Retrieves the AD server information configured on the gateway.
   * 
   * @param request - DescribeGatewayADInfoRequest
   * @returns DescribeGatewayADInfoResponse
   */
  async describeGatewayADInfo(request: $_model.DescribeGatewayADInfoRequest): Promise<$_model.DescribeGatewayADInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayADInfoWithOptions(request, runtime);
  }

  /**
   * Queries details about iSCSI gateway volumes, such as operation status, data transfer, address, capacity, port, CHAP, OSS Bucket SSL, LUN ID, and volume status.
   * 
   * @remarks
   * **
   * 
   * @param request - DescribeGatewayBlockVolumesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayBlockVolumesResponse
   */
  async describeGatewayBlockVolumesWithOptions(request: $_model.DescribeGatewayBlockVolumesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayBlockVolumesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.refresh)) {
      query["Refresh"] = request.refresh;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayBlockVolumes",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayBlockVolumesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayBlockVolumesResponse({}));
  }

  /**
   * Queries details about iSCSI gateway volumes, such as operation status, data transfer, address, capacity, port, CHAP, OSS Bucket SSL, LUN ID, and volume status.
   * 
   * @remarks
   * **
   * 
   * @param request - DescribeGatewayBlockVolumesRequest
   * @returns DescribeGatewayBlockVolumesResponse
   */
  async describeGatewayBlockVolumes(request: $_model.DescribeGatewayBlockVolumesRequest): Promise<$_model.DescribeGatewayBlockVolumesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayBlockVolumesWithOptions(request, runtime);
  }

  /**
   * Queries information about cache disks, such as size and type.
   * 
   * @remarks
   * ### Description
   * Before you call this operation, note the following:
   * <props="china">
   * - Make sure that you understand the billing methods and [prices](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5\\&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway.
   * <props="intl">
   * - Make sure that you understand the billing methods and prices of Cloud Storage Gateway.
   * - You can use the renewal link that is returned by this operation to renew your gateway.
   * 
   * @param request - DescribeGatewayCachesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayCachesResponse
   */
  async describeGatewayCachesWithOptions(request: $_model.DescribeGatewayCachesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayCachesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayCaches",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayCachesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayCachesResponse({}));
  }

  /**
   * Queries information about cache disks, such as size and type.
   * 
   * @remarks
   * ### Description
   * Before you call this operation, note the following:
   * <props="china">
   * - Make sure that you understand the billing methods and [prices](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5\\&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway.
   * <props="intl">
   * - Make sure that you understand the billing methods and prices of Cloud Storage Gateway.
   * - You can use the renewal link that is returned by this operation to renew your gateway.
   * 
   * @param request - DescribeGatewayCachesRequest
   * @returns DescribeGatewayCachesResponse
   */
  async describeGatewayCaches(request: $_model.DescribeGatewayCachesRequest): Promise<$_model.DescribeGatewayCachesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayCachesWithOptions(request, runtime);
  }

  /**
   * Queries the available gateway categories.
   * 
   * @param request - DescribeGatewayCategoriesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayCategoriesResponse
   */
  async describeGatewayCategoriesWithOptions(request: $_model.DescribeGatewayCategoriesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayCategoriesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayLocation)) {
      query["GatewayLocation"] = request.gatewayLocation;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayCategories",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayCategoriesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayCategoriesResponse({}));
  }

  /**
   * Queries the available gateway categories.
   * 
   * @param request - DescribeGatewayCategoriesRequest
   * @returns DescribeGatewayCategoriesResponse
   */
  async describeGatewayCategories(request: $_model.DescribeGatewayCategoriesRequest): Promise<$_model.DescribeGatewayCategoriesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayCategoriesWithOptions(request, runtime);
  }

  /**
   * Queries available gateway editions.
   * 
   * @param request - DescribeGatewayClassesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayClassesResponse
   */
  async describeGatewayClassesWithOptions(request: $_model.DescribeGatewayClassesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayClassesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayClasses",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayClassesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayClassesResponse({}));
  }

  /**
   * Queries available gateway editions.
   * 
   * @param request - DescribeGatewayClassesRequest
   * @returns DescribeGatewayClassesResponse
   */
  async describeGatewayClasses(request: $_model.DescribeGatewayClassesRequest): Promise<$_model.DescribeGatewayClassesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayClassesWithOptions(request, runtime);
  }

  /**
   * You can call the DescribeGatewayDNS operation to query the DNS servers that are configured on a gateway.
   * 
   * @param request - DescribeGatewayDNSRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayDNSResponse
   */
  async describeGatewayDNSWithOptions(request: $_model.DescribeGatewayDNSRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayDNSResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayDNS",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayDNSResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayDNSResponse({}));
  }

  /**
   * You can call the DescribeGatewayDNS operation to query the DNS servers that are configured on a gateway.
   * 
   * @param request - DescribeGatewayDNSRequest
   * @returns DescribeGatewayDNSResponse
   */
  async describeGatewayDNS(request: $_model.DescribeGatewayDNSRequest): Promise<$_model.DescribeGatewayDNSResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayDNSWithOptions(request, runtime);
  }

  /**
   * Retrieves the configuration information of file shares on a file gateway.
   * 
   * @param request - DescribeGatewayFileSharesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayFileSharesResponse
   */
  async describeGatewayFileSharesWithOptions(request: $_model.DescribeGatewayFileSharesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayFileSharesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.refresh)) {
      query["Refresh"] = request.refresh;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayFileShares",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayFileSharesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayFileSharesResponse({}));
  }

  /**
   * Retrieves the configuration information of file shares on a file gateway.
   * 
   * @param request - DescribeGatewayFileSharesRequest
   * @returns DescribeGatewayFileSharesResponse
   */
  async describeGatewayFileShares(request: $_model.DescribeGatewayFileSharesRequest): Promise<$_model.DescribeGatewayFileSharesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayFileSharesWithOptions(request, runtime);
  }

  /**
   * Queries the status of a single file in a file gateway\\"s file share.
   * 
   * @param request - DescribeGatewayFileStatusRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayFileStatusResponse
   */
  async describeGatewayFileStatusWithOptions(request: $_model.DescribeGatewayFileStatusRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayFileStatusResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.filePath)) {
      query["FilePath"] = request.filePath;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayFileStatus",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayFileStatusResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayFileStatusResponse({}));
  }

  /**
   * Queries the status of a single file in a file gateway\\"s file share.
   * 
   * @param request - DescribeGatewayFileStatusRequest
   * @returns DescribeGatewayFileStatusResponse
   */
  async describeGatewayFileStatus(request: $_model.DescribeGatewayFileStatusRequest): Promise<$_model.DescribeGatewayFileStatusResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayFileStatusWithOptions(request, runtime);
  }

  /**
   * Queries information about on-premises gateway images, including the names and descriptions of the images.
   * 
   * @param request - DescribeGatewayImagesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayImagesResponse
   */
  async describeGatewayImagesWithOptions(request: $_model.DescribeGatewayImagesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayImagesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.type)) {
      query["Type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayImages",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayImagesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayImagesResponse({}));
  }

  /**
   * Queries information about on-premises gateway images, including the names and descriptions of the images.
   * 
   * @param request - DescribeGatewayImagesRequest
   * @returns DescribeGatewayImagesResponse
   */
  async describeGatewayImages(request: $_model.DescribeGatewayImagesRequest): Promise<$_model.DescribeGatewayImagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayImagesWithOptions(request, runtime);
  }

  /**
   * Queries the list of gateway locations.
   * 
   * @param request - DescribeGatewayLocationsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayLocationsResponse
   */
  async describeGatewayLocationsWithOptions(request: $_model.DescribeGatewayLocationsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayLocationsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayLocations",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayLocationsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayLocationsResponse({}));
  }

  /**
   * Queries the list of gateway locations.
   * 
   * @param request - DescribeGatewayLocationsRequest
   * @returns DescribeGatewayLocationsResponse
   */
  async describeGatewayLocations(request: $_model.DescribeGatewayLocationsRequest): Promise<$_model.DescribeGatewayLocationsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayLocationsWithOptions(request, runtime);
  }

  /**
   * Queries the logging configurations of a gateway, including the logging status, Simple Log Service (SLS) project name, and Logstore name.
   * 
   * @param request - DescribeGatewayLoggingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayLoggingResponse
   */
  async describeGatewayLoggingWithOptions(request: $_model.DescribeGatewayLoggingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayLoggingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayLogging",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayLoggingResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayLoggingResponse({}));
  }

  /**
   * Queries the logging configurations of a gateway, including the logging status, Simple Log Service (SLS) project name, and Logstore name.
   * 
   * @param request - DescribeGatewayLoggingRequest
   * @returns DescribeGatewayLoggingResponse
   */
  async describeGatewayLogging(request: $_model.DescribeGatewayLoggingRequest): Promise<$_model.DescribeGatewayLoggingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayLoggingWithOptions(request, runtime);
  }

  /**
   * Queries the upgradable specifications of an online gateway.
   * 
   * @param request - DescribeGatewayModificationClassesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayModificationClassesResponse
   */
  async describeGatewayModificationClassesWithOptions(request: $_model.DescribeGatewayModificationClassesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayModificationClassesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayModificationClasses",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayModificationClassesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayModificationClassesResponse({}));
  }

  /**
   * Queries the upgradable specifications of an online gateway.
   * 
   * @param request - DescribeGatewayModificationClassesRequest
   * @returns DescribeGatewayModificationClassesResponse
   */
  async describeGatewayModificationClasses(request: $_model.DescribeGatewayModificationClassesRequest): Promise<$_model.DescribeGatewayModificationClassesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayModificationClassesWithOptions(request, runtime);
  }

  /**
   * Queries the NFS clients for a file gateway.
   * 
   * @param request - DescribeGatewayNFSClientsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayNFSClientsResponse
   */
  async describeGatewayNFSClientsWithOptions(request: $_model.DescribeGatewayNFSClientsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayNFSClientsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayNFSClients",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayNFSClientsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayNFSClientsResponse({}));
  }

  /**
   * Queries the NFS clients for a file gateway.
   * 
   * @param request - DescribeGatewayNFSClientsRequest
   * @returns DescribeGatewayNFSClientsResponse
   */
  async describeGatewayNFSClients(request: $_model.DescribeGatewayNFSClientsRequest): Promise<$_model.DescribeGatewayNFSClientsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayNFSClientsWithOptions(request, runtime);
  }

  /**
   * Queries the list of SMB-mounted clients in a file gateway.
   * 
   * @param request - DescribeGatewaySMBClientsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewaySMBClientsResponse
   */
  async describeGatewaySMBClientsWithOptions(request: $_model.DescribeGatewaySMBClientsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewaySMBClientsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewaySMBClients",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewaySMBClientsResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewaySMBClientsResponse({}));
  }

  /**
   * Queries the list of SMB-mounted clients in a file gateway.
   * 
   * @param request - DescribeGatewaySMBClientsRequest
   * @returns DescribeGatewaySMBClientsResponse
   */
  async describeGatewaySMBClients(request: $_model.DescribeGatewaySMBClientsRequest): Promise<$_model.DescribeGatewaySMBClientsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewaySMBClientsWithOptions(request, runtime);
  }

  /**
   * Queries the SMB security level configuration of a gateway.
   * 
   * @param request - DescribeGatewaySMBSecurityStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewaySMBSecurityStrategyResponse
   */
  async describeGatewaySMBSecurityStrategyWithOptions(request: $_model.DescribeGatewaySMBSecurityStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewaySMBSecurityStrategyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewaySMBSecurityStrategy",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewaySMBSecurityStrategyResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewaySMBSecurityStrategyResponse({}));
  }

  /**
   * Queries the SMB security level configuration of a gateway.
   * 
   * @param request - DescribeGatewaySMBSecurityStrategyRequest
   * @returns DescribeGatewaySMBSecurityStrategyResponse
   */
  async describeGatewaySMBSecurityStrategy(request: $_model.DescribeGatewaySMBSecurityStrategyRequest): Promise<$_model.DescribeGatewaySMBSecurityStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewaySMBSecurityStrategyWithOptions(request, runtime);
  }

  /**
   * Queries the list of SMB usernames on a file gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - If you have added an Active Directory (AD) server to your Cloud Storage Gateway, this operation returns the list of SMB users on the server.
   * 
   * @param request - DescribeGatewaySMBUsersRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewaySMBUsersResponse
   */
  async describeGatewaySMBUsersWithOptions(request: $_model.DescribeGatewaySMBUsersRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewaySMBUsersResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewaySMBUsers",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewaySMBUsersResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewaySMBUsersResponse({}));
  }

  /**
   * Queries the list of SMB usernames on a file gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - If you have added an Active Directory (AD) server to your Cloud Storage Gateway, this operation returns the list of SMB users on the server.
   * 
   * @param request - DescribeGatewaySMBUsersRequest
   * @returns DescribeGatewaySMBUsersResponse
   */
  async describeGatewaySMBUsers(request: $_model.DescribeGatewaySMBUsersRequest): Promise<$_model.DescribeGatewaySMBUsersResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewaySMBUsersWithOptions(request, runtime);
  }

  /**
   * Queries the available gateway types for a specified location.
   * 
   * @param request - DescribeGatewayTypesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewayTypesResponse
   */
  async describeGatewayTypesWithOptions(request: $_model.DescribeGatewayTypesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewayTypesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayLocation)) {
      query["GatewayLocation"] = request.gatewayLocation;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGatewayTypes",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewayTypesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewayTypesResponse({}));
  }

  /**
   * Queries the available gateway types for a specified location.
   * 
   * @param request - DescribeGatewayTypesRequest
   * @returns DescribeGatewayTypesResponse
   */
  async describeGatewayTypes(request: $_model.DescribeGatewayTypesRequest): Promise<$_model.DescribeGatewayTypesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewayTypesWithOptions(request, runtime);
  }

  /**
   * Queries a list of gateways, including the gateway IDs and gateway names.
   * 
   * @param request - DescribeGatewaysRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeGatewaysResponse
   */
  async describeGatewaysWithOptions(request: $_model.DescribeGatewaysRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeGatewaysResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.storageBundleId)) {
      query["StorageBundleId"] = request.storageBundleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeGateways",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeGatewaysResponse>(await this.callApi(params, req, runtime), new $_model.DescribeGatewaysResponse({}));
  }

  /**
   * Queries a list of gateways, including the gateway IDs and gateway names.
   * 
   * @param request - DescribeGatewaysRequest
   * @returns DescribeGatewaysResponse
   */
  async describeGateways(request: $_model.DescribeGatewaysRequest): Promise<$_model.DescribeGatewaysResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeGatewaysWithOptions(request, runtime);
  }

  /**
   * You can call the DescribeRegions operation to query the valid regions for gateways.
   * 
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   */
  async describeRegionsWithOptions(request: $_model.DescribeRegionsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeRegionsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeRegions",
      version: "2018-05-11",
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
   * You can call the DescribeRegions operation to query the valid regions for gateways.
   * 
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   */
  async describeRegions(request: $_model.DescribeRegionsRequest): Promise<$_model.DescribeRegionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeRegionsWithOptions(request, runtime);
  }

  /**
   * Queries information about a gateway cluster, including its region, timestamp, name, and description.
   * 
   * @param request - DescribeStorageBundleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStorageBundleResponse
   */
  async describeStorageBundleWithOptions(request: $_model.DescribeStorageBundleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStorageBundleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.storageBundleId)) {
      query["StorageBundleId"] = request.storageBundleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeStorageBundle",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStorageBundleResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStorageBundleResponse({}));
  }

  /**
   * Queries information about a gateway cluster, including its region, timestamp, name, and description.
   * 
   * @param request - DescribeStorageBundleRequest
   * @returns DescribeStorageBundleResponse
   */
  async describeStorageBundle(request: $_model.DescribeStorageBundleRequest): Promise<$_model.DescribeStorageBundleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStorageBundleWithOptions(request, runtime);
  }

  /**
   * Queries information about storage bundles, including their names, descriptions, and creation time.
   * 
   * @param request - DescribeStorageBundlesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeStorageBundlesResponse
   */
  async describeStorageBundlesWithOptions(request: $_model.DescribeStorageBundlesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeStorageBundlesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.backendBucketRegionId)) {
      query["BackendBucketRegionId"] = request.backendBucketRegionId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeStorageBundles",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeStorageBundlesResponse>(await this.callApi(params, req, runtime), new $_model.DescribeStorageBundlesResponse({}));
  }

  /**
   * Queries information about storage bundles, including their names, descriptions, and creation time.
   * 
   * @param request - DescribeStorageBundlesRequest
   * @returns DescribeStorageBundlesResponse
   */
  async describeStorageBundles(request: $_model.DescribeStorageBundlesRequest): Promise<$_model.DescribeStorageBundlesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeStorageBundlesWithOptions(request, runtime);
  }

  /**
   * Queries the details of a specified task, including the task progress and name.
   * 
   * @param request - DescribeTasksRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeTasksResponse
   */
  async describeTasksWithOptions(request: $_model.DescribeTasksRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DescribeTasksResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.targetId)) {
      query["TargetId"] = request.targetId;
    }

    if (!$dara.isNull(request.taskId)) {
      query["TaskId"] = request.taskId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DescribeTasks",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DescribeTasksResponse>(await this.callApi(params, req, runtime), new $_model.DescribeTasksResponse({}));
  }

  /**
   * Queries the details of a specified task, including the task progress and name.
   * 
   * @param request - DescribeTasksRequest
   * @returns DescribeTasksResponse
   */
  async describeTasks(request: $_model.DescribeTasksRequest): Promise<$_model.DescribeTasksResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.describeTasksWithOptions(request, runtime);
  }

  /**
   * Disables the log monitoring feature for a gateway.
   * 
   * @remarks
   * ### Description
   * Before you call this operation, note the following:
   * - You can call this operation to temporarily disable the log monitoring feature for a gateway.
   * - Make sure that you have created a Cloud Storage Gateway and enabled the log monitoring feature for it. The status of the log monitoring feature must be Enabled.
   * - You can call the DescribeGatewayLogging operation to query the status of the log monitoring feature for a gateway.
   * 
   * @param request - DisableGatewayLoggingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DisableGatewayLoggingResponse
   */
  async disableGatewayLoggingWithOptions(request: $_model.DisableGatewayLoggingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.DisableGatewayLoggingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "DisableGatewayLogging",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.DisableGatewayLoggingResponse>(await this.callApi(params, req, runtime), new $_model.DisableGatewayLoggingResponse({}));
  }

  /**
   * Disables the log monitoring feature for a gateway.
   * 
   * @remarks
   * ### Description
   * Before you call this operation, note the following:
   * - You can call this operation to temporarily disable the log monitoring feature for a gateway.
   * - Make sure that you have created a Cloud Storage Gateway and enabled the log monitoring feature for it. The status of the log monitoring feature must be Enabled.
   * - You can call the DescribeGatewayLogging operation to query the status of the log monitoring feature for a gateway.
   * 
   * @param request - DisableGatewayLoggingRequest
   * @returns DisableGatewayLoggingResponse
   */
  async disableGatewayLogging(request: $_model.DisableGatewayLoggingRequest): Promise<$_model.DisableGatewayLoggingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.disableGatewayLoggingWithOptions(request, runtime);
  }

  /**
   * Enables log monitoring for a gateway.
   * 
   * @remarks
   * ### Description
   * Before you call this operation, note the following:
   * - You can call this operation to enable the log monitoring feature for a specified gateway.
   * - Make sure that a Cloud Storage Gateway is created and that the log monitoring feature for the gateway is in the Disabled state.
   * - You can call the DescribeGatewayLogging operation to query the status of gateway log monitoring.
   * 
   * @param request - EnableGatewayLoggingRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns EnableGatewayLoggingResponse
   */
  async enableGatewayLoggingWithOptions(request: $_model.EnableGatewayLoggingRequest, runtime: $dara.RuntimeOptions): Promise<$_model.EnableGatewayLoggingResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "EnableGatewayLogging",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.EnableGatewayLoggingResponse>(await this.callApi(params, req, runtime), new $_model.EnableGatewayLoggingResponse({}));
  }

  /**
   * Enables log monitoring for a gateway.
   * 
   * @remarks
   * ### Description
   * Before you call this operation, note the following:
   * - You can call this operation to enable the log monitoring feature for a specified gateway.
   * - Make sure that a Cloud Storage Gateway is created and that the log monitoring feature for the gateway is in the Disabled state.
   * - You can call the DescribeGatewayLogging operation to query the status of gateway log monitoring.
   * 
   * @param request - EnableGatewayLoggingRequest
   * @returns EnableGatewayLoggingResponse
   */
  async enableGatewayLogging(request: $_model.EnableGatewayLoggingRequest): Promise<$_model.EnableGatewayLoggingResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.enableGatewayLoggingWithOptions(request, runtime);
  }

  /**
   * Expands the cache disk of a Cloud Storage Gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * <props="china">Before you call this operation, make sure that you are familiar with the billing and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5\\&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway. <props="intl">Before you call this operation, make sure that you are familiar with the billing and pricing of Cloud Storage Gateway.
   * - Make sure that a cache disk is created. You can use the purchase URL returned by this operation to complete the payment and expand the cache disk.
   * - The maximum cache disk capacity is 4 TB for a Basic gateway, 8 TB for a Medium gateway, and 32 TB for an Enhanced or Performance gateway.
   * - Cloud Storage Gateway lets you scale out cache disks, but you cannot scale them in.
   * 
   * @param request - ExpandCacheDiskRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExpandCacheDiskResponse
   */
  async expandCacheDiskWithOptions(request: $_model.ExpandCacheDiskRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExpandCacheDiskResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.localFilePath)) {
      query["LocalFilePath"] = request.localFilePath;
    }

    if (!$dara.isNull(request.newSizeInGB)) {
      query["NewSizeInGB"] = request.newSizeInGB;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExpandCacheDisk",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExpandCacheDiskResponse>(await this.callApi(params, req, runtime), new $_model.ExpandCacheDiskResponse({}));
  }

  /**
   * Expands the cache disk of a Cloud Storage Gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * <props="china">Before you call this operation, make sure that you are familiar with the billing and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5\\&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway. <props="intl">Before you call this operation, make sure that you are familiar with the billing and pricing of Cloud Storage Gateway.
   * - Make sure that a cache disk is created. You can use the purchase URL returned by this operation to complete the payment and expand the cache disk.
   * - The maximum cache disk capacity is 4 TB for a Basic gateway, 8 TB for a Medium gateway, and 32 TB for an Enhanced or Performance gateway.
   * - Cloud Storage Gateway lets you scale out cache disks, but you cannot scale them in.
   * 
   * @param request - ExpandCacheDiskRequest
   * @returns ExpandCacheDiskResponse
   */
  async expandCacheDisk(request: $_model.ExpandCacheDiskRequest): Promise<$_model.ExpandCacheDiskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.expandCacheDiskWithOptions(request, runtime);
  }

  /**
   * Increases the capacity of a share for an on-premises gateway.
   * 
   * @remarks
   * Before you call this operation, take note of the following information:
   * In the virtual environment where the on-premises gateway is installed, you must first increase the capacity of the cache disk that corresponds to the share.
   * 
   * @param request - ExpandGatewayFileShareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExpandGatewayFileShareResponse
   */
  async expandGatewayFileShareWithOptions(request: $_model.ExpandGatewayFileShareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExpandGatewayFileShareResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExpandGatewayFileShare",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExpandGatewayFileShareResponse>(await this.callApi(params, req, runtime), new $_model.ExpandGatewayFileShareResponse({}));
  }

  /**
   * Increases the capacity of a share for an on-premises gateway.
   * 
   * @remarks
   * Before you call this operation, take note of the following information:
   * In the virtual environment where the on-premises gateway is installed, you must first increase the capacity of the cache disk that corresponds to the share.
   * 
   * @param request - ExpandGatewayFileShareRequest
   * @returns ExpandGatewayFileShareResponse
   */
  async expandGatewayFileShare(request: $_model.ExpandGatewayFileShareRequest): Promise<$_model.ExpandGatewayFileShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.expandGatewayFileShareWithOptions(request, runtime);
  }

  /**
   * Expands the public bandwidth of a gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * If the gateway and the target OSS bucket are in different regions, you must call this operation to expand the public bandwidth for cross-region mounting.
   * 
   * @param request - ExpandGatewayNetworkBandwidthRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ExpandGatewayNetworkBandwidthResponse
   */
  async expandGatewayNetworkBandwidthWithOptions(request: $_model.ExpandGatewayNetworkBandwidthRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ExpandGatewayNetworkBandwidthResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.newNetworkBandwidth)) {
      query["NewNetworkBandwidth"] = request.newNetworkBandwidth;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ExpandGatewayNetworkBandwidth",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ExpandGatewayNetworkBandwidthResponse>(await this.callApi(params, req, runtime), new $_model.ExpandGatewayNetworkBandwidthResponse({}));
  }

  /**
   * Expands the public bandwidth of a gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * If the gateway and the target OSS bucket are in different regions, you must call this operation to expand the public bandwidth for cross-region mounting.
   * 
   * @param request - ExpandGatewayNetworkBandwidthRequest
   * @returns ExpandGatewayNetworkBandwidthResponse
   */
  async expandGatewayNetworkBandwidth(request: $_model.ExpandGatewayNetworkBandwidthRequest): Promise<$_model.ExpandGatewayNetworkBandwidthResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.expandGatewayNetworkBandwidthWithOptions(request, runtime);
  }

  /**
   * Lists gateway alert events.
   * 
   * @param request - ListAlertEventsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAlertEventsResponse
   */
  async listAlertEventsWithOptions(request: $_model.ListAlertEventsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListAlertEventsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.firstTriggerTimestampEndTime)) {
      query["FirstTriggerTimestampEndTime"] = request.firstTriggerTimestampEndTime;
    }

    if (!$dara.isNull(request.firstTriggerTimestampStartTime)) {
      query["FirstTriggerTimestampStartTime"] = request.firstTriggerTimestampStartTime;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.gatewayRegionId)) {
      query["GatewayRegionId"] = request.gatewayRegionId;
    }

    if (!$dara.isNull(request.pageNumber)) {
      query["PageNumber"] = request.pageNumber;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.shareIndexId)) {
      query["ShareIndexId"] = request.shareIndexId;
    }

    if (!$dara.isNull(request.status)) {
      query["Status"] = request.status;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAlertEvents",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAlertEventsResponse>(await this.callApi(params, req, runtime), new $_model.ListAlertEventsResponse({}));
  }

  /**
   * Lists gateway alert events.
   * 
   * @param request - ListAlertEventsRequest
   * @returns ListAlertEventsResponse
   */
  async listAlertEvents(request: $_model.ListAlertEventsRequest): Promise<$_model.ListAlertEventsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listAlertEventsWithOptions(request, runtime);
  }

  /**
   * Lists the tags attached to one or more gateways.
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

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTagResources",
      version: "2018-05-11",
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
   * Lists the tags attached to one or more gateways.
   * 
   * @param request - ListTagResourcesRequest
   * @returns ListTagResourcesResponse
   */
  async listTagResources(request: $_model.ListTagResourcesRequest): Promise<$_model.ListTagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagResourcesWithOptions(request, runtime);
  }

  /**
   * Modifies a specified gateway\\"s basic information, including its name and description.
   * 
   * @param request - ModifyGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyGatewayResponse
   */
  async modifyGatewayWithOptions(request: $_model.ModifyGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyGateway",
      version: "2018-05-11",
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
   * Modifies a specified gateway\\"s basic information, including its name and description.
   * 
   * @param request - ModifyGatewayRequest
   * @returns ModifyGatewayResponse
   */
  async modifyGateway(request: $_model.ModifyGatewayRequest): Promise<$_model.ModifyGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyGatewayWithOptions(request, runtime);
  }

  /**
   * Upgrades the specifications of an online gateway.
   * 
   * @remarks
   * ### Operation description
   * When you call this operation, note the following:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway before you call this operation.
   * <props="intl">- Make sure that you fully understand the billing methods of Cloud Storage Gateway before you call this operation.
   * - If your gateway uses the subscription billing method, you must use the purchase link returned in the response to complete the purchase and upgrade the gateway specifications.
   * - You can call the DescribeGatewayModificationClasses operation to query the specifications to which a specified online gateway can be upgraded.
   * - You can only upgrade an online gateway to a supported higher specification. You cannot downgrade an online gateway.
   * 
   * @param request - ModifyGatewayClassRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyGatewayClassResponse
   */
  async modifyGatewayClassWithOptions(request: $_model.ModifyGatewayClassRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyGatewayClassResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayClass)) {
      query["GatewayClass"] = request.gatewayClass;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyGatewayClass",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyGatewayClassResponse>(await this.callApi(params, req, runtime), new $_model.ModifyGatewayClassResponse({}));
  }

  /**
   * Upgrades the specifications of an online gateway.
   * 
   * @remarks
   * ### Operation description
   * When you call this operation, note the following:
   * <props="china">- Make sure that you fully understand the billing methods and [pricing](https://www.aliyun.com/price/product?spm=5176.144914.752642.btn2.1fea7d70I6QIr5&aly_as=C81M1m5N#/hcs_sgw/detail) of Cloud Storage Gateway before you call this operation.
   * <props="intl">- Make sure that you fully understand the billing methods of Cloud Storage Gateway before you call this operation.
   * - If your gateway uses the subscription billing method, you must use the purchase link returned in the response to complete the purchase and upgrade the gateway specifications.
   * - You can call the DescribeGatewayModificationClasses operation to query the specifications to which a specified online gateway can be upgraded.
   * - You can only upgrade an online gateway to a supported higher specification. You cannot downgrade an online gateway.
   * 
   * @param request - ModifyGatewayClassRequest
   * @returns ModifyGatewayClassResponse
   */
  async modifyGatewayClass(request: $_model.ModifyGatewayClassRequest): Promise<$_model.ModifyGatewayClassResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyGatewayClassWithOptions(request, runtime);
  }

  /**
   * Modifies the watermark for a gateway file share.
   * 
   * @param request - ModifyGatewayFileShareWatermarkRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyGatewayFileShareWatermarkResponse
   */
  async modifyGatewayFileShareWatermarkWithOptions(request: $_model.ModifyGatewayFileShareWatermarkRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyGatewayFileShareWatermarkResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.watermark)) {
      query["Watermark"] = request.watermark;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyGatewayFileShareWatermark",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyGatewayFileShareWatermarkResponse>(await this.callApi(params, req, runtime), new $_model.ModifyGatewayFileShareWatermarkResponse({}));
  }

  /**
   * Modifies the watermark for a gateway file share.
   * 
   * @param request - ModifyGatewayFileShareWatermarkRequest
   * @returns ModifyGatewayFileShareWatermarkResponse
   */
  async modifyGatewayFileShareWatermark(request: $_model.ModifyGatewayFileShareWatermarkRequest): Promise<$_model.ModifyGatewayFileShareWatermarkResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyGatewayFileShareWatermarkWithOptions(request, runtime);
  }

  /**
   * Modifies the basic information of a specified gateway cluster, such as its name and description.
   * 
   * @param request - ModifyStorageBundleRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ModifyStorageBundleResponse
   */
  async modifyStorageBundleWithOptions(request: $_model.ModifyStorageBundleRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ModifyStorageBundleResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.description)) {
      query["Description"] = request.description;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.storageBundleId)) {
      query["StorageBundleId"] = request.storageBundleId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ModifyStorageBundle",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ModifyStorageBundleResponse>(await this.callApi(params, req, runtime), new $_model.ModifyStorageBundleResponse({}));
  }

  /**
   * Modifies the basic information of a specified gateway cluster, such as its name and description.
   * 
   * @param request - ModifyStorageBundleRequest
   * @returns ModifyStorageBundleResponse
   */
  async modifyStorageBundle(request: $_model.ModifyStorageBundleRequest): Promise<$_model.ModifyStorageBundleResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.modifyStorageBundleWithOptions(request, runtime);
  }

  /**
   * Activates the gateway service. The service must be activated before you can use the product.
   * 
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns OpenSgwServiceResponse
   */
  async openSgwServiceWithOptions(runtime: $dara.RuntimeOptions): Promise<$_model.OpenSgwServiceResponse> {
    let req = new $OpenApiUtil.OpenApiRequest({ });
    let params = new $OpenApiUtil.Params({
      action: "OpenSgwService",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.OpenSgwServiceResponse>(await this.callApi(params, req, runtime), new $_model.OpenSgwServiceResponse({}));
  }

  /**
   * Activates the gateway service. The service must be activated before you can use the product.
   * @returns OpenSgwServiceResponse
   */
  async openSgwService(): Promise<$_model.OpenSgwServiceResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.openSgwServiceWithOptions(runtime);
  }

  /**
   * You can call the RemoveSharesFromExpressSync operation to delete multiple shares from an express synchronization group.
   * 
   * @param request - RemoveSharesFromExpressSyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveSharesFromExpressSyncResponse
   */
  async removeSharesFromExpressSyncWithOptions(request: $_model.RemoveSharesFromExpressSyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveSharesFromExpressSyncResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.expressSyncId)) {
      query["ExpressSyncId"] = request.expressSyncId;
    }

    if (!$dara.isNull(request.gatewayShares)) {
      query["GatewayShares"] = request.gatewayShares;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveSharesFromExpressSync",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveSharesFromExpressSyncResponse>(await this.callApi(params, req, runtime), new $_model.RemoveSharesFromExpressSyncResponse({}));
  }

  /**
   * You can call the RemoveSharesFromExpressSync operation to delete multiple shares from an express synchronization group.
   * 
   * @param request - RemoveSharesFromExpressSyncRequest
   * @returns RemoveSharesFromExpressSyncResponse
   */
  async removeSharesFromExpressSync(request: $_model.RemoveSharesFromExpressSyncRequest): Promise<$_model.RemoveSharesFromExpressSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeSharesFromExpressSyncWithOptions(request, runtime);
  }

  /**
   * Invokes RestartFileShares to restart file sharing on a Cloud Storage Gateway.
   * 
   * @remarks
   * ### Operation description
   * >Warning: Restarting a file share causes temporary service interruptions. Proceed with caution.
   * 
   * @param request - RestartFileSharesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RestartFileSharesResponse
   */
  async restartFileSharesWithOptions(request: $_model.RestartFileSharesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RestartFileSharesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.shareProtocol)) {
      query["ShareProtocol"] = request.shareProtocol;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RestartFileShares",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RestartFileSharesResponse>(await this.callApi(params, req, runtime), new $_model.RestartFileSharesResponse({}));
  }

  /**
   * Invokes RestartFileShares to restart file sharing on a Cloud Storage Gateway.
   * 
   * @remarks
   * ### Operation description
   * >Warning: Restarting a file share causes temporary service interruptions. Proceed with caution.
   * 
   * @param request - RestartFileSharesRequest
   * @returns RestartFileSharesResponse
   */
  async restartFileShares(request: $_model.RestartFileSharesRequest): Promise<$_model.RestartFileSharesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.restartFileSharesWithOptions(request, runtime);
  }

  /**
   * Sets or purges the AD server information for a gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - If you want to add an AD server, ensure that the AD server information is valid and the gateway can access the AD server using its DNS. You can call the SetGatewayDNS operation to set the DNS for the Cloud Storage Gateway.
   * - If you add AD server information and information for another AD server already exists, the new information overwrites the existing information.
   * - To purge the AD server information, set the IsEnabled parameter to false.
   * 
   * @param request - SetGatewayADInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetGatewayADInfoResponse
   */
  async setGatewayADInfoWithOptions(request: $_model.SetGatewayADInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetGatewayADInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.isEnabled)) {
      query["IsEnabled"] = request.isEnabled;
    }

    if (!$dara.isNull(request.password)) {
      query["Password"] = request.password;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverIp)) {
      query["ServerIp"] = request.serverIp;
    }

    if (!$dara.isNull(request.username)) {
      query["Username"] = request.username;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetGatewayADInfo",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetGatewayADInfoResponse>(await this.callApi(params, req, runtime), new $_model.SetGatewayADInfoResponse({}));
  }

  /**
   * Sets or purges the AD server information for a gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - If you want to add an AD server, ensure that the AD server information is valid and the gateway can access the AD server using its DNS. You can call the SetGatewayDNS operation to set the DNS for the Cloud Storage Gateway.
   * - If you add AD server information and information for another AD server already exists, the new information overwrites the existing information.
   * - To purge the AD server information, set the IsEnabled parameter to false.
   * 
   * @param request - SetGatewayADInfoRequest
   * @returns SetGatewayADInfoResponse
   */
  async setGatewayADInfo(request: $_model.SetGatewayADInfoRequest): Promise<$_model.SetGatewayADInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setGatewayADInfoWithOptions(request, runtime);
  }

  /**
   * Adds DNS server information to a file gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * - If the Cloud Storage Gateway has existing DNS server information, it is overwritten by the information that you specify.
   * - Ensure that the DNS server information that you specify is valid.
   * 
   * @param request - SetGatewayDNSRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetGatewayDNSResponse
   */
  async setGatewayDNSWithOptions(request: $_model.SetGatewayDNSRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetGatewayDNSResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.dnsServer)) {
      query["DnsServer"] = request.dnsServer;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetGatewayDNS",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetGatewayDNSResponse>(await this.callApi(params, req, runtime), new $_model.SetGatewayDNSResponse({}));
  }

  /**
   * Adds DNS server information to a file gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * - If the Cloud Storage Gateway has existing DNS server information, it is overwritten by the information that you specify.
   * - Ensure that the DNS server information that you specify is valid.
   * 
   * @param request - SetGatewayDNSRequest
   * @returns SetGatewayDNSResponse
   */
  async setGatewayDNS(request: $_model.SetGatewayDNSRequest): Promise<$_model.SetGatewayDNSResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setGatewayDNSWithOptions(request, runtime);
  }

  /**
   * Configures the SMB security level.
   * 
   * @param request - SetGatewaySMBSecurityStrategyRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SetGatewaySMBSecurityStrategyResponse
   */
  async setGatewaySMBSecurityStrategyWithOptions(request: $_model.SetGatewaySMBSecurityStrategyRequest, runtime: $dara.RuntimeOptions): Promise<$_model.SetGatewaySMBSecurityStrategyResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityStrategy)) {
      query["SecurityStrategy"] = request.securityStrategy;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.smbEncryptStrategy)) {
      query["SmbEncryptStrategy"] = request.smbEncryptStrategy;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "SetGatewaySMBSecurityStrategy",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.SetGatewaySMBSecurityStrategyResponse>(await this.callApi(params, req, runtime), new $_model.SetGatewaySMBSecurityStrategyResponse({}));
  }

  /**
   * Configures the SMB security level.
   * 
   * @param request - SetGatewaySMBSecurityStrategyRequest
   * @returns SetGatewaySMBSecurityStrategyResponse
   */
  async setGatewaySMBSecurityStrategy(request: $_model.SetGatewaySMBSecurityStrategyRequest): Promise<$_model.SetGatewaySMBSecurityStrategyResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.setGatewaySMBSecurityStrategyWithOptions(request, runtime);
  }

  /**
   * Creates tags and attaches the tags to resources.
   * 
   * @remarks
   * If you have a large number of instances, you can create multiple tags and add these tags to the instances. Then, you can query instances by tag.
   * *   A tag consists of a key and a value. Each key must be unique in a region within an Alibaba Cloud account. Different keys can be mapped to the same value.
   * *   If you specify a tag that does not exist, the tag is automatically created and added to the specified gateway.
   * *   If the key of the tag that you want to add to a gateway is the same as the key of an existing tag that is added to the gateway, the tag that you want to add overwrites the existing tag.
   * *   You can attach up to 20 tags to each gateway.
   * *   You can attach tags to up to 50 gateways in an API request.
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

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.tag)) {
      query["Tag"] = request.tag;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TagResources",
      version: "2018-05-11",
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
   * Creates tags and attaches the tags to resources.
   * 
   * @remarks
   * If you have a large number of instances, you can create multiple tags and add these tags to the instances. Then, you can query instances by tag.
   * *   A tag consists of a key and a value. Each key must be unique in a region within an Alibaba Cloud account. Different keys can be mapped to the same value.
   * *   If you specify a tag that does not exist, the tag is automatically created and added to the specified gateway.
   * *   If the key of the tag that you want to add to a gateway is the same as the key of an existing tag that is added to the gateway, the tag that you want to add overwrites the existing tag.
   * *   You can attach up to 20 tags to each gateway.
   * *   You can attach tags to up to 50 gateways in an API request.
   * 
   * @param request - TagResourcesRequest
   * @returns TagResourcesResponse
   */
  async tagResources(request: $_model.TagResourcesRequest): Promise<$_model.TagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.tagResourcesWithOptions(request, runtime);
  }

  /**
   * Actively triggers a file gateway to perform a reverse synchronization on the specified path.
   * 
   * @param request - TriggerGatewayRemoteSyncRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns TriggerGatewayRemoteSyncResponse
   */
  async triggerGatewayRemoteSyncWithOptions(request: $_model.TriggerGatewayRemoteSyncRequest, runtime: $dara.RuntimeOptions): Promise<$_model.TriggerGatewayRemoteSyncResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.path)) {
      query["Path"] = request.path;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "TriggerGatewayRemoteSync",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.TriggerGatewayRemoteSyncResponse>(await this.callApi(params, req, runtime), new $_model.TriggerGatewayRemoteSyncResponse({}));
  }

  /**
   * Actively triggers a file gateway to perform a reverse synchronization on the specified path.
   * 
   * @param request - TriggerGatewayRemoteSyncRequest
   * @returns TriggerGatewayRemoteSyncResponse
   */
  async triggerGatewayRemoteSync(request: $_model.TriggerGatewayRemoteSyncRequest): Promise<$_model.TriggerGatewayRemoteSyncResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.triggerGatewayRemoteSyncWithOptions(request, runtime);
  }

  /**
   * Detaches tags from a specified gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - You can detach a maximum of 20 tags at a time.
   * - After a tag is detached from an instance, the tag is automatically deleted if it is not attached to any other instances.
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

    if (!$dara.isNull(request.resourceRegionId)) {
      query["ResourceRegionId"] = request.resourceRegionId;
    }

    if (!$dara.isNull(request.resourceType)) {
      query["ResourceType"] = request.resourceType;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.tagKey)) {
      query["TagKey"] = request.tagKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UntagResources",
      version: "2018-05-11",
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
   * Detaches tags from a specified gateway.
   * 
   * @remarks
   * When you call this operation, note the following:
   * - You can detach a maximum of 20 tags at a time.
   * - After a tag is detached from an instance, the tag is automatically deleted if it is not attached to any other instances.
   * 
   * @param request - UntagResourcesRequest
   * @returns UntagResourcesResponse
   */
  async untagResources(request: $_model.UntagResourcesRequest): Promise<$_model.UntagResourcesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.untagResourcesWithOptions(request, runtime);
  }

  /**
   * Updates the configuration of a block volume on an iSCSI gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * - You have created and deployed an iSCSI gateway and configured a block volume.
   * - This operation updates all exposed parameters of the block volume. If you do not want to update a specific parameter, you must specify its initial value in the request. Otherwise, the parameter is reset to its default value.
   * 
   * @param request - UpdateGatewayBlockVolumeRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayBlockVolumeResponse
   */
  async updateGatewayBlockVolumeWithOptions(request: $_model.UpdateGatewayBlockVolumeRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayBlockVolumeResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.chapEnabled)) {
      query["ChapEnabled"] = request.chapEnabled;
    }

    if (!$dara.isNull(request.chapInPassword)) {
      query["ChapInPassword"] = request.chapInPassword;
    }

    if (!$dara.isNull(request.chapInUser)) {
      query["ChapInUser"] = request.chapInUser;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.size)) {
      query["Size"] = request.size;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayBlockVolume",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayBlockVolumeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayBlockVolumeResponse({}));
  }

  /**
   * Updates the configuration of a block volume on an iSCSI gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * - You have created and deployed an iSCSI gateway and configured a block volume.
   * - This operation updates all exposed parameters of the block volume. If you do not want to update a specific parameter, you must specify its initial value in the request. Otherwise, the parameter is reset to its default value.
   * 
   * @param request - UpdateGatewayBlockVolumeRequest
   * @returns UpdateGatewayBlockVolumeResponse
   */
  async updateGatewayBlockVolume(request: $_model.UpdateGatewayBlockVolumeRequest): Promise<$_model.UpdateGatewayBlockVolumeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateGatewayBlockVolumeWithOptions(request, runtime);
  }

  /**
   * This operation updates the configuration of a file share for a file gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * - You have created and deployed a file gateway, and configured a file share.
   * - This operation updates all exposed parameters of the specified file share. If you do not want to change the value of a specific parameter, set it to its current value. Otherwise, it is reset to its default value.
   * 
   * @param request - UpdateGatewayFileShareRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateGatewayFileShareResponse
   */
  async updateGatewayFileShareWithOptions(request: $_model.UpdateGatewayFileShareRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateGatewayFileShareResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.accessBasedEnumeration)) {
      query["AccessBasedEnumeration"] = request.accessBasedEnumeration;
    }

    if (!$dara.isNull(request.backendLimit)) {
      query["BackendLimit"] = request.backendLimit;
    }

    if (!$dara.isNull(request.browsable)) {
      query["Browsable"] = request.browsable;
    }

    if (!$dara.isNull(request.bypassCacheRead)) {
      query["BypassCacheRead"] = request.bypassCacheRead;
    }

    if (!$dara.isNull(request.cacheMode)) {
      query["CacheMode"] = request.cacheMode;
    }

    if (!$dara.isNull(request.clientSideCmk)) {
      query["ClientSideCmk"] = request.clientSideCmk;
    }

    if (!$dara.isNull(request.clientSideEncryption)) {
      query["ClientSideEncryption"] = request.clientSideEncryption;
    }

    if (!$dara.isNull(request.directIO)) {
      query["DirectIO"] = request.directIO;
    }

    if (!$dara.isNull(request.downloadLimit)) {
      query["DownloadLimit"] = request.downloadLimit;
    }

    if (!$dara.isNull(request.fastReclaim)) {
      query["FastReclaim"] = request.fastReclaim;
    }

    if (!$dara.isNull(request.frontendLimit)) {
      query["FrontendLimit"] = request.frontendLimit;
    }

    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.ignoreDelete)) {
      query["IgnoreDelete"] = request.ignoreDelete;
    }

    if (!$dara.isNull(request.inPlace)) {
      query["InPlace"] = request.inPlace;
    }

    if (!$dara.isNull(request.indexId)) {
      query["IndexId"] = request.indexId;
    }

    if (!$dara.isNull(request.kmsRotatePeriod)) {
      query["KmsRotatePeriod"] = request.kmsRotatePeriod;
    }

    if (!$dara.isNull(request.lagPeriod)) {
      query["LagPeriod"] = request.lagPeriod;
    }

    if (!$dara.isNull(request.name)) {
      query["Name"] = request.name;
    }

    if (!$dara.isNull(request.nfsV4Optimization)) {
      query["NfsV4Optimization"] = request.nfsV4Optimization;
    }

    if (!$dara.isNull(request.pollingInterval)) {
      query["PollingInterval"] = request.pollingInterval;
    }

    if (!$dara.isNull(request.readOnlyClientList)) {
      query["ReadOnlyClientList"] = request.readOnlyClientList;
    }

    if (!$dara.isNull(request.readOnlyUserList)) {
      query["ReadOnlyUserList"] = request.readOnlyUserList;
    }

    if (!$dara.isNull(request.readWriteClientList)) {
      query["ReadWriteClientList"] = request.readWriteClientList;
    }

    if (!$dara.isNull(request.readWriteUserList)) {
      query["ReadWriteUserList"] = request.readWriteUserList;
    }

    if (!$dara.isNull(request.remoteSync)) {
      query["RemoteSync"] = request.remoteSync;
    }

    if (!$dara.isNull(request.remoteSyncDownload)) {
      query["RemoteSyncDownload"] = request.remoteSyncDownload;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    if (!$dara.isNull(request.serverSideAlgorithm)) {
      query["ServerSideAlgorithm"] = request.serverSideAlgorithm;
    }

    if (!$dara.isNull(request.serverSideCmk)) {
      query["ServerSideCmk"] = request.serverSideCmk;
    }

    if (!$dara.isNull(request.serverSideEncryption)) {
      query["ServerSideEncryption"] = request.serverSideEncryption;
    }

    if (!$dara.isNull(request.squash)) {
      query["Squash"] = request.squash;
    }

    if (!$dara.isNull(request.transferAcceleration)) {
      query["TransferAcceleration"] = request.transferAcceleration;
    }

    if (!$dara.isNull(request.windowsAcl)) {
      query["WindowsAcl"] = request.windowsAcl;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateGatewayFileShare",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateGatewayFileShareResponse>(await this.callApi(params, req, runtime), new $_model.UpdateGatewayFileShareResponse({}));
  }

  /**
   * This operation updates the configuration of a file share for a file gateway.
   * 
   * @remarks
   * Before you call this operation, note the following:
   * - You have created and deployed a file gateway, and configured a file share.
   * - This operation updates all exposed parameters of the specified file share. If you do not want to change the value of a specific parameter, set it to its current value. Otherwise, it is reset to its default value.
   * 
   * @param request - UpdateGatewayFileShareRequest
   * @returns UpdateGatewayFileShareResponse
   */
  async updateGatewayFileShare(request: $_model.UpdateGatewayFileShareRequest): Promise<$_model.UpdateGatewayFileShareResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.updateGatewayFileShareWithOptions(request, runtime);
  }

  /**
   * Updates a gateway.
   * 
   * @remarks
   * ### [](#)Usage notes
   * When you call this operation, take note of the following items:
   * *   You can update a gateway that is only in the Running or Activated state.
   * *   During the update process, the gateway cannot respond to other requests.
   * **
   * **Warning** Updating gateways will cause temporary business interruptions. Exercise caution when performing this operation.
   * 
   * @param request - UpgradeGatewayRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpgradeGatewayResponse
   */
  async upgradeGatewayWithOptions(request: $_model.UpgradeGatewayRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UpgradeGatewayResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpgradeGateway",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpgradeGatewayResponse>(await this.callApi(params, req, runtime), new $_model.UpgradeGatewayResponse({}));
  }

  /**
   * Updates a gateway.
   * 
   * @remarks
   * ### [](#)Usage notes
   * When you call this operation, take note of the following items:
   * *   You can update a gateway that is only in the Running or Activated state.
   * *   During the update process, the gateway cannot respond to other requests.
   * **
   * **Warning** Updating gateways will cause temporary business interruptions. Exercise caution when performing this operation.
   * 
   * @param request - UpgradeGatewayRequest
   * @returns UpgradeGatewayResponse
   */
  async upgradeGateway(request: $_model.UpgradeGatewayRequest): Promise<$_model.UpgradeGatewayResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.upgradeGatewayWithOptions(request, runtime);
  }

  /**
   * Uploads gateway support information.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - You can call this operation only when the gateway is in the Running or Activated state.
   * 
   * @param request - UploadGatewayLogRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UploadGatewayLogResponse
   */
  async uploadGatewayLogWithOptions(request: $_model.UploadGatewayLogRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UploadGatewayLogResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.gatewayId)) {
      query["GatewayId"] = request.gatewayId;
    }

    if (!$dara.isNull(request.securityToken)) {
      query["SecurityToken"] = request.securityToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UploadGatewayLog",
      version: "2018-05-11",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UploadGatewayLogResponse>(await this.callApi(params, req, runtime), new $_model.UploadGatewayLogResponse({}));
  }

  /**
   * Uploads gateway support information.
   * 
   * @remarks
   * When you call this operation, note the following items:
   * - You can call this operation only when the gateway is in the Running or Activated state.
   * 
   * @param request - UploadGatewayLogRequest
   * @returns UploadGatewayLogResponse
   */
  async uploadGatewayLog(request: $_model.UploadGatewayLogRequest): Promise<$_model.UploadGatewayLogResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.uploadGatewayLogWithOptions(request, runtime);
  }

}
