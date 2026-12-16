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
   * Specifies whether to request to enable public network write access. This does not mean that the public network ingress is ready.
   * 
   * @example
   * false
   */
  enablePublicIngest?: boolean;
  /**
   * @remarks
   * The reason for the failure of the instance operation or resource preparation. This parameter is returned only when a failure occurs.
   * 
   * @example
   * Insufficient quota
   */
  failureReason?: string;
  /**
   * @remarks
   * The server-side import path whitelist. Only the GetPaiDashboard operation returns the whitelist details. An empty array disables path import.
   * 
   * @example
   * ["experiments/2026"]
   */
  importAllowlist?: string[];
  /**
   * @remarks
   * The reason why the import configuration is not completed or has been rolled back.
   * 
   * @example
   * The imported dataset version is not published yet.
   */
  importFailureReason?: string;
  /**
   * @remarks
   * The summary of import mounts, including the count, dataset type, and publish status.
   */
  importMountSummary?: PaiDashboardImportMountSummary;
  /**
   * @remarks
   * The read-only mounts and container paths. Only the GetPaiDashboard operation returns the mount details.
   */
  importMounts?: PaiDashboardImportMount[];
  /**
   * @remarks
   * The status of the import configuration. A value of Published indicates that the configuration has been published to the workload.
   * 
   * @example
   * Published
   */
  importStatus?: string;
  /**
   * @remarks
   * The ID of the Network Attached Storage (NAS) data source used for persistence within the workspace.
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
   * The resource configuration for a single pod.
   * 
   * @example
   * {"Cpu":2,"MemoryGiB":4,"Gpu":0}
   */
  podResources?: PaiDashboardPodResources;
  /**
   * @remarks
   * The priority of the quota queue for the Dashboard. Valid values: 1 to 9. If not specified, the default value is 9.
   * 
   * @example
   * 9
   */
  priority?: number;
  /**
   * @remarks
   * The private IP address of the network interface for the current instance in the user VPC. This IP address may change when the pod is rebuilt.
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
   * The ID of the configured NAT gateway or public Network Load Balancer (NLB).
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
   * The verified public network forwarding endpoint, which can be a NAT public IP address or an NLB domain name. This parameter is used for troubleshooting.
   * 
   * @example
   * sdk.example.com
   */
  publicIngestEndpoint?: string;
  /**
   * @remarks
   * The effective public network access port, including the result of automatic allocation.
   * 
   * @example
   * 32097
   */
  publicIngestPort?: number;
  /**
   * @remarks
   * The supplementary description of the public network write status, which can be used to troubleshoot the cause of the unready state.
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
   * The full HTTPS URL for public network access. This parameter is returned only when the public network listener, certificate, source restriction, and routing are all ready.
   * 
   * @example
   * https://sdk.example.com:32097/
   */
  publicIngestUrl?: string;
  /**
   * @remarks
   * The public port requested in the configuration. A value of 0 indicates automatic allocation.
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
   * The private DNS write URL for the Dashboard SDK. This parameter is returned when the instance is running and the private DNS is ready, allowing SDKs in the user VPC to write data.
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
   * The full HTTPS URL for VPC SDK write operations.
   * 
   * @example
   * https://sdk-internal.example.com/
   */
  vpcIngestUrl?: string;
  /**
   * @remarks
   * The backend port of the Platform for AI (PAI) web proxy, which is not exposed to the training client.
   * 
   * @example
   * 8196
   */
  webPort?: number;
  /**
   * @remarks
   * The web URL that requires Platform for AI (PAI) logon and workspace authorization.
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

