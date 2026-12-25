// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { PaiDashboardImportMountSummary } from "./PaiDashboardImportMountSummary";
import { PaiDashboardImportMount } from "./PaiDashboardImportMount";
import { PaiDashboardPodResources } from "./PaiDashboardPodResources";


export class PaiDashboard extends $dara.Model {
  /**
   * @remarks
   * 实例创建时间，采用 RFC 3339 格式
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  creationTime?: string;
  /**
   * @remarks
   * 实例创建人的用户 ID
   * 
   * @example
   * 123456789
   */
  creatorId?: string;
  /**
   * @remarks
   * 托管 Dashboard 实例 ID
   * 
   * @example
   * pdb0123456789abc
   */
  dashboardId?: string;
  /**
   * @remarks
   * 用户指定的实例名称
   * 
   * @example
   * training-dashboard
   */
  displayName?: string;
  /**
   * @remarks
   * 是否申请开启公网写入；不等同于公网入口已就绪
   * 
   * @example
   * false
   */
  enablePublicIngest?: boolean;
  /**
   * @remarks
   * 实例操作或资源准备失败的原因，有失败时返回
   * 
   * @example
   * Insufficient quota
   */
  failureReason?: string;
  /**
   * @remarks
   * 仅 GetPaiDashboard 返回白名单明细。空数组关闭路径导入。
   * 
   * @example
   * ["/mnt/imports/a1b2c3d4e5f6/experiments/2026"]
   */
  importAllowlist?: string[];
  /**
   * @example
   * The imported dataset version is not published yet.
   */
  importFailureReason?: string;
  /**
   * @remarks
   * 包含数量、存储类型和发布状态。
   */
  importMountSummary?: PaiDashboardImportMountSummary;
  /**
   * @remarks
   * 仅 GetPaiDashboard 返回挂载明细。
   */
  importMounts?: PaiDashboardImportMount[];
  /**
   * @remarks
   * Published 表示配置已向工作负载发布。
   * 
   * @example
   * Published
   */
  importStatus?: string;
  /**
   * @remarks
   * 列表中的实例记录更新时间，采用 RFC 3339 格式
   * 
   * @example
   * 2026-12-21T00:00:00Z
   */
  modifiedTime?: string;
  /**
   * @remarks
   * 工作空间内用于持久化的 NAS 数据源 ID
   * 
   * @example
   * d-nasexample
   */
  nasDataSourceId?: string;
  /**
   * @remarks
   * NAS 内专供该实例使用的绝对子目录
   * 
   * @example
   * /dashboards/training-dashboard
   */
  nasPath?: string;
  /**
   * @remarks
   * 主目录使用 URI 直挂时，由 GetPaiDashboard 返回。
   * 
   * @example
   * nas://0b7974854d.cn-hangzhou/training/
   */
  nasUri?: string;
  /**
   * @remarks
   * 单个 Pod 的资源配置
   * 
   * @example
   * {"Cpu":2,"MemoryGiB":4,"Gpu":0}
   */
  podResources?: PaiDashboardPodResources;
  /**
   * @remarks
   * Dashboard 的 Quota 队列优先级，取值 1–9。未设置的实例使用 9。
   * 
   * @example
   * 9
   */
  priority?: number;
  /**
   * @remarks
   * 当前实例用户 VPC 网卡 IP，可随 Pod 重建变化
   * 
   * @example
   * 192.0.2.10
   */
  privateIp?: string;
  /**
   * @remarks
   * NAT 模式下的弹性公网 IP ID
   * 
   * @example
   * eip-bp1example
   */
  publicEipId?: string;
  /**
   * @remarks
   * 配置的 NAT 网关或公网 NLB ID
   * 
   * @example
   * ngw-bp1example
   */
  publicGatewayId?: string;
  /**
   * @remarks
   * 公网接入方式 NAT 或 NLB，未配置时默认为 NLB
   * 
   * @example
   * NAT
   */
  publicGatewayType?: string;
  /**
   * @remarks
   * 已验证的公网转发地址：NAT 公网 IP 或 NLB 域名，供排查使用
   * 
   * @example
   * sdk.example.com
   */
  publicIngestEndpoint?: string;
  /**
   * @remarks
   * 已生效的实际公网访问端口，包含自动分配结果
   * 
   * @example
   * 32097
   */
  publicIngestPort?: number;
  /**
   * @remarks
   * 公网写入状态的补充说明，可用于定位未就绪原因
   * 
   * @example
   * Listener is being prepared
   */
  publicIngestReason?: string;
  /**
   * @remarks
   * 公网写入状态：Disabled、Pending、Invalid 或 Ready
   * 
   * @example
   * Ready
   */
  publicIngestStatus?: string;
  /**
   * @remarks
   * 仅当公网监听、证书、来源限制和路由均就绪时返回完整 HTTPS 地址
   * 
   * @example
   * https://sdk.example.com:32097/
   */
  publicIngestUrl?: string;
  /**
   * @remarks
   * 配置中要求的公网端口，0 表示自动分配
   * 
   * @example
   * 32097
   */
  publicPort?: number;
  /**
   * @remarks
   * 实例使用的 quota ID
   * 
   * @example
   * quota-example01
   */
  quotaId?: string;
  /**
   * @remarks
   * 实例配置版本，写入前从详情获取最新值
   * 
   * @example
   * 3
   */
  revision?: number;
  /**
   * @remarks
   * Dashboard SDK 容器监听端口，默认 8197
   * 
   * @example
   * 8197
   */
  sdkPort?: number;
  /**
   * @remarks
   * SDK 服务名称，默认 Dashboard SDK
   * 
   * @example
   * Dashboard SDK
   */
  sdkServiceName?: string;
  /**
   * @remarks
   * 实例使用的安全组 ID
   * 
   * @example
   * sg-bp1example
   */
  securityGroupId?: string;
  /**
   * @remarks
   * 实例当前的生命周期状态
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * 实例使用的交换机 ID
   * 
   * @example
   * vsw-bp1example
   */
  vSwitchId?: string;
  /**
   * @remarks
   * 实例运行且私网 DNS 就绪时返回，供用户 VPC 内的 SDK 写入数据。
   * 
   * @example
   * http://pdb0123456789abc-sdk.pai.internal:8197
   */
  vpcDomainIngestUrl?: string;
  /**
   * @remarks
   * 实例所属专有网络 ID
   * 
   * @example
   * vpc-bp1example
   */
  vpcId?: string;
  /**
   * @remarks
   * VPC SDK 写入的完整 HTTPS 地址
   * 
   * @example
   * https://sdk-internal.example.com/
   */
  vpcIngestUrl?: string;
  /**
   * @remarks
   * PAI 网页代理的后端端口，不对训练客户端暴露
   * 
   * @example
   * 8196
   */
  webPort?: number;
  /**
   * @remarks
   * 需要 PAI 登录和工作空间授权的网页地址
   * 
   * @example
   * https://dashboard.example.com/
   */
  webUrl?: string;
  /**
   * @remarks
   * 实例所属工作空间 ID
   * 
   * @example
   * 123456
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      creatorId: 'CreatorId',
      dashboardId: 'DashboardId',
      displayName: 'DisplayName',
      enablePublicIngest: 'EnablePublicIngest',
      failureReason: 'FailureReason',
      importAllowlist: 'ImportAllowlist',
      importFailureReason: 'ImportFailureReason',
      importMountSummary: 'ImportMountSummary',
      importMounts: 'ImportMounts',
      importStatus: 'ImportStatus',
      modifiedTime: 'ModifiedTime',
      nasDataSourceId: 'NasDataSourceId',
      nasPath: 'NasPath',
      nasUri: 'NasUri',
      podResources: 'PodResources',
      priority: 'Priority',
      privateIp: 'PrivateIp',
      publicEipId: 'PublicEipId',
      publicGatewayId: 'PublicGatewayId',
      publicGatewayType: 'PublicGatewayType',
      publicIngestEndpoint: 'PublicIngestEndpoint',
      publicIngestPort: 'PublicIngestPort',
      publicIngestReason: 'PublicIngestReason',
      publicIngestStatus: 'PublicIngestStatus',
      publicIngestUrl: 'PublicIngestUrl',
      publicPort: 'PublicPort',
      quotaId: 'QuotaId',
      revision: 'Revision',
      sdkPort: 'SdkPort',
      sdkServiceName: 'SdkServiceName',
      securityGroupId: 'SecurityGroupId',
      status: 'Status',
      vSwitchId: 'VSwitchId',
      vpcDomainIngestUrl: 'VpcDomainIngestUrl',
      vpcId: 'VpcId',
      vpcIngestUrl: 'VpcIngestUrl',
      webPort: 'WebPort',
      webUrl: 'WebUrl',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      creatorId: 'string',
      dashboardId: 'string',
      displayName: 'string',
      enablePublicIngest: 'boolean',
      failureReason: 'string',
      importAllowlist: { 'type': 'array', 'itemType': 'string' },
      importFailureReason: 'string',
      importMountSummary: PaiDashboardImportMountSummary,
      importMounts: { 'type': 'array', 'itemType': PaiDashboardImportMount },
      importStatus: 'string',
      modifiedTime: 'string',
      nasDataSourceId: 'string',
      nasPath: 'string',
      nasUri: 'string',
      podResources: PaiDashboardPodResources,
      priority: 'number',
      privateIp: 'string',
      publicEipId: 'string',
      publicGatewayId: 'string',
      publicGatewayType: 'string',
      publicIngestEndpoint: 'string',
      publicIngestPort: 'number',
      publicIngestReason: 'string',
      publicIngestStatus: 'string',
      publicIngestUrl: 'string',
      publicPort: 'number',
      quotaId: 'string',
      revision: 'number',
      sdkPort: 'number',
      sdkServiceName: 'string',
      securityGroupId: 'string',
      status: 'string',
      vSwitchId: 'string',
      vpcDomainIngestUrl: 'string',
      vpcId: 'string',
      vpcIngestUrl: 'string',
      webPort: 'number',
      webUrl: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.importAllowlist)) {
      $dara.Model.validateArray(this.importAllowlist);
    }
    if(this.importMountSummary && typeof (this.importMountSummary as any).validate === 'function') {
      (this.importMountSummary as any).validate();
    }
    if(Array.isArray(this.importMounts)) {
      $dara.Model.validateArray(this.importMounts);
    }
    if(this.podResources && typeof (this.podResources as any).validate === 'function') {
      (this.podResources as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

