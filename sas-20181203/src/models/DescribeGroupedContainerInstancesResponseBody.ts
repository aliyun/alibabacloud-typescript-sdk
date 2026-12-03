// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGroupedContainerInstancesResponseBodyGroupedContainerInstanceList extends $dara.Model {
  /**
   * @remarks
   * The list of node deployment profiles verified by the server.
   */
  agentDeploymentProfiles?: string[];
  /**
   * @remarks
   * The client detection status. Valid values:
   * - **NOT_INSTALLED**: Not installed.
   * - **DETECTED**: Client detected.
   * - **UNKNOWN**: Unknown.
   * - **UNSUPPORTED**: Not supported.
   * 
   * @example
   * DETECTED
   */
  agentInstallState?: string;
  /**
   * @remarks
   * Specifies whether the current version meets the verifiable agent deployment conditions.
   */
  agentInstallSupported?: boolean;
  /**
   * @remarks
   * The number of alerts generated for the current pod, application, namespace, or cluster.
   * 
   * @example
   * 1
   */
  alarmCount?: number;
  /**
   * @remarks
   * The name of the application.
   * 
   * @example
   * oss-liveness-probe
   */
  appName?: string;
  /**
   * @remarks
   * The audit status. For multi-cloud managed clusters, the value is **UNSUPPORTED** in the current phase. Valid values:
   * - **DISABLED**: Disabled.
   * - **SYNC_SUCCEEDED**: Synchronization succeeded.
   * - **SYNC_FAILED**: Synchronization failed.
   * - **UNSUPPORTED**: Not supported.
   * - **UNKNOWN**: Unknown.
   * 
   * @example
   * UNSUPPORTED
   */
  auditLogStatus?: string;
  /**
   * @remarks
   * The audit capability. Valid values:
   * - **SUPPORTED**: Supported.
   * - **UNSUPPORTED_CURRENT_PHASE**: Not supported in the current phase.
   * 
   * @example
   * UNSUPPORTED_CURRENT_PHASE
   */
  auditLogSupport?: string;
  /**
   * @remarks
   * The ID of the cluster.
   * 
   * @example
   * cf3824769c85441b4bf3****
   */
  clusterId?: string;
  /**
   * @remarks
   * The display category of the cluster. Valid values:
   * - **MANAGED**: Managed cluster.
   * - **SELF_MANAGED**: Self-managed cluster.
   * 
   * @example
   * MANAGED
   */
  clusterKind?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * @example
   * test
   */
  clusterName?: string;
  /**
   * @remarks
   * The cluster product. Valid values:
   * - **ACK**: Container Service for Kubernetes (ACK).
   * - **EKS**: Amazon Elastic Kubernetes Service (EKS).
   * - **AKS**: Azure Kubernetes Service (AKS).
   * - **GKE**: Google Kubernetes Engine (GKE).
   * - **TKE**: Tencent Kubernetes Engine (TKE).
   * - **VKE**: Volcengine Kubernetes Engine (VKE).
   * 
   * @example
   * EKS
   */
  clusterProduct?: string;
  /**
   * @remarks
   * The type of the cluster. Valid values:
   * - **Kubernetes**: Dedicated Kubernetes cluster.
   * - **ManagedKubernetes**: Standard managed cluster (edge cluster).
   * - **Ask**: Standard serverless cluster.
   * 
   * @example
   * ManagedKubernetes
   */
  clusterType?: string;
  /**
   * @remarks
   * The timestamp when the cluster was created. Unit: milliseconds.
   * 
   * @example
   * 1600076893000
   */
  createTime?: number;
  /**
   * @remarks
   * The running status of the cluster. Valid values:
   * - **running**: The cluster is running.
   * - **stopped**: The cluster is stopped.
   * - **deleted**: The cluster is deleted.
   * - **delete_failed**: The cluster failed to be deleted.
   * - **failed**: The cluster failed to be created.
   * 
   * @example
   * running
   */
  custerState?: string;
  /**
   * @remarks
   * The total number of baselines detected in the current pod, application, namespace, or cluster.
   * 
   * @example
   * 20
   */
  hcCount?: number;
  /**
   * @remarks
   * The number of unique host UUIDs in the union of hosts associated with the trusted cloud and the agent.
   * 
   * @example
   * 1
   */
  hostCount?: number;
  /**
   * @remarks
   * The IP address of the host in the container cluster.
   * 
   * @example
   * 172.114.XX.XX
   */
  hostIp?: string;
  /**
   * @remarks
   * The container image.
   * 
   * @example
   * registry-vpc.ap-southeast-5.aliyuncs.com/log-service-release/sls-connector:1.1.77
   */
  image?: string;
  /**
   * @remarks
   * The digest value of the image.
   * 
   * @example
   * 58e58c013f70bbfde140c8a55c1078074b3483479428d4069aa946827fd566cf
   */
  imageDigest?: string;
  /**
   * @remarks
   * The name of the image repository.
   * 
   * @example
   * test-003
   */
  imageRepoName?: string;
  /**
   * @remarks
   * The namespace of the image repository.
   * 
   * @example
   * name001
   */
  imageRepoNamespace?: string;
  /**
   * @remarks
   * The tag of the image repository.
   * 
   * @example
   * dev-20220512-2
   */
  imageRepoTag?: string;
  /**
   * @remarks
   * The UUID of the image.
   * 
   * @example
   * e4bdec1d9ba7e0967111a7ea467c****
   */
  imageUuid?: string;
  /**
   * @remarks
   * The reason why the agent cannot be installed or the deployment conditions are not verified. Credentials are not included.
   * 
   * @example
   * PROFILE_UNSUPPORTED
   */
  installUnsupportedReason?: string;
  /**
   * @remarks
   * The number of hosts that have trusted client evidence. If the number is unknown, the value is empty.
   * 
   * @example
   * 1
   */
  installedHostCount?: number;
  /**
   * @remarks
   * The number of pods, applications, clusters, or namespaces returned.
   * 
   * @example
   * 9
   */
  instanceCount?: number;
  /**
   * @remarks
   * The ID of the server instance.
   * 
   * @example
   * i-8vb9ul5xec4tua4q****
   */
  instanceId?: string;
  /**
   * @remarks
   * The namespace of the cluster.
   * 
   * @example
   * kube-system
   */
  namespace?: string;
  /**
   * @remarks
   * The number of independent cloud node directories. This does not represent the number of hosts or clients.
   * 
   * @example
   * 2
   */
  nodeCount?: number;
  /**
   * @remarks
   * The name of the pod.
   * 
   * @example
   * csi-plugin-2n****
   */
  pod?: string;
  /**
   * @remarks
   * The IP address of the pod.
   * 
   * @example
   * 172.114.XX.XX
   */
  podIp?: string;
  /**
   * @remarks
   * The stable account, subscription, or project identifier of the vendor. Credentials are not included.
   * 
   * @example
   * 1234567890**
   */
  providerAccountId?: string;
  /**
   * @remarks
   * The complete cluster resource identifier of the vendor.
   * 
   * @example
   * arn:aws-cn:eks:cn-north-1:1234567890**:cluster/example-cluster
   */
  providerClusterId?: string;
  /**
   * @remarks
   * The actual time when the cluster was created in the cloud. The value is a UNIX timestamp in milliseconds in UTC. If the time is unknown, the value is empty.
   * 
   * @example
   * 1735689600000
   */
  providerCreatedAt?: number;
  /**
   * @remarks
   * The region of the cloud vendor. This is different from the public RegionId of POP.
   * 
   * @example
   * cn-north-1
   */
  providerRegionId?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The risk assessment status. Valid values:
   * - **ASSESSED**: Assessed.
   * - **UNKNOWN**: Unknown.
   * 
   * @example
   * UNKNOWN
   */
  riskAssessmentState?: string;
  /**
   * @remarks
   * The number of at-risk instances.
   * 
   * @example
   * 1
   */
  riskInstanceCount?: number;
  /**
   * @remarks
   * The risk level. Valid values:
   * 
   * - **high**: High risk.
   * - **medium**: Medium risk.
   * - **low**: Low risk.
   * 
   * @example
   * low
   */
  riskLevel?: string;
  /**
   * @remarks
   * The risk status. Valid values:
   * - **NO**: No risk.
   * - **YES**: Risk exists.
   * 
   * @example
   * NO
   */
  riskStatus?: string;
  /**
   * @remarks
   * The source of the cluster. The value is not inferred based on the host vendor. Valid values:
   * - **ACK**: ACK cluster.
   * - **SELF_MANAGED**: Self-managed cluster.
   * - **MULTICLOUD**: Multi-cloud cluster.
   * 
   * @example
   * MULTICLOUD
   */
  sourceType?: string;
  /**
   * @remarks
   * Specifies whether log audit synchronization is enabled for the cluster. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  syncOpen?: number;
  /**
   * @remarks
   * The log audit synchronization status of the cluster. Valid values:
   * - **0**: Synchronization failed.
   * - **1**: Synchronization succeeded.
   * 
   * @example
   * 1
   */
  syncStatus?: number;
  /**
   * @remarks
   * The identifier of the cloud vendor. For multi-cloud clusters, the original identifier is used.
   * 
   * @example
   * 7
   */
  vendor?: number;
  /**
   * @remarks
   * The number of vulnerabilities detected in the current pod, application, namespace, or cluster.
   * 
   * @example
   * 1
   */
  vulCount?: number;
  static names(): { [key: string]: string } {
    return {
      agentDeploymentProfiles: 'AgentDeploymentProfiles',
      agentInstallState: 'AgentInstallState',
      agentInstallSupported: 'AgentInstallSupported',
      alarmCount: 'AlarmCount',
      appName: 'AppName',
      auditLogStatus: 'AuditLogStatus',
      auditLogSupport: 'AuditLogSupport',
      clusterId: 'ClusterId',
      clusterKind: 'ClusterKind',
      clusterName: 'ClusterName',
      clusterProduct: 'ClusterProduct',
      clusterType: 'ClusterType',
      createTime: 'CreateTime',
      custerState: 'CusterState',
      hcCount: 'HcCount',
      hostCount: 'HostCount',
      hostIp: 'HostIp',
      image: 'Image',
      imageDigest: 'ImageDigest',
      imageRepoName: 'ImageRepoName',
      imageRepoNamespace: 'ImageRepoNamespace',
      imageRepoTag: 'ImageRepoTag',
      imageUuid: 'ImageUuid',
      installUnsupportedReason: 'InstallUnsupportedReason',
      installedHostCount: 'InstalledHostCount',
      instanceCount: 'InstanceCount',
      instanceId: 'InstanceId',
      namespace: 'Namespace',
      nodeCount: 'NodeCount',
      pod: 'Pod',
      podIp: 'PodIp',
      providerAccountId: 'ProviderAccountId',
      providerClusterId: 'ProviderClusterId',
      providerCreatedAt: 'ProviderCreatedAt',
      providerRegionId: 'ProviderRegionId',
      regionId: 'RegionId',
      riskAssessmentState: 'RiskAssessmentState',
      riskInstanceCount: 'RiskInstanceCount',
      riskLevel: 'RiskLevel',
      riskStatus: 'RiskStatus',
      sourceType: 'SourceType',
      syncOpen: 'SyncOpen',
      syncStatus: 'SyncStatus',
      vendor: 'Vendor',
      vulCount: 'VulCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentDeploymentProfiles: { 'type': 'array', 'itemType': 'string' },
      agentInstallState: 'string',
      agentInstallSupported: 'boolean',
      alarmCount: 'number',
      appName: 'string',
      auditLogStatus: 'string',
      auditLogSupport: 'string',
      clusterId: 'string',
      clusterKind: 'string',
      clusterName: 'string',
      clusterProduct: 'string',
      clusterType: 'string',
      createTime: 'number',
      custerState: 'string',
      hcCount: 'number',
      hostCount: 'number',
      hostIp: 'string',
      image: 'string',
      imageDigest: 'string',
      imageRepoName: 'string',
      imageRepoNamespace: 'string',
      imageRepoTag: 'string',
      imageUuid: 'string',
      installUnsupportedReason: 'string',
      installedHostCount: 'number',
      instanceCount: 'number',
      instanceId: 'string',
      namespace: 'string',
      nodeCount: 'number',
      pod: 'string',
      podIp: 'string',
      providerAccountId: 'string',
      providerClusterId: 'string',
      providerCreatedAt: 'number',
      providerRegionId: 'string',
      regionId: 'string',
      riskAssessmentState: 'string',
      riskInstanceCount: 'number',
      riskLevel: 'string',
      riskStatus: 'string',
      sourceType: 'string',
      syncOpen: 'number',
      syncStatus: 'number',
      vendor: 'number',
      vulCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.agentDeploymentProfiles)) {
      $dara.Model.validateArray(this.agentDeploymentProfiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGroupedContainerInstancesResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of container assets displayed on the current page in a paging query.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of container assets displayed per page in a paging query. Default value: **20**, which indicates that 20 container assets are displayed on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of container assets returned.
   * 
   * @example
   * 25
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGroupedContainerInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of container assets returned.
   */
  groupedContainerInstanceList?: DescribeGroupedContainerInstancesResponseBodyGroupedContainerInstanceList[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeGroupedContainerInstancesResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. This unique identifier is generated by Alibaba Cloud for the request and can be used for troubleshooting.
   * 
   * @example
   * 4E5BFDCF-B9DD-430D-9DA4-151BCB581C9D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      groupedContainerInstanceList: 'GroupedContainerInstanceList',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupedContainerInstanceList: { 'type': 'array', 'itemType': DescribeGroupedContainerInstancesResponseBodyGroupedContainerInstanceList },
      pageInfo: DescribeGroupedContainerInstancesResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groupedContainerInstanceList)) {
      $dara.Model.validateArray(this.groupedContainerInstanceList);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

