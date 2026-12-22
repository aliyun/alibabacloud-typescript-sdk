// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ClusterStateChangeReason } from "./ClusterStateChangeReason";
import { Tag } from "./Tag";


export class ClusterSummary extends $dara.Model {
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
   * The cluster state. Valid values:
   * - STARTING: Starting.
   * - START_FAILED: Start failed.
   * - BOOTSTRAPPING: Initializing bootstrap actions.
   * - RUNNING: Running.
   * - TERMINATING: Terminating.
   * - TERMINATED: Terminated.
   * - TERMINATED_WITH_ERRORS: Terminated due to an exception.
   * - TERMINATE_FAILED: Termination failed.
   * 
   * @example
   * RUNNING
   */
  clusterState?: string;
  /**
   * @remarks
   * The cluster type. Valid values:
   * - DATALAKE: New data lake.
   * - OLAP: Data analytics.
   * - DATAFLOW: Real-time data streaming.
   * - DATASERVING: Data serving.
   * 
   * @example
   * DATALAKE
   */
  clusterType?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1592837465788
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
   * The cluster description.
   * 
   * @example
   * EMR cluster
   */
  description?: string;
  /**
   * @remarks
   * The EMR service role.
   * 
   * @example
   * AliyunEMRDefaultRole
   */
  emrDefaultRole?: string;
  /**
   * @remarks
   * The deletion time.
   * 
   * @example
   * 1592837485788
   */
  endTime?: number;
  /**
   * @remarks
   * The expiration time.
   * 
   * @example
   * 1592837475788
   */
  expireTime?: number;
  /**
   * @remarks
   * The billing method. Valid values:
   * - PayAsYouGo: Pay-as-you-go.
   * - Subscription: Subscription.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * The active time.
   * 
   * @example
   * 1592837465788
   */
  readyTime?: number;
  /**
   * @remarks
   * The EMR release.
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
   * The failure cause.
   */
  stateChangeReason?: ClusterStateChangeReason;
  /**
   * @remarks
   * The list of tags.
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
      description: 'Description',
      emrDefaultRole: 'EmrDefaultRole',
      endTime: 'EndTime',
      expireTime: 'ExpireTime',
      paymentType: 'PaymentType',
      readyTime: 'ReadyTime',
      releaseVersion: 'ReleaseVersion',
      resourceGroupId: 'ResourceGroupId',
      stateChangeReason: 'StateChangeReason',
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
      description: 'string',
      emrDefaultRole: 'string',
      endTime: 'number',
      expireTime: 'number',
      paymentType: 'string',
      readyTime: 'number',
      releaseVersion: 'string',
      resourceGroupId: 'string',
      stateChangeReason: ClusterStateChangeReason,
      tags: { 'type': 'array', 'itemType': Tag },
    };
  }

  validate() {
    if(this.stateChangeReason && typeof (this.stateChangeReason as any).validate === 'function') {
      (this.stateChangeReason as any).validate();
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

