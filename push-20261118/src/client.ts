// This file is auto-generated, don't edit it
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
    this._productId = "Push";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this._endpointMap = {
      'ap-northeast-1': "cloudpush.aliyuncs.com",
      'ap-northeast-2-pop': "cloudpush.aliyuncs.com",
      'ap-south-1': "cloudpush.aliyuncs.com",
      'ap-southeast-1': "cloudpush.aliyuncs.com",
      'ap-southeast-2': "cloudpush.aliyuncs.com",
      'ap-southeast-3': "cloudpush.aliyuncs.com",
      'ap-southeast-5': "cloudpush.aliyuncs.com",
      'cn-beijing': "cloudpush.aliyuncs.com",
      'cn-beijing-finance-1': "cloudpush.aliyuncs.com",
      'cn-beijing-finance-pop': "cloudpush.aliyuncs.com",
      'cn-beijing-gov-1': "cloudpush.aliyuncs.com",
      'cn-beijing-nu16-b01': "cloudpush.aliyuncs.com",
      'cn-chengdu': "cloudpush.aliyuncs.com",
      'cn-edge-1': "cloudpush.aliyuncs.com",
      'cn-fujian': "cloudpush.aliyuncs.com",
      'cn-haidian-cm12-c01': "cloudpush.aliyuncs.com",
      'cn-hangzhou': "cloudpush.aliyuncs.com",
      'cn-hangzhou-bj-b01': "cloudpush.aliyuncs.com",
      'cn-hangzhou-finance': "cloudpush.aliyuncs.com",
      'cn-hangzhou-internal-prod-1': "cloudpush.aliyuncs.com",
      'cn-hangzhou-internal-test-1': "cloudpush.aliyuncs.com",
      'cn-hangzhou-internal-test-2': "cloudpush.aliyuncs.com",
      'cn-hangzhou-internal-test-3': "cloudpush.aliyuncs.com",
      'cn-hangzhou-test-306': "cloudpush.aliyuncs.com",
      'cn-hongkong': "cloudpush.aliyuncs.com",
      'cn-hongkong-finance-pop': "cloudpush.aliyuncs.com",
      'cn-huhehaote': "cloudpush.aliyuncs.com",
      'cn-north-2-gov-1': "cloudpush.aliyuncs.com",
      'cn-qingdao': "cloudpush.aliyuncs.com",
      'cn-qingdao-nebula': "cloudpush.aliyuncs.com",
      'cn-shanghai': "cloudpush.aliyuncs.com",
      'cn-shanghai-et15-b01': "cloudpush.aliyuncs.com",
      'cn-shanghai-et2-b01': "cloudpush.aliyuncs.com",
      'cn-shanghai-finance-1': "cloudpush.aliyuncs.com",
      'cn-shanghai-inner': "cloudpush.aliyuncs.com",
      'cn-shanghai-internal-test-1': "cloudpush.aliyuncs.com",
      'cn-shenzhen': "cloudpush.aliyuncs.com",
      'cn-shenzhen-finance-1': "cloudpush.aliyuncs.com",
      'cn-shenzhen-inner': "cloudpush.aliyuncs.com",
      'cn-shenzhen-st4-d01': "cloudpush.aliyuncs.com",
      'cn-shenzhen-su18-b01': "cloudpush.aliyuncs.com",
      'cn-wuhan': "cloudpush.aliyuncs.com",
      'cn-yushanfang': "cloudpush.aliyuncs.com",
      'cn-zhangbei-na61-b01': "cloudpush.aliyuncs.com",
      'cn-zhangjiakou': "cloudpush.aliyuncs.com",
      'cn-zhangjiakou-na62-a01': "cloudpush.aliyuncs.com",
      'cn-zhengzhou-nebula-1': "cloudpush.aliyuncs.com",
      'eu-central-1': "cloudpush.aliyuncs.com",
      'eu-west-1': "cloudpush.aliyuncs.com",
      'eu-west-1-oxs': "cloudpush.aliyuncs.com",
      'me-east-1': "cloudpush.aliyuncs.com",
      'rus-west-1-pop': "cloudpush.aliyuncs.com",
      'us-east-1': "cloudpush.aliyuncs.com",
      'us-west-1': "cloudpush.aliyuncs.com",
    };
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("push", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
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
   * 绑定标签
   * 
   * @remarks
   * 将指定标签（Tag）绑定到目标设备，便于后续在 `PushV2` 中按标签条件圈选人群发送推送。
   * - **国际地域重要约束**：`KeyType` 当前**仅支持 `DEVICE`**（按设备维度绑定）；传入 `ACCOUNT` 将返回 `InvalidKeyType.Format`，传入 `ALIAS` 将返回 `RegionUnsupported`。
   * - 单次请求 `ClientKey` 最多传入 **1,000** 个设备 ID，`TagName` 最多传入 **100** 个标签（单个标签长度不超过 128 个字符）。
   * - 单个设备最多绑定 **128** 个标签，单个应用最多创建 **10,000** 个活跃标签；重复绑定相同标签时系统自动幂等去重。
   * - 若目标标签刚通过 `RemoveTag` 发起删除且仍处于异步清理冷却期，重新绑定该同名标签将返回 `TagInDeleting`（HTTP 405）。
   * 
   * @param request - BindTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns BindTagResponse
   */
  async bindTagWithOptions(request: $_model.BindTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.BindTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.clientKey)) {
      query["ClientKey"] = request.clientKey;
    }

    if (!$dara.isNull(request.keyType)) {
      query["KeyType"] = request.keyType;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "BindTag",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.BindTagResponse>(await this.callApi(params, req, runtime), new $_model.BindTagResponse({}));
  }

  /**
   * 绑定标签
   * 
   * @remarks
   * 将指定标签（Tag）绑定到目标设备，便于后续在 `PushV2` 中按标签条件圈选人群发送推送。
   * - **国际地域重要约束**：`KeyType` 当前**仅支持 `DEVICE`**（按设备维度绑定）；传入 `ACCOUNT` 将返回 `InvalidKeyType.Format`，传入 `ALIAS` 将返回 `RegionUnsupported`。
   * - 单次请求 `ClientKey` 最多传入 **1,000** 个设备 ID，`TagName` 最多传入 **100** 个标签（单个标签长度不超过 128 个字符）。
   * - 单个设备最多绑定 **128** 个标签，单个应用最多创建 **10,000** 个活跃标签；重复绑定相同标签时系统自动幂等去重。
   * - 若目标标签刚通过 `RemoveTag` 发起删除且仍处于异步清理冷却期，重新绑定该同名标签将返回 `TagInDeleting`（HTTP 405）。
   * 
   * @param request - BindTagRequest
   * @returns BindTagResponse
   */
  async bindTag(request: $_model.BindTagRequest): Promise<$_model.BindTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.bindTagWithOptions(request, runtime);
  }

  /**
   * 取消定时推送任务
   * 
   * @remarks
   * 用于取消通过 `PushV2` 或 `MassPushV2` 创建且尚未开始下发的定时推送任务（`SCHEDULED`），也可用于终止进行中的持续推送任务（`CONTINUOUS_OPEN`）。
   * - 本接口适用于国际地域（`Version=2026-11-18`，仅支持 HTTPS），需传入与创建任务时一致的 `AppKey` 与 `MessageId`。
   * - 仅当任务处于可取消状态时操作生效，并同步释放关联配额预留；若任务已开始下发、已完成或已取消，接口将返回 `TaskNotCancellable`（HTTP 409）。
   * 
   * @param request - CancelPushRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelPushResponse
   */
  async cancelPushWithOptions(request: $_model.CancelPushRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CancelPushResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.messageId)) {
      query["MessageId"] = request.messageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelPush",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelPushResponse>(await this.callApi(params, req, runtime), new $_model.CancelPushResponse({}));
  }

  /**
   * 取消定时推送任务
   * 
   * @remarks
   * 用于取消通过 `PushV2` 或 `MassPushV2` 创建且尚未开始下发的定时推送任务（`SCHEDULED`），也可用于终止进行中的持续推送任务（`CONTINUOUS_OPEN`）。
   * - 本接口适用于国际地域（`Version=2026-11-18`，仅支持 HTTPS），需传入与创建任务时一致的 `AppKey` 与 `MessageId`。
   * - 仅当任务处于可取消状态时操作生效，并同步释放关联配额预留；若任务已开始下发、已完成或已取消，接口将返回 `TaskNotCancellable`（HTTP 409）。
   * 
   * @param request - CancelPushRequest
   * @returns CancelPushResponse
   */
  async cancelPush(request: $_model.CancelPushRequest): Promise<$_model.CancelPushResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.cancelPushWithOptions(request, runtime);
  }

  /**
   * 检查应用推送证书配置状态
   * 
   * @remarks
   * 查询指定应用（`AppKey`）在国际地域的 Android 厂商通道与 iOS APNs 凭据配置及有效期状态。
   * - **国际地域 `Status` 枚举说明**：`ProductionCertInfo.Status` 与 `DevelopmentCertInfo.Status` 返回 `ACTIVE`（生效中）、`EXPIRED`（已过期）、`INACTIVE`（未启用）或 `UNCONFIGURED`（未配置），请勿仅按 `ExipreTime` 大小判断证书是否可用。
   * - 当使用 APNs P8 鉴权密钥或未配置证书时，`ExipreTime` 返回 `0`；使用 P12 证书时返回 Unix 毫秒级时间戳（单位：ms）。
   * - `Android` 字段仅反映国际地域支持的厂商通道（FCM、华为、荣耀、OPPO）是否已配置可用凭据。
   * 
   * @param request - CheckCertificateRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckCertificateResponse
   */
  async checkCertificateWithOptions(request: $_model.CheckCertificateRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckCertificateResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckCertificate",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckCertificateResponse>(await this.callApi(params, req, runtime), new $_model.CheckCertificateResponse({}));
  }

  /**
   * 检查应用推送证书配置状态
   * 
   * @remarks
   * 查询指定应用（`AppKey`）在国际地域的 Android 厂商通道与 iOS APNs 凭据配置及有效期状态。
   * - **国际地域 `Status` 枚举说明**：`ProductionCertInfo.Status` 与 `DevelopmentCertInfo.Status` 返回 `ACTIVE`（生效中）、`EXPIRED`（已过期）、`INACTIVE`（未启用）或 `UNCONFIGURED`（未配置），请勿仅按 `ExipreTime` 大小判断证书是否可用。
   * - 当使用 APNs P8 鉴权密钥或未配置证书时，`ExipreTime` 返回 `0`；使用 P12 证书时返回 Unix 毫秒级时间戳（单位：ms）。
   * - `Android` 字段仅反映国际地域支持的厂商通道（FCM、华为、荣耀、OPPO）是否已配置可用凭据。
   * 
   * @param request - CheckCertificateRequest
   * @returns CheckCertificateResponse
   */
  async checkCertificate(request: $_model.CheckCertificateRequest): Promise<$_model.CheckCertificateResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkCertificateWithOptions(request, runtime);
  }

  /**
   * 批量检查设备有效性
   * 
   * @remarks
   * 用于批量检查指定设备 ID 列表在当前应用（`AppKey`）中的注册与可用状态，便于业务侧排查无效或未注册设备。
   * - 单次请求 `DeviceIds` 以英文逗号分隔，最多支持校验 **1,000** 个设备 ID。
   * - 仅校验当前地域（`ap-southeast-1`）该应用下的 Android 与 iOS 设备注册记录。
   * 
   * @param request - CheckDevicesRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CheckDevicesResponse
   */
  async checkDevicesWithOptions(request: $_model.CheckDevicesRequest, runtime: $dara.RuntimeOptions): Promise<$_model.CheckDevicesResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.deviceIds)) {
      query["DeviceIds"] = request.deviceIds;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "CheckDevices",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.CheckDevicesResponse>(await this.callApi(params, req, runtime), new $_model.CheckDevicesResponse({}));
  }

  /**
   * 批量检查设备有效性
   * 
   * @remarks
   * 用于批量检查指定设备 ID 列表在当前应用（`AppKey`）中的注册与可用状态，便于业务侧排查无效或未注册设备。
   * - 单次请求 `DeviceIds` 以英文逗号分隔，最多支持校验 **1,000** 个设备 ID。
   * - 仅校验当前地域（`ap-southeast-1`）该应用下的 Android 与 iOS 设备注册记录。
   * 
   * @param request - CheckDevicesRequest
   * @returns CheckDevicesResponse
   */
  async checkDevices(request: $_model.CheckDevicesRequest): Promise<$_model.CheckDevicesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.checkDevicesWithOptions(request, runtime);
  }

  /**
   * 查询应用标签列表
   * 
   * @remarks
   * 查询指定应用（`AppKey`）下已创建的全部活跃标签名称列表。
   * - 国际地域（`2026-11-18`）默认最多返回 **10,000** 条标签记录，按标签名称字典序排列。
   * - 返回结果会自动过滤已调用 `RemoveTag` 处于异步删除中（`DELETING`）的标签以及系统内部保留标签。
   * 
   * @param request - ListTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListTagsResponse
   */
  async listTagsWithOptions(request: $_model.ListTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.ListTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListTags",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListTagsResponse>(await this.callApi(params, req, runtime), new $_model.ListTagsResponse({}));
  }

  /**
   * 查询应用标签列表
   * 
   * @remarks
   * 查询指定应用（`AppKey`）下已创建的全部活跃标签名称列表。
   * - 国际地域（`2026-11-18`）默认最多返回 **10,000** 条标签记录，按标签名称字典序排列。
   * - 返回结果会自动过滤已调用 `RemoveTag` 处于异步删除中（`DELETING`）的标签以及系统内部保留标签。
   * 
   * @param request - ListTagsRequest
   * @returns ListTagsResponse
   */
  async listTags(request: $_model.ListTagsRequest): Promise<$_model.ListTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.listTagsWithOptions(request, runtime);
  }

  /**
   * 新版批量推送接口
   * 
   * @remarks
   * *请确保在使用该接口前，已充分了解 EMAS 移动推送产品的[收费方式和价格](https://help.aliyun.com/document_detail/434638.html)。**
   * 在短时间内需要向大量不同设备或账号分别发送差异化内容的业务场景下，直接循环单推容易触发 QPS 限流。本接口支持单次最多传入 **100** 个独立的 `PushTask` 推送任务，按顺序返回对应的 `MessageIds` 列表。
   * - 本接口适用于国际地域（新加坡 `ap-southeast-1`，API 版本 `2026-11-18`，仅支持 HTTPS），继承 `PushV2` 的全部国际地域能力与通道约束。
   * - `PushTasks` 中每条任务的 `Action` 仅支持 `PUSH_IMMEDIATELY`（立即推送）与 `SCHEDULED_PUSH`（定时推送）。
   * - 每条任务的 `Target.Type` 仅支持 `DEVICE` 与 `ACCOUNT`（国际地域默认关闭 `ALIAS`，不支持 `TAG`/`ALL`/`FILE` 及短信补发 `Options.Sms`）。
   * 
   * @param tmpReq - MassPushV2Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns MassPushV2Response
   */
  async massPushV2WithOptions(tmpReq: $_model.MassPushV2Request, runtime: $dara.RuntimeOptions): Promise<$_model.MassPushV2Response> {
    tmpReq.validate();
    let request = new $_model.MassPushV2ShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.pushTasks)) {
      request.pushTasksShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.pushTasks, "PushTasks", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.idempotentToken)) {
      query["IdempotentToken"] = request.idempotentToken;
    }

    if (!$dara.isNull(request.pushTasksShrink)) {
      query["PushTasks"] = request.pushTasksShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "MassPushV2",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.MassPushV2Response>(await this.callApi(params, req, runtime), new $_model.MassPushV2Response({}));
  }

  /**
   * 新版批量推送接口
   * 
   * @remarks
   * *请确保在使用该接口前，已充分了解 EMAS 移动推送产品的[收费方式和价格](https://help.aliyun.com/document_detail/434638.html)。**
   * 在短时间内需要向大量不同设备或账号分别发送差异化内容的业务场景下，直接循环单推容易触发 QPS 限流。本接口支持单次最多传入 **100** 个独立的 `PushTask` 推送任务，按顺序返回对应的 `MessageIds` 列表。
   * - 本接口适用于国际地域（新加坡 `ap-southeast-1`，API 版本 `2026-11-18`，仅支持 HTTPS），继承 `PushV2` 的全部国际地域能力与通道约束。
   * - `PushTasks` 中每条任务的 `Action` 仅支持 `PUSH_IMMEDIATELY`（立即推送）与 `SCHEDULED_PUSH`（定时推送）。
   * - 每条任务的 `Target.Type` 仅支持 `DEVICE` 与 `ACCOUNT`（国际地域默认关闭 `ALIAS`，不支持 `TAG`/`ALL`/`FILE` 及短信补发 `Options.Sms`）。
   * 
   * @param request - MassPushV2Request
   * @returns MassPushV2Response
   */
  async massPushV2(request: $_model.MassPushV2Request): Promise<$_model.MassPushV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.massPushV2WithOptions(request, runtime);
  }

  /**
   * 新版高级推送接口
   * 
   * @remarks
   * *请确保在使用该接口前，已充分了解 EMAS 移动推送产品的[收费方式和价格](https://help.aliyun.com/document_detail/434638.html)。**
   * 本接口适用于国际地域（新加坡 `ap-southeast-1`，API 版本 `2026-11-18`，接入点 `emaspush.ap-southeast-1.aliyuncs.com`，仅支持 HTTPS 协议），支持 **Android** 与 **iOS** 平台推送（暂不支持 HarmonyOS）。
   * - 应用按创建时所属地域严格隔离，调用时需传入归属于当前地域的 `AppKey`，跨地域调用将返回 `AppRegionMismatch`。
   * - Android 厂商通道支持 FCM、华为、荣耀与 OPPO（暂不支持小米、vivo、魅族及 Android ACCS 通道）；iOS 支持 APNs（P8/P12）与自有长连（ELS）。
   * - 国际地域暂不支持短信补发（`Options.Sms`）、别名推送（`Target.Type=ALIAS`）及纯 `NOT` 标签表达式，传入将返回 `RegionUnsupported` 或参数校验错误。
   * - 纯 FCM 透传消息载荷（`Title` + `Body` JSON）上限为 2,800 字节；全量/标签广播任务默认间隔 1 秒流控，超限返回 `Throttling.User`。
   * 
   * @param tmpReq - PushV2Request
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns PushV2Response
   */
  async pushV2WithOptions(tmpReq: $_model.PushV2Request, runtime: $dara.RuntimeOptions): Promise<$_model.PushV2Response> {
    tmpReq.validate();
    let request = new $_model.PushV2ShrinkRequest({ });
    OpenApiUtil.convert(tmpReq, request);
    if (!$dara.isNull(tmpReq.pushTask)) {
      request.pushTaskShrink = OpenApiUtil.arrayToStringWithSpecifiedStyle(tmpReq.pushTask, "PushTask", "json");
    }

    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.idempotentToken)) {
      query["IdempotentToken"] = request.idempotentToken;
    }

    if (!$dara.isNull(request.pushTaskShrink)) {
      query["PushTask"] = request.pushTaskShrink;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "PushV2",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.PushV2Response>(await this.callApi(params, req, runtime), new $_model.PushV2Response({}));
  }

  /**
   * 新版高级推送接口
   * 
   * @remarks
   * *请确保在使用该接口前，已充分了解 EMAS 移动推送产品的[收费方式和价格](https://help.aliyun.com/document_detail/434638.html)。**
   * 本接口适用于国际地域（新加坡 `ap-southeast-1`，API 版本 `2026-11-18`，接入点 `emaspush.ap-southeast-1.aliyuncs.com`，仅支持 HTTPS 协议），支持 **Android** 与 **iOS** 平台推送（暂不支持 HarmonyOS）。
   * - 应用按创建时所属地域严格隔离，调用时需传入归属于当前地域的 `AppKey`，跨地域调用将返回 `AppRegionMismatch`。
   * - Android 厂商通道支持 FCM、华为、荣耀与 OPPO（暂不支持小米、vivo、魅族及 Android ACCS 通道）；iOS 支持 APNs（P8/P12）与自有长连（ELS）。
   * - 国际地域暂不支持短信补发（`Options.Sms`）、别名推送（`Target.Type=ALIAS`）及纯 `NOT` 标签表达式，传入将返回 `RegionUnsupported` 或参数校验错误。
   * - 纯 FCM 透传消息载荷（`Title` + `Body` JSON）上限为 2,800 字节；全量/标签广播任务默认间隔 1 秒流控，超限返回 `Throttling.User`。
   * 
   * @param request - PushV2Request
   * @returns PushV2Response
   */
  async pushV2(request: $_model.PushV2Request): Promise<$_model.PushV2Response> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.pushV2WithOptions(request, runtime);
  }

  /**
   * 查询设备详情
   * 
   * @remarks
   * 查询单个已注册设备在当前应用（`AppKey`）下的详细信息，包括平台类型、推送开关、长连接在线态、绑定账号、标签及最近活跃时间。
   * - `DeviceType` 返回全大写平台标识（`ANDROID` 或 `IOS`），国际地域不包含 HarmonyOS 设备。
   * - `DeviceToken` 返回当前主活跃通道地址并强制进行安全脱敏展示。
   * - 国际地域暂不支持手机号绑定与别名（Alias）能力，`PhoneNumber` 与 `Alias` 默认返回空字符串；`LastOnlineTime` 采用 ISO 8601 UTC 格式。
   * 
   * @param request - QueryDeviceInfoRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDeviceInfoResponse
   */
  async queryDeviceInfoWithOptions(request: $_model.QueryDeviceInfoRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDeviceInfoResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.deviceId)) {
      query["DeviceId"] = request.deviceId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDeviceInfo",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDeviceInfoResponse>(await this.callApi(params, req, runtime), new $_model.QueryDeviceInfoResponse({}));
  }

  /**
   * 查询设备详情
   * 
   * @remarks
   * 查询单个已注册设备在当前应用（`AppKey`）下的详细信息，包括平台类型、推送开关、长连接在线态、绑定账号、标签及最近活跃时间。
   * - `DeviceType` 返回全大写平台标识（`ANDROID` 或 `IOS`），国际地域不包含 HarmonyOS 设备。
   * - `DeviceToken` 返回当前主活跃通道地址并强制进行安全脱敏展示。
   * - 国际地域暂不支持手机号绑定与别名（Alias）能力，`PhoneNumber` 与 `Alias` 默认返回空字符串；`LastOnlineTime` 采用 ISO 8601 UTC 格式。
   * 
   * @param request - QueryDeviceInfoRequest
   * @returns QueryDeviceInfoResponse
   */
  async queryDeviceInfo(request: $_model.QueryDeviceInfoRequest): Promise<$_model.QueryDeviceInfoResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryDeviceInfoWithOptions(request, runtime);
  }

  /**
   * 设备新增与留存
   * 
   * @remarks
   * 查询应用维度的每日新增设备数（`NEW`）或累计设备总数（`TOTAL`）统计数据。
   * - **统计时区与周期限制**：国际地域统一按 **UTC（零时区）** 切日，仅支持按天返回；`StartTime` 与 `EndTime` 均采用 ISO 8601 UTC 格式（`YYYY-MM-DDThh:mm:ssZ`），查询跨度最长不超过 **31 天**，且 `StartTime` 不可晚于 `EndTime` 或当前时间。
   * - `DeviceType` 支持 `ALL`、`ANDROID`、`iOS`（国际地域不包含 HarmonyOS 数据），不传默认 `ALL`。
   * 
   * @param request - QueryDeviceStatRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDeviceStatResponse
   */
  async queryDeviceStatWithOptions(request: $_model.QueryDeviceStatRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDeviceStatResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.deviceType)) {
      query["DeviceType"] = request.deviceType;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.queryType)) {
      query["QueryType"] = request.queryType;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDeviceStat",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDeviceStatResponse>(await this.callApi(params, req, runtime), new $_model.QueryDeviceStatResponse({}));
  }

  /**
   * 设备新增与留存
   * 
   * @remarks
   * 查询应用维度的每日新增设备数（`NEW`）或累计设备总数（`TOTAL`）统计数据。
   * - **统计时区与周期限制**：国际地域统一按 **UTC（零时区）** 切日，仅支持按天返回；`StartTime` 与 `EndTime` 均采用 ISO 8601 UTC 格式（`YYYY-MM-DDThh:mm:ssZ`），查询跨度最长不超过 **31 天**，且 `StartTime` 不可晚于 `EndTime` 或当前时间。
   * - `DeviceType` 支持 `ALL`、`ANDROID`、`iOS`（国际地域不包含 HarmonyOS 数据），不传默认 `ALL`。
   * 
   * @param request - QueryDeviceStatRequest
   * @returns QueryDeviceStatResponse
   */
  async queryDeviceStat(request: $_model.QueryDeviceStatRequest): Promise<$_model.QueryDeviceStatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryDeviceStatWithOptions(request, runtime);
  }

  /**
   * 按账号查询绑定设备列表
   * 
   * @remarks
   * 查询指定业务账号（`Account`）在当前应用（`AppKey`）下已绑定的全部有效设备 ID 列表。
   * - `Account` 参数按 UTF-8 编码强校验，最大长度不超过 **64 字节**。
   * - 查询直接回查当前地域设备主表，返回结果按 `DeviceId` 升序排列。
   * 
   * @param request - QueryDevicesByAccountRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryDevicesByAccountResponse
   */
  async queryDevicesByAccountWithOptions(request: $_model.QueryDevicesByAccountRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryDevicesByAccountResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.account)) {
      query["Account"] = request.account;
    }

    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryDevicesByAccount",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryDevicesByAccountResponse>(await this.callApi(params, req, runtime), new $_model.QueryDevicesByAccountResponse({}));
  }

  /**
   * 按账号查询绑定设备列表
   * 
   * @remarks
   * 查询指定业务账号（`Account`）在当前应用（`AppKey`）下已绑定的全部有效设备 ID 列表。
   * - `Account` 参数按 UTF-8 编码强校验，最大长度不超过 **64 字节**。
   * - 查询直接回查当前地域设备主表，返回结果按 `DeviceId` 升序排列。
   * 
   * @param request - QueryDevicesByAccountRequest
   * @returns QueryDevicesByAccountResponse
   */
  async queryDevicesByAccount(request: $_model.QueryDevicesByAccountRequest): Promise<$_model.QueryDevicesByAccountResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryDevicesByAccountWithOptions(request, runtime);
  }

  /**
   * 查询推送记录列表
   * 
   * @remarks
   * 分页查询指定应用（`AppKey`）的历史推送任务记录，支持按消息类型、目标类型、触发来源与标题/正文关键字组合筛选。
   * - `StartTime` 与 `EndTime` 为必填项，时间跨度不超过 **31 天**，底层记录默认保留约 **30 天**；所有返回时间字段（`PushTime`）均采用 ISO 8601 UTC 格式。
   * - 建议使用 `PageSize`（1~100，默认 20）配合 `NextToken` 游标翻页（兼容传统 `Page` 页码翻页）。
   * - 国际地域不包含 HarmonyOS 及 `ALIAS` 类型的历史推送记录。
   * 
   * @param request - QueryPushRecordsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPushRecordsResponse
   */
  async queryPushRecordsWithOptions(request: $_model.QueryPushRecordsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPushRecordsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.keyword)) {
      query["Keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["MaxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["NextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.page)) {
      query["Page"] = request.page;
    }

    if (!$dara.isNull(request.pageSize)) {
      query["PageSize"] = request.pageSize;
    }

    if (!$dara.isNull(request.pushType)) {
      query["PushType"] = request.pushType;
    }

    if (!$dara.isNull(request.source)) {
      query["Source"] = request.source;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    if (!$dara.isNull(request.target)) {
      query["Target"] = request.target;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPushRecords",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPushRecordsResponse>(await this.callApi(params, req, runtime), new $_model.QueryPushRecordsResponse({}));
  }

  /**
   * 查询推送记录列表
   * 
   * @remarks
   * 分页查询指定应用（`AppKey`）的历史推送任务记录，支持按消息类型、目标类型、触发来源与标题/正文关键字组合筛选。
   * - `StartTime` 与 `EndTime` 为必填项，时间跨度不超过 **31 天**，底层记录默认保留约 **30 天**；所有返回时间字段（`PushTime`）均采用 ISO 8601 UTC 格式。
   * - 建议使用 `PageSize`（1~100，默认 20）配合 `NextToken` 游标翻页（兼容传统 `Page` 页码翻页）。
   * - 国际地域不包含 HarmonyOS 及 `ALIAS` 类型的历史推送记录。
   * 
   * @param request - QueryPushRecordsRequest
   * @returns QueryPushRecordsResponse
   */
  async queryPushRecords(request: $_model.QueryPushRecordsRequest): Promise<$_model.QueryPushRecordsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryPushRecordsWithOptions(request, runtime);
  }

  /**
   * 查询应用维度推送统计
   * 
   * @remarks
   * 查询指定应用（`AppKey`）按天聚合的推送全链路统计数据（受理数、送出数、到达数、打开数、清除数）。
   * - **国际地域说明**：`Granularity` 当前仅支持 `DAY`（按天统计，T+1 生效），统一按 **UTC（零时区）** 切日；查询跨度不超过 **31 天**。
   * - 国际地域暂不支持短信补发功能，返回结果中的 5 个 `Sms*` 短信统计字段恒为空值（`null`）。
   * 
   * @param request - QueryPushStatByAppRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPushStatByAppResponse
   */
  async queryPushStatByAppWithOptions(request: $_model.QueryPushStatByAppRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPushStatByAppResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.granularity)) {
      query["Granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPushStatByApp",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPushStatByAppResponse>(await this.callApi(params, req, runtime), new $_model.QueryPushStatByAppResponse({}));
  }

  /**
   * 查询应用维度推送统计
   * 
   * @remarks
   * 查询指定应用（`AppKey`）按天聚合的推送全链路统计数据（受理数、送出数、到达数、打开数、清除数）。
   * - **国际地域说明**：`Granularity` 当前仅支持 `DAY`（按天统计，T+1 生效），统一按 **UTC（零时区）** 切日；查询跨度不超过 **31 天**。
   * - 国际地域暂不支持短信补发功能，返回结果中的 5 个 `Sms*` 短信统计字段恒为空值（`null`）。
   * 
   * @param request - QueryPushStatByAppRequest
   * @returns QueryPushStatByAppResponse
   */
  async queryPushStatByApp(request: $_model.QueryPushStatByAppRequest): Promise<$_model.QueryPushStatByAppResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryPushStatByAppWithOptions(request, runtime);
  }

  /**
   * 查询消息级推送与回执统计
   * 
   * @remarks
   * 查询单条推送消息（`MessageId`）在全生命周期各阶段的汇总统计计数。
   * - **数据窗口说明**：默认返回 T+1 离线权威统计数据，保留窗口为近 **14 天**（UTC 今日前 14 天至昨日）；当日新发送尚未完成 T+1 汇总前可能返回空列表。
   * - 国际地域暂不支持短信补发，返回结果中的 5 个 `Sms*` 字段恒为空值（`null`）。
   * 
   * @param request - QueryPushStatByMsgRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryPushStatByMsgResponse
   */
  async queryPushStatByMsgWithOptions(request: $_model.QueryPushStatByMsgRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryPushStatByMsgResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.messageId)) {
      query["MessageId"] = request.messageId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryPushStatByMsg",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryPushStatByMsgResponse>(await this.callApi(params, req, runtime), new $_model.QueryPushStatByMsgResponse({}));
  }

  /**
   * 查询消息级推送与回执统计
   * 
   * @remarks
   * 查询单条推送消息（`MessageId`）在全生命周期各阶段的汇总统计计数。
   * - **数据窗口说明**：默认返回 T+1 离线权威统计数据，保留窗口为近 **14 天**（UTC 今日前 14 天至昨日）；当日新发送尚未完成 T+1 汇总前可能返回空列表。
   * - 国际地域暂不支持短信补发，返回结果中的 5 个 `Sms*` 字段恒为空值（`null`）。
   * 
   * @param request - QueryPushStatByMsgRequest
   * @returns QueryPushStatByMsgResponse
   */
  async queryPushStatByMsg(request: $_model.QueryPushStatByMsgRequest): Promise<$_model.QueryPushStatByMsgResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryPushStatByMsgWithOptions(request, runtime);
  }

  /**
   * 查询对象已绑标签
   * 
   * @remarks
   * 查询单个设备在当前移动推送应用下已绑定的标签列表，自动过滤正在删除中的标签。
   * - **国际地域重要约束**：`KeyType` 当前**仅支持 `DEVICE`**；传入 `ACCOUNT` 将返回 `InvalidKeyType.Format`，传入 `ALIAS` 将返回 `RegionUnsupported`。
   * - 每次查询仅支持传入单个设备 ID（`ClientKey`）。
   * 
   * @param request - QueryTagsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryTagsResponse
   */
  async queryTagsWithOptions(request: $_model.QueryTagsRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryTagsResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.clientKey)) {
      query["ClientKey"] = request.clientKey;
    }

    if (!$dara.isNull(request.keyType)) {
      query["KeyType"] = request.keyType;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryTags",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryTagsResponse>(await this.callApi(params, req, runtime), new $_model.QueryTagsResponse({}));
  }

  /**
   * 查询对象已绑标签
   * 
   * @remarks
   * 查询单个设备在当前移动推送应用下已绑定的标签列表，自动过滤正在删除中的标签。
   * - **国际地域重要约束**：`KeyType` 当前**仅支持 `DEVICE`**；传入 `ACCOUNT` 将返回 `InvalidKeyType.Format`，传入 `ALIAS` 将返回 `RegionUnsupported`。
   * - 每次查询仅支持传入单个设备 ID（`ClientKey`）。
   * 
   * @param request - QueryTagsRequest
   * @returns QueryTagsResponse
   */
  async queryTags(request: $_model.QueryTagsRequest): Promise<$_model.QueryTagsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryTagsWithOptions(request, runtime);
  }

  /**
   * 去重设备统计
   * 
   * @remarks
   * 查询应用维度的去重活跃设备统计数据（T+1 预计算口径，用于账单与活跃规模核对）。
   * - **统计时区与周期限制**：国际地域统一按 **UTC（零时区）** 切日；按 `DAY` 查询时间跨度不超过 **31 天**，按 `MONTH` 查询跨度不超过 **366 天**（超限分别返回 `InvalidPeriod.ExceedMonth` / `InvalidPeriod.ExceedYear`）。
   * - `Granularity` 区分大小写，仅支持 `DAY` 或 `MONTH`，传入其他值返回 `Invalid.Parameter`（HTTP 400）。
   * 
   * @param request - QueryUniqueDeviceStatRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns QueryUniqueDeviceStatResponse
   */
  async queryUniqueDeviceStatWithOptions(request: $_model.QueryUniqueDeviceStatRequest, runtime: $dara.RuntimeOptions): Promise<$_model.QueryUniqueDeviceStatResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.endTime)) {
      query["EndTime"] = request.endTime;
    }

    if (!$dara.isNull(request.granularity)) {
      query["Granularity"] = request.granularity;
    }

    if (!$dara.isNull(request.startTime)) {
      query["StartTime"] = request.startTime;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "QueryUniqueDeviceStat",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.QueryUniqueDeviceStatResponse>(await this.callApi(params, req, runtime), new $_model.QueryUniqueDeviceStatResponse({}));
  }

  /**
   * 去重设备统计
   * 
   * @remarks
   * 查询应用维度的去重活跃设备统计数据（T+1 预计算口径，用于账单与活跃规模核对）。
   * - **统计时区与周期限制**：国际地域统一按 **UTC（零时区）** 切日；按 `DAY` 查询时间跨度不超过 **31 天**，按 `MONTH` 查询跨度不超过 **366 天**（超限分别返回 `InvalidPeriod.ExceedMonth` / `InvalidPeriod.ExceedYear`）。
   * - `Granularity` 区分大小写，仅支持 `DAY` 或 `MONTH`，传入其他值返回 `Invalid.Parameter`（HTTP 400）。
   * 
   * @param request - QueryUniqueDeviceStatRequest
   * @returns QueryUniqueDeviceStatResponse
   */
  async queryUniqueDeviceStat(request: $_model.QueryUniqueDeviceStatRequest): Promise<$_model.QueryUniqueDeviceStatResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.queryUniqueDeviceStatWithOptions(request, runtime);
  }

  /**
   * 删除应用标签
   * 
   * @remarks
   * 删除当前应用（`AppKey`）下的指定标签名称。
   * - 调用成功后标签会立即标记为删除中（`DELETING`），后台将异步清理所有设备的该标签绑定关系，耗时取决于该标签绑定的设备规模。
   * - **删除冷却期提示**：在后台异步清理完成前，请勿重新绑定或重建同名标签；冷却期内调用 `BindTag` 绑定同名标签将返回 `TagInDeleting`（HTTP 405）。建议同一应用删除并重建同名标签至少间隔 5 分钟以上。
   * 
   * @param request - RemoveTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns RemoveTagResponse
   */
  async removeTagWithOptions(request: $_model.RemoveTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.RemoveTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "RemoveTag",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.RemoveTagResponse>(await this.callApi(params, req, runtime), new $_model.RemoveTagResponse({}));
  }

  /**
   * 删除应用标签
   * 
   * @remarks
   * 删除当前应用（`AppKey`）下的指定标签名称。
   * - 调用成功后标签会立即标记为删除中（`DELETING`），后台将异步清理所有设备的该标签绑定关系，耗时取决于该标签绑定的设备规模。
   * - **删除冷却期提示**：在后台异步清理完成前，请勿重新绑定或重建同名标签；冷却期内调用 `BindTag` 绑定同名标签将返回 `TagInDeleting`（HTTP 405）。建议同一应用删除并重建同名标签至少间隔 5 分钟以上。
   * 
   * @param request - RemoveTagRequest
   * @returns RemoveTagResponse
   */
  async removeTag(request: $_model.RemoveTagRequest): Promise<$_model.RemoveTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.removeTagWithOptions(request, runtime);
  }

  /**
   * 解绑标签
   * 
   * @remarks
   * 用于解除一个或多个设备与指定标签的绑定关系，解绑后设备不再命中该标签的后续推送。
   * - **国际地域重要约束**：`KeyType` 当前**仅支持 `DEVICE`**；传入 `ACCOUNT` 将返回 `InvalidKeyType.Format`，传入 `ALIAS` 将返回 `RegionUnsupported`。
   * - 单次请求 `ClientKey` 最多支持 **1,000** 个设备 ID，`TagName` 最多支持 **100** 个标签，单个标签长度不超过 128 个字符。
   * - 解绑操作仅移除设备与标签的关联关系，不会删除应用维度的标签定义；如需彻底删除标签请调用 `RemoveTag`。
   * 
   * @param request - UnbindTagRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UnbindTagResponse
   */
  async unbindTagWithOptions(request: $_model.UnbindTagRequest, runtime: $dara.RuntimeOptions): Promise<$_model.UnbindTagResponse> {
    request.validate();
    let query = { };
    if (!$dara.isNull(request.appKey)) {
      query["AppKey"] = request.appKey;
    }

    if (!$dara.isNull(request.clientKey)) {
      query["ClientKey"] = request.clientKey;
    }

    if (!$dara.isNull(request.keyType)) {
      query["KeyType"] = request.keyType;
    }

    if (!$dara.isNull(request.tagName)) {
      query["TagName"] = request.tagName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "UnbindTag",
      version: "2026-11-18",
      protocol: "HTTPS",
      pathname: "/",
      method: "POST",
      authType: "AK",
      style: "RPC",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UnbindTagResponse>(await this.callApi(params, req, runtime), new $_model.UnbindTagResponse({}));
  }

  /**
   * 解绑标签
   * 
   * @remarks
   * 用于解除一个或多个设备与指定标签的绑定关系，解绑后设备不再命中该标签的后续推送。
   * - **国际地域重要约束**：`KeyType` 当前**仅支持 `DEVICE`**；传入 `ACCOUNT` 将返回 `InvalidKeyType.Format`，传入 `ALIAS` 将返回 `RegionUnsupported`。
   * - 单次请求 `ClientKey` 最多支持 **1,000** 个设备 ID，`TagName` 最多支持 **100** 个标签，单个标签长度不超过 128 个字符。
   * - 解绑操作仅移除设备与标签的关联关系，不会删除应用维度的标签定义；如需彻底删除标签请调用 `RemoveTag`。
   * 
   * @param request - UnbindTagRequest
   * @returns UnbindTagResponse
   */
  async unbindTag(request: $_model.UnbindTagRequest): Promise<$_model.UnbindTagResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    return await this.unbindTagWithOptions(request, runtime);
  }

}
