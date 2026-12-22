// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ApplicationConfig } from "./ApplicationConfig";
import { Application } from "./Application";
import { Script } from "./Script";
import { NodeAttributes } from "./NodeAttributes";
import { NodeGroupConfig } from "./NodeGroupConfig";
import { SubscriptionConfig } from "./SubscriptionConfig";
import { Tag } from "./Tag";


export class CreateClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The application configurations. Valid values for the number of array elements N: 1 to 1000.
   */
  applicationConfigs?: ApplicationConfig[];
  /**
   * @remarks
   * The application list. Valid values for the number of array elements N: 1 to 100.
   * 
   * This parameter is required.
   */
  applications?: Application[];
  /**
   * @remarks
   * The bootstrap script array. Valid values for the number of array elements N: 1 to 10.
   */
  bootstrapScripts?: Script[];
  /**
   * @remarks
   * The client token for idempotence. Calls with the same client token return the same result. A maximum of one cluster can be created for each client token.
   * 
   * @example
   * A7D960FA-6DBA-5E07-8746-A63E3E4D****
   */
  clientToken?: string;
  /**
   * @remarks
   * The cluster name. The name must be 1 to 128 characters in length. It must start with a letter or a Chinese character and cannot start with http:// or https://. It can contain Chinese characters, letters, digits, colons (:), underscores (_), periods (.), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * emrtest
   */
  clusterName?: string;
  /**
   * @remarks
   * The cluster type. Valid values:
   * - DATALAKE: new data lake.
   * - OLAP: data analytics.
   * - DATAFLOW: real-time data streaming.
   * - DATASERVING: data service.
   * - CUSTOM: custom colocation cluster.
   * - HADOOP: legacy data lake. We recommend that you use the new data lake instead.
   * 
   * If you create an E-MapReduce (EMR) cluster for the first time after 17:00:00 on December 19, 2022 (UTC+8), you cannot select the HADOOP, DATA_SCIENCE, PRESTO, or ZOOKEEPER cluster type.
   * 
   * This parameter is required.
   * 
   * @example
   * DATALAKE
   */
  clusterType?: string;
  /**
   * @remarks
   * Specifies whether to enable deletion protection for the cluster. Valid values:
   * - true: enables deletion protection.
   * - false: disables deletion protection.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The application deployment mode in the cluster. Valid values:
   * - NORMAL: non-high-availability deployment. The cluster has one master node.
   * - HA: high-availability deployment. High-availability deployment requires at least three master nodes.
   * 
   * Default value: NORMAL.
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
   * Emr cluster for ETL
   */
  description?: string;
  /**
   * @remarks
   * The node attributes. The basic attributes of all Elastic Compute Service (ECS) nodes in the cluster.
   * 
   * This parameter is required.
   */
  nodeAttributes?: NodeAttributes;
  /**
   * @remarks
   * The node group configuration array. Valid values for the number of array elements N: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"NodeGroupType":"CORE","NodeGroupName":"core-1","NodeCount":3,"InstanceTypes":["ecs.g7.2xlarge"]}]
   */
  nodeGroups?: NodeGroupConfig[];
  /**
   * @remarks
   * The billing method. Valid values:
   * - PayAsYouGo: pay-as-you-go.
   * - Subscription: subscription.
   * 
   * Default value: PayAsYouGo.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The EMR release version. You can view the EMR release versions on the EMR cluster buy page.
   * 
   * This parameter is required.
   * 
   * @example
   * EMR-5.16.0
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
   * The Kerberos safe mode of the cluster. Valid values:
   * - NORMAL: normal pattern. Kerberos is disabled.
   * - KERBEROS: Kerberos pattern. Kerberos is enabled.
   * 
   * Default value: NORMAL.
   * 
   * @example
   * NORMAL
   */
  securityMode?: string;
  /**
   * @remarks
   * The subscription configuration. This parameter is required when PaymentType is set to Subscription.
   */
  subscriptionConfig?: SubscriptionConfig;
  /**
   * @remarks
   * The tags. Valid values of N: 0 to 20.
   * 
   * @example
   * [{"Key":"department","Value":"IT"}]
   */
  tags?: Tag[];
  static names(): { [key: string]: string } {
    return {
      applicationConfigs: 'ApplicationConfigs',
      applications: 'Applications',
      bootstrapScripts: 'BootstrapScripts',
      clientToken: 'ClientToken',
      clusterName: 'ClusterName',
      clusterType: 'ClusterType',
      deletionProtection: 'DeletionProtection',
      deployMode: 'DeployMode',
      description: 'Description',
      nodeAttributes: 'NodeAttributes',
      nodeGroups: 'NodeGroups',
      paymentType: 'PaymentType',
      regionId: 'RegionId',
      releaseVersion: 'ReleaseVersion',
      resourceGroupId: 'ResourceGroupId',
      securityMode: 'SecurityMode',
      subscriptionConfig: 'SubscriptionConfig',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationConfigs: { 'type': 'array', 'itemType': ApplicationConfig },
      applications: { 'type': 'array', 'itemType': Application },
      bootstrapScripts: { 'type': 'array', 'itemType': Script },
      clientToken: 'string',
      clusterName: 'string',
      clusterType: 'string',
      deletionProtection: 'boolean',
      deployMode: 'string',
      description: 'string',
      nodeAttributes: NodeAttributes,
      nodeGroups: { 'type': 'array', 'itemType': NodeGroupConfig },
      paymentType: 'string',
      regionId: 'string',
      releaseVersion: 'string',
      resourceGroupId: 'string',
      securityMode: 'string',
      subscriptionConfig: SubscriptionConfig,
      tags: { 'type': 'array', 'itemType': Tag },
    };
  }

  validate() {
    if(Array.isArray(this.applicationConfigs)) {
      $dara.Model.validateArray(this.applicationConfigs);
    }
    if(Array.isArray(this.applications)) {
      $dara.Model.validateArray(this.applications);
    }
    if(Array.isArray(this.bootstrapScripts)) {
      $dara.Model.validateArray(this.bootstrapScripts);
    }
    if(this.nodeAttributes && typeof (this.nodeAttributes as any).validate === 'function') {
      (this.nodeAttributes as any).validate();
    }
    if(Array.isArray(this.nodeGroups)) {
      $dara.Model.validateArray(this.nodeGroups);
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

