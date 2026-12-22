// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NodeAttributes } from "./NodeAttributes";
import { ClusterStateChangeReason } from "./ClusterStateChangeReason";
import { SubscriptionConfig } from "./SubscriptionConfig";
import { Tag } from "./Tag";


export class Cluster extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * c-b933c5aac8fe****
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * emrtest
   */
  clusterName?: string;
  /**
   * @remarks
   * The cluster status. Valid values:
   * - STARTING: Starting.
   * - START_FAILED: Start failed.
   * - BOOTSTRAPPING: Bootstrap action initialization.
   * - RUNNING: Running.
   * - TERMINATING: Terminating.
   * - TERMINATED: Terminated.
   * - TERMINATED_WITH_ERRORS: Terminated due to exceptions.
   * - TERMINATE_FAILED: Termination failed.
   * 
   * @example
   * RUNNING
   */
  clusterState?: string;
  /**
   * @remarks
   * The cluster type. Valid values:
   * - DATALAKE: New-version data lake.
   * - OLAP: Data analytics.
   * - DATAFLOW: Real-time data stream.
   * - DATASERVING: Data serving.
   * - CUSTOM: Custom hybrid cluster.
   * - HADOOP: Legacy data lake.
   * 
   * @example
   * DATALAKE
   */
  clusterType?: string;
  /**
   * @remarks
   * The timestamp when the cluster was created. The value is the total number of milliseconds from January 1, 1970 (00:00:00 GMT) to the time when the cluster was created.
   * 
   * @example
   * 1592837465784
   */
  createTime?: number;
  /**
   * @remarks
   * The deletion protection.
   * 
   * @example
   * false
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The application deployment mode of the cluster. Valid values:
   * - NORMAL: Non-high-availability deployment.
   * - HA: High-availability deployment.
   * 
   * @example
   * HA
   */
  deployMode?: string;
  /**
   * @remarks
   * The cluster description.
   * 
   * @example
   * EMR cluster
   */
  description?: string;
  /**
   * @remarks
   * The EMR default role.
   * 
   * @example
   * AliyunEMRDefaultRole
   */
  emrDefaultRole?: string;
  /**
   * @remarks
   * The timestamp when the cluster was deleted. The value is the total number of milliseconds from January 1, 1970 (00:00:00 GMT) to the time when the cluster was deleted.
   * 
   * @example
   * 1592837465784
   */
  endTime?: number;
  /**
   * @remarks
   * The timestamp when the cluster expires. The value is the total number of milliseconds from January 1, 1970 (00:00:00 GMT) to the time when the cluster expires.
   * 
   * @example
   * 1592837465784
   */
  expireTime?: number;
  /**
   * @remarks
   * The node attributes.
   */
  nodeAttributes?: NodeAttributes;
  /**
   * @remarks
   * The payment type. Valid values:
   * - PayAsYouGo: Pay-as-you-go.
   * - Subscription: Subscription.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * The UNIX timestamp when the cluster became active. The value is the total number of milliseconds from January 1, 1970 (00:00:00 GMT) to the available time of the cluster.
   * 
   * @example
   * 1592837465784
   */
  readyTime?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The EMR release version.
   * 
   * @example
   * EMR-5.8.0
   */
  releaseVersion?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfmzabjyop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The Kerberos safe mode pattern of the cluster. Valid values:
   * - NORMAL: Normal pattern. Kerberos is not enabled.
   * - KERBEROS: Kerberos pattern is enabled.
   * 
   * @example
   * NORMAL
   */
  securityMode?: string;
  /**
   * @remarks
   * The reason for the cluster status change.
   */
  stateChangeReason?: ClusterStateChangeReason;
  /**
   * @remarks
   * The subscription configuration.
   */
  subscriptionConfig?: SubscriptionConfig;
  /**
   * @remarks
   * The cluster tags.
   */
  tags?: Tag[];
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      clusterState: 'ClusterState',
      clusterType: 'ClusterType',
      createTime: 'CreateTime',
      deletionProtection: 'DeletionProtection',
      deployMode: 'DeployMode',
      description: 'Description',
      emrDefaultRole: 'EmrDefaultRole',
      endTime: 'EndTime',
      expireTime: 'ExpireTime',
      nodeAttributes: 'NodeAttributes',
      paymentType: 'PaymentType',
      readyTime: 'ReadyTime',
      regionId: 'RegionId',
      releaseVersion: 'ReleaseVersion',
      resourceGroupId: 'ResourceGroupId',
      securityMode: 'SecurityMode',
      stateChangeReason: 'StateChangeReason',
      subscriptionConfig: 'SubscriptionConfig',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      clusterState: 'string',
      clusterType: 'string',
      createTime: 'number',
      deletionProtection: 'boolean',
      deployMode: 'string',
      description: 'string',
      emrDefaultRole: 'string',
      endTime: 'number',
      expireTime: 'number',
      nodeAttributes: NodeAttributes,
      paymentType: 'string',
      readyTime: 'number',
      regionId: 'string',
      releaseVersion: 'string',
      resourceGroupId: 'string',
      securityMode: 'string',
      stateChangeReason: ClusterStateChangeReason,
      subscriptionConfig: SubscriptionConfig,
      tags: { 'type': 'array', 'itemType': Tag },
    };
  }

  validate() {
    if(this.nodeAttributes && typeof (this.nodeAttributes as any).validate === 'function') {
      (this.nodeAttributes as any).validate();
    }
    if(this.stateChangeReason && typeof (this.stateChangeReason as any).validate === 'function') {
      (this.stateChangeReason as any).validate();
    }
    if(this.subscriptionConfig && typeof (this.subscriptionConfig as any).validate === 'function') {
      (this.subscriptionConfig as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

