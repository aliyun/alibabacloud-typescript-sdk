// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ApplicationConfig } from "./ApplicationConfig";
import { Application } from "./Application";
import { Script } from "./Script";
import { NodeAttributes } from "./NodeAttributes";
import { NodeGroupConfig } from "./NodeGroupConfig";
import { ScalingPolicy } from "./ScalingPolicy";
import { SubscriptionConfig } from "./SubscriptionConfig";
import { Tag } from "./Tag";
import { ManagedScalingConstraints } from "./ManagedScalingConstraints";


export class DRPlanConfigurationDetailManagedScalingPolicy extends $dara.Model {
  /**
   * @remarks
   * The minimum and maximum node count constraints for the managed auto scaling policy.
   */
  constraints?: ManagedScalingConstraints;
  static names(): { [key: string]: string } {
    return {
      constraints: 'Constraints',
    };
  }

  static types(): { [key: string]: any } {
    return {
      constraints: ManagedScalingConstraints,
    };
  }

  validate() {
    if(this.constraints && typeof (this.constraints as any).validate === 'function') {
      (this.constraints as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DRPlanConfigurationDetail extends $dara.Model {
  /**
   * @remarks
   * The application configurations.
   */
  applicationConfigs?: ApplicationConfig[];
  /**
   * @remarks
   * The list of cluster applications.
   */
  applications?: Application[];
  /**
   * @remarks
   * The list of bootstrap scripts.
   */
  bootstrapScripts?: Script[];
  /**
   * @remarks
   * The disaster recovery cluster name.
   * 
   * @example
   * dr-cluster-1
   */
  clusterName?: string;
  /**
   * @remarks
   * The cluster type.
   * 
   * This parameter is required.
   * 
   * @example
   * DATALAKE
   */
  clusterType?: string;
  /**
   * @remarks
   * Specifies whether to enable deletion protection for the cluster.
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The deployment mode.
   * 
   * This parameter is required.
   * 
   * @example
   * NORMAL
   */
  deployMode?: string;
  /**
   * @remarks
   * The cluster description.
   * 
   * @example
   * Big data ETL cluster
   */
  description?: string;
  /**
   * @remarks
   * The log collection switch policy.
   * 
   * This parameter is required.
   * 
   * @example
   * {"open":["all"],"close":[]}
   */
  logCollectStrategy?: string;
  /**
   * @remarks
   * The managed auto scaling policy configuration.
   */
  managedScalingPolicy?: DRPlanConfigurationDetailManagedScalingPolicy;
  /**
   * @remarks
   * The metastore type.
   * 
   * This parameter is required.
   * 
   * @example
   * USER_RDS
   */
  metaStoreType?: string;
  /**
   * @remarks
   * The node attributes.
   * 
   * This parameter is required.
   */
  nodeAttributes?: NodeAttributes;
  /**
   * @remarks
   * The node group configurations.
   */
  nodeGroups?: NodeGroupConfig[];
  /**
   * @remarks
   * The billing method.
   * 
   * This parameter is required.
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
   * The EMR release version.
   * 
   * This parameter is required.
   * 
   * @example
   * EMR-5.19.0
   */
  releaseVersion?: string;
  /**
   * @remarks
   * The ID of the enterprise resource group to which the cluster belongs.
   * 
   * @example
   * rg-acfmzabjyop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The list of auto scaling policies.
   */
  scalingPolicies?: ScalingPolicy[];
  /**
   * @remarks
   * The cluster time zone, which uses an IANA time zone identifier. This setting affects time-related features such as auto scaling. If not specified, the default value is Asia/Shanghai.
   * 
   * @example
   * Asia/Shanghai
   */
  scalingTimeZone?: string;
  /**
   * @remarks
   * The Kerberos safe pattern.
   * 
   * This parameter is required.
   * 
   * @example
   * NORMAL
   */
  securityMode?: string;
  /**
   * @remarks
   * The subscription configuration, which takes effect when PaymentType is set to Subscription.
   */
  subscriptionConfig?: SubscriptionConfig;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: Tag[];
  static names(): { [key: string]: string } {
    return {
      applicationConfigs: 'ApplicationConfigs',
      applications: 'Applications',
      bootstrapScripts: 'BootstrapScripts',
      clusterName: 'ClusterName',
      clusterType: 'ClusterType',
      deletionProtection: 'DeletionProtection',
      deployMode: 'DeployMode',
      description: 'Description',
      logCollectStrategy: 'LogCollectStrategy',
      managedScalingPolicy: 'ManagedScalingPolicy',
      metaStoreType: 'MetaStoreType',
      nodeAttributes: 'NodeAttributes',
      nodeGroups: 'NodeGroups',
      paymentType: 'PaymentType',
      regionId: 'RegionId',
      releaseVersion: 'ReleaseVersion',
      resourceGroupId: 'ResourceGroupId',
      scalingPolicies: 'ScalingPolicies',
      scalingTimeZone: 'ScalingTimeZone',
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
      clusterName: 'string',
      clusterType: 'string',
      deletionProtection: 'boolean',
      deployMode: 'string',
      description: 'string',
      logCollectStrategy: 'string',
      managedScalingPolicy: DRPlanConfigurationDetailManagedScalingPolicy,
      metaStoreType: 'string',
      nodeAttributes: NodeAttributes,
      nodeGroups: { 'type': 'array', 'itemType': NodeGroupConfig },
      paymentType: 'string',
      regionId: 'string',
      releaseVersion: 'string',
      resourceGroupId: 'string',
      scalingPolicies: { 'type': 'array', 'itemType': ScalingPolicy },
      scalingTimeZone: 'string',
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
    if(this.managedScalingPolicy && typeof (this.managedScalingPolicy as any).validate === 'function') {
      (this.managedScalingPolicy as any).validate();
    }
    if(this.nodeAttributes && typeof (this.nodeAttributes as any).validate === 'function') {
      (this.nodeAttributes as any).validate();
    }
    if(Array.isArray(this.nodeGroups)) {
      $dara.Model.validateArray(this.nodeGroups);
    }
    if(Array.isArray(this.scalingPolicies)) {
      $dara.Model.validateArray(this.scalingPolicies);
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

