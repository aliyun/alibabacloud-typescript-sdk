// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { PaiDashboardImportMountSummary } from "./PaiDashboardImportMountSummary";
import { PaiDashboardImportMount } from "./PaiDashboardImportMount";
import { PaiDashboardPodResources } from "./PaiDashboardPodResources";


export class PaiDashboard extends $dara.Model {
  /**
   * @remarks
   * The ID of the managed Dashboard instance.
   * 
   * @example
   * pdb0123456789abc
   */
  dashboardId?: string;
  /**
   * @remarks
   * The user-specified name of the instance.
   * 
   * @example
   * training-dashboard
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether to request enabling public network write access. This does not mean that the public network endpoint is ready.
   * 
   * @example
   * false
   */
  enablePublicIngest?: boolean;
  /**
   * @remarks
   * The reason for the instance operation or resource preparation failure. This is returned only when a failure occurs.
   * 
   * @example
   * Insufficient quota
   */
  failureReason?: string;
  /**
   * @remarks
   * The server-side import path whitelist. Whitelist details are returned only by GetPaiDashboard. An empty array disables path import.
   * 
   * @example
   * ["/mnt/imports/a1b2c3d4e5f6/experiments/2026"]
   */
  importAllowlist?: string[];
  /**
   * @remarks
   * The reason why the import configuration is incomplete or rolled back.
   * 
   * @example
   * The imported dataset version is not published yet.
   */
  importFailureReason?: string;
  /**
   * @remarks
   * The import mount summary, including the count, storage type, and publish status.
   */
  importMountSummary?: PaiDashboardImportMountSummary;
  /**
   * @remarks
   * The read-only mounts and container paths. Mount details are returned only by GetPaiDashboard.
   */
  importMounts?: PaiDashboardImportMount[];
  /**
   * @remarks
   * The import configuration status. A value of Published indicates that the configuration has been published to the workload.
   * 
   * @example
   * Published
   */
  importStatus?: string;
  /**
   * @remarks
   * The ID of the NAS data source used for persistence in the workspace.
   * 
   * @example
   * d-nasexample
   */
  nasDataSourceId?: string;
  /**
   * @remarks
   * The absolute subdirectory in NAS dedicated to the instance.
   * 
   * @example
   * /dashboards/training-dashboard
   */
  nasPath?: string;
  /**
   * @remarks
   * The direct mount URI for the home directory. This is returned by GetPaiDashboard when URI direct mounting is used.
   * 
   * @example
   * nas://0b7974854d.cn-hangzhou/training/
   */
  nasUri?: string;
  /**
   * @remarks
   * The resource configuration for a single pod.
   * 
   * @example
   * {"Cpu":2,"MemoryGiB":4,"Gpu":0}
   */
  podResources?: PaiDashboardPodResources;
  /**
   * @remarks
   * The quota queue priority of the Dashboard. Valid values: 1 to 9. Default value: 9.
   * 
   * @example
   * 9
   */
  priority?: number;
  /**
   * @remarks
   * The private IP address of the current instance in the user VPC. This may change when the pod is rebuilt.
   * 
   * @example
   * 192.0.2.10
   */
  privateIp?: string;
  /**
   * @remarks
   * The ID of the elastic IP address (EIP) in NAT mode.
   * 
   * @example
   * eip-bp1example
   */
  publicEipId?: string;
  /**
   * @remarks
   * The ID of the configured NAT gateway or public NLB.
   * 
   * @example
   * ngw-bp1example
   */
  publicGatewayId?: string;
  /**
   * @remarks
   * The public network access method, which can be NAT or NLB. Default value: NLB.
   * 
   * @example
   * NAT
   */
  publicGatewayType?: string;
  /**
   * @remarks
   * The verified public network forwarding endpoint, which can be the public IP address of the NAT gateway or the NLB domain name. This is used for troubleshooting.
   * 
   * @example
   * sdk.example.com
   */
  publicIngestEndpoint?: string;
  /**
   * @remarks
   * The effective public network access port, including the automatically allocated port.
   * 
   * @example
   * 32097
   */
  publicIngestPort?: number;
  /**
   * @remarks
   * The supplementary description of the public network write status, which can be used to troubleshoot the cause of the not-ready state.
   * 
   * @example
   * Listener is being prepared
   */
  publicIngestReason?: string;
  /**
   * @remarks
   * The public network write status. Valid values: Disabled, Pending, Invalid, and Ready.
   * 
   * @example
   * Ready
   */
  publicIngestStatus?: string;
  /**
   * @remarks
   * The full HTTPS URL for public network access. This is returned only when the public network listener, certificate, source restrictions, and routing are all ready.
   * 
   * @example
   * https://sdk.example.com:32097/
   */
  publicIngestUrl?: string;
  /**
   * @remarks
   * The requested public port in the configuration. A value of 0 indicates automatic allocation.
   * 
   * @example
   * 32097
   */
  publicPort?: number;
  /**
   * @remarks
   * The ID of the quota used by the instance.
   * 
   * @example
   * quota-example01
   */
  quotaId?: string;
  /**
   * @remarks
   * The configuration version of the instance. Obtain the latest value from the details before writing.
   * 
   * @example
   * 3
   */
  revision?: number;
  /**
   * @remarks
   * The listening port of the Dashboard SDK container. Default value: 8197.
   * 
   * @example
   * 8197
   */
  sdkPort?: number;
  /**
   * @remarks
   * The SDK service name. Default value: Dashboard SDK.
   * 
   * @example
   * Dashboard SDK
   */
  sdkServiceName?: string;
  /**
   * @remarks
   * The ID of the security group used by the instance.
   * 
   * @example
   * sg-bp1example
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The current lifecycle status of the instance.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the vSwitch used by the instance.
   * 
   * @example
   * vsw-bp1example
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The private DNS write URL for the Dashboard SDK. This is returned when the instance is running and the private DNS is ready, allowing SDKs in the user VPC to write data.
   * 
   * @example
   * http://pdb0123456789abc-sdk.pai.internal:8197
   */
  vpcDomainIngestUrl?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) to which the instance belongs.
   * 
   * @example
   * vpc-bp1example
   */
  vpcId?: string;
  /**
   * @remarks
   * The full HTTPS URL for VPC SDK write access.
   * 
   * @example
   * https://sdk-internal.example.com/
   */
  vpcIngestUrl?: string;
  /**
   * @remarks
   * The backend port of the PAI web proxy, which is not exposed to training clients.
   * 
   * @example
   * 8196
   */
  webPort?: number;
  /**
   * @remarks
   * The web URL that requires PAI logon and workspace authorization.
   * 
   * @example
   * https://dashboard.example.com/
   */
  webUrl?: string;
  /**
   * @remarks
   * The ID of the workspace to which the instance belongs.
   * 
   * @example
   * 123456
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      displayName: 'DisplayName',
      enablePublicIngest: 'EnablePublicIngest',
      failureReason: 'FailureReason',
      importAllowlist: 'ImportAllowlist',
      importFailureReason: 'ImportFailureReason',
      importMountSummary: 'ImportMountSummary',
      importMounts: 'ImportMounts',
      importStatus: 'ImportStatus',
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
      dashboardId: 'string',
      displayName: 'string',
      enablePublicIngest: 'boolean',
      failureReason: 'string',
      importAllowlist: { 'type': 'array', 'itemType': 'string' },
      importFailureReason: 'string',
      importMountSummary: PaiDashboardImportMountSummary,
      importMounts: { 'type': 'array', 'itemType': PaiDashboardImportMount },
      importStatus: 'string',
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

